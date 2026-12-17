// Chapters 7 to 9: from checks to statuses; when Z3 won't play along; vacuity and trust.
import React from 'react';
import {grayscale} from '@remotion/effects/grayscale';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow, Ring, rnd} from '../kit';
import {Foot} from '../lib';
import {Fx, Illus, Src, TutCard, Switch, Pips, Lock, StatusChip, lineY, lerp, clamp01, SPEC, SAFE, SW, ST, Z3C, LABEL, LineOpt} from '../motifs';

// ---------------------------------------------------------------- S0701 Six statuses
const SIX = [
  ['necessary', 'some goal failed without it'], ['redundant', "in Z3's first proof, but not needed"], ['unused', 'outside every core'],
  ['assumed_necessary', 'undecided: errs toward needed, says why'], ['trusted', 'assume, admit, external_body spec'], ['not_verified', 'code Verus never checks'],
];
export const S0701: React.FC = () => {
  const S = useS();
  const agg = S.ease('agg', 24, 20);
  return (
    <>
      <H color={C.green}>Six statuses</H>
      {SIX.map(([st, m], i) => {
        const c = ST[st];
        return (
          <In key={st} at="grid" d={i * 62} x={100 + (i % 3) * 580} y={260 + Math.floor(i / 3) * 190} w={550} h={165} from="pop">
            <div style={{height: '100%', borderRadius: 18, background: st === 'not_verified' ? `repeating-linear-gradient(45deg, ${rgba(c, 0.2)} 0 10px, ${rgba(c, 0.06)} 10px 20px)` : rgba(c, 0.13), border: `3px solid ${c}`, padding: '18px 24px', boxSizing: 'border-box', position: 'relative'}}>
              <T s={34} w={800} mono c={c}>{st}</T>
              <T s={25} w={600} style={{marginTop: 12}}>{m}</T>
              {st === 'trusted' ? <Lock x={490} y={18} /> : null}
            </div>
          </In>
        );
      })}
      {S.on('agg') ? (
        <div style={{position: 'absolute', left: 100, top: 680, width: 1720, opacity: S.lin('agg', 10)}}>
          <T s={26} w={700} c={C.dim}>one element, three spec goals:</T>
          {['unused', 'necessary', 'unused'].map((st, i) => (
            <div key={i} style={{position: 'absolute', left: lerp(420 + i * 250, 1300, agg), top: lerp(50, 70, agg), opacity: 1 - agg * 0.85}}>
              <StatusChip st={st} s={26} />
            </div>
          ))}
          <Pips x={1320} y={70} sp={agg > 0.95 ? 'necessary' : undefined} r={18} lbl />
          {agg > 0.95 ? <T s={30} w={800} c={ST.necessary} style={{position: 'absolute', left: 1440, top: 64}}>necessary for spec</T> : null}
          <T s={24} w={600} c={C.dim} style={{position: 'absolute', left: 0, top: 150}}>per category: necessary if any goal of that category needed it</T>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0702 How far to trust each answer
const GATES = ['initial check unsat', 'confirmation unsat', 'no unattributed hypothesis'];
export const S0702: React.FC = () => {
  const S = useS();
  const pull = S.ease('pull', 24, 10);
  const walk = S.ease('pass', 50);
  const walk2 = S.ease('fail', 40);
  const GX = [560, 920, 1280], PY = 760;
  return (
    <>
      <H color={C.slate}>How far to trust each answer</H>
      <In at="pull" x={120} y={280} w={240} h={60}>
        <div style={{height: '100%', borderRadius: 10, background: rgba(ST.unused, 0.2), border: `3px solid ${ST.unused}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={28} w={800} mono c={ST.unused}>unused</T></div>
      </In>
      <Svg>{S.on('pull') ? <path d={`M 360 310 C 450 310, ${lerp(500, 560, pull)} 330, ${lerp(520, 640, pull)} 330`} stroke={C.dim} strokeWidth={3} fill="none" /> : null}</Svg>
      {S.on('pull') ? (
        <div style={{position: 'absolute', left: lerp(520, 640, pull), top: 270, width: 1160, opacity: Math.min(1, pull * 2), borderRadius: 14, background: '#070b16', border: `2px solid ${rgba(C.slate, 0.45)}`, padding: '14px 22px', fontFamily: MONO, fontSize: 22, color: '#cfe8d6', lineHeight: 1.45}}>
          <div style={{color: C.dim}}>check record: check:confirmation:lib::square/Function-Def/0/3</div>
          <div>enabled labels: lines 13, 24, 27   <span style={{color: C.dim}}>(line 26 switched off)</span></div>
          <div>result: <span style={{color: C.green, fontWeight: 700}}>unsat</span>   limit: 73,155   used: 24,376</div>
        </div>
      ) : null}
      {GATES.map((g, i) => {
        const shut = i === 1 && S.on('fail', 10);
        return (
          <In key={i} at="gates" d={i * 10} x={GX[i] - 140} y={PY - 150} w={280} h={260} from="up">
            <div style={{position: 'absolute', left: 120, top: 70, width: 40, height: 180, borderRadius: 8, border: `3px solid ${shut ? C.red : C.green}`, background: shut ? rgba(C.red, 0.4) : 'transparent'}} />
            <T s={22} w={700} center c={shut ? C.red : C.green}>{g}</T>
          </In>
        );
      })}
      <Svg>
        {S.on('gates') ? <line x1={200} y1={PY + 40} x2={1760} y2={PY + 40} stroke={rgba(C.slate, 0.5)} strokeWidth={4} strokeDasharray="10 10" /> : null}
        {S.on('fail') ? <path d={`M 940 ${PY + 40} C 980 ${PY + 40}, 1000 ${PY + 140}, 1100 ${PY + 150} L 1500 ${PY + 150}`} stroke={C.amber} strokeWidth={4} fill="none" opacity={S.lin('fail', 10)} /> : null}
      </Svg>
      {S.on('pass') ? <div style={{position: 'absolute', left: lerp(180, 1520, walk), top: PY + 14, transform: 'translateX(-50%)', opacity: S.on('fail') ? 0.4 : 1}}><StatusChip st="unused" s={22} /></div> : null}
      {S.on('pass', 50) ? <T s={26} w={800} c={C.green} style={{position: 'absolute', left: 1600, top: PY + 20, opacity: S.on('fail') ? 0.4 : 1}}>it stands</T> : null}
      {S.on('fail') ? (() => {
        const x = walk2 < 0.5 ? lerp(180, 900, walk2 * 2) : lerp(1050, 1500, (walk2 - 0.5) * 2);
        const y = walk2 < 0.5 ? PY + 14 : PY + 124;
        return <div style={{position: 'absolute', left: x, top: y, transform: 'translateX(-50%)'}}><StatusChip st={walk2 < 0.5 ? 'unused' : 'assumed_necessary'} s={22} /></div>;
      })() : null}
      <In at="fail" d={44} x={120} y={980} w={1700}><T s={26} w={600} c={C.dim} center>necessary, on the other hand, over-approximates: another element might have done the same job</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0703 Coverage as a number (pause)
export const S0703: React.FC = () => {
  const S = useS();
  const up = S.ease('ans', 24);
  const B = 46; // brick width
  const X = 230, YD = 560, YN = 380;
  return (
    <>
      <H color={SPEC} sub="(necessary + assumed) ÷ (necessary + assumed + redundant + unused)">Coverage as a number</H>
      {S.on('frac') ? <div style={{position: 'absolute', left: X - 20, top: YD - 40, width: 29 * B + 40, height: 6, borderRadius: 3, background: C.text, opacity: S.lin('frac', 10)}} /> : null}
      {Array.from({length: 29}, (_, i) => {
        const g = i < 17;
        const show = S.on('frac', 8 + i);
        if (!show) return null;
        return <div key={i} style={{position: 'absolute', left: X + i * B, top: YD, width: B - 6, height: 70, borderRadius: 8, background: g ? ST.necessary : ST.unused}} />;
      })}
      {Array.from({length: 17}, (_, i) => up > 0 ? (
        <div key={'n' + i} style={{position: 'absolute', left: X + i * B, top: lerp(YD, YN, up), width: B - 6, height: 70, borderRadius: 8, background: ST.necessary, opacity: up}} />
      ) : null)}
      {S.on('frac', 40) ? (
        <div style={{position: 'absolute', left: X + 29 * B + 120, top: YD - 20, opacity: S.lin('frac', 12, 40)}}>
          <T s={20} w={700} c={C.dim}>outside the bar</T>
          <div style={{display: 'flex', gap: 8, marginTop: 8}}>
            {[ST.trusted, ST.trusted].map((c, i) => <div key={i} style={{width: 40, height: 70, borderRadius: 8, background: c}} />)}
            <div style={{width: 40, height: 70, borderRadius: 8, background: `repeating-linear-gradient(45deg, ${rgba(C.red, 0.8)} 0 6px, ${rgba(C.red, 0.3)} 6px 12px)`}} />
          </div>
        </div>
      ) : null}
      <In at="ask" x={X} y={690} w={1300}><T s={28} w={600} c={C.dim}>spec: necessary 17 · redundant 0 · assumed 0 · unused 12 · trusted 2 · not verified 1</T></In>
      <Ring x={1700} y={330} r={64} />
      {S.on('ans', 20) ? <T s={64} w={800} mono style={{position: 'absolute', left: X + 17 * B + 40, top: YN - 6}}>17 / 29 = {(58.62 * S.ease('ans', 20, 20)).toFixed(2)}%</T> : null}
      {S.on('band') ? (
        <div style={{position: 'absolute', left: X, top: 800, width: 1460, opacity: S.lin('band', 12)}}>
          <T s={24} w={700} c={SAFE}>safety: elements of seven real crates that appear in no safety query</T>
          <div style={{position: 'relative', marginTop: 12, height: 34, borderRadius: 8, background: '#1a2140'}}>
            <div style={{position: 'absolute', left: '29%', width: `${22 * S.ease('band', 20, 10)}%`, height: '100%', borderRadius: 8, background: rgba(SAFE, 0.75)}} />
            {[0, 29, 51, 100].map(v => <T key={v} s={20} w={700} mono c={C.dim} style={{position: 'absolute', left: `${v}%`, top: 40, transform: 'translateX(-50%)'}}>{v}%</T>)}
          </div>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0801 The labels change the query
export const S0801: React.FC = () => {
  const S = useS();
  const N = 14;
  const red = [4, 9];
  const COLS = 86, ROWS = 40, GAP = 13;
  const amber = new Set([Math.floor(rnd('a1') * 3436), Math.floor(rnd('a2') * 3436), Math.floor(rnd('a3') * 3436)]);
  return (
    <>
      <H color={C.amber} sub="a large crate: two goals the release proves failed once the labels were in">The labels change the query</H>
      {[{t: 'with labels', y: 300, red: true}, {t: 'without labels', y: 400}].map((ln, j) => (
        <In key={j} at={j ? 'ref' : 'lanes'} x={100} y={ln.y} w={1720} h={74}>
          <div style={{display: 'flex', alignItems: 'center', gap: 12, height: '100%'}}>
            <T s={24} w={800} c={C.dim} style={{width: 220}}>{ln.t}</T>
            {Array.from({length: N}, (_, i) => <div key={i} style={{width: 72, height: 50, borderRadius: 10, background: ln.red && red.includes(i) ? C.red : rgba(C.green, 0.75)}} />)}
            {j ? <div style={{marginLeft: 26, display: 'flex', alignItems: 'center', gap: 10}}>
              <svg width={40} height={60}><line x1={6} y1={58} x2={6} y2={4} stroke={C.text} strokeWidth={4} /><path d="M6 4 L36 12 L6 22 Z" fill={C.gold} /></svg>
              <T s={24} w={800} c={C.gold}>this run decides</T>
            </div> : null}
          </div>
        </In>
      ))}
      <Illus x={1660} y={250} t="lanes: illustration" />
      {S.on('dots') ? (
        <div style={{position: 'absolute', left: 120, top: 520}}>
          <Svg style={{left: 0, top: 0}}>
            {Array.from({length: 3436}, (_, i) => {
              const x = (i % COLS) * GAP, y = Math.floor(i / COLS) * GAP;
              const show = S.on('dots', Math.floor(i / 120));
              if (!show) return null;
              const a = amber.has(i);
              return <circle key={i} cx={x} cy={y} r={a ? 9 : 4} fill={a && S.on('dots', 50) ? C.amber : rgba(C.green, 0.55)} />;
            })}
          </Svg>
          <div style={{position: 'absolute', left: COLS * GAP + 40, top: 120, width: 520}}>
            <T s={30} w={800}>3,436 goals</T>
            <T s={26} w={700} c={C.amber} style={{marginTop: 10, opacity: S.lin('dots', 12, 50)}}>3 come out assumed necessary</T>
            <T s={22} w={600} c={C.dim} style={{marginTop: 10}}>a 20,000-line kernel crate</T>
          </div>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0802 When the core won't confirm
const GSTEPS: [number, number, number][] = [[0, 1, 1], [1, 2, 1], [3, 4, 0], [3, 2, 1], [5, 4, 1], [9, 8, 0], [9, 4, 1], [13, 8, 1], [21, 8, 0], [21, 4, 0], [21, 2, 1], [23, 4, 1]];
export const S0802: React.FC = () => {
  const S = useS();
  const X0 = 130, DX = 52, Y = 330, STEP = 20;
  const done = GSTEPS.filter((_, k) => S.on('groups', 60 + k * STEP)).length;
  const offSet = new Set<number>();
  GSTEPS.slice(0, done).forEach(([a, n, ok]) => { if (ok) for (let i = a; i < a + n; i++) offSet.add(i); });
  const cur = done > 0 ? GSTEPS[done - 1] : null;
  const strip = S.ease('strip', 40);
  const SC = 0.95; // px per second
  return (
    <>
      <H color={C.amber} sub="the pass starts from every switch, after all other goals">When the core won't confirm</H>
      <Illus x={1600} y={250} />
      {Array.from({length: 32}, (_, i) => (
        <In key={i} at="groups" d={Math.floor(i / 4)} x={X0 + i * DX} y={Y} w={50} h={40} from="fade">
          <Switch x={0} y={0} on={offSet.has(i) ? 0 : 1} s={0.9} mark={offSet.has(i) ? ST.redundant : undefined} />
        </In>
      ))}
      {cur ? <div style={{position: 'absolute', left: X0 + cur[0] * DX - 8, top: Y - 14, width: cur[1] * DX + 4, height: 54, borderRadius: 12, border: `3px solid ${cur[2] ? C.green : C.red}`}} /> : null}
      {S.on('groups') ? <div style={{position: 'absolute', left: X0 + 27 * DX - 8, top: Y + 52, width: 5 * DX, borderTop: `3px solid ${C.text}`, paddingTop: 6}}><T s={20} w={700} c={C.dim} center>Z3's unconfirmed core</T></div> : null}
      {S.on('groups') ? <T s={26} w={700} style={{position: 'absolute', left: X0, top: Y + 70}}>group of {cur ? cur[1] : 1}: {cur ? (cur[2] ? 'still proves, so the group stays off, next doubles' : 'fails, so it stays on, next halves') : ''}</T> : null}
      {S.on('groups') ? <T s={26} w={700} c={C.dim} style={{position: 'absolute', left: X0, top: Y + 110}}>checks: {done}</T> : null}
      {S.on('strip') ? (
        <div style={{position: 'absolute', left: 130, top: 600, opacity: S.lin('strip', 10)}}>
          <T s={24} w={700} c={C.dim}>the kernel crate, its worst such goal</T>
          {[{t: 'before groups', s: 1290, n: 146, c: C.red}, {t: 'with groups', s: lerp(1290, 652, strip), n: Math.round(lerp(146, 74, strip)), c: C.green}].map((r, i) => (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 18}}>
              <T s={24} w={700} style={{width: 200}}>{r.t}</T>
              <div style={{width: r.s * SC, height: 40, borderRadius: 8, background: rgba(r.c, 0.7)}} />
              <T s={26} w={800} mono>{Math.round(r.s).toLocaleString('en-US')} s · {r.n} checks</T>
            </div>
          ))}
        </div>
      ) : null}
      <Foot at="whole" y={900} s={34} c={C.text}>whole run: 31 min → about 19</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0901 Preconditions that can't hold
export const S0901: React.FC = () => {
  const S = useS();
  const sl = S.ease('slide', 26);
  const X = 260, W = 1400, min = 0, max = 10;
  const sx = (v: number) => X + ((v - min) / (max - min)) * W;
  const R: React.FC<{y: number; a: number; b: number; t: string; c: string}> = ({y, a, b, t, c}) => (
    <>
      <div style={{position: 'absolute', left: X, top: y, width: W, height: 6, background: C.line, borderRadius: 3}} />
      <div style={{position: 'absolute', left: sx(a), top: y - 22, width: sx(b) - sx(a), height: 50, background: rgba(c, 0.55), borderRadius: 8}} />
      <T s={30} w={800} mono c={c} style={{position: 'absolute', left: X - 220, top: y - 22}}>{t}</T>
    </>
  );
  return (
    <>
      <H color={C.amber}>Preconditions that can't hold</H>
      <In at="rulers" x={0} y={0} w={1920} h={1080} from="fade">
        <R y={lerp(360, 440, sl)} a={5} b={10} t="x > 5" c={C.blue} />
        <R y={lerp(600, 520, sl)} a={0} b={3} t="x < 3" c={C.teal} />
        {[0, 3, 5, 10].map(v => <T key={v} s={22} w={700} mono c={C.dim} style={{position: 'absolute', left: sx(v) - 8, top: 650}}>{v}</T>)}
      </In>
      {sl > 0.95 ? <div style={{position: 'absolute', left: sx(3), top: 430, width: sx(5) - sx(3), height: 120, border: `3px dashed ${C.red}`, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={22} w={800} c={C.red}>empty</T></div> : null}
      {S.on('banner') ? (
        <div style={{position: 'absolute', left: 260, top: 740, opacity: S.lin('banner', 12)}}>
          <svg width={420} height={130}>
            <rect x={30} y={30} width={360} height={22} rx={6} fill={C.amber} />
            <line x1={70} y1={52} x2={70} y2={100} stroke={C.amber} strokeWidth={6} strokeDasharray="6 8" />
            <line x1={350} y1={52} x2={350} y2={100} stroke={C.amber} strokeWidth={6} strokeDasharray="6 8" />
            <text x={150} y={22} fill={C.text} fontFamily={MONO} fontSize={26} fontWeight={700}>ensures false</text>
          </svg>
        </div>
      ) : null}
      <In at="banner" d={16} x={760} y={770} w={1060} h={110}>
        <div style={{height: '100%', borderRadius: 14, background: rgba(C.amber, 0.14), border: `3px solid ${C.amber}`, padding: '14px 24px', boxSizing: 'border-box'}}>
          <T s={30} w={800} mono c={C.amber}>unsatisfiable_preconditions</T>
          <T s={22} w={600} c={C.dim}>crate::impossible · requires x &gt; 5 and x &lt; 3 (lines 70, 71)</T>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0902 Postconditions that ignore the body
const Tiers: React.FC<{x: number; y: number; name: string; at: string; body: string; detail: string; toBg?: boolean}> = ({x, y, name, at, body, detail, toBg}) => {
  const S = useS();
  const p = S.ease(at, 24, 10);
  return (
    <In at={at} x={x} y={y} w={760} h={520}>
      <T s={28} w={800} mono>{name}</T>
      {[{t: 'requires', yy: 60, c: C.teal}, {t: body, yy: 170, c: C.slate, body: true}, {t: 'ensures', yy: 300, c: C.green}].map((r, i) => (
        <div key={i} style={{position: 'absolute', left: 0, top: r.yy, width: 480, height: r.body ? 110 : 80, borderRadius: 14, border: `2.5px solid ${r.c}`, background: rgba(r.c, 0.1), display: 'flex', alignItems: 'center', padding: '0 20px', boxSizing: 'border-box', opacity: r.body ? 1 - 0.6 * p : 1, outline: r.body && p > 0.9 ? `3px dashed ${C.dim}` : undefined, outlineOffset: 6}}>
          <T s={26} w={700} mono>{r.t}</T>
        </div>
      ))}
      {toBg ? <div style={{position: 'absolute', left: 560, top: 60, width: 190, height: 330, borderRadius: 14, border: `2px solid ${rgba(C.slate, 0.6)}`, background: rgba(C.slate, 0.08), display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}><T s={22} w={700} c={C.slate}>background facts</T></div> : null}
      <svg width={760} height={520} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        {p > 0 ? (toBg
          ? <path d={`M 480 340 C ${480 + 80 * p} 340, ${520} 260, ${480 + 80 * p} 230`} stroke={C.green} strokeWidth={4} fill="none" />
          : <path d={`M 480 330 C 600 330, 600 ${330 - 230 * p}, 480 ${330 - 230 * p}`} stroke={C.green} strokeWidth={4} fill="none" />) : null}
      </svg>
      {p > 0.9 ? <T s={24} w={800} mono c={C.amber} style={{position: 'absolute', left: 0, top: 410}}>{detail}</T> : null}
      {p > 0.9 ? <T s={20} w={600} c={C.dim} style={{position: 'absolute', left: 0, top: 446}}>the body is not touched</T> : null}
    </In>
  );
};
export const S0902: React.FC = () => {
  const S = useS();
  return (
    <>
      <H color={C.amber} sub="the final core of a postcondition">Postconditions that ignore the body</H>
      <Tiers x={120} y={290} name="a function" at="wires" body="body" detail="requires_only" />
      <Tiers x={1000} y={290} name="another function" at="prelude" body="body" detail="prelude_only" toBg />
      <In at="tags" x={120} y={830} w={1700}>
        <div style={{display: 'flex', gap: 24}}>
          <div style={{padding: '10px 20px', borderRadius: 12, border: `2px solid ${C.green}`, background: rgba(C.green, 0.1)}}><T s={26} w={700}>a lemma: <span style={{color: C.green}}>expected ✓</span></T></div>
          <div style={{padding: '10px 20px', borderRadius: 12, border: `2px solid ${C.amber}`, background: rgba(C.amber, 0.1)}}><T s={26} w={700}>an exec function: <span style={{color: C.amber}}>worth a look</span></T></div>
          <div style={{padding: '10px 20px', borderRadius: 12, border: `2px solid ${C.slate}`, background: rgba(C.slate, 0.08)}}><T s={26} w={700}>by (bit_vector): <span style={{color: C.slate}}>exempt</span></T></div>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0903 next (pause)
export const S0903: React.FC = () => {
  const S = useS();
  const s = 30, X = 120, Y = 280;
  const lift = S.ease('lift', 20) * (1 - S.ease('back', 20));
  const o: Record<number, LineOpt> = {};
  o[65] = {o: 1 - lift * 0.9};
  if (S.on('back', 20)) { o[65] = {pips: ['unused', 'unused']}; o[61] = {pips: ['necessary', 'necessary']}; }
  return (
    <>
      <H color={C.amber}>next</H>
      <TutCard x={X} y={Y} w={900} a={59} b={66} s={s} opts={o} />
      {lift > 0.02 ? <div style={{position: 'absolute', left: X + 1000 - 0 * lift, top: lineY(Y, 59, 65, s) - 30 - 120 * lift, opacity: lift, padding: '8px 22px', borderRadius: 12, border: `3px dashed ${C.slate}`, fontFamily: MONO, fontSize: 36, fontWeight: 700}}>x + 1</div> : null}
      {S.on('lift', 10) && !S.on('back', 10) ? <T s={30} w={800} c={C.green} style={{position: 'absolute', left: X + 700, top: lineY(Y, 59, 63, s) - 20}}>proved ✓</T> : null}
      <In at="ask" x={X} y={720} w={900}><T s={30} w={700}>What does the tool say about this ensures?</T></In>
      <Ring x={1600} y={760} r={64} />
      <In at="lift" d={20} x={1080} y={320} w={760} h={120}>
        <div style={{height: '100%', borderRadius: 14, background: rgba(C.amber, 0.14), border: `3px solid ${C.amber}`, padding: '14px 24px', boxSizing: 'border-box'}}>
          <T s={26} w={800} mono c={C.amber}>body_independent_postcondition</T>
          <T s={24} w={700} mono c={C.dim}>detail: requires_only</T>
        </div>
      </In>
      <In at="back" d={24} x={1080} y={480} w={760}>
        <T s={26} w={600}>body <span style={{fontFamily: MONO}}>x + 1</span>: unused for spec (and for safety)</T>
        <T s={26} w={600} style={{marginTop: 10}}><span style={{fontFamily: MONO}}>requires x &lt; 5</span>: <span style={{color: ST.necessary}}>still necessary for safety</span>, against the overflow in <span style={{fontFamily: MONO}}>x + 1</span> (and for the spec)</T>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0904 What is taken on faith
export const S0904: React.FC = () => {
  const S = useS();
  const g = S.ease('grey', 24, 10);
  const s = 22;
  const CLS = [{t: 'verified', f: 'square, clamp, …', c: C.green}, {t: 'external_body', f: 'read_sensor', c: ST.trusted}, {t: 'external', f: '(none here)', c: C.red}, {t: 'contains_assume', f: 'increment_unchecked', c: ST.trusted}];
  const Y2 = 560;
  return (
    <>
      <H color={ST.trusted} sub="classes from syntax alone">What is taken on faith</H>
      {CLS.map((c, i) => (
        <In key={i} at="classes" d={i * 8} x={120 + i * 430} y={270} w={400} h={92} from="down">
          <div style={{height: '100%', borderRadius: 14, border: `2.5px solid ${c.c}`, background: rgba(c.c, 0.1), display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 20px', boxSizing: 'border-box'}}>
            <T s={26} w={800} mono c={c.c}>{c.t}</T><T s={20} w={600} c={C.dim} mono>{c.f}</T>
          </div>
        </In>
      ))}
      <In at="grey" x={120} y={420} w={860}>
        <Fx w={860} h={330} effects={[grayscale({amount: g})]}>
          <div style={{position: 'absolute', inset: 0, color: C.text}}>
            <TutCard x={0} y={0} w={858} a={85} b={91} s={s} />
          </div>
        </Fx>
        <div style={{position: 'absolute', left: 0, top: 0}}><Lock x={600} y={lineY(0, 85, 88, s) - 18} o={S.lin('grey', 12, 20)} /></div>
        <T s={22} w={700} c={ST.trusted} style={{position: 'absolute', left: 640, top: lineY(0, 85, 88, s) - 14, opacity: S.lin('grey', 12, 20)}}>trusted</T>
        <T s={22} w={700} c={C.red} style={{position: 'absolute', left: 640, top: lineY(0, 85, 90, s) - 14, opacity: S.lin('grey', 12, 30)}}>not verified</T>
      </In>
      <In at="lock" x={1040} y={420} w={800}>
        <TutCard x={0} y={0} w={780} a={77} b={83} s={s} opts={{81: {tag: '', c: ST.trusted}}} />
        <div style={{position: 'absolute', left: 0, top: 0}}><Lock x={440} y={lineY(0, 77, 81, s) - 18} /></div>
        <svg width={800} height={400} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <path d={`M 480 ${lineY(0, 77, 81, s)} C 600 ${lineY(0, 77, 81, s)}, 600 ${lineY(0, 77, 82, s)}, 330 ${lineY(0, 77, 82, s)}`} fill="none" stroke={ST.trusted} strokeWidth={3} strokeDasharray="7 7" opacity={S.lin('lock', 12, 14)} />
        </svg>
        <T s={24} w={700} c={ST.trusted} style={{position: 'absolute', left: 0, top: 340, opacity: S.lin('lock', 12, 24)}}>1 goal relies on it: the overflow check of x + 1</T>
      </In>
    </>
  );
};
