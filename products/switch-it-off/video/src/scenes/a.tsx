// Chapters 0 to 2: cold open; Verus in one minute; elements and goals.
import React from 'react';
import {radialProgressiveBlur} from '@remotion/effects/radial-progressive-blur';
import {invert} from '@remotion/effects/invert';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow} from '../kit';
import {Foot} from '../lib';
import {Fx, Illus, TutCard, Term, Z3Box, Pips, lineY, paintV, lerp, clamp01, SPEC, SAFE, SW, ST} from '../motifs';
import {LIB, ELS} from '../data';

// ---------------------------------------------------------------- S0001 All green
export const S0001: React.FC = () => {
  const S = useS();
  const code = S.ease('code', 30);
  const wid = S.ease('widen', 60);
  const W = lerp(0.42, 0.78, wid), Hh = lerp(0.3, 0.62, wid);
  return (
    <>
      <Fx w={1920} h={1080} effects={[radialProgressiveBlur({center: [0.5, 0.5], width: W, height: Hh, start: 0.55, startBlur: 0, endBlur: 16})]}>
        <div style={{position: 'absolute', inset: 0, color: C.text}}>
          <TutCard x={150} y={70} w={780} a={8} b={41} s={20} o={0.15 + 0.75 * code} />
          <TutCard x={990} y={70} w={780} a={43} b={76} s={20} o={0.15 + 0.75 * code} />
          <div style={{position: 'absolute', left: 430, top: 430, width: 1060, height: 190, borderRadius: 20, background: rgba(C.bg, 0.92)}} />
          <Term x={430} y={430} w={1060} s={30} at={0} step={14} lines={['$ verus src/lib.rs --crate-type=lib', ['verification results:: 9 verified, 0 errors', C.green]]} />
        </div>
      </Fx>
      <Foot at="widen" d={20} y={930} s={34} c={C.text}>Every goal proved. But what did the proofs stand on?</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0002 Two kinds of coverage
const GL = [380, 300, 420, 260, 340, 220, 380]; // widths of the generic code lines
const LineBar: React.FC<{x: number; y: number; w: number; c?: string; o?: number}> = ({x, y, w, c = '#5b6690', o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 16, borderRadius: 8, background: c, opacity: o}} />
);
const TRAYS = [
  {k: 't1', t: 'delete it', c: ST.redundant},
  {k: 't2', t: 'no spec describes it', c: C.red},
  {k: 't3', t: 'spec weaker than meant', c: C.amber},
];
export const S0002: React.FC = () => {
  const S = useS();
  const sweep = S.ease('tests', 50);
  const ran = [0, 1, 3, 4, 6];
  const used = [1, 3, 5];
  const unusedR = [2, 4, 6];
  const LX = 140, RX = 1000, Y0 = 330, DY = 48;
  return (
    <>
      <H color={C.blue}>Two kinds of coverage</H>
      {[{x: LX, t: 'Tests: which code ran?', at: 'tests'}, {x: RX, t: 'Proofs: which code was used?', at: 'proofs'}].map((c, i) => (
        <In key={i} at={c.at} x={c.x} y={260} w={760}><T s={34} w={800} c={i ? SPEC : C.gold}>{c.t}</T></In>
      ))}
      <In at="tests" x={LX} y={Y0 - 20} w={760} h={380}>
        <div style={{width: '100%', height: '100%', borderRadius: 18, background: '#0d1328', border: `2px solid ${rgba(C.slate, 0.35)}`}} />
      </In>
      {S.on('tests') ? GL.map((w, i) => {
        const lit = ran.includes(i) && sweep > (i + 0.5) / GL.length;
        return (
          <React.Fragment key={i}>
            {lit ? <div style={{position: 'absolute', left: LX + 30, top: Y0 + i * DY - 6, width: w + 30, height: 28, borderRadius: 6, background: rgba(C.gold, 0.35)}} /> : null}
            <LineBar x={LX + 44} y={Y0 + i * DY} w={w} />
          </React.Fragment>
        );
      }) : null}
      <In at="proofs" x={RX} y={Y0 - 20} w={760} h={380}>
        <div style={{width: '100%', height: '100%', borderRadius: 18, background: '#0d1328', border: `2px solid ${rgba(C.slate, 0.35)}`}} />
      </In>
      {S.on('proofs') ? GL.map((w, i) => {
        const p = S.ease('proofs', 18, 18 + used.indexOf(i) * 10);
        const isUsed = used.includes(i);
        const k = unusedR.indexOf(i);
        const fly = k >= 0 ? S.ease(TRAYS[k].k, 26) : 0;
        const tx = k >= 0 ? lerp(RX + 44, 260 + k * 520 + 60, fly) : RX + 44;
        const ty = k >= 0 ? lerp(Y0 + i * DY, 860, fly) : Y0 + i * DY;
        const lift = k >= 0 && S.on('trays') ? Math.sin(clamp01((S.f - S.at('trays', k * 6)) / 14) * Math.PI) * -14 * (1 - fly) : 0;
        return <LineBar key={i} x={tx} y={ty + lift} w={i === 0 ? w : w} c={i === 0 ? SPEC : isUsed && p > 0.5 ? C.text : '#5b6690'} o={k >= 0 && fly > 0 ? 1 : 1} />;
      }) : null}
      <Svg>
        {used.map((i, j) => (
          <Arrow key={i} x1={RX + 44 + GL[0] + 20} y1={Y0 + 8} x2={RX + 44 + GL[i] + 24} y2={Y0 + i * DY + 8} at="proofs" d={18 + j * 10} color={SPEC} w={3} bend={-60 - i * 12} dur={16} />
        ))}
      </Svg>
      {TRAYS.map((tr, k) => (
        <In key={k} at="trays" d={k * 5} x={260 + k * 520} y={810} w={460} h={120}>
          <div style={{height: '100%', borderRadius: 16, border: `3px solid ${rgba(tr.c, 0.8)}`, background: rgba(tr.c, S.on(tr.k) ? 0.16 : 0.05), boxSizing: 'border-box', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 12}}>
            <T s={28} w={800} c={S.on(tr.k) ? tr.c : C.dim}>{tr.t}</T>
          </div>
        </In>
      ))}
      <Illus x={1600} y={720} />
    </>
  );
};

// ---------------------------------------------------------------- S0101 Code with its proof beside it
const SQ = [
  {t: 'pub fn square(v: u32) -> (r: u32)'},
  {t: '    requires', g: 1},
  {t: '        v < 10,', g: 1, lab: 'requires'},
  {t: '    ensures', g: 2},
  {t: '        r < 100,', g: 2, lab: 'ensures'},
  {t: '{'},
  {t: '    proof {', g: 3},
  {t: '        lemma_square_bound(v);', g: 3, lab: 'a proof block: a lemma call'},
  {t: '    }', g: 3},
  {t: '    assert(v < 20);', g: 4, lab: 'an assert'},
  {t: '    v * v'},
  {t: '}'},
];
export const S0101: React.FC = () => {
  const S = useS();
  const lh = 46;
  const er = S.ease('erase', 30, 30);
  const tick = S.ease('erase', 26);
  let y = 0;
  return (
    <>
      <H color={C.violet} sub="Code, with its specification and proof beside it">Verus</H>
      <div style={{position: 'absolute', left: 160, top: 320, width: 900, perspective: 1600}}>
        <div style={{transform: 'rotateY(-12deg)', transformOrigin: 'left center', transformStyle: 'preserve-3d'}}>
          <div style={{position: 'absolute', left: -30, top: -26, width: 920, height: SQ.reduce((h, r) => h + (r.g ? lh * S.ease('ghost', 22, (r.g - 1) * 22) * (1 - er) : lh), 0) + 52, borderRadius: 18, background: '#0d1328', border: `2px solid ${rgba(C.slate, 0.35)}`, transform: 'translateZ(-2px)'}} />
          {SQ.map((r, i) => {
            const gp = r.g ? S.ease('ghost', 22, (r.g - 1) * 22) * (1 - er) : 1;
            const h = lh * gp;
            const top = y; y += h;
            if (h < 0.5) return null;
            return (
              <div key={i} style={{position: 'absolute', left: 0, top, height: h, overflow: 'hidden', width: 860, transform: r.g ? `translateZ(${-140 * (1 - gp)}px)` : undefined, opacity: r.g ? gp : 1}}>
                <div style={{fontFamily: MONO, fontSize: 30, lineHeight: `${lh}px`, whiteSpace: 'pre', color: C.text, background: r.g ? rgba(C.violet, 0.16) : undefined, borderLeft: r.g ? `5px solid ${rgba(C.violet, 0.8)}` : '5px solid transparent', paddingLeft: 14}}>
                  {paintV(r.t, 'sq' + i)}
                  {r.g && tick > 0 ? <span style={{color: C.green, fontWeight: 800, marginLeft: 18, opacity: clamp01(tick * SQ.length - i)}}>✓</span> : null}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {SQ.filter(r => r.lab).map((r, k) => (
        <In key={k} at="ghost" d={(r.g! - 1) * 22 + 10} out="erase" x={1180} y={340 + k * 120} w={620}>
          <div style={{borderLeft: `5px solid ${C.violet}`, paddingLeft: 16}}><T s={30} w={700} c="#c9a7ff">{r.lab}</T></div>
        </In>
      ))}
      <In at="erase" d={50} x={1180} y={420} w={640}>
        <T s={40} w={800}>Checked, then erased.</T>
        <T s={30} w={500} c={C.dim} style={{marginTop: 12}}>What compiles is plain Rust.</T>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0102 Goals and queries
const FLAGS = [{l: 21, t: 'postcondition', c: SPEC}, {l: 24, t: 'callee requires', c: SPEC}, {l: 26, t: 'assert', c: SPEC}, {l: 27, t: 'overflow', c: SAFE}];
const Flag: React.FC<{x: number; y: number; t: string; c: string; o?: number; done?: boolean}> = ({x, y, t, c, o = 1, done}) => (
  <div style={{position: 'absolute', left: x, top: y - 17, opacity: o, display: 'flex', alignItems: 'center', gap: 0}}>
    <div style={{width: 4, height: 34, background: c}} />
    <div style={{background: done ? C.green : rgba(c, 0.9), color: C.bg, fontFamily: FONT, fontWeight: 800, fontSize: 20, padding: '3px 12px', borderRadius: '0 8px 8px 0'}}>{done ? 'proved ✓' : t}</div>
  </div>
);
export const S0102: React.FC = () => {
  const S = useS();
  const cy = 250, s = 24;
  const fly = S.ease('query', 26);
  const negP = S.on('neg') ? clamp01((S.f - S.at('neg')) / 6) : 0;
  const flash = S.on('neg') ? Math.max(0, 1 - Math.abs(S.f - S.at('neg') - 5) / 6) : 0;
  const ans = S.on('unsat', 10);
  const QX = 1080, QY = 260;
  const fy = lineY(cy, 17, 21, s);
  return (
    <>
      <TutCard x={100} y={cy} w={860} a={17} b={28} s={s} />
      {FLAGS.map((f, i) => {
        const y = lineY(cy, 17, f.l, s);
        if (i === 0 && fly > 0 && !ans) {
          return <Flag key={i} x={lerp(700, QX + 30, fly)} y={lerp(y, QY + 360, fly)} t={f.t} c={f.c} />;
        }
        return S.on('flags', i * 8) ? <Flag key={i} x={700} y={y} t={f.t} c={f.c} o={S.lin('flags', 10, i * 8)} done={i === 0 && ans} /> : null;
      })}
      <In at="query" x={QX} y={QY} w={560} h={480}>
        <div style={{height: '100%', borderRadius: 20, border: `2px solid ${rgba(C.slate, 0.5)}`, background: rgba(C.panel, 0.95), padding: 18, boxSizing: 'border-box'}}>
          <T s={22} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>query</T>
          <div style={{marginTop: 12, height: 90, borderRadius: 12, background: rgba(C.slate, 0.1), border: `2px solid ${rgba(C.slate, 0.4)}`, padding: '10px 16px', boxSizing: 'border-box'}}>
            <T s={22} w={700} c={C.dim}>background facts</T><T s={22} w={500} c={C.dim} mono>types, library…</T>
          </div>
          <div style={{marginTop: 12, height: 120, borderRadius: 12, background: rgba(C.gold, 0.08), border: `2px solid ${rgba(C.gold, 0.45)}`, padding: '10px 16px', boxSizing: 'border-box'}}>
            <T s={22} w={700} c={C.gold}>hypotheses from the code</T>
            <T s={22} w={500} mono>v &lt; 10 · v * v &lt; 100 · r == v * v</T>
          </div>
        </div>
      </In>
      {S.on('query', 10) ? (
        <div style={{position: 'absolute', left: QX + 18, top: QY + 300, width: 524, height: 150}}>
          <Fx w={524} h={150} effects={[invert({amount: flash})]}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 12, background: rgba(SPEC, 0.12), border: `2px solid ${rgba(SPEC, 0.6)}`, padding: '10px 16px', boxSizing: 'border-box', color: C.text}}>
              <T s={22} w={700} c={SPEC}>the goal{negP > 0.5 ? ', negated' : ''}</T>
              <T s={38} w={800} mono style={{marginTop: 18}}>{negP > 0.5 ? 'not (r < 100)' : 'r < 100'}</T>
            </div>
          </Fx>
        </div>
      ) : null}
      <Svg><Arrow x1={QX + 570} y1={QY + 240} x2={1690} y2={QY + 240} at="unsat" color={C.blue} w={5} /></Svg>
      <In at="unsat" x={1680} y={QY + 160} w={200} from="pop">
        <Z3Box x={0} y={0} w={200} h={140} ans={ans ? 'unsat' : undefined} />
      </In>
      <In at="unsat" d={18} x={1080} y={800} w={760}><T s={30} w={700}>unsat: the negation is impossible, so the goal is proved.</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0103 What a query is made of
const HYP = [{t: 'v < 10', l: 19, k: 'a requires'}, {t: 'v * v < 100', l: 13, k: "the lemma's ensures"}, {t: 'r == v * v', l: 27, k: 'a statement'}];
export const S0103: React.FC = () => {
  const S = useS();
  const cy = 230, s = 22;
  return (
    <>
      <TutCard x={90} y={cy} w={780} a={8} b={28} s={s} skip={[]} />
      {HYP.map((h, i) => (
        <In key={i} at="hyp" d={i * 10} x={1080} y={260 + i * 112} w={420} h={92} from="right">
          <div style={{height: '100%', borderRadius: 14, background: rgba(C.gold, 0.12), border: `2.5px solid ${C.gold}`, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 20px', boxSizing: 'border-box'}}>
            <T s={30} w={800} mono>{h.t}</T><T s={20} w={600} c={C.dim}>{h.k}, line {h.l}</T>
          </div>
        </In>
      ))}
      <Svg>
        {HYP.map((h, i) => (
          <Arrow key={i} x1={1076} y1={306 + i * 112} x2={760} y2={lineY(cy, 8, h.l, s)} at="hyp" d={i * 10 + 6} color={rgba(C.gold, 0.85)} w={3} bend={i === 1 ? 40 : 20} />
        ))}
      </Svg>
      {[{t: 'what the types mean', k: 'u32: 0 ≤ v < 2³²'}, {t: 'library definitions', k: 'from Verus’s own library'}].map((b, i) => (
        <In key={i} at="bg" d={i * 10} x={1080 + i * 380} y={660} w={350} h={110} from="up">
          <div style={{height: '100%', borderRadius: 14, background: rgba(C.slate, 0.08), border: `2px solid ${rgba(C.slate, 0.5)}`, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 20px', boxSizing: 'border-box'}}>
            <T s={26} w={700} c={C.slate}>{b.t}</T><T s={20} w={600} c={C.dim} mono>{b.k}</T>
          </div>
        </In>
      ))}
      <In at="bg" d={20} x={1080} y={790} w={760}><T s={24} w={600} c={C.dim}>background: from Verus itself, nowhere in the file</T></In>
      {S.on('ours') ? (
        <div style={{position: 'absolute', left: 1056, top: 236, width: 470, height: 3 * 112 + 16, borderRadius: 20, border: `3px dashed ${C.text}`, opacity: S.lin('ours', 12)}}>
          <div style={{position: 'absolute', left: 20, top: -20, background: C.bg, padding: '0 12px', fontFamily: FONT, fontWeight: 800, fontSize: 26, color: C.text}}>what proof coverage measures</div>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0201 Six kinds of element
const KIND: Record<string, {g: string; t: string}> = {
  exec: {g: 'x', t: 'exec statement'}, proof: {g: 'p', t: 'proof statement'}, requires: {g: 'R', t: 'requires clause'},
  ensures: {g: 'E', t: 'ensures clause'}, invariant: {g: 'I', t: 'invariant clause'}, decreases: {g: 'D', t: 'decreases clause'},
};
const Glyph: React.FC<{k: string; s?: number; o?: number}> = ({k, s = 1, o = 1}) => (
  <div style={{width: 28 * s, height: 26 * s, borderRadius: 7 * s, background: rgba(C.blue, 0.25), border: `2px solid ${C.blue}`, fontFamily: MONO, fontWeight: 800, fontSize: 17 * s, color: C.text, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: o, boxSizing: 'border-box'}}>{KIND[k].g}</div>
);
export const S0201: React.FC = () => {
  const S = useS();
  const s = 11.8, cy = 150;
  const cols = [{a: 8, b: 56, x: 100}, {a: 59, b: 95, x: 760}];
  const sweep = S.lin('sweep', 160);
  const order = ELS.map(e => e.l);
  const shownN = Math.round(sweep * order.length);
  const split = S.ease('split', 20);
  return (
    <>
      {cols.map((c, i) => <TutCard key={i} x={c.x + 40} y={cy} w={600} a={c.a} b={c.b} s={s} />)}
      {ELS.map((e, i) => {
        if (i >= shownN) return null;
        const col = e.l <= 56 ? cols[0] : cols[1];
        const y = lineY(cy, col.a, e.l, s);
        const inv = e.l === 50 || e.l === 51;
        const p = clamp01((sweep * order.length - i) * 1.5);
        if (inv && split < 1) {
          // before the split, one bracket covers both invariant lines
          if (e.l === 51) return null;
          const y1 = lineY(cy, col.a, 50, s), y2 = lineY(cy, col.a, 51, s);
          return <div key={i} style={{position: 'absolute', left: col.x, top: y1 - 9 - (1 - split) * 4, opacity: p}}>
            <div style={{position: 'absolute', left: 0, top: 0, width: 10, height: y2 - y1 + 18, border: `2px solid ${C.blue}`, borderRight: 'none', borderRadius: '6px 0 0 6px'}} />
            <div style={{position: 'absolute', left: -6, top: (y2 - y1) / 2 - 4, width: 6, height: 2, background: C.blue}} />
          </div>;
        }
        return (
          <div key={i} style={{position: 'absolute', left: col.x - 4, top: y - 13, opacity: p, display: 'flex', alignItems: 'center', gap: 6}}>
            <Glyph k={e.k} s={0.95} />
            <div style={{width: 8, height: 22, border: `2px solid ${C.blue}`, borderRight: 'none', borderRadius: '5px 0 0 5px'}} />
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 1430, top: 190}}>
        {Object.keys(KIND).map((k, i) => (
          <In key={k} at="sweep" d={i * 8} x={0} y={i * 62} w={420} from="right">
            <div style={{display: 'flex', alignItems: 'center', gap: 16}}><Glyph k={k} s={1.3} /><T s={28} w={600}>{KIND[k].t}</T></div>
          </In>
        ))}
      </div>
      <In at="split" x={1430} y={600} w={440}><T s={24} w={600} c={C.dim}>Each clause of a list is its own element: the two invariants are two.</T></In>
      <In at="sweep" x={1430} y={760} w={440}>
        <T s={26} w={700} c={C.dim}>elements</T>
        <T s={110} w={800} mono>{Math.min(32, shownN)}</T>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0202 Spec and safety
const ROWS = [
  {t: 'requires v < 10', },
  {t: 'lemma_square_bound(v);'},
  {t: 'assert(v < 20);'},
  {t: 'invariant i <= n'},
];
const GOALS_SPEC = ['postcondition', 'assert', 'loop invariant', 'callee requires'];
const GOALS_SAFE = ['overflow', 'division by zero', 'bounds', 'termination'];
export const S0202: React.FC = () => {
  const S = useS();
  return (
    <>
      <H color={SPEC} sub="Every element gets two results, kept apart">Spec and safety</H>
      {ROWS.map((r, i) => (
        <In key={i} at="pips" d={i * 5} x={120} y={300 + i * 78} w={720} h={62} from="left">
          <div style={{height: '100%', borderRadius: 12, background: rgba(C.panel2, 0.9), border: `2px solid ${rgba(C.line, 0.9)}`, display: 'flex', alignItems: 'center', padding: '0 20px', boxSizing: 'border-box'}}>
            <T s={26} w={600} mono>{r.t}</T>
          </div>
          <Pips x={630} y={20} lbl={i === 0} />
        </In>
      ))}
      <In at="one" x={120} y={640} w={720} h={62} from="left">
        <div style={{height: '100%', borderRadius: 12, background: rgba(C.panel2, 0.9), border: `2px solid ${rgba(SAFE, 0.8)}`, display: 'flex', alignItems: 'center', padding: '0 20px', boxSizing: 'border-box'}}>
          <T s={26} w={600} mono>let y = x + 1;</T>
        </div>
        <Pips x={630} y={20} sa={S.on('one', 14) ? 'necessary' : undefined} />
      </In>
      <In at="one" d={14} x={120} y={720} w={760}><T s={24} w={600} c={C.dim}>needed only against overflow: support for safety, not for the spec</T></In>
      <Illus x={120} y={782} t="illustration row" />
      {[{k: 'spec', l: GOALS_SPEC, c: SPEC, x: 1000, at: 'spec'}, {k: 'safety', l: GOALS_SAFE, c: SAFE, x: 1420, at: 'safety'}].map((g, j) => (
        <React.Fragment key={j}>
          <In at={g.at} x={g.x} y={290} w={380}><T s={34} w={800} c={g.c}>{g.k} goals</T></In>
          {g.l.map((n, i) => (
            <In key={n} at={g.at} d={6 + i * 6} x={g.x} y={350 + i * 74} w={360} h={60} from="down">
              <div style={{height: '100%', borderRadius: 999, background: rgba(g.c, 0.16), border: `2.5px solid ${g.c}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={26} w={700}>{n}</T></div>
            </In>
          ))}
        </React.Fragment>
      ))}
    </>
  );
};

// ---------------------------------------------------------------- S0203 What it finds
const Pict: React.FC<{k: number}> = ({k}) => (
  <svg width={150} height={110} viewBox="0 0 150 110">
    {k === 0 ? <><rect x={20} y={42} width={110} height={22} rx={6} fill="#5b6690" /><line x1={12} y1={53} x2={138} y2={53} stroke={ST.redundant} strokeWidth={6} /></> : null}
    {k === 1 ? <><rect x={20} y={70} width={90} height={20} rx={6} fill={C.text} /><rect x={20} y={18} width={110} height={20} rx={6} fill={SPEC} opacity={0.5} /><line x1={65} y1={66} x2={75} y2={44} stroke={C.red} strokeWidth={4} strokeDasharray="6 6" /><text x={88} y={58} fill={C.red} fontSize={26} fontWeight={800}>?</text></> : null}
    {k === 2 ? <><rect x={20} y={30} width={110} height={14} rx={4} fill={C.amber} /><line x1={30} y1={44} x2={30} y2={70} stroke={C.amber} strokeWidth={6} strokeDasharray="4 6" /><line x1={120} y1={44} x2={120} y2={70} stroke={C.amber} strokeWidth={6} strokeDasharray="4 6" /><line x1={10} y1={98} x2={140} y2={98} stroke="#3a4470" strokeWidth={4} strokeDasharray="10 10" /></> : null}
    {k === 3 ? <><path d="M55 50 V36 a20 20 0 0 1 40 0 V50" fill="none" stroke={ST.trusted} strokeWidth={8} /><rect x={42} y={48} width={66} height={50} rx={9} fill={ST.trusted} /></> : null}
    {k === 4 ? <><rect x={8} y={30} width={50} height={50} rx={10} fill="none" stroke={C.blue} strokeWidth={5} /><rect x={92} y={30} width={50} height={50} rx={10} fill="none" stroke={C.blue} strokeWidth={5} /><line x1={58} y1={55} x2={92} y2={55} stroke={C.green} strokeWidth={5} /></> : null}
    {k === 5 ? <><path d="M20 90 A55 55 0 0 1 130 90" fill="none" stroke="#3a4470" strokeWidth={12} /><path d="M20 90 A55 55 0 0 1 104 44" fill="none" stroke={C.green} strokeWidth={12} /><line x1={75} y1={90} x2={105} y2={52} stroke={C.text} strokeWidth={5} /></> : null}
  </svg>
);
const FINDS = ['Proof text no proof needs', 'Code no spec constrains', 'Vacuous proofs', 'The trusted base', 'Uses across crates', 'Totals for CI'];
export const S0203: React.FC = () => {
  const S = useS();
  return (
    <>
      <H color={C.gold}>What it finds</H>
      {FINDS.map((t, i) => {
        const p = S.ease('c' + (i + 1), 18);
        const ang = 180 * (1 - p);
        const front = ang < 90;
        return (
          <div key={i} style={{position: 'absolute', left: 140 + i * 280, top: 360, width: 250, height: 400, perspective: 1200}}>
            <div style={{width: '100%', height: '100%', transform: `rotateY(${ang}deg)`, borderRadius: 18, boxSizing: 'border-box',
              background: front ? `linear-gradient(180deg, ${C.panel2}, ${C.panel})` : `repeating-linear-gradient(45deg, ${rgba(C.blue, 0.18)} 0 12px, ${rgba(C.blue, 0.08)} 12px 24px)`,
              border: `2px solid ${rgba(C.blue, front ? 0.6 : 0.35)}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 26, padding: 18}}>
              {front ? <><Pict k={i} /><T s={28} w={800} center>{t}</T></> : null}
            </div>
          </div>
        );
      })}
    </>
  );
};
