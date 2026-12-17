// Chapters 0 and 1: Cold open; SPARK in one minute (S0001, S0002, S0101).
import React from 'react';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow} from '../kit';
import {Leaderboard, Hallmarks, Mark, MARKS, KEY, Ada, GradeStrip, Illus, Lab, Src, lerp, clamp01} from '../motifs';
import {P} from '../palette';
import {VERICODING} from '../values';

// ================================================================ S0001 Who proves best?
export const S0001: React.FC = () => {
  const S = useS();
  const cues = ['dafny', 'verus', 'lean'];
  return (
    <>
      <H at={0}>Who proves best?</H>
      <Leaderboard x={210} y={290} w={1500} s={1.2} rowH={100} title="vericoding: solved by any of 9 models" sub="AI models write code to meet given specifications" at="rows" dim="how"
        rows={VERICODING.map((r, i) => ({t: r.t, v: r.v, at: cues[i]}))} spark={{at: 'spark', lit: 'how'}} />
      <Src at="rows">a vericoding benchmark of 12,504 specifications; rates on tested subsets, any of 9 models</Src>
    </>
  );
};

// ================================================================ S0002 Title
export const S0002: React.FC = () => {
  const S = useS();
  const t = S.ease('title', 24);
  // the plate marks fly, one by one, to their places in the docked key (motifs.KEY)
  const dock = S.ease('since', 26, 44);
  const SZ = 84, STEP = 380, PY = 650;
  const PX0 = 960 - STEP; // centre of mark 0
  const cues = ['same', 'indep', 'since'];
  const markX = (i: number) => PX0 + i * STEP;
  return (
    <>
      {/* the brass plate */}
      <div style={{position: 'absolute', left: 360, top: 250, width: 1200, height: 560, borderRadius: 30, opacity: t, transform: `scale(${0.94 + 0.06 * t})`,
        background: `linear-gradient(160deg, #3a3020, ${P.plate} 40%, #1c1810)`, border: `3px solid ${rgba(C.brass, 0.7)}`, boxShadow: `0 30px 70px rgba(0,0,0,0.55), inset 0 2px 0 ${rgba('#fff3cf', 0.25)}`}} />
      <In at="title" x={360} y={300} w={1200}><T s={118} w={800} center c={C.text}>No Ranking Yet</T></In>
      <In at="title" d={8} x={360} y={450} w={1200}><T s={36} w={600} center c={C.dim}>What the evidence says about SPARK and other program verifiers</T></In>
      <In at="three" x={360} y={540} w={1200} out="since" d={0}><T s={28} w={700} center c={C.brass} style={{letterSpacing: 3}}>THREE QUESTIONS FOR EVERY STUDY</T></In>
      {/* the punch: comes down on each mark's cue */}
      {cues.map((c, i) => {
        if (!S.on(c) || (i < 2 && S.on(cues[i + 1]))) return null;
        const down = S.ease(c, 6) * (1 - S.ease(c, 8, 8));
        return <div key={i} style={{position: 'absolute', left: markX(i) - 20, top: PY - SZ / 2 - 120 + down * 30, height: 90, width: 40, borderRadius: 6,
          background: 'linear-gradient(90deg, #6d7480, #c9cfd8 45%, #7d8490)', boxShadow: '0 10px 20px rgba(0,0,0,0.5)', opacity: 1 - S.lin('since', 10, 30)}} />;
      })}
      {cues.map((c, i) => {
        if (!S.on(c)) return null;
        const cx = lerp(markX(i), KEY.x + i * KEY.step + 35, dock), cy = lerp(PY, KEY.y + KEY.size / 2, dock);
        const size = lerp(SZ, KEY.size, dock);
        return (
          <div key={i} style={{position: 'absolute', left: cx - size / 2, top: cy - size / 2}}>
            <Mark i={i} struck p={S.ease(c, 10, 6)} size={size} label={false} />
            <div style={{position: 'absolute', left: size / 2 - 150, width: 300, top: size + 12, textAlign: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 800, letterSpacing: 1.5, color: C.brass, opacity: S.lin(c, 10, 8) * (1 - dock)}}>{MARKS[i].t}</div>
          </div>
        );
      })}
    </>
  );
};
void MARKS; void Hallmarks; void clamp01;

