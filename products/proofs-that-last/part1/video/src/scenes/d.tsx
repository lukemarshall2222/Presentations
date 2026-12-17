// Part 1 scenes, chapters 5 and 6: S0501, S0502, S0601, S0602.
import React from 'react';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow, Chip, Ring} from '../kit';
import {GoalView} from '../GoalView';
import {CodePanel, CodeLine, paintLean} from '../lean';
import {P, monoStack} from '../palette';
import {Fx, Illus, Lab, L, lerp, clamp01, charW} from '../motifs';

// ================================================================ S0501 The bound has to come first
const BAD = 'res.length = n ∧ res[i] = 42';
const GOOD = '∃ (hlen : res.length = n), res[i] = 42';
/** A gate in front of res[i]: it wants a boarding pass, a proof that i < res.length. */
const Gate: React.FC<{x: number; y: number; open: number; bad?: number}> = ({x, y, open, bad = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 20, height: 96}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 8, height: 96, borderRadius: 4, background: '#7d86a6'}} />
    <div style={{position: 'absolute', left: 4, top: 30, width: 100, height: 10, borderRadius: 5, background: bad > 0 ? C.red : open > 0.5 ? C.green : C.amber, transformOrigin: '0 50%', transform: `rotate(${-55 * open}deg)`}} />
  </div>
);
const Pass: React.FC<{t: string}> = ({t}) => (
  <div style={{display: 'inline-flex', alignItems: 'center', gap: 10, fontFamily: FONT, fontSize: 20, fontWeight: 800, color: '#1a2140', background: '#f3f0e2', borderRadius: 8, padding: '6px 12px', borderLeft: '6px dashed #b8b098', whiteSpace: 'nowrap'}}>
    BOARDING PASS <span style={{fontFamily: MONO, fontWeight: 700, color: '#2f8f86'}}>{t}</span>
  </div>
);
export const S0501: React.FC = () => {
  const S = useS();
  const s = 40, cw = charW(s);
  const X = 200, Y1 = 360, Y2 = 640;
  const idx1 = BAD.indexOf('res[i]'), idx2 = GOOD.indexOf('res[i]'), h2 = GOOD.indexOf('hlen');
  const cur1 = S.ease('bad', 46) * idx1;                     // the reading cursor on the bad line
  const cur2 = S.ease('pass', 40) * idx2;
  const picked = S.on('pass') && cur2 > h2;
  const gate2 = picked && cur2 > idx2 - 1 ? S.ease('pass', 12, 34) : 0;
  return (
    <>
      <H at={0} color={C.violet}>The bound has to come first</H>
      <In at="index" x={X} y={Y1 - 70}><Lab x={0} y={0} s={26} style={{position: 'relative'}}>as a conjunction</Lab></In>
      <In at="index" x={X} y={Y1}><div style={{fontFamily: monoStack(MONO), fontSize: s, whiteSpace: 'pre'}}>{paintLean(BAD)}</div></In>
      {S.on('bad') ? <div style={{position: 'absolute', left: X + cur1 * cw - 4, top: Y1 - 8, width: 4, height: s * 1.5, background: C.gold, opacity: S.lin('bad', 8)}} /> : null}
      {S.on('gate') ? <>
        <Gate x={X + idx1 * cw - 14} y={Y1 - 104} open={0} bad={S.lin('gate', 10)} />
        <In at="gate" x={X + idx1 * cw - 30} y={Y1 + 80}>
          <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.red, whiteSpace: 'nowrap'}}>needs a proof that i &lt; res.length · none in hand</div>
        </In>
      </> : null}
      <In at="good" x={X} y={Y2 - 70}><Lab x={0} y={0} s={26} style={{position: 'relative'}}>as an exists</Lab></In>
      <In at="good" x={X} y={Y2}><div style={{fontFamily: monoStack(MONO), fontSize: s, whiteSpace: 'pre'}}>{paintLean(GOOD)}</div></In>
      {S.on('pass') ? <div style={{position: 'absolute', left: X + cur2 * cw - 4, top: Y2 - 8, width: 4, height: s * 1.5, background: C.gold}} /> : null}
      {S.on('good') ? <Gate x={X + idx2 * cw - 14} y={Y2 - 104} open={gate2} /> : null}
      {picked ? <div style={{position: 'absolute', left: X + Math.min(cur2, idx2 - 6) * cw, top: Y2 + 80, opacity: S.lin('pass', 10, 16)}}><Pass t="hlen" /></div> : null}
    </>
  );
};

