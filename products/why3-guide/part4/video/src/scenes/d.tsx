// Chapters 6 and 7: what a for loop proves; splitting where you choose.
import React from 'react';
import {C, FONT, MONO, rgba, useS, Ring} from '../kit';
import {Code4, At, Txt, Badge, Head, Thread, lerp, clamp01, charW, SEC, W} from '../p4';
import {forObl, GOAL, SUBGOALS, WEIGHTS} from '../model';

// ---------------------------------------------------------------- S0601 Three obligations: hops on a number line
export const S0601: React.FC = () => {
  const S = useS();
  const T = [1, 2, 3, 4], tx = (v: number) => 300 + (v - 1) * 420, LY = 640;
  const hop = (i: number) => S.ease('body', 22, i * 22);
  const past = S.ease('past', 16);
  return (
    <>
      <Head c={SEC[5]}>What a for loop proves</Head>
      <At x={80} y={240} w={900}><Code4 code="for v=e1 to e2 do invariant { i } e3 done" size={32} tag="copied from the source" w={900} /></At>
      <At x={1020} y={250} w={820}>
        <Txt s={28} mono c={C.text}>e1 ↦ n1,  e2 ↦ n2 <span style={{fontFamily: FONT, color: C.dim, fontStyle: 'italic'}}>evaluated once</span></Txt>
        <Txt s={26} c={C.dim} style={{marginTop: 8}}>v: an int, not mutable · no variant needed: it always ends</Txt>
      </At>
      <Badge x={80} y={396} t="illustration: a loop from 1 to 3" />
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={180} y1={LY} x2={1740} y2={LY} stroke={C.line} strokeWidth={6} strokeLinecap="round" />
        {T.map(v => <g key={v}>
          <line x1={tx(v)} y1={LY - 16} x2={tx(v)} y2={LY + 16} stroke={C.dim} strokeWidth={4} />
          <text x={tx(v)} y={LY + 58} textAnchor="middle" fontFamily={MONO} fontSize={36} fontWeight={700} fill={C.text}>{v}</text>
        </g>)}
        <text x={tx(1)} y={LY + 98} textAnchor="middle" fontFamily={MONO} fontSize={28} fill={C.dim}>n1</text>
        <text x={tx(3)} y={LY + 98} textAnchor="middle" fontFamily={MONO} fontSize={28} fill={C.dim}>n2</text>
        {past > 0 ? <>
          <rect x={tx(4) - 34} y={LY - 30} width={68} height={104} rx={14} fill="none" stroke={W.unknown} strokeWidth={4} opacity={past} />
          <text x={tx(4)} y={LY + 112} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={700} fill={W.unknown} opacity={past}>n2 + 1</text>
        </> : null}
        {/* the flag at n1 */}
        {S.on('n1') ? <g opacity={S.lin('n1', 8)} transform={`translate(${tx(1)}, ${LY}) scale(1, ${S.ease('n1', 14)})`}>
          <line x1={0} y1={0} x2={0} y2={-120} stroke={C.text} strokeWidth={4} />
          <path d="M0,-120 L60,-104 L0,-88 Z" fill={W.proved} />
        </g> : null}
        {/* hops, each carrying one run of the body */}
        {[0, 1, 2].map(i => {
          const e = hop(i);
          if (e <= 0) return null;
          const x0 = tx(i + 1), x1 = tx(i + 2), mx = (x0 + x1) / 2, top = LY - 150;
          const d = `M${x0},${LY - 6} Q${mx},${top} ${x1},${LY - 6}`;
          const bx = (1 - e) * (1 - e) * x0 + 2 * (1 - e) * e * mx + e * e * x1, by = (1 - e) * (1 - e) * (LY - 6) + 2 * (1 - e) * e * top + e * e * (LY - 6);
          return <g key={i}>
            <path d={d} fill="none" stroke={i === 2 ? W.unknown : C.teal} strokeWidth={5} strokeDasharray="1200" strokeDashoffset={1200 * (1 - e)} />
            <g transform={`translate(${bx}, ${by - 28})`}>
              <rect x={-36} y={-22} width={72} height={44} rx={10} fill={C.panel2} stroke={C.teal} strokeWidth={3} />
              <text x={0} y={10} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={700} fill={C.text}>e3</text>
            </g>
          </g>;
        })}
      </svg>
      <At at="n1" d={8} x={130} y={460} w={500}><Txt s={30} c={W.proved} w={700} mono>prove: i[v ← n1]</Txt></At>
      <At at="body" d={10} x={100} y={800} w={1720}>
        <Txt s={30} c={C.teal} w={700} mono center>prove: i at v ⇒ i at v + 1, after one run of the body</Txt>
        <Txt s={26} c={C.dim} center>one formula, for every v from n1 to n2</Txt>
      </At>
      <At at="past" d={6} x={1060} y={430} w={800}><Txt s={30} c={W.unknown} w={700} mono style={{whiteSpace: 'nowrap'}}>assumed after the loop: i[v ← n2 + 1]</Txt></At>
      <At at="past" d={16} x={100} y={920} w={1720}><Txt s={26} c={C.dim} i center>corrected: the preservation step runs the body once, between i at v and i at v + 1</Txt></At>
    </>
  );
};

