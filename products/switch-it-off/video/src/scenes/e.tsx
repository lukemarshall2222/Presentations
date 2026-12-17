// Chapters 10 to 12: needed or merely used; beyond one crate; running it for real.
import React from 'react';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow} from '../kit';
import {Foot} from '../lib';
import {Illus, Src, TutCard, Switch, Lock, StatusChip, lineY, lerp, clamp01, SPEC, SAFE, SW, ST, Z3C, LineOpt} from '../motifs';
import {LIB} from '../data';

// ---------------------------------------------------------------- the A/B pair
/** Two switches wired in parallel to one goal: either one is enough. */
const Pair: React.FC<{x: number; y: number; a: number; b: number; am?: string; bm?: string; at: string; d?: number; title?: string; ok?: boolean | null}> = ({x, y, a, b, am, bm, at, d = 0, title, ok}) => (
  <In at={at} d={d} x={x} y={y} w={760} h={360}>
    {title ? <T s={28} w={800} c={C.dim}>{title}</T> : null}
    <svg width={760} height={300} style={{position: 'absolute', left: 0, top: 50}}>
      <path d="M 40 60 L 170 60" stroke={a > 0.5 ? SW : '#3a4470'} strokeWidth={6} fill="none" />
      <path d="M 40 200 L 170 200" stroke={b > 0.5 ? SW : '#3a4470'} strokeWidth={6} fill="none" />
      <path d="M 290 60 C 380 60, 380 130, 470 130" stroke={a > 0.5 ? SW : '#3a4470'} strokeWidth={6} fill="none" />
      <path d="M 290 200 C 380 200, 380 130, 470 130" stroke={b > 0.5 ? SW : '#3a4470'} strokeWidth={6} fill="none" />
    </svg>
    <T s={40} w={800} style={{position: 'absolute', left: 0, top: 88}}>A</T>
    <T s={40} w={800} style={{position: 'absolute', left: 0, top: 228}}>B</T>
    <Switch x={176} y={90} on={a} mark={am} s={1.9} />
    <Switch x={176} y={230} on={b} mark={bm} s={1.9} />
    <div style={{position: 'absolute', left: 476, top: 140, width: 220, height: 80, borderRadius: 16, border: `3px solid ${ok === false ? C.red : ok ? C.green : SPEC}`, background: rgba(ok === false ? C.red : ok ? C.green : SPEC, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <T s={28} w={800}>goal {ok === false ? '✗' : ok ? '✓' : ''}</T>
    </div>
  </In>
);

// ---------------------------------------------------------------- S1001 Necessary is relative
export const S1001: React.FC = () => {
  const S = useS();
  // left replay: A off first (still proves: redundant, stays off), then B off (fails: necessary, back on)
  const aOffL = S.on('first');
  const bTryL = S.on('first', 50) && !S.on('first', 72);
  const bDoneL = S.on('first', 72);
  // right replay: the other order
  const bOffR = S.on('swap');
  const aTryR = S.on('swap', 40) && !S.on('swap', 60);
  const aDoneR = S.on('swap', 60);
  return (
    <>
      <H color={C.green} sub="two elements that can each do the same job">Necessary is relative</H>
      <Illus x={1600} y={200} />
      <Pair x={120} y={300} at="two" title="order: A, then B" a={aOffL ? 0 : 1} am={aOffL ? ST.redundant : undefined} b={bTryL ? 0 : 1} bm={bDoneL ? ST.necessary : undefined} ok={bTryL ? false : aOffL ? true : null} />
      <Pair x={1000} y={300} at="swap" title="order: B, then A" b={bOffR ? 0 : 1} bm={bOffR ? ST.redundant : undefined} a={aTryR ? 0 : 1} am={aDoneR ? ST.necessary : undefined} ok={aTryR ? false : bOffR ? true : null} />
      <In at="first" d={80} x={120} y={680} w={760}><T s={26} w={700}><span style={{color: ST.redundant}}>A redundant</span> · <span style={{color: ST.necessary}}>B necessary</span></T></In>
      <In at="swap" d={70} x={1000} y={680} w={760}><T s={26} w={700}><span style={{color: ST.necessary}}>A necessary</span> · <span style={{color: ST.redundant}}>B redundant</span></T></In>
      <Foot at="both" y={860} s={34} c={C.text}>necessary: the proof the tool ended with needs it</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S1002 The replaceable pass
export const S1002: React.FC = () => {
  const S = useS();
  const bar = S.ease('bar', 30);
  const B = [{n: 2715, p: 84, t: 'needed', c: ST.necessary}, {n: 334, p: 10, t: 'replaceable', c: SPEC}, {n: 189, p: 6, t: 'undecided', c: ST.assumed_necessary}];
  const W = 1500;
  let x = 0;
  return (
    <>
      <H color={SPEC} sub="--verus-cov-replaceable=enabled">The replaceable pass</H>
      <Pair x={120} y={260} at="retest" title="B again, with everything else back on" a={1} b={S.on('retest', 20) ? 0 : 1} bm={ST.necessary} ok={S.on('retest', 20) ? true : null} />
      <In at="retest" d={40} x={900} y={420} w={700}><span style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: SPEC, background: rgba(SPEC, 0.14), border: `2px solid ${SPEC}`, borderRadius: 10, padding: '2px 12px'}}>replaceable</span><T s={24} w={600} c={C.dim} style={{marginTop: 12}}>used by the proof the tool found, but not required</T></In>
      {S.on('bar') ? (
        <div style={{position: 'absolute', left: 210, top: 680, width: W, opacity: S.lin('bar', 10)}}>
          <T s={24} w={700} c={C.dim}>the kernel crate: spec-necessary elements, retested</T>
          <div style={{position: 'relative', height: 64, marginTop: 14}}>
            {B.map((b, i) => {
              const w = (b.p / 100) * W * bar;
              const el = <div key={i} style={{position: 'absolute', left: x * bar, top: 0, width: w, height: 64, background: b.c, borderRight: `3px solid ${C.bg}`, boxSizing: 'border-box'}} />;
              x += (b.p / 100) * W;
              return el;
            })}
          </div>
          <div style={{display: 'flex', gap: 60, marginTop: 14, opacity: bar}}>
            {B.map(b => <T key={b.t} s={26} w={800} c={b.c}>{b.n.toLocaleString('en-US')} {b.t} ({b.p}%)</T>)}
          </div>
        </div>
      ) : null}
      {S.on('time') ? (
        <div style={{position: 'absolute', left: 210, top: 880, opacity: S.lin('time', 10), display: 'flex', alignItems: 'center', gap: 20}}>
          <T s={24} w={700} c={C.dim} style={{width: 140}}>run time</T>
          <div style={{width: 1198 * 0.9, height: 30, background: rgba(C.blue, 0.6), borderRadius: '8px 0 0 8px'}} />
          <div style={{width: 84 * 0.9 * S.ease('time', 20, 10), height: 30, background: C.amber, borderRadius: '0 8px 8px 0', marginLeft: -20}} />
          <T s={26} w={800} c={C.amber}>+7%</T>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S1101 cargo verus-cov
const STOPS = ['read the workspace', 'resolve features', 'pick the matching patched Verus', 'build dependencies', 'export verified ones', 'run verus-cov'];
export const S1101: React.FC = () => {
  const S = useS();
  const P = [[200, 500], [520, 410], [860, 500], [1200, 410], [1520, 500], [1720, 700]];
  const prog = S.ease('route', 260, 10) * (P.length - 1);
  const k = Math.min(P.length - 2, Math.floor(prog)), f = prog - k;
  const mx = lerp(P[k][0], P[k + 1][0], f), my = lerp(P[k][1], P[k + 1][1], f);
  return (
    <>
      <H color={C.blue} sub="the command line for one package, built for you">cargo verus-cov</H>
      <Svg>
        <path d={'M ' + P.map(p => p.join(' ')).join(' L ')} stroke={rgba(C.blue, 0.5)} strokeWidth={10} fill="none" strokeLinejoin="round" opacity={S.lin('route', 12)} />
        {S.on('route') ? <circle cx={mx} cy={my} r={18} fill={C.gold} /> : null}
      </Svg>
      {STOPS.map((t, i) => {
        const lit = prog >= i - 0.02 && S.on('route');
        return (
          <div key={i} style={{position: 'absolute', left: P[i][0] - 30, top: P[i][1] - 30, opacity: S.lin('route', 12, i * 4)}}>
            <div style={{width: 60, height: 60, borderRadius: 30, border: `5px solid ${lit ? C.gold : C.blue}`, background: lit ? rgba(C.gold, 0.3) : C.bg, boxSizing: 'border-box'}} />
            <T s={24} w={700} c={lit ? C.text : C.dim} style={{position: 'absolute', left: -100, width: 260, textAlign: 'center', top: i % 2 ? -70 : 70}}>{t}</T>
          </div>
        );
      })}
      <In at="lock" x={160} y={820} w={1100}>
        <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
          <div style={{padding: '12px 20px', borderRadius: 12, border: `2px solid ${C.green}`, fontFamily: MONO, fontSize: 28, fontWeight: 700}}>Cargo.lock <span style={{color: C.green, fontFamily: FONT, fontSize: 22}}>✓ unchanged</span></div>
          <T s={26} w={600} c={C.dim}>build scripts run, so generated code is analyzed</T>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S1102 Uses in other crates
const Island: React.FC<{x: number; y: number; r: number; t: string; c?: string; o?: number}> = ({x, y, r, t, c = C.blue, o = 1}) => (
  <div style={{position: 'absolute', left: x - r, top: y - r * 0.6, width: 2 * r, height: 1.2 * r, borderRadius: '50%', background: rgba(c, 0.14), border: `3px solid ${rgba(c, 0.7)}`, opacity: o, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: r * 0.12, boxSizing: 'border-box'}}>
    <T s={Math.max(18, r * 0.15)} w={800} c={c}>{t}</T>
  </div>
);
export const S1102: React.FC = () => {
  const S = useS();
  const br = S.ease('bridge', 30, 20);
  const nine = S.ease('nine', 20);
  const used = br > 0.95;
  return (
    <>
      <H color={C.blue} sub="a report covers one crate">Uses in other crates</H>
      <div style={{opacity: 1 - nine}}>
        <In at="islands" x={0} y={0} w={1920} h={1080} from="fade">
          <Island x={480} y={560} r={300} t="crate A: declares it" />
          <Island x={1440} y={560} r={300} t="crate B: uses it" />
          <div style={{position: 'absolute', left: 300, top: 470, padding: '10px 18px', borderRadius: 12, border: `3px solid ${used ? ST.necessary : ST.unused}`, background: rgba(used ? ST.necessary : ST.unused, 0.15), fontFamily: MONO, fontSize: 26, fontWeight: 700}}>ensures r &lt; 100 <span style={{fontFamily: FONT, fontSize: 22, color: used ? ST.necessary : ST.unused}}>{used ? 'necessary' : 'unused in A'}</span></div>
          <div style={{position: 'absolute', left: 1290, top: 470, padding: '10px 18px', borderRadius: 12, border: `2px solid ${SPEC}`, fontFamily: FONT, fontSize: 24, fontWeight: 700}}>a proof in B</div>
        </In>
        <Svg>{br > 0 ? <path d={`M 1290 500 Q 1000 ${500 - 160 * br} ${lerp(1290, 720, br)} 500`} stroke={SPEC} strokeWidth={8} fill="none" /> : null}</Svg>
      </div>
      {S.on('nine') ? (
        <div style={{position: 'absolute', inset: 0, opacity: nine}}>
          {Array.from({length: 9}, (_, i) => <Island key={i} x={300 + (i % 5) * 330 + (i >= 5 ? 165 : 0)} y={430 + Math.floor(i / 5) * 240} r={110} t={i === 0 ? 'base crate' : `pkg ${i + 1}`} c={i === 0 ? C.gold : C.blue} />)}
          <div style={{position: 'absolute', left: 300, top: 800, display: 'flex', gap: 80}}>
            <div><T s={60} w={800} mono>{Math.round(466 * S.ease('nine', 30, 10))}</T><T s={24} w={700} c={C.dim}>statuses of the base crate changed</T></div>
            <div><T s={60} w={800} mono>36 min</T><T s={24} w={700} c={C.dim}>a workspace of nine Verus packages</T></div>
          </div>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S1103 What can't be joined
export const S1103: React.FC = () => {
  const S = useS();
  const PK = [
    {k: 'parcels', t: 'a spec function body', res: 'lights the whole function', c: ST.necessary},
    {k: 'lemma', t: 'a broadcast lemma', res: 'lights all its clauses', c: ST.necessary},
    {k: 'const', t: 'the value of a const', res: 'const_values', c: C.slate, tray: true},
    {k: 'macro', t: 'a macro-written function', res: 'unmatched', c: C.slate, tray: true},
  ];
  return (
    <>
      <H color={C.slate} sub="uses from another crate, as they arrive at the declaring crate">What can't be joined</H>
      <div style={{position: 'absolute', left: 1080, top: 280, width: 720, height: 430, borderRadius: 22, border: `3px solid ${rgba(C.blue, 0.6)}`, background: rgba(C.blue, 0.06)}}>
        <T s={26} w={800} c={C.blue} style={{margin: '14px 22px'}}>the declaring crate</T>
        {[0, 1].map(i => {
          const lit = S.on(PK[i].k, 26);
          return <div key={i} style={{margin: '14px 22px', height: 120, borderRadius: 14, border: `2.5px solid ${lit ? ST.necessary : rgba(C.slate, 0.4)}`, background: lit ? rgba(ST.necessary, 0.18) : 'transparent', display: 'flex', alignItems: 'center', padding: '0 20px'}}>
            <T s={24} w={700} mono>{i ? 'broadcast proof fn lemma …' : 'spec fn f(x) { … }'}</T>
          </div>;
        })}
      </div>
      {PK.map((p, i) => {
        const a = S.ease(p.k, 24);
        const tx = p.tray ? 1080 + (i - 2) * 370 : 1110;
        const ty = p.tray ? 800 : 370 + i * 134;
        return S.on(p.k) ? (
          <div key={i} style={{position: 'absolute', left: lerp(120, tx, a), top: lerp(300 + i * 140, ty, a), width: 340, padding: '12px 18px', borderRadius: 12, background: rgba(C.panel2, 0.95), border: `2px solid ${p.c}`, opacity: a > 0.98 && !p.tray ? 0 : 1, boxSizing: 'border-box'}}>
            <T s={22} w={700}>{p.t}</T>
          </div>
        ) : null;
      })}
      {PK.map((p, i) => p.tray ? (
        <In key={i} at={p.k} d={20} x={1080 + (i - 2) * 370} y={870} w={340} h={70}>
          <div style={{height: '100%', borderRadius: '0 0 14px 14px', border: `3px solid ${C.slate}`, borderTop: 'none', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 8, boxSizing: 'border-box'}}><T s={24} w={800} mono c={C.slate}>{p.res}</T></div>
        </In>
      ) : null)}
      <In at="macro" d={30} x={120} y={880} w={860}><T s={26} w={600} c={C.dim}>listed apart; they change no status</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S1201 What it costs
const FORK = [
  {t: 'Partition API', r: 4.7}, {t: 'link checker', r: 2.8}, {t: 'generator', r: 9.4}, {t: 'configuration checker', r: 5.9},
  {t: 'timing analyzer', r: 8.5}, {t: 'protocol checker', r: 10.7}, {t: 'kernel logic', r: 8.1}, {t: 'kernel', r: 8.4},
];
export const S1201: React.FC = () => {
  const S = useS();
  const X = 470, U = 46, Y = 380;
  return (
    <>
      <H color={Z3C} sub="each goal: 2 checks + 1 per element of its core; each check re-sends the whole query">What it costs</H>
      {S.on('chart') ? (
        <div style={{position: 'absolute', left: X + 4 * U, top: Y - 30, width: 21 * U, height: FORK.length * 56 + 20, background: rgba(C.red, 0.1), borderLeft: `2px dashed ${rgba(C.red, 0.6)}`, borderRight: `2px dashed ${rgba(C.red, 0.6)}`, opacity: S.lin('chart', 12)}}>
          <T s={22} w={800} c={C.red} style={{position: 'absolute', left: 10, top: -34, whiteSpace: 'nowrap'}}>with plain z3: 4× to 25× (eight real crates)</T>
        </div>
      ) : null}
      {FORK.map((f, i) => (
        <React.Fragment key={i}>
          <In at="chart" d={i * 3} x={100} y={Y + i * 56} w={350}><T s={24} w={700} style={{textAlign: 'right'}}>{f.t}</T></In>
          {S.on('fork') ? <div style={{position: 'absolute', left: X, top: Y + i * 56 + 4, width: f.r * U * S.ease('fork', 20, i * 3), height: 30, borderRadius: 6, background: f.t === 'kernel' && S.on('kernel') ? C.amber : Z3C}} /> : null}
          {S.on('fork', 20 + i * 3) ? <T s={22} w={800} mono style={{position: 'absolute', left: X + f.r * U + 12, top: Y + i * 56 + 4}}>{f.r}×</T> : null}
        </React.Fragment>
      ))}
      <In at="fork" x={X} y={Y + 8 * 56 + 20} w={1300}><T s={24} w={700} c={Z3C}>with the fork helper (one parsed query, one forked Z3 per check), × Verus alone</T></In>
      <In at="kernel" x={X} y={Y + 8 * 56 + 70} w={1300}><T s={26} w={700} c={C.amber}>the kernel crate: 1,126 s with z3, 1,152 s with the helper. Solving dominates.</T></In>
      <Src x={1360} y={975}>a 14-core laptop, budget 15 min</Src>
    </>
  );
};

// ---------------------------------------------------------------- S1202 Parallel, and bounded
export const S1202: React.FC = () => {
  const S = useS();
  const L = 14, LX = 360, LW = 1100, LY = 270, LH = 24;
  const t = S.lin('lanes', 120);
  const sorted = S.on('lanes', 120);
  const busy = (fr: number) => S.on('meter') ? clamp01((Math.min(fr, S.at('cut')) - S.at('meter')) / (S.at('cut') - S.at('meter'))) : 0;
  const m = busy(S.f);
  return (
    <>
      <H color={Z3C} sub="one Z3 process per worker">Parallel, and bounded</H>
      {Array.from({length: L}, (_, i) => (
        <In key={i} at="lanes" d={i} x={LX} y={LY + i * (LH + 6)} w={LW} h={LH} from="fade">
          <div style={{height: '100%', borderRadius: 6, background: rgba(C.blue, 0.08), border: `1px solid ${rgba(C.blue, 0.25)}`, position: 'relative'}}>
            {Array.from({length: 4}, (_, j) => {
              const st = (j * 0.25 + (i % 5) * 0.03);
              const len = 0.12 + ((i * 7 + j * 3) % 5) * 0.02;
              const p = clamp01((t - st) / len);
              return p > 0 ? <div key={j} style={{position: 'absolute', left: `${st * 90}%`, width: `${len * 90 * p}%`, top: 3, height: LH - 8, borderRadius: 4, background: Z3C}} /> : null;
            })}
          </div>
        </In>
      ))}
      <In at="lanes" x={100} y={LY} w={240}><T s={24} w={700} c={C.dim}>14 workers</T></In>
      <In at="lanes" d={120} x={LX + LW + 40} y={LY} w={360}>
        <T s={24} w={700}>report, in goal order</T>
        <div style={{marginTop: 10, display: 'flex', flexWrap: 'wrap', gap: 6, width: 300}}>
          {Array.from({length: 24}, (_, i) => <div key={i} style={{width: 40, height: 26, borderRadius: 5, background: rgba(C.green, 0.7), fontFamily: MONO, fontSize: 14, color: C.bg, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>)}
        </div>
      </In>
      {S.on('meter') ? (
        <div style={{position: 'absolute', left: LX, top: 760, width: LW, opacity: S.lin('meter', 10)}}>
          <T s={24} w={700} c={C.dim}>time budget: busy time of shrink checks (default 10 × Verus's time, at most 30 min)</T>
          <div style={{marginTop: 12, height: 40, borderRadius: 10, background: '#1a2140', overflow: 'hidden'}}><div style={{width: `${m * 100}%`, height: '100%', background: m >= 1 ? C.red : C.gold}} /></div>
        </div>
      ) : null}
      {S.on('cut') ? (
        <div style={{position: 'absolute', left: LX, top: 870, display: 'flex', gap: 20, alignItems: 'center', opacity: S.lin('cut', 10)}}>
          <div style={{padding: '8px 18px', borderRadius: 10, border: `2px solid ${C.red}`, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.red}}>check in flight: stopped</div>
          {[0, 1, 2, 3].map(i => <Switch key={i} x={0} y={0} on={1} mark={ST.assumed_necessary} />).map((s, i) => <div key={i} style={{position: 'relative', width: 56, height: 30}}>{s}</div>)}
          <StatusChip st="assumed_necessary" s={22} /><T s={22} w={700} mono c={C.amber}>budget_exhausted</T>
        </div>
      ) : null}
      {!sorted ? null : null}
    </>
  );
};

// ---------------------------------------------------------------- S1203 The same answer twice
const REP = ['"result_status": "verified",', '"seed": 0,', '"z3_sha256": "…",', '"spec": { "coverage_ratio": 0.5862… },', '"necessary": 17, "unused": 12,', '"verus_wall_ms": 0,', '"check_records": [ … 70 … ],', '"duration_ms": 0,'];
export const S1203: React.FC = () => {
  const S = useS();
  const timing = (i: number) => i === 5 || i === 7;
  return (
    <>
      <H color={C.green}>The same answer twice</H>
      {[0, 1].map(k => (
        <In key={k} at="diff" d={k * 6} x={120 + k * 560} y={270} w={520}>
          <div style={{borderRadius: 14, background: '#070b16', border: `2px solid ${rgba(C.slate, 0.4)}`, padding: '12px 18px'}}>
            <T s={20} w={700} c={C.dim}>run {k + 1}: verus-cov-report.json</T>
            {REP.map((l, i) => <div key={i} style={{fontFamily: MONO, fontSize: 20, lineHeight: 1.6, color: timing(i) ? C.amber : '#cfe8d6', background: timing(i) ? rgba(C.amber, 0.12) : undefined}}>{timing(i) ? l.replace('0', String(k ? 1173 : 1186)) : l}</div>)}
          </div>
        </In>
      ))}
      <In at="diff" d={30} x={120} y={700} w={1080}><T s={24} w={700} c={C.dim}>same everywhere except the timing fields (shown amber); values here are for example</T></In>
      <In at="diff" d={40} x={1260} y={300} w={560}>
        <div style={{padding: '16px 22px', borderRadius: 14, border: `2px solid ${rgba(Z3C, 0.6)}`}}>
          <T s={26} w={800}>every check:</T>
          <T s={24} w={600} c={C.dim} style={{marginTop: 8}}>a fresh Z3 context · a fixed seed · a limit in resource units, not seconds</T>
        </div>
      </In>
      <In at="ci" x={1260} y={560} w={560}>
        <div style={{borderRadius: 14, background: '#070b16', border: `2px solid ${rgba(C.slate, 0.4)}`, padding: '12px 18px', fontFamily: MONO, fontSize: 19, color: '#cfe8d6'}}>
          <div>verus-cov src/lib.rs --verus-cov-time-budget=20m</div>
          <div>jq -e '.rollups.target_crate.counts</div>
          <div>  .per_category.spec.coverage_ratio &gt;= 0.55'</div>
        </div>
        <div style={{display: 'flex', gap: 20, marginTop: 16}}>
          <div style={{padding: '8px 16px', borderRadius: 10, background: rgba(C.green, 0.15), border: `2px solid ${C.green}`, fontFamily: FONT, fontWeight: 800, fontSize: 24, color: C.green}}>0.586 ≥ 0.55 ✓ pass</div>
          {S.on('fail') ? <div style={{padding: '8px 16px', borderRadius: 10, background: rgba(C.red, 0.15), border: `2px solid ${C.red}`, fontFamily: FONT, fontWeight: 800, fontSize: 24, color: C.red, opacity: S.lin('fail', 10)}}>0.51 ✗ fail</div> : null}
        </div>
      </In>
      {S.on('fail') ? <Illus x={1600} y={810} t="0.51: for example" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S1204 In the editor
const ED_RED = 'rgba(255,90,90,0.28)', ED_OR = 'rgba(255,150,60,0.3)', ED_GR = 'rgba(160,170,190,0.22)';
export const S1204: React.FC = () => {
  const S = useS();
  const safety = S.on('bar', 14);
  const stale = S.on('stale', 10);
  const hl = (l: number): string | undefined => {
    if (!S.on('editor', 20)) return undefined;
    if (l === 79) return ED_GR;
    if (l === 81 || l === 88) return ED_OR;
    if (l === 90 || l === 94) return ED_RED;
    if (l === 82 && safety) return ED_RED;
    return undefined;
  };
  const lines = [77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95];
  return (
    <>
      <In at="editor" x={160} y={150} w={1600} h={840}>
        <div style={{height: '100%', borderRadius: 14, background: '#1e1e1e', border: '1px solid #3c3c3c', overflow: 'hidden', position: 'relative', boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}}>
          <div style={{height: 40, background: '#2d2d2d', display: 'flex', alignItems: 'center', padding: '0 18px', fontFamily: FONT, fontSize: 18, color: '#ccc'}}>lib.rs — tutorial</div>
          <div style={{padding: '10px 0'}}>
            {lines.map(l => (
              <div key={l} style={{display: 'flex', height: 34, alignItems: 'center', fontFamily: MONO, fontSize: 21}}>
                <div style={{width: 60, textAlign: 'right', color: '#858585', paddingRight: 24}}>{l}</div>
                <div style={{whiteSpace: 'pre', color: '#d4d4d4', background: hl(l), opacity: stale && hl(l) ? 0.45 : 1}}>{LIB[l - 1]}</div>
              </div>
            ))}
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 34, background: '#007acc', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', padding: '0 20px', gap: 20, fontFamily: FONT, fontSize: 18, color: 'white'}}>
            <span style={{fontWeight: 700, background: S.on('bar') && !S.on('bar', 14) ? 'rgba(255,255,255,0.3)' : undefined, padding: '2px 8px', borderRadius: 4}}>Verus_Cov: {safety ? 'safety' : 'spec'}</span>
          </div>
          {stale ? <div style={{position: 'absolute', left: 760, top: 60, padding: '6px 14px', borderRadius: 6, background: '#3c3c3c', color: '#e0c070', fontFamily: FONT, fontSize: 18}}>edited since the report: highlights dimmed</div> : null}
        </div>
      </In>
      {S.on('hover') ? (
        <div style={{position: 'absolute', left: 620, top: 150 + 50 + 17 * 34 + 40, width: 620, padding: '12px 18px', borderRadius: 6, background: '#252526', border: '1px solid #454545', fontFamily: FONT, fontSize: 19, color: '#d4d4d4', lineHeight: 1.45, opacity: S.lin('hover', 8)}}>
          <div><b>exec_statement</b> in crate::log_value</div>
          <div>spec: <b style={{color: '#ff8080'}}>unused</b> (no_hypothesis_occurrence)</div>
          <div style={{color: '#aaa'}}>No ensures clause depends on this code.</div>
        </div>
      ) : null}
      <In at="editor" d={30} x={1300} y={230} w={440}>
        {[['red', ED_RED, 'exec code no ensures depends on; code Verus never checks'], ['orange', ED_OR, 'trusted elements'], ['grey', ED_GR, 'proof text no proof needed']].map(([n, c, t], i) => (
          <div key={i} style={{display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: 12}}>
            <div style={{width: 34, height: 22, background: c, borderRadius: 4, marginTop: 4, flexShrink: 0}} /><T s={20} w={600} c="#ccc">{t}</T>
          </div>
        ))}
        <T s={16} w={600} c="#999" style={{marginTop: 6}}>the editor's colours, not the video's</T>
      </In>
    </>
  );
};