// ================================================================ S0502 Pause: why won't it type-check?
export const S0502: React.FC = () => {
  const S = useS();
  const s = 40;
  const X = 200, Y = 420;
  const fix = S.ease('fix', 20);
  const count = S.on('fix', 20) ? 0 : 1;
  return (
    <>
      <H at={0} color={C.amber}>Why won't it type-check?</H>
      <In at="question" x={X} y={300}><T s={40} w={700} c={C.amber}>This line is rejected. Why?</T></In>
      <div style={{position: 'absolute', left: X, top: Y, fontFamily: monoStack(MONO), fontSize: s, whiteSpace: 'pre', opacity: 1 - fix}}>{paintLean(BAD)}</div>
      {fix > 0 ? <div style={{position: 'absolute', left: X, top: Y, fontFamily: monoStack(MONO), fontSize: s, whiteSpace: 'pre', opacity: fix}}>{paintLean(GOOD)}</div> : null}
      <Ring x={1600} y={420} />
      {/* the problems panel: shown only after the countdown */}
      <In at="answer" x={X} y={560}>
        <div style={{width: 1100, boxSizing: 'border-box', borderRadius: 14, background: P.panel, border: `2px solid ${rgba(count ? C.red : C.green, 0.5)}`, overflow: 'hidden'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim, padding: '10px 20px', background: rgba(C.panel2, 0.9), letterSpacing: 1.5, textTransform: 'uppercase'}}>
            <span>problems</span><span style={{color: count ? C.red : C.green}}>{count}</span>
          </div>
          <div style={{height: count ? 64 : 64 * (1 - S.ease('fix', 12, 20)), overflow: 'hidden', padding: count ? '14px 20px' : '0 20px', fontFamily: monoStack(MONO), fontSize: 26, color: C.red}}>
            ✕ failed to prove index is valid: i &lt; res.length
          </div>
        </div>
      </In>
      {S.on('answer') ? <Illus x={X} y={720} t="message: for example" o={S.lin('answer', 10)} /> : null}
      <In at="answer" d={20} x={X} y={790}>
        <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.text}}>the left side of <span style={{fontFamily: MONO, color: C.dim}}>∧</span> isn't in scope while the right side is checked</div>
      </In>
    </>
  );
};