// ---------------------------------------------------------------- S0602 Edge cases: three till receipts
const Receipt: React.FC<{x: number; at: string; n1: number; n2: number; note?: React.ReactNode}> = ({x, at, n1, n2, note}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const o = forObl(n1, n2);
  const p = S.ease(at, 30);
  const rows: [string, string, string?][] = [
    ['h', `for v = ${n1} to ${n2}`], ['m', `runs ${o.runs} time${o.runs === 1 ? '' : 's'}`], ['k', 'PROVE'],
    ...(o.prove.length ? o.prove.map(t => ['l', t] as [string, string]) : [['l', 'nothing'] as [string, string]]),
    ['k', 'ASSUME AFTER'], ...(o.assume.length ? o.assume.map(t => ['l', t] as [string, string]) : [['l', 'nothing'] as [string, string]]),
  ];
  const H = 70 + rows.length * 50;
  return (
    <div style={{position: 'absolute', left: x, top: 260, width: 520, height: H * p + 24, overflow: 'hidden', color: C.text}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 520, height: H, background: '#f4f2ea', padding: '26px 30px', boxSizing: 'border-box', boxShadow: '0 14px 30px rgba(0,0,0,0.45)', color: '#222'}}>
        {rows.map(([k, t], i) => (
          <div key={i} style={{fontFamily: k === 'k' ? FONT : MONO, fontSize: k === 'h' ? 32 : 24, fontWeight: k === 'h' || k === 'k' ? 800 : 500,
            letterSpacing: k === 'k' ? 3 : 0, color: k === 'k' ? '#7a6d52' : t === 'nothing' ? '#9a9a9a' : '#222', height: 50, display: 'flex', alignItems: 'center',
            borderBottom: k === 'h' ? '2px dashed #bbb' : undefined}}>{t}</div>
        ))}
      </div>
      {/* torn edge */}
      <svg width={520} height={24} style={{position: 'absolute', left: 0, top: H * p}}>
        <path d={`M0,0 ${Array.from({length: 26}, (_, i) => `L${i * 20 + 10},16 L${i * 20 + 20},0`).join(' ')} Z`} fill="#f4f2ea" />
      </svg>
      {note}
    </div>
  );
};
export const S0602: React.FC = () => {
  const S = useS();
  return (
    <>
      <Head c={SEC[5]}>Two edge cases</Head>
      <Receipt x={110} at="base" n1={1} n2={3} />
      <Receipt x={700} at="e43" n1={4} n2={3} />
      <Receipt x={1290} at="e53" n1={5} n2={3} />
      <At at="e43" d={20} x={700} y={700} w={520}><Txt s={26} c={C.gold}>empty by exactly one: the exit fact must be proved</Txt></At>
      <At at="e53" d={20} x={1290} y={700} w={520}><Txt s={26} c={C.gold}>further past the end: a no-op</Txt></At>
      <At at="geq" x={1290} y={790} w={560}>
        <Txt s={28} c={W.invalid} w={700} mono>invariant v ≥ 5 at v = 4: false</Txt>
        <Txt s={26} c={C.dim}>so nothing may be assumed after</Txt>
      </At>
      <At at="down" x={110} y={850}><span style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.teal, border: `2px solid ${C.teal}`, borderRadius: 30, padding: '6px 20px', background: rgba(C.teal, 0.12)}}>for v = e1 downto e2</span></At>
      <At at="range" x={600} y={850}><span style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.teal, border: `2px solid ${C.teal}`, borderRadius: 30, padding: '6px 20px', background: rgba(C.teal, 0.12)}}>v: a range type</span></At>
    </>
  );
};

