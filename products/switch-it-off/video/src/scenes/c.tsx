// Chapters 5 and 6: switches in the query; three checks per goal.
import React from 'react';
import {bevelAlpha} from '@remotion/effects/bevel-alpha';
import {colorKey} from '@remotion/effects/color-key';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow} from '../kit';
import {Foot} from '../lib';
import {Fx, Illus, Src, TutCard, Switch, Z3Box, Lock, lineY, paintV, lerp, clamp01, SPEC, SW, ST, Z3C} from '../motifs';
import {LIB} from '../data';

// ---------------------------------------------------------------- S0501 One switch per element
const SQ_EL = [19, 21, 24, 26, 27];
export const S0501: React.FC = () => {
  const S = useS();
  const s = 24, X = 90, Y = 250;
  const rise = (i: number) => S.ease('rise', 16, i * 6);
  const flipB = S.on('series', 40) ? 1 - S.ease('series', 10, 40) : 1;
  const back = S.on('equal') ? 1 : flipB;
  return (
    <>
      <TutCard x={X} y={Y} w={820} a={17} b={28} s={s} gutter />
      <Fx w={1920} h={1080} effects={[bevelAlpha({edgeThickness: 7, lightIntensity: 0.75, lightAngle: -50})]}>
        {SQ_EL.map((l, i) => rise(i) > 0 ? (
          <div key={l} style={{position: 'absolute', left: 0, top: 0, transform: `translateY(${(1 - rise(i)) * 18}px)`, opacity: rise(i)}}>
            <Switch x={X + 76} y={lineY(Y, 17, l, s) - 14} on={1} />
          </div>
        ) : null)}
      </Fx>
      <In at="rise" d={30} x={X} y={Y + 500} w={820}><T s={26} w={700} c={SW}>one switch per element: a fresh true-or-false label</T></In>
      <In at="guard" x={1040} y={260} w={800} h={170}>
        <div style={{height: '100%', borderRadius: 18, background: rgba(C.panel2, 0.95), border: `2px solid ${rgba(C.line, 0.9)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18}}>
          <span style={{fontFamily: MONO, fontSize: 52, fontWeight: 700, color: SW, opacity: S.lin('guard', 12, 16), transform: `translateX(${(1 - S.ease('guard', 16, 16)) * -60}px)`}}>(=&gt; L</span>
          <span style={{fontFamily: MONO, fontSize: 52, fontWeight: 700, transform: `translateX(${(1 - S.ease('guard', 16, 16)) * -90}px)`}}>h</span>
          <span style={{fontFamily: MONO, fontSize: 52, fontWeight: 700, color: SW, opacity: S.lin('guard', 12, 16)}}>)</span>
        </div>
      </In>
      <In at="guard" d={30} x={1040} y={445} w={800}><T s={26} w={600} c={C.dim}>on: h holds. off: h says nothing.</T></In>
      {S.on('series') ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('series', 12)}}>
          <Svg>
            <line x1={1060} y1={640} x2={1230} y2={640} stroke={SW} strokeWidth={6} />
            <line x1={1330} y1={640} x2={1470} y2={640} stroke={back > 0.5 ? SW : '#3a4470'} strokeWidth={6} />
            <line x1={1570} y1={640} x2={1640} y2={640} stroke={back > 0.5 ? SW : '#3a4470'} strokeWidth={6} />
          </Svg>
          <Switch x={1240} y={624} on={1} s={1.6} />
          <Switch x={1480} y={624} on={back} s={1.6} />
          <div style={{position: 'absolute', left: 1650, top: 600, padding: '14px 20px', borderRadius: 12, border: `3px solid ${back > 0.5 ? SW : '#3a4470'}`, fontFamily: MONO, fontSize: 34, fontWeight: 700, color: back > 0.5 ? C.text : C.dim}}>h</div>
          <T s={24} w={600} c={C.dim} style={{position: 'absolute', left: 1060, top: 700, width: 760}}>an assumption from two elements: off with either switch</T>
        </div>
      ) : null}
      <In at="equal" d={10} x={1040} y={820} w={800}><T s={34} w={800} c={C.green}>all on ≡ Verus's own query</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0502 What has no switch
const STRIPS = [
  {t: 'v < 10', g: 1}, {t: 'u32: 0 ≤ v < 2³²', g: 0}, {t: 'v * v < 100', g: 1}, {t: 'library: definitions of +, *', g: 0},
  {t: 'r == v * v', g: 1}, {t: 'type invariants', g: 0}, {t: 'assume(false)', g: 2},
];
export const S0502: React.FC = () => {
  const S = useS();
  const off = S.on('key', -12) ? 1 - S.ease('key', 10, -12) : 1;
  const kp = S.ease('key', 20);
  const gone = S.on('assume');
  const X = 120, Y = 270, Wd = 760, DY = 78;
  return (
    <>
      <H color={C.slate}>What has no switch</H>
      <Fx w={1920} h={1080} effects={gone || !S.on('key') ? [] : [colorKey({keyColor: SW, similarity: 0.3 * kp, smoothness: 0.05, spillSuppression: 0})]}>
        {STRIPS.map((st, i) => {
          if (st.g === 2 || (st.g === 1 && gone)) return null;
          if (!S.on('stack', i * 4)) return null;
          return <div key={i} style={{position: 'absolute', left: X, top: Y + i * DY, width: Wd, height: 62, borderRadius: 10, background: st.g ? SW : '#e9edf8', display: 'flex', alignItems: 'center', padding: '0 22px', boxSizing: 'border-box', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: st.g ? SW : C.bg}}><span style={{color: st.g ? '#1b1405' : C.bg}}>{st.t}</span></div>;
        })}
      </Fx>
      {STRIPS.map((st, i) => st.g === 1 && S.on('stack', i * 4) && !(S.on('key', 8)) ? <Switch key={i} x={X + Wd + 24} y={Y + i * DY + 17} on={off} /> : null)}
      <In at="key" d={20} x={X + Wd + 40} y={Y + 80} w={760}><T s={30} w={700}>every switch off: the background is still there</T></In>
      {S.on('assume') ? (
        <div style={{position: 'absolute', left: X, top: Y + 6 * DY, width: Wd, height: 62, borderRadius: 10, background: S.on('assume', 18) ? SW : rgba(C.red, 0.25), border: `2px solid ${C.red}`, display: 'flex', alignItems: 'center', padding: '0 22px', boxSizing: 'border-box', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: S.on('assume', 18) ? '#1b1405' : C.text, opacity: S.lin('assume', 10)}}>
          {S.on('assume', 18) ? '(not L)' : 'assume(false)'}
          {S.on('assume', 18) ? <Switch x={Wd + 24} y={17} on={1} /> : null}
        </div>
      ) : null}
      <In at="assume" d={26} x={X + Wd + 120} y={Y + 6 * DY + 12} w={560}><T s={24} w={600} c={C.dim}>a user's assume(false) gets a switch too</T></In>
      <In at="unattr" x={1060} y={500} w={720} h={74} from="right">
        <div style={{height: '100%', borderRadius: 10, background: rgba(C.slate, 0.25), border: `2px dashed ${C.slate}`, display: 'flex', alignItems: 'center', gap: 16, padding: '0 22px', boxSizing: 'border-box'}}>
          <T s={36} w={800} c={C.amber}>?</T><T s={26} w={700}>an unattributed hypothesis: no source, no wire</T>
        </div>
      </In>
      <In at="unattr" d={20} x={1060} y={610} w={720} h={90}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <div style={{position: 'relative', width: 40, height: 46}}><Lock x={0} y={0} s={1.3} c={C.amber} /></div>
          <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.dim, textDecoration: 'line-through'}}>not needed</span>
          <T s={24} w={600} c={C.dim}>cannot be claimed for its goal</T>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0503 A patched Verus
const STATIONS = [{k: 's1', t: 'lower statements', sub: 'wrap with owners’ labels'}, {k: 's2', t: 'make SMT', sub: 'add the guard, sort'}, {k: 's3', t: 'run the verifier', sub: 'write side files'}];
export const S0503: React.FC = () => {
  const S = useS();
  const XS = [180, 780, 1380], W = 360, LY = 600;
  const pos = S.on('s3') ? lerp(XS[1] + W / 2, XS[2] + W / 2, S.ease('s3', 20)) : S.on('s2') ? lerp(XS[0] + W / 2, XS[1] + W / 2, S.ease('s2', 20)) : S.on('s1') ? lerp(80, XS[0] + W / 2, S.ease('s1', 20)) : 80;
  const offP = S.ease('off', 30);
  return (
    <>
      <H color={C.slate} sub="Verus doesn't record where an assumption came from">A patched Verus</H>
      {STATIONS.map((st, i) => (
        <In key={i} at="stations" d={i * 6} x={XS[i]} y={330} w={W} h={150}>
          <div style={{height: '100%', borderRadius: 18, background: rgba(C.panel2, 0.95), border: `2.5px solid ${S.on(st.k) ? C.text : rgba(C.slate, 0.5)}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
            <T s={30} w={800}>{st.t}</T><T s={22} w={600} c={C.dim}>{st.sub}</T>
          </div>
        </In>
      ))}
      <Svg><line x1={80} y1={LY} x2={1840} y2={LY} stroke={rgba(C.slate, 0.4)} strokeWidth={4} strokeDasharray="10 10" opacity={S.lin('stations', 12)} /></Svg>
      {S.on('s1') && !S.on('off') ? (
        <div style={{position: 'absolute', left: pos - 120, top: LY - 34, width: 240, height: 68, borderRadius: 12, background: '#e9edf8', border: S.on('s2', 18) ? `5px solid ${SW}` : 'none', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 24, color: C.bg}}>
          {S.on('s2', 18) ? '(=> L h)' : 'statement'}
          {S.on('s1', 18) ? <div style={{position: 'absolute', top: -22, right: -12, background: SW, color: '#1b1405', fontFamily: MONO, fontSize: 18, fontWeight: 800, borderRadius: 8, padding: '1px 8px'}}>L19</div> : null}
        </div>
      ) : null}
      {['background', 'control flow', 'hypothesis', 'uncertain'].map((b, i) => (
        <In key={b} at="s2" d={20 + i * 4} out="off" x={XS[1] - 70 + i * 128} y={690} w={118} h={60}>
          <div style={{height: '100%', borderRadius: '0 0 12px 12px', border: `2px solid ${i === 2 ? SW : rgba(C.slate, 0.6)}`, borderTop: 'none', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 6, boxSizing: 'border-box'}}><T s={16} w={700} c={i === 2 ? SW : C.dim}>{b}</T></div>
        </In>
      ))}
      {['elements.json', 'queries-….json'].map((f, i) => (
        <In key={f} at="s3" d={22 + i * 6} out="off" x={XS[2] + 20 + i * 180} y={690} w={160} h={100}>
          <div style={{height: '100%', borderRadius: 10, background: rgba(C.blue, 0.12), border: `2px solid ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={18} w={700} mono>{f}</T></div>
        </In>
      ))}
      {S.on('off') ? (
        <div style={{position: 'absolute', left: 180, top: 0, opacity: S.lin('off', 10)}}>
          {['patched, recording off', 'release'].map((t, i) => (
            <div key={i} style={{position: 'absolute', left: 0, top: lerp(660 + i * 120, 700, offP), width: 1560, height: 70, borderRadius: 10, background: i ? rgba(C.blue, 0.25) : rgba(C.green, 0.25), border: `2px solid ${i ? C.blue : C.green}`, display: 'flex', alignItems: 'center', padding: '0 18px', boxSizing: 'border-box', fontFamily: MONO, fontSize: 20, color: C.text, whiteSpace: 'nowrap', overflow: 'hidden', mixBlendMode: 'screen'}}>
              {offP < 0.9 ? <><b style={{fontFamily: FONT, marginRight: 16}}>{t}:</b>(declare-const v Int) (assert (=&gt; (req%square v) (&lt; v 10))) (assert (not (&lt; r 100))) …</> : null}
            </div>
          ))}
          {offP > 0.9 ? <T s={34} w={800} c={C.green} style={{position: 'absolute', left: 0, top: 800, width: 1560, textAlign: 'center'}}>0 bytes differ</T> : null}
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0504 Switched off is not deleted
export const S0504: React.FC = () => {
  const S = useS();
  const hookL = S.ease('hook', 24), hookR = S.ease('del', 24);
  const scroll = S.ease('ledger', 70);
  const Side: React.FC<{x: number; t: string; del?: boolean; p: number}> = ({x, t, del, p}) => (
    <In at="split" x={x} y={250} w={800} h={470}>
      <div style={{height: '100%', borderRadius: 20, background: rgba(C.panel2, 0.9), border: `2px solid ${rgba(C.line, 0.9)}`, padding: 24, boxSizing: 'border-box', position: 'relative'}}>
        <T s={30} w={800} c={del ? C.red : SW}>{t}</T>
        <div style={{marginTop: 20, fontFamily: MONO, fontSize: 34, fontWeight: 700, height: 50, opacity: del ? 0.15 : 0.45, textDecoration: del ? 'line-through' : undefined}}>assert(f(x));</div>
        <div style={{marginTop: 26, borderRadius: 12, background: '#0d1328', border: `2px solid ${rgba(C.slate, 0.35)}`, padding: '14px 20px', fontFamily: MONO, fontSize: 26}}>
          <div style={{color: C.dim}}>query: …</div>
          <div style={{color: del ? rgba(C.dim, 0.2) : C.text, fontWeight: 800}}>{del ? '      ' : 'f(x)'} <span style={{color: C.dim, fontWeight: 400}}>{del ? '' : '← still a term in the query'}</span></div>
          <div style={{color: '#c9a7ff', marginTop: 6}}>forall y. f(y) ⇒ g(y)</div>
        </div>
        <svg width={760} height={120} style={{position: 'absolute', left: 20, top: 330}}>
          <path d={`M 80 10 Q ${80 + 300 * p} 120 ${del ? 80 + 520 * p : 80 + 260 * p} ${del ? 30 + 40 * p : 20 + 10 * p}`} fill="none" stroke="#c9a7ff" strokeWidth={5} />
          <text x={60} y={110} fill="#c9a7ff" fontFamily={FONT} fontSize={20} fontWeight={700}>trigger</text>
        </svg>
        {p > 0.95 ? <T s={30} w={800} c={del ? C.red : C.green} style={{position: 'absolute', right: 28, bottom: 24}}>{del ? 'goal fails ✗' : 'goal proved ✓'}</T> : null}
      </div>
    </In>
  );
  const rows = 144, rh = 30, red = 117;
  const top = lerp(0, -(red - 2) * rh, scroll);
  return (
    <>
      <Side x={100} t="switched off" p={hookL} />
      <Side x={1020} t="deleted" del p={hookR} />
      <Illus x={1660} y={196} />
      {S.on('ledger') ? (
        <div style={{position: 'absolute', left: 100, top: 750, width: 1720, height: 150, overflow: 'hidden', borderRadius: 14, border: `2px solid ${rgba(C.line, 0.9)}`, background: '#070b16', opacity: S.lin('ledger', 10)}}>
          <div style={{position: 'absolute', left: 0, top: top + 45, width: '100%'}}>
            {Array.from({length: rows}, (_, i) => (
              <div key={i} style={{height: rh, display: 'flex', gap: 30, padding: '0 24px', alignItems: 'center', fontFamily: MONO, fontSize: 19, color: i === red && scroll > 0.98 ? C.red : '#9fb7a6', background: i === red && scroll > 0.98 ? rgba(C.red, 0.15) : undefined}}>
                <span>deletion {String(i + 1).padStart(3, ' ')}</span><span>{i === red ? 'assert supplying a trigger term: proof breaks ✗' : 'still verifies ✓'}</span>
              </div>
            ))}
          </div>
        </div>
      ) : null}
      {S.on('ledger') ? <Illus x={1560} y={706} t="order: illustration" /> : null}
      <In at="ledger" d={70} x={100} y={915} w={1720}><T s={28} w={800} center>a 15,000-line crate: 143 of 144 deletions still verified</T></In>
    </>
  );
};

// ---------------------------------------------------------------- the query of square's postcondition
const Q7 = [13, 19, 21, 24, 26, 27, 88];
const CORE = [13, 24, 27];
const NOTE: Record<number, string> = {13: "lemma's ensures", 19: 'requires', 21: "square's ensures", 24: 'lemma call', 26: 'assert', 27: 'v * v', 88: "read_sensor's ensures"};
type QL = {on: number; ring?: number; mark?: string; tag?: React.ReactNode; tagC?: string};
/** The seven switches of one query, each beside its source line. */
const QueryCard: React.FC<{x: number; y: number; st: Record<number, QL>; s?: number; o?: number; title?: string}> = ({x, y, st, s = 24, o = 1, title = "square's postcondition: the 7 switches in its query"}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 1060, opacity: o, borderRadius: 18, background: '#0d1328', border: `2px solid ${rgba(C.slate, 0.35)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}}>
    <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim, padding: '12px 22px', borderBottom: `1px solid ${rgba(C.line, 0.9)}`}}>{title}</div>
    {Q7.map(l => {
      const q = st[l] || {on: 1};
      return (
        <div key={l} style={{position: 'relative', height: 62, display: 'flex', alignItems: 'center'}}>
          <div style={{width: 60, textAlign: 'right', fontFamily: MONO, fontSize: 18, color: rgba(C.dim, 0.7)}}>{l}</div>
          <div style={{width: 100, position: 'relative', height: 62}}><Switch x={24} y={17} on={q.on} ring={q.ring} mark={q.mark} /></div>
          <div style={{fontFamily: MONO, fontSize: s, whiteSpace: 'pre', width: 430}}>{paintV(LIB[l - 1].trim(), 'q' + l)}</div>
          <div style={{fontFamily: FONT, fontSize: 19, color: C.dim, width: 220}}>{NOTE[l]}</div>
          {q.tag ? <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 800, color: q.tagC || C.dim, whiteSpace: 'nowrap'}}>{q.tag}</div> : null}
        </div>
      );
    })}
  </div>
);