// ================================================================ S0601 A slice is a list underneath
const BYTES = [7, 3, 9, 1, 4, 8];
export const S0601: React.FC = () => {
  const S = useS();
  const open = S.ease('coerce', 26);
  const clear = S.ease('index', 22);
  const probe = S.ease('through', 26);
  const BX = 260, BY = 360, CW = 110, PAD = 40;
  const bagW = BYTES.length * (CW + 14) + 2 * PAD, bagH = 230;
  const listY = BY + bagH + 90;
  const slideOut = open;
  const ii = 3;
  return (
    <>
      <H at={0} color={C.teal}>A slice is a list underneath</H>
      <In at="slice" x={0} y={0} from="fade">
        {/* the ziplock bag */}
        <div style={{position: 'absolute', left: BX, top: BY, width: bagW, height: bagH, boxSizing: 'border-box', borderRadius: 26, border: `3px solid ${rgba(C.slate, 0.7 - 0.45 * clear)}`, background: rgba('#9fb3e0', 0.13 * (1 - clear))}} />
        {/* zip track */}
        <div style={{position: 'absolute', left: BX + 20, top: BY + 26, width: bagW - 40, height: 10, borderRadius: 5, background: `repeating-linear-gradient(90deg, ${rgba(C.slate, 0.7)} 0 10px, transparent 10px 16px)`, opacity: 1 - clear}} />
        <div style={{position: 'absolute', left: BX + 20 + (bagW - 60) * open, top: BY + 14, width: 22, height: 34, borderRadius: 6, background: C.gold, opacity: 1 - clear}} />
        {/* label strip */}
        <div style={{position: 'absolute', left: BX + 30, top: BY + bagH - 54, fontFamily: monoStack(MONO), fontSize: 24, color: C.dim, background: rgba('#f3f0e2', 0.12), borderRadius: 6, padding: '4px 10px', whiteSpace: 'nowrap'}}>{paintLean('s : Slice U8 · length ≤ Usize.max')}</div>
      </In>
      {/* the cells: inside the bag, then sliding out as the list */}
      {BYTES.map((b, i) => (
        <div key={i} style={{position: 'absolute', left: BX + PAD + i * (CW + 14), top: lerp(BY + 70, listY, slideOut), width: CW, height: 96, boxSizing: 'border-box', borderRadius: 12,
          border: `3px solid ${i === ii && probe > 0.6 ? C.gold : rgba(C.blue, 0.8)}`, background: rgba(i === ii && probe > 0.6 ? C.gold : C.blue, 0.14), opacity: S.lin('slice', 12, i * 3),
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 40, fontWeight: 700}}>{b}</div>
      ))}
      <In at="coerce" d={20} x={BX} y={listY + 110}>
        <div style={{fontFamily: monoStack(MONO), fontSize: 30, whiteSpace: 'pre'}}>{paintLean('↑s = s.val : List U8')}</div>
      </In>
      {/* the probe s[i], reaching through the bag */}
      {S.on('index') ? <>
        <div style={{position: 'absolute', left: BX + bagW + 70, top: BY + 40, fontFamily: monoStack(MONO), fontSize: 40, whiteSpace: 'pre', opacity: S.lin('index', 10)}}>{paintLean('s[i]')}</div>
        <Svg><Arrow x1={BX + bagW + 60} y1={BY + 70} x2={BX + PAD + ii * (CW + 14) + CW / 2} y2={listY - 6} at="through" color={C.gold} w={5} bend={-80} dur={26} /></Svg>
      </> : null}
      <In at="index" d={10} x={BX + bagW + 70} y={BY + 110}>
        <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim, width: 520}}>an instance marked <span style={{fontFamily: MONO, color: C.teal}}>reducible</span>: list indexing on <span style={{fontFamily: MONO}}>s.val</span></div>
      </In>
      {S.on('slice') ? <Illus x={BX} y={BY - 50} o={S.lin('slice', 10)} t="bytes: for example" /> : null}
    </>
  );
};