// ================================================================ S0101 Contracts in, goals out
const AVG = [
  'function Average (A, B : Natural) return Natural',
  "  with Pre  => A <= Natural'Last - B,",
  "       Post => Average'Result = (A + B) / 2",
  'is',
  'begin',
  '   return (A + B) / 2;',
  'end Average;',
];
const CHIPS = ['no overflow in A + B', 'Pre is well defined', 'range check on the result', 'Post holds'];
export const S0101: React.FC = () => {
  const S = useS();
  const FX = 1430, FY = 300; // funnel top-left
  const fall = (i: number) => S.ease('why', 22, i * 5);
  return (
    <>
      <H at={0} sub="a subset of Ada, built to be proved">SPARK in one minute</H>
      <Ada x={100} y={290} w={880} lines={AVG} s={26} at="ada" lineAt={[undefined, 'contract', 'contract', undefined, undefined, undefined, undefined].map(v => v ?? 'ada')} title="average.adb" />
      <Illus x={100} y={630} o={S.lin('ada', 10)} />
      {/* the contract unzips into VC chips that drop into the Why3 funnel */}
      {CHIPS.map((c, i) => {
        if (!S.on('vcs', i * 6)) return null;
        const p = S.ease('vcs', 16, i * 6);
        const f = fall(i);
        const x0 = 1010, y0 = 300 + i * 74;
        const x = lerp(x0, FX + 80 + (i % 2) * 60, f), y = lerp(y0, FY + 60 + i * 6, f);
        return <div key={i} style={{position: 'absolute', left: x, top: y, opacity: p * (1 - 0.85 * f), transform: `translateX(${(1 - p) * -60}px) scale(${1 - 0.6 * f})`, transformOrigin: '0 50%',
          fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.text, background: rgba(C.teal, 0.14), border: `2px solid ${rgba(C.teal, 0.8)}`, borderRadius: 12, padding: '8px 16px', whiteSpace: 'nowrap'}}>{c}</div>;
      })}
      <Lab x={1010} y={600} c={C.teal} s={22} o={S.lin('vcs', 10, 20) * (1 - S.lin('why', 10))}>verification conditions (VCs)</Lab>
      {S.on('why') ? (
        <div style={{position: 'absolute', left: FX, top: FY, opacity: S.lin('why', 10)}}>
          <svg width={400} height={420} style={{overflow: 'visible'}}>
            <path d="M0,0 L320,0 L200,150 L120,150 Z" fill={rgba(C.brass, 0.16)} stroke={C.brass} strokeWidth={4} />
            <text x={160} y={70} textAnchor="middle" fill={C.brass} fontFamily={FONT} fontWeight={800} fontSize={34}>Why3</text>
            {[['Z3', -40], ['CVC', 160], ['Alt-Ergo', 360]].map(([t, x], i) => {
              const p = S.ease('why', 14, 14 + i * 5);
              return (
                <g key={i} opacity={p}>
                  <path d={`M160,150 L${x},${150 + 150 * p}`} stroke={C.slate} strokeWidth={5} fill="none" />
                  <text x={x as number} y={340} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={28}>{t}</text>
                </g>
              );
            })}
          </svg>
          <Lab x={0} y={370} w={320} center c={C.dim} s={20}>automatic SMT solvers</Lab>
        </div>
      ) : null}
      {S.on('metals') ? <GradeStrip x={100} y={790} w={1720} h={84} lit={[undefined, 'bronze', 'silver', 'gold', 'plat'].map((v, i) => v ?? 'metals') as any} ring={2} ringAt="silver" /> : null}
    </>
  );
};