// ---------------------------------------------------------------- S0601 The initial check
export const S0601: React.FC = () => {
  const S = useS();
  const st: Record<number, QL> = {};
  Q7.forEach(l => (st[l] = {on: 1, ring: CORE.includes(l) ? S.ease('core', 14, CORE.indexOf(l) * 8) : 0}));
  const meter = S.ease('cost', 30);
  return (
    <>
      <H color={Z3C}>1 · The initial check</H>
      <In at="all" x={90} y={250} w={1060}><QueryCard x={0} y={0} st={st} /></In>
      <Svg><Arrow x1={1170} y1={480} x2={1420} y2={480} at="core" d={-14} color={Z3C} w={6} /></Svg>
      <In at="all" d={10} x={1440} y={400} w={240} from="pop"><Z3Box x={0} y={0} w={240} h={150} ans={S.on('core') ? 'unsat' : undefined} sub="every switch on" busy={S.on('core', -14) && !S.on('core') ? 1 : 0} /></In>
      <In at="core" d={20} x={1390} y={640} w={440}><T s={26} w={700}>core: lines 13, 24, 27</T><T s={22} w={600} c={C.dim}>the switches Z3 used</T></In>
      {S.on('cost') ? (
        <div style={{position: 'absolute', left: 90, top: 790, width: 1060}}>
          <T s={24} w={700} c={C.dim}>cost, in Z3 resource units</T>
          <div style={{marginTop: 10, height: 40, borderRadius: 10, background: '#1a2140', position: 'relative'}}>
            <div style={{width: `${meter * 33.3}%`, height: '100%', borderRadius: 10, background: Z3C}} />
          </div>
          <T s={34} w={800} mono style={{marginTop: 8}}>{Math.round(24385 * meter).toLocaleString('en-US')} <span style={{fontFamily: FONT, fontSize: 26, color: Z3C}}>baseline</span></T>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0602 The confirmation check
export const S0602: React.FC = () => {
  const S = useS();
  const off = S.ease('off', 12);
  const st: Record<number, QL> = {};
  Q7.forEach(l => {
    const c = CORE.includes(l);
    st[l] = {on: c ? 1 : 1 - off, ring: c ? 1 : 0, mark: !c && S.on('unused') ? ST.unused : undefined, tag: !c && S.on('unused', Q7.indexOf(l) * 3) ? 'unused · check: confirmation' : undefined, tagC: ST.unused};
  });
  const r = S.ease('ruler', 30);
  const U = 0.0118; // px per unit
  return (
    <>
      <H color={Z3C}>2 · The confirmation check</H>
      <QueryCard x={90} y={240} st={st} />
      <In at="off" d={10} x={1440} y={330} w={240} from="pop"><Z3Box x={0} y={0} w={240} h={150} ans={S.on('off', 24) ? 'unsat' : undefined} sub="only the core on" /></In>
      {S.on('ruler') ? (
        <div style={{position: 'absolute', left: 90, top: 790, width: 1740, height: 180}}>
          {[0, 1, 2].map(k => (
            <div key={k} style={{position: 'absolute', left: k * 24385 * U, top: 40, width: 24385 * U * clamp01(r * 3 - k), height: 34, background: k === 0 ? Z3C : rgba(Z3C, 0.5), borderRight: `3px solid ${C.bg}`}} />
          ))}
          <div style={{position: 'absolute', left: 10000 * U, top: 22, width: 3, height: 70, background: C.amber}} />
          <T s={18} w={700} c={C.amber} style={{position: 'absolute', left: 10000 * U - 40, top: 94, whiteSpace: 'nowrap'}}>floor 10,000</T>
          <T s={22} w={700} c={C.dim} style={{position: 'absolute', left: 0, top: 0, whiteSpace: 'nowrap'}}>baseline 24,385 × 3</T>
          {r > 0.95 ? <T s={34} w={800} mono style={{position: 'absolute', left: 3 * 24385 * U + 20, top: 34, whiteSpace: 'nowrap'}}>73,155 <span style={{fontFamily: FONT, fontSize: 24, color: C.dim}}>limit for every later check</span></T> : null}
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0603 The shrinking pass
const LET = ['A', 'B', 'C', 'D', 'E'];
export const S0603: React.FC = () => {
  const S = useS();
  // when each switch is visited, and what Z3 says
  const visit: [string, number, string][] = [['row', 30, 'sat'], ['b', 0, 'unsat'], ['d', -40, 'sat'], ['d', 0, 'sat'], ['e', 0, 'unknown']];
  const X0 = 300, DX = 300, Y = 430;
  let cur = -1;
  visit.forEach(([k, d], i) => { if (S.on(k, d)) cur = i; });
  return (
    <>
      <H color={SW} sub="each switch in the core, tried once">3 · The shrinking pass</H>
      <Illus x={1600} y={150} />
      {LET.map((L, i) => {
        const [k, d, res] = visit[i];
        const seen = S.on(k, d + 14);
        const offNow = S.on(k, d) && !seen;
        const on = res === 'unsat' ? (S.on(k, d) ? 0 : 1) : offNow ? 0 : 1;
        const mark = seen ? (res === 'unsat' ? ST.redundant : res === 'sat' ? ST.necessary : ST.assumed_necessary) : undefined;
        const label = seen ? (res === 'unsat' ? 'redundant: stays off' : res === 'sat' ? 'necessary: back on' : 'assumed necessary') : '';
        return (
          <In key={L} at="row" d={i * 4} x={X0 + i * DX - 60} y={Y} w={240} h={260} from="pop">
            <T s={48} w={800} center>{L}</T>
            <div style={{position: 'relative', height: 70, marginTop: 10}}><Switch x={50} y={8} on={on} mark={mark} s={2.6} /></div>
            <T s={22} w={800} c={mark || C.dim} center style={{marginTop: 26}}>{label}</T>
            {seen ? <T s={20} w={600} c={C.dim} center>Z3: {res}</T> : null}
          </In>
        );
      })}
      {cur >= 0 ? <div style={{position: 'absolute', left: X0 + cur * DX + 40, top: Y - 70, fontSize: 40, color: C.text, transform: 'translateX(-50%)'}}>▼</div> : null}
      {LET.map((L, i) => S.on(visit[i][0], visit[i][1]) ? <div key={L} style={{position: 'absolute', left: X0 + i * DX + 20, top: Y + 290, width: 40, height: 14, borderRadius: 7, background: rgba(C.text, 0.5)}} /> : null)}
      <In at="steps" x={300} y={790} w={1400}><T s={30} w={700} center>Removals add up. One visit each: a bounded pass, not a search for the smallest set.</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0604 square's postcondition
const LEDGER: {k: string; at: string; d: number; on: number[]; res: string; cost: string}[] = [
  {k: 'initial', at: 'rows', d: 0, on: Q7, res: 'unsat', cost: '24,385'},
  {k: 'confirmation', at: 'conf', d: 0, on: CORE, res: 'unsat', cost: '24,376 of 73,155'},
  {k: 'shrink 13', at: 'shrink', d: 0, on: [24, 27], res: 'incomplete', cost: '24,453'},
  {k: 'shrink 24', at: 'shrink', d: 12, on: [13, 27], res: 'incomplete', cost: '24,429'},
  {k: 'shrink 27', at: 'shrink', d: 24, on: [13, 24], res: 'incomplete', cost: '24,255'},
];
export const S0604: React.FC = () => {
  const S = useS();
  const tot = S.ease('total', 30);
  return (
    <>
      <H color={Z3C} sub="the real checks, from the run's report">square's postcondition</H>
      <div style={{position: 'absolute', left: 100, top: 270, display: 'flex', fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.dim, letterSpacing: 1.5, textTransform: 'uppercase'}}>
        <div style={{width: 250}}>check</div>{Q7.map(l => <div key={l} style={{width: 70, textAlign: 'center'}}>{l}</div>)}<div style={{width: 40}} /><div style={{width: 200}}>result</div><div>cost</div>
      </div>
      {LEDGER.map((r, i) => (
        <In key={i} at={r.at} d={r.d} x={90} y={310 + i * 82} w={1740} h={70} from="left">
          <div style={{height: '100%', display: 'flex', alignItems: 'center', borderRadius: 12, background: rgba(C.panel2, 0.9), border: `2px solid ${rgba(C.line, 0.9)}`, padding: '0 10px', boxSizing: 'border-box'}}>
            <div style={{width: 250}}><T s={26} w={800}>{r.k}</T></div>
            {Q7.map(l => <div key={l} style={{width: 70, position: 'relative', height: 30}}><Switch x={9} y={1} on={r.on.includes(l) ? 1 : 0} mark={S.on('green') && CORE.includes(l) && r.on.includes(l) ? ST.necessary : undefined} /></div>)}
            <div style={{width: 40}} />
            <div style={{width: 200}}><T s={26} w={800} mono c={r.res === 'unsat' ? C.green : C.amber}>{r.res}</T></div>
            <T s={24} w={600} mono c={C.dim}>{r.cost}</T>
          </div>
        </In>
      ))}
      <In at="green" x={100} y={730} w={800}><T s={30} w={800} c={ST.necessary}>13, 24 and 27: all three necessary</T></In>
      {S.on('total') ? (
        <div style={{position: 'absolute', left: 100, top: 810, display: 'flex', alignItems: 'center', gap: 18, opacity: S.lin('total', 10)}}>
          {[['18', 'initial'], ['18', 'confirmation'], ['29', 'shrink'], ['5', 'precondition']].map(([n, t], i) => (
            <React.Fragment key={i}>
              {i ? <T s={44} w={800} c={C.dim}>+</T> : null}
              <div style={{borderRadius: 14, border: `2px solid ${rgba(Z3C, 0.6)}`, background: rgba(Z3C, 0.1), padding: '8px 22px', transform: `translateY(${(1 - S.ease('total', 14, i * 8)) * 30}px)`}}><T s={44} w={800} mono>{n}</T><T s={18} w={600} c={C.dim}>{t}</T></div>
            </React.Fragment>
          ))}
          <T s={44} w={800} c={C.dim}>=</T>
          <T s={80} w={800} mono style={{opacity: tot > 0.9 ? 1 : 0}}>70</T>
        </div>
      ) : null}
    </>
  );
};