// ================================================================ S0602 Two ways to index
const Connector: React.FC<{x: number; y: number; t: string; kind: 'key' | 'spare'; c: string; o?: number}> = ({x, y, t, kind, c, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o}}>
    <div style={{width: 260, height: 110, boxSizing: 'border-box', borderRadius: kind === 'key' ? '16px 4px 4px 16px' : '16px 50px 50px 16px', background: rgba(c, 0.14), border: `3px solid ${c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: monoStack(MONO), fontSize: 40, whiteSpace: 'pre'}}>{paintLean(t)}</div>
    {kind === 'key' ? <div style={{position: 'absolute', right: -40, top: 34, width: 40, height: 42, borderRadius: 6, background: c}} /> : <div style={{position: 'absolute', right: -52, top: 28, width: 46, height: 54, borderRadius: 10, border: `3px dashed ${c}`, fontFamily: MONO, fontSize: 22, color: c, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>0</div>}
    <div style={{position: 'absolute', left: 0, top: 120, fontFamily: FONT, fontSize: 22, fontWeight: 600, color: C.dim, width: 340}}>{kind === 'key' ? 'needs a proof i < s.length' : 'a default value out of bounds'}</div>
  </div>
);
export const S0602: React.FC = () => {
  const S = useS();
  const meet = S.ease('mismatch', 22);
  const d1 = S.sp('lem1'), d2 = S.sp('lem2');
  const err = S.on('error') ? (S.on('fix') ? 1 - S.lin('fix', 14) : S.lin('error', 10)) : 0;
  const LX = 140, RX = 1140, Y = 330;
  return (
    <>
      <H at={0}>Two ways to index</H>
      <In at="plain" x={0} y={0} from="left"><Connector x={LX + 150 * meet} y={Y} t="s[i]" kind="key" c={C.blue} /></In>
      <In at="bang" x={0} y={0} from="right"><Connector x={RX - 150 * meet} y={Y} t="s[i]!" kind="spare" c={C.amber} /></In>
      {S.on('mismatch') ? <>
        <div style={{position: 'absolute', left: 760, top: Y + 20, fontFamily: FONT, fontSize: 64, fontWeight: 900, color: C.red, opacity: meet * (1 - Math.max(d1, d2))}}>✕</div>
        <In at="mismatch" d={10} x={600} y={Y + 200}><Lab x={0} y={0} s={24} style={{position: 'relative'}}>different instances: they don't unify</Lab></In>
      </> : null}
      {S.on('lem2', 10) ? <div style={{position: 'absolute', left: LX + 150 + 300, top: Y + 40, width: RX - 150 - (LX + 150 + 300) - 10, height: 30, borderRadius: 15, background: `linear-gradient(90deg, ${C.violet}, ${C.green})`, opacity: S.lin('lem2', 12, 10), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 20, fontWeight: 800, color: C.bg}}>bridged by the two lemmas</div> : null}
      <In at="today" x={1260} y={250}><Chip color={C.teal} size={24} mono>s[i]! → s[i] when i is in bounds</Chip></In>
      {/* the two dongles */}
      {S.on('lem1') ? <div style={{position: 'absolute', left: 200, top: 620, opacity: Math.min(1, d1 * 1.5), transform: `translateY(${(1 - d1) * 40}px)`}}>
        <div style={{width: 1500, boxSizing: 'border-box', borderRadius: 14, background: P.panel, border: `2px solid ${rgba(C.violet, 0.7)}`, padding: '12px 22px', display: 'flex', gap: 24, alignItems: 'center'}}>
          <div style={{fontFamily: monoStack(MONO), fontSize: 28, whiteSpace: 'pre'}}>{paintLean('Slice.getElem!_Nat_eq')}</div>
          <div style={{fontFamily: monoStack(MONO), fontSize: 28, whiteSpace: 'pre', color: C.dim}}>{paintLean('v[i]! = v.val[i]!')}</div>
        </div>
      </div> : null}
      {S.on('lem2') ? <div style={{position: 'absolute', left: 200, top: 720, opacity: Math.min(1, d2 * 1.5), transform: `translateY(${(1 - d2) * 40}px)`}}>
        <div style={{width: 1500, boxSizing: 'border-box', borderRadius: 14, background: P.panel, border: `2px solid ${rgba(C.violet, 0.7)}`, padding: '12px 22px', display: 'flex', gap: 24, alignItems: 'center'}}>
          <div style={{fontFamily: monoStack(MONO), fontSize: 28, whiteSpace: 'pre'}}>{paintLean('List.Inhabited_getElem_eq_getElem!')}</div>
          <div style={{fontFamily: monoStack(MONO), fontSize: 28, whiteSpace: 'pre', color: C.dim}}>{paintLean('l[i] = l[i]!, given i < l.length')}</div>
        </div>
      </div> : null}
      {err > 0 ? <div style={{position: 'absolute', left: 200, top: 850, opacity: err, fontFamily: monoStack(MONO), fontSize: 24, color: C.red, whiteSpace: 'pre'}}>
        type mismatch: expected @GetElem.getElem (List α) … but got @GetElem.getElem (Slice α) …
      </div> : null}
      {S.on('error') ? <Illus x={200} y={900} t="message: for example" o={err} /> : null}
      <In at="fix" x={200} y={850}><Chip color={C.green} size={26} mono>simp</Chip></In>
    </>
  );
};