// ---------------------------------------------------------------- S0701 Four connectives: two-faced cards
export const CONN = [
  {op: 'A && B', f1: 'as a goal', t1: ['A, then', 'A -> B'], f2: 'as a hypothesis', t2: ['A /\\ B']},
  {op: 'A || B', f1: 'in a case split', t1: ['A, then', 'not A /\\ B'], f2: 'as a goal', t2: ['A \\/ B']},
  {op: 'A by B', f1: 'as a goal', t1: ['B, and', 'B -> A'], f2: 'as a hypothesis', t2: ['A', '(the proof is dropped)']},
  {op: 'A so B', f1: 'as a goal', t1: ['A, and', 'A -> B'], f2: 'as a hypothesis', t2: ['A /\\ B', '(both)']},
];
const CW = 400, CH = 440, CX = (i: number) => 110 + i * 435, CY = 300;
const Face: React.FC<{op: string; k: string; t: string[]; c: string; recap?: [string, string[]]}> = ({op, k, t, c, recap}) => (
  <div style={{position: 'absolute', inset: 0, borderRadius: 22, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `3px solid ${c}`, padding: '26px 28px', boxSizing: 'border-box', backfaceVisibility: 'hidden', color: C.text}}>
    <div style={{fontFamily: MONO, fontSize: 44, fontWeight: 800, color: C.text}}>{op}</div>
    <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: c, letterSpacing: 2, textTransform: 'uppercase', marginTop: 26}}>{k}</div>
    {t.map((s, i) => <div key={i} style={{fontFamily: /^\(/.test(s) || /, (then|and)$/.test(s) ? FONT : MONO, fontSize: /^\(/.test(s) ? 26 : 34, fontWeight: 600, color: /^\(/.test(s) ? C.dim : C.text, marginTop: 14}}>{s}</div>)}
    {recap ? <div style={{position: 'absolute', left: 28, right: 20, bottom: 22, borderTop: `2px solid ${rgba(C.violet, 0.5)}`, paddingTop: 10}}>
      <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.violet, letterSpacing: 1.5, textTransform: 'uppercase'}}>{recap[0]}</div>
      <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 600, color: C.text, marginTop: 4}}>{recap[1].join(' ')}</div>
    </div> : null}
  </div>
);
export const S0701: React.FC = () => {
  const S = useS();
  const sets = ['aa', 'oo', 'by', 'so'];
  const flips: [string, number][] = [['oo', -14], ['by', -14], ['byh', 0], ['soh', 0]];
  return (
    <>
      <Head c={SEC[6]}>Four connectives</Head>
      <At x={100} y={226} w={1720}><Txt s={28} c={C.dim}>Each card: how the formula splits as a goal, then (flipped) what it gives as a hypothesis.</Txt></At>
      {CONN.map((c, i) => {
        if (!S.on(sets[i])) return null;
        const set = S.ease(sets[i], 16);
        const fl = S.ease(flips[i][0], 18, flips[i][1]);
        return (
          <div key={i} style={{position: 'absolute', left: CX(i), top: CY + (1 - set) * 60, width: CW, height: CH, opacity: set, perspective: 1400}}>
            <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateY(${180 * fl}deg)`}}>
              <Face op={c.op} k={c.f1} t={c.t1} c={C.violet} />
              <div style={{position: 'absolute', inset: 0, transform: 'rotateY(180deg)', backfaceVisibility: 'hidden', transformStyle: 'preserve-3d'}}>
                <Face op={c.op} k={c.f2} t={c.t2} c={C.gold} recap={[c.f1, c.t1.map(x => x.replace(/, (then|and)$/, ';'))]} />
              </div>
            </div>
          </div>
        );
      })}
      <At at="soh" d={20} x={100} y={790} w={1720}>
        <div style={{display: 'flex', gap: 36, justifyContent: 'center'}}>
          <Txt s={28} c={C.violet} w={700}>■ goal face (the split)</Txt>
          <Txt s={28} c={C.gold} w={700}>■ other face</Txt>
        </div>
      </At>
    </>
  );
};

// ---------------------------------------------------------------- S0702 Pause: how many subgoals?
export const S0702: React.FC = () => {
  const S = useS();
  return (
    <>
      <Head c={SEC[6]}>How many subgoals?</Head>
      {CONN.map((c, i) => (
        <div key={i} style={{position: 'absolute', left: 260 + i * 360, top: 860, width: 320, height: 96, borderRadius: 16, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`,
          border: `3px solid ${C.violet}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 36, fontWeight: 800, color: C.text, opacity: 0.85}}>{c.op}</div>
      ))}
      <At at="f" x={0} y={400} w={1920}><Txt s={64} mono w={700} center>{GOAL}</Txt></At>
      <At at="f" d={10} x={0} y={560} w={1920}><Txt s={40} w={700} center c={C.text}>How many subgoals after full splitting?</Txt></At>
      <Ring x={1740} y={190} />
    </>
  );
};

// ---------------------------------------------------------------- S0703 Four: cut along the joints
const Scissors: React.FC<{x: number; y: number; o: number; open: number}> = ({x, y, o, open}) => (
  <g transform={`translate(${x}, ${y})`} opacity={o}>
    <g transform={`rotate(${-14 * open})`}><line x1={0} y1={0} x2={0} y2={-70} stroke={C.slate} strokeWidth={7} strokeLinecap="round" /><circle cx={0} cy={14} r={12} fill="none" stroke={C.slate} strokeWidth={5} /></g>
    <g transform={`rotate(${14 * open})`}><line x1={0} y1={0} x2={0} y2={-70} stroke={C.slate} strokeWidth={7} strokeLinecap="round" /><circle cx={0} cy={14} r={12} fill="none" stroke={C.slate} strokeWidth={5} /></g>
  </g>
);
export const S0703: React.FC = () => {
  const S = useS();
  const fs = 56, cw = charW(fs), x0 = 960 - (GOAL.length * cw) / 2, FY = 330;
  const pos = (tok: string) => x0 + (GOAL.indexOf(tok) + tok.length / 2) * cw;
  const cuts = ['&&', 'by', 'so'];
  const cards = SUBGOALS.map((g, i) => ({...g, x: 90 + i * 440, cue: `s${i + 1}`}));
  return (
    <>
      <Head c={SEC[6]}>Four</Head>
      <Badge x={1500} y={150} t="scissors: illustration" />
      <div style={{position: 'absolute', left: x0, top: FY - fs * 0.7, fontFamily: MONO, fontSize: fs, fontWeight: 700, color: C.text, whiteSpace: 'pre'}}>
        {GOAL.split('').map((ch, i) => {
          const hit = cuts.some(t => { const j = GOAL.indexOf(t); return i >= j && i < j + t.length; });
          return <span key={i} style={{color: hit ? C.gold : C.text}}>{ch}</span>;
        })}
      </div>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {cuts.map((t, k) => {
          const e = S.ease('four', 14, k * 14);
          if (e <= 0) return null;
          const x = pos(t);
          return <g key={t}>
            <line x1={x} y1={FY - 70} x2={x} y2={lerp(FY - 70, FY + 50, e)} stroke={C.gold} strokeWidth={3} strokeDasharray="8 6" />
            <Scissors x={x} y={lerp(FY - 70, FY + 60, e)} o={1 - S.lin('four', 8, k * 14 + 16)} open={Math.abs(Math.sin(e * Math.PI * 3))} />
          </g>;
        })}
        {cards.map((c, i) => <Thread key={i} x1={pos(c.from)} y1={FY + 30} x2={c.x + 205} y2={560} p={S.ease(c.cue, 16)} c={C.gold} w={3} dash />)}
      </svg>
      {cards.map((c, i) => (
        <At key={i} at={c.cue} x={c.x} y={560} w={410}>
          <div style={{borderRadius: 18, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `3px solid ${C.gold}`, padding: '18px 18px', height: 230, boxSizing: 'border-box', color: C.text}}>
            <Txt s={26} c={C.dim} w={700}>subgoal {i + 1} · from {c.from}</Txt>
            <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text, marginTop: 14, whiteSpace: 'nowrap'}}>{c.f}</div>
            <Txt s={26} c={C.gold} i style={{marginTop: 14}}>{c.cap}</Txt>
          </div>
        </At>
      ))}
    </>
  );
};

// ---------------------------------------------------------------- S0704 Binding and chains: a set of scale weights
export const S0704: React.FC = () => {
  const S = useS();
  const PX = 960, PY = 520;
  const cues = ['not', 'and', 'or', 'loose'];
  let torque = 0;
  WEIGHTS.forEach((w, i) => { torque += w.m * w.x * S.ease(cues[i], 24, 6); });
  const ang = torque / 420;
  const hs = [160, 126, 100, 64];
  return (
    <>
      <Head c={SEC[6]} sub="heaviest binds tightest">Binding and chains</Head>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <polygon points={`${PX},${PY} ${PX - 60},${PY + 110} ${PX + 60},${PY + 110}`} fill={C.panel2} stroke={C.slate} strokeWidth={3} />
        <g transform={`rotate(${ang}, ${PX}, ${PY})`}>
          <rect x={PX - 760} y={PY - 10} width={1520} height={20} rx={10} fill="#8a6d2f" stroke="#c9a24a" strokeWidth={3} />
          {WEIGHTS.map((w, i) => {
            const s = S.sp(cues[i], 0, {damping: 12});
            if (!S.on(cues[i])) return null;
            const h = hs[i], y = PY - 10 - h - (1 - Math.min(1, s)) * 160;
            // the loosest four are separate small weights; the others are one block each, heavier = bigger
            const parts = i === 3 ? w.t.split(/\s+/) : [w.t];
            const wd = i === 3 ? 96 : [230, 210, 180][i];
            return <g key={i} opacity={Math.min(1, s * 2)}>
              {parts.map((t, j) => {
                const x = PX + w.x + (j - (parts.length - 1) / 2) * (wd + 12);
                return <g key={j}>
                  <path d={`M${x - wd / 2},${y + h} L${x - wd / 2 + 14},${y} L${x + wd / 2 - 14},${y} L${x + wd / 2},${y + h} Z`} fill="#b48a35" stroke="#e8c46a" strokeWidth={3} />
                  <text x={x} y={y + h / 2 + 11} textAnchor="middle" fontFamily={MONO} fontSize={i === 3 ? 30 : 36} fontWeight={800} fill="#2a1d05">{t}</text>
                </g>;
              })}
            </g>;
          })}
        </g>
      </svg>
      <At at="chains" x={140} y={690} w={1640}>
        <div style={{display: 'flex', alignItems: 'center', gap: 30, fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.text}}>
          <span>A {'<->'} B {'<->'} C</span>
          <span style={{color: C.dim, opacity: S.lin('chains', 10, 16)}}>means</span>
          <span style={{color: C.gold, opacity: S.lin('chains', 10, 24)}}>(A {'<->'} B) /\ (B {'<->'} C)</span>
        </div>
        <Txt s={26} c={C.dim} style={{marginTop: 6, opacity: S.lin('chains', 10, 30)}}>all the others are right-associative</Txt>
      </At>
      <At at="rej" x={140} y={820} w={900}>
        <div style={{display: 'flex', alignItems: 'center', gap: 24}}>
          <span style={{position: 'relative', fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.text}}>
            A {'<->'} B {'->'} C
            <span style={{position: 'absolute', left: -6, top: '50%', height: 6, borderRadius: 3, background: W.invalid, width: `${104 * S.ease('rej', 12, 8)}%`}} />
          </span>
          <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: W.invalid, opacity: S.lin('rej', 8, 16)}}>rejected: add brackets</span>
        </div>
      </At>
      <At at="attrs" x={1100} y={820} w={760}>
        <div style={{display: 'flex', gap: 18, alignItems: 'center'}}>
          {['[@stop_split]', '[@case_split]'].map(t => <span key={t} style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.bg, background: C.amber, borderRadius: 8, padding: '4px 14px'}}>{t}</span>)}
        </div>
        <Txt s={26} c={C.dim} style={{marginTop: 8}}>finer control over splitting</Txt>
      </At>
    </>
  );
};
