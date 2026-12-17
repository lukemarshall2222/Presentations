// Scenes for section 5: Answer Verifier (S5-1 … S5-7)
import React from 'react';
import {outline} from '@remotion/effects/outline';
import {C, rgba, useS, Svg, H, MONO, Arrow} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Tx, Draw, Grid, Bridge, bridgeAt, swayOf, Solver, Courier, Slot, slotW, ORDER, FKey, Pill, Bubble, Pencil, Mark, MiniReceipt, txt, lerp, clamp01, mix, bump, wob} from '../motifs';

// ---------------------------------------------------------------- S5-1
const Q19 = 60, G19X = 690, G19Y = 240;
type Ent = {n: string; r: number; c: number; len: number; dn?: boolean};
const ENTS: Ent[] = [
  {n: 'totalAdmissionFund', r: 1, c: 0, len: 6},
  {n: 'isLowSeason', r: 0, c: 2, len: 4, dn: true},
  {n: 'isEntryAllowed', r: 3, c: 2, len: 6},
  {n: 'admissionFee', r: 1, c: 5, len: 5, dn: true},
  {n: 'baseFee', r: 5, c: 4, len: 5},
  {n: 'ageClass', r: 2, c: 7, len: 3, dn: true},
];
const cells19 = () => {
  const o: Record<string, boolean> = {};
  ENTS.forEach(e => { for (let i = 0; i < e.len; i++) o[e.dn ? `${e.r + i},${e.c}` : `${e.r},${e.c + i}`] = true; });
  return Object.keys(o).map(k => k.split(',').map(Number));
};
// S5-1: an answer cut at its "since"; the halves fitting only the grid's existing slots (outline)
export const F19: React.FC = () => {
  const S = useS();
  const cells = cells19();
  // outline: width 0 → 6 over 18.88–19.5 s, held to ~21.5 s; then plain rims while the fill returns by 23.52 s
  const ow = Math.round(Math.max(0, Math.min(6, 6 * S.lin('18.88s', S.at('19.50s') - S.at('18.88s')))));
  const fxOn = S.on('18.88s') && !S.on('21.50s');
  const rimOnly = S.on('18.88s') && !S.on('23.52s');
  const fillBack = S.lin('21.50s', S.at('23.52s') - S.at('21.50s'));
  const cut = S.ease('9.96s', 14);
  const vio = S.on('17.68s');
  const rise = S.ease('20.40s', 22);
  const BW = 1340, BX = (1920 - BW) / 2, BY = 700;
  const pStart = {x: 200, y: 830}, cStart = {x: 1120, y: 830};
  const pEnd = {x: G19X + 6, y: G19Y + 1 * Q19 + 10}, cEnd = {x: G19X + 2 * Q19 + 6, y: G19Y + 3 * Q19 + 10};
  const cellRect = (r: number, c: number) => ({x: G19X + c * Q19, y: G19Y + r * Q19});
  const showDesc = S.on('22.92s');
  return (
    <>
      <H color={C.amber}>From an answer to a claim</H>
      <Lb at="2.48s" x={1440} y={146} s={30} c={C.amber}><Pill c={C.amber} s={30}>Answer Verifier</Pill></Lb>
      {/* the grid of entry slots: filled squares, or rims only while the outline runs */}
      {!rimOnly ? (
        <Svg>{cells.map(([r, c]) => { const p = cellRect(r, c); return <rect key={`${r},${c}`} x={p.x} y={p.y} width={Q19} height={Q19} fill={rgba(C.blue, lerp(0.06, 0.28, S.on('21.50s') ? fillBack : 1))} stroke={C.blue} strokeWidth={3} />; })}</Svg>
      ) : fxOn ? (
        <Fx x={G19X - 20} y={G19Y - 20} w={9 * Q19 + 40} h={6 * Q19 + 40} effects={[outline({width: ow, color: '#6aa9ff', opacity: 1, outlineOnly: false, edgeSimplification: 0})]}>
          <svg width={9 * Q19 + 40} height={6 * Q19 + 40} style={{position: 'absolute', left: 0, top: 0}}>
            {ENTS.map((e, i) => <rect key={i} x={20 + e.c * Q19 + 4} y={20 + e.r * Q19 + 4} width={(e.dn ? 1 : e.len) * Q19 - 8} height={(e.dn ? e.len : 1) * Q19 - 8} rx={6} fill="#191d25" />)}
          </svg>
        </Fx>
      ) : (
        <Svg>{ENTS.map((e, i) => <rect key={i} x={G19X + e.c * Q19 + 4} y={G19Y + e.r * Q19 + 4} width={(e.dn ? 1 : e.len) * Q19 - 8} height={(e.dn ? e.len : 1) * Q19 - 8} rx={6} fill={rgba(C.blue, 0.06 * fillBack)} stroke={C.blue} strokeWidth={5} />)}</Svg>
      )}
      {/* slot names, outside the effect layer */}
      <Svg>
        {ENTS.map((e, i) => {
          const lit = (e.n === 'totalAdmissionFund' || e.n === 'isEntryAllowed') && rise >= 1;
          const o = S.on('18.88s') ? 1 : 0.55;
          return e.dn
            ? <Tx key={i} x={G19X + (e.c + 0.5) * Q19} y={G19Y + e.r * Q19 - 12} s={24} c={lit ? C.amber : C.blue} w={600} mono o={o}>{e.n}</Tx>
            : <Tx key={i} x={G19X + e.c * Q19 - 12} y={G19Y + (e.r + 0.62) * Q19} s={24} c={lit ? C.amber : C.blue} w={600} a="end" mono o={o}>{e.n}</Tx>;
        })}
        {showDesc ? <g opacity={S.lin('22.92s', 10)}>
          <line x1={G19X + 6 * Q19 + 8} y1={G19Y + 1.5 * Q19} x2={1290} y2={G19Y + 1.5 * Q19 - 50} stroke={rgba(C.paper, 0.6)} strokeWidth={2} />
          <line x1={G19X + 8 * Q19 + 8} y1={G19Y + 3.5 * Q19} x2={1290} y2={G19Y + 3.5 * Q19 + 40} stroke={rgba(C.paper, 0.6)} strokeWidth={2} />
        </g> : null}
      </Svg>
      <Lb at="22.92s" x={1300} y={G19Y + 1.5 * Q19 - 72} s={30} c={C.paper} wt={600} it>money the visitor can spend</Lb>
      <Lb at="22.92s" x={1300} y={G19Y + 3.5 * Q19 + 22} s={30} c={C.paper} wt={600} it>whether the visitor can enter</Lb>
      {/* the answer, cut in two */}
      {S.on('4.08s') && cut <= 0 ? (
        <div style={{position: 'absolute', left: BX, top: BY, opacity: S.lin('4.08s', 8)}}>
          <Bubble who="bot" s={42}>Since you have at least $50, you can enter the park.</Bubble>
        </div>
      ) : null}
      {cut > 0 ? (
        <>
          <div style={{position: 'absolute', left: lerp(BX, 160, cut), top: BY, width: 700, boxSizing: 'border-box', padding: '16px 24px', borderRadius: 12, border: `3px solid ${C.amber}`, background: rgba(C.amber, 0.12), ...txt(36, 600, C.amber), whiteSpace: 'normal'}}>
            {S.on('10.96s') ? <><b style={{color: C.amber}}>premise P:</b> you have at least $50</> : 'Since you have at least $50,'}
          </div>
          <div style={{position: 'absolute', left: 900, top: BY + 14, ...txt(48, 700, C.amber, true), opacity: S.lin('13.76s', 8)}}>⇒</div>
          <div style={{position: 'absolute', left: lerp(BX + 640, 1000, cut), top: BY, width: 760, boxSizing: 'border-box', padding: '16px 24px', borderRadius: 12, border: `3px solid ${C.amber}`, background: rgba(C.amber, 0.12), ...txt(36, 600, C.amber), whiteSpace: 'normal'}}>
            {S.on('13.76s') ? <><b style={{color: C.amber}}>conclusion C:</b> you can enter the park</> : 'you can enter the park.'}
          </div>
        </>
      ) : null}
      {/* the violet logic pieces, rising into their slots */}
      {vio ? [0, 1].map(i => {
        const a = i === 0 ? pStart : cStart, b = i === 0 ? pEnd : cEnd;
        const x = lerp(a.x, b.x, rise), y = lerp(a.y, b.y, rise) - Math.sin(rise * Math.PI) * 60;
        const sc = lerp(1, i === 0 ? 0.6 : 0.8, rise);
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, transform: `scale(${sc})`, transformOrigin: 'top left', opacity: S.lin('17.68s', 8), padding: '4px 12px', borderRadius: 8, background: rgba(C.violet, rise >= 1 ? 0.3 : 0.16), border: `2px solid ${C.violet}`, ...txt(30, 600, C.violet, true), color: i === 0 ? rgba(C.violet, 1 - clamp01((rise - 0.5) * 2)) : C.violet}}>
            {i === 0 ? '(>= totalAdmissionFund 50)' : 'isEntryAllowed'}
          </div>
        );
      }) : null}
      <Lb at="18.88s" x={100} y={G19Y + 6 * Q19 + 30} w={1720} center s={30} c={C.blue} wt={700}>only the policy model's own variables</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S5-2
export const SLIPS = [
  {p: 'P: senior ∧ lowSeason ∧ fund = 35.4', c: '(not isEntryAllowed)'},
  {p: 'P: lowSeason ∧ fund = 35.4 ∧ senior', c: '(= isEntryAllowed false)'},
  {p: 'P: fund = 35.4 ∧ senior ∧ lowSeason', c: '(not (= isEntryAllowed true))'},
];
/** A slip: one translation of the claim. col: violet (unchecked) or amber (passed). */
export const Slip: React.FC<{x: number; y: number; w?: number; i: number; col?: string; solid?: number; o?: number; c?: string; s?: number}> = ({x, y, w = 600, i, col = C.violet, solid = 0, o = 1, c, s = 26}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, boxSizing: 'border-box', padding: '10px 18px', borderRadius: 10, background: rgba(col, 0.1 + 0.12 * solid), border: `2.5px ${solid > 0.5 ? 'solid' : 'dashed'} ${col}`, opacity: o}}>
    <div style={{...txt(s - 2, 500, C.text, true)}}>{SLIPS[i].p}</div>
    <div style={{...txt(s, 700, col, true), marginTop: 6}}>C: {c || SLIPS[i].c}</div>
  </div>
);
// S5-2: three couriers on three ropes; proof links overruling a word diff
export const F20: React.FC = () => {
  const S = useS();
  const BX1 = 470, BX2 = 900, RY = [300, 400, 500];
  const go = S.ease('5.68s', 30);
  const one = S.ease('3.84s', 10);
  const amber = S.lin('20.16s', 12);
  const col = mix(C.violet, C.amber, amber);
  const SX = 960, SY = [250, 380, 510];
  return (
    <>
      <H color={C.violet}>Three couriers</H>
      <Lb at="1.20s" x={100} y={250} w={340} s={26} c={C.paper} wt={600} wrap style={{boxSizing: 'border-box', padding: '12px 16px', borderRadius: 14, border: `2px solid ${rgba(C.paper, 0.45)}`, background: C.panel2}}>senior · low season · $35.40: can I get in?</Lb>
      <Lb at="1.20s" d={4} x={100} y={420} w={340} s={28} c={C.paper} wt={600} wrap style={{boxSizing: 'border-box', padding: '12px 16px', borderRadius: 14, border: `2.5px solid ${rgba(C.paper, 0.75)}`, background: rgba(C.paper, 0.16)}}>No, $35.40 is not enough.</Lb>
      <Svg>
        {RY.map((y, i) => S.on('5.68s') || i === 1 ? <Bridge key={i} x1={BX1} y1={y} x2={BX2} y2={y} sag={26} w={0.45} o={i === 1 ? 1 : S.lin('5.68s', 8)} sway={go > 0 && go < 1 ? Math.sin(S.f / 3 + i) * 6 : 0} /> : null)}
        {S.on('3.84s') ? RY.map((y, i) => {
          if (i !== 1 && !S.on('5.68s')) return null;
          const t = S.on('5.68s') ? go : 0;
          const b = bridgeAt(BX1, y, BX2, y, t, 0, 26);
          const startX = 460, startY = 470;
          const x = S.on('5.68s') ? b.x : lerp(startX, BX1, one), yy = S.on('5.68s') ? b.y - 30 : lerp(startY, y - 30, one);
          return t < 1 || !S.on('9.84s') ? <Courier key={i} x={x} y={yy} s={1.1} o={S.on('9.84s') ? 1 - S.lin('9.84s', 8) : 1} /> : null;
        }) : null}
        {S.on('11.76s') ? <Solver x={1760} y={290} light={S.on('14.96s') ? 1 : 0.3} o={S.lin('11.76s', 10)} w={240} /> : null}
        {/* proof links */}
        {[0, 1].map(i => <Draw key={i} d={`M${SX + 610},${SY[i] + 60} C${SX + 680},${SY[i] + 70} ${SX + 680},${SY[i + 1] + 50} ${SX + 610},${SY[i + 1] + 60}`} p={S.ease('14.96s', 14, i * 6)} c={C.green} w={4} len={300} />)}
        {S.on('14.96s') ? [0, 1].map(i => <Tx key={i} x={SX + 668} y={(SY[i] + SY[i + 1]) / 2 + 72} s={32} c={C.green} w={800} o={S.lin('14.96s', 8, 10 + i * 6)}>⇔</Tx>) : null}
      </Svg>
      {[0, 1, 2].map(i => S.on('9.84s') ? <Slip key={i} x={SX} y={SY[i]} i={i} col={col} solid={amber} o={S.lin('9.84s', 8, i * 4)} /> : null)}
      <Illus x={SX} y={SY[0] - 40} t="for example; variable names simplified" at="9.84s" />
      <Lb at="14.96s" d={14} x={1660} y={420} s={30} c={C.green} wt={700}>proved equivalent</Lb>
      {/* the word diff, flashed and struck */}
      {S.on('16.24s') ? (
        <div style={{position: 'absolute', left: SX, top: 650, display: 'flex', alignItems: 'center', gap: 20, opacity: S.lin('16.24s', 6)}}>
          <div style={{position: 'relative', ...txt(30, 700, C.red, true), padding: '6px 16px', borderRadius: 10, border: `2px solid ${C.red}`, background: rgba(C.red, 0.12 * (1 + bump(S.lin('16.24s', 16))))}}>
            word diff: not · = false · not (= … true)
            <div style={{position: 'absolute', left: -6, right: -6, top: '50%', height: 4, background: C.red, transform: `scaleX(${S.ease('16.80s', 10)})`, transformOrigin: 'left'}} />
          </div>
          <div style={{...txt(32, 800, C.red), opacity: S.lin('16.80s', 8, 6)}}>not this</div>
        </div>
      ) : null}
      <Lb at="23.68s" x={100} y={620} s={30} c={C.amber} wt={700} from="pop"><span style={{...txt(64, 800, C.amber, true)}}>3/3</span>  <span style={{color: C.amber}}>confidence</span></Lb>
      <Lb at="20.16s" x={100} y={560} s={30} c={C.amber} wt={700}>same meaning, different wording: fine</Lb>
      {/* the fine print */}
      {S.on('24.64s') ? (() => {
        const a = S.lin('27.20s', 8), b = S.lin('30.24s', 8);
        const box = (p: number, c: string): React.CSSProperties => ({color: C.text, background: rgba(c, 0.25 * p), borderRadius: 6, boxShadow: p > 0 ? `0 0 0 2px ${rgba(c, 0.8 * p)}` : undefined, padding: '0 4px'});
        return (
          <div style={{position: 'absolute', left: 0, top: 800, width: 1920, textAlign: 'center', ...txt(38, 500, C.text, true), opacity: S.lin('24.64s', 10)}}>
            cf = |{'{'} T : <span style={box(a, C.green)}>T ⊨ (P ⇒ C)</span> and <span style={box(b, C.amber)}>T ⊭ ¬P</span> {'}'}| / 3
          </div>
        );
      })() : null}
      <Lb at="24.64s" d={4} x={0} y={750} w={1920} center s={26} c={C.dim} wt={700} style={{letterSpacing: 2, textTransform: 'uppercase'}}>strictly speaking</Lb>
      <Lb at="27.20s" x={360} y={880} w={600} center s={28} c={C.green} wt={700}>each translation implies the claim</Lb>
      <Lb at="30.24s" x={980} y={880} w={600} center s={28} c={C.amber} wt={700}>without making P impossible</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S5-3
// S5-3: two readings pencilled into one square; a threshold dial neither reaches
export const F21: React.FC = () => {
  const S = useS();
  const reg = S.ease('4.56s', 22);
  const GX = 1330, GY = 236, Q = 48;
  const sq = {x: GX + 4 * Q, y: GY + 3 * Q};
  const pen = S.lin('14.32s', 12);
  const out = S.ease('18.04s', 20);
  const DX = 1130, DY = 470;
  const dialA = (k: number) => Math.PI * (1 - k / 3);
  return (
    <>
      <H color={C.violet}>When couriers disagree</H>
      {/* three slips, regrouping into two candidate claims */}
      {[0, 1, 2].map(i => {
        const x = 100, y0 = 236 + i * 120;
        const y = i < 2 ? lerp(y0, 236 + i * 20, reg) : lerp(y0, 470, reg);
        const third = i === 2 && S.on('2.48s');
        const o = i === 1 ? 1 - reg : 1;
        return <Slip key={i} x={x} y={y} w={600} i={i} col={third ? C.violet : C.amber} solid={third ? 0 : 1} c={third ? 'needsCredits' : undefined} o={o} s={24} />;
      })}
      <Illus x={460} y={428} t="for example" at="2.48s" />
      <Svg>
        {S.on('4.56s') ? <g opacity={S.lin('4.56s', 10, 10)}>
          <Tx x={100} y={410} s={30} c={C.amber} w={800} a="start">claim A: C = ¬isEntryAllowed</Tx>
          <Tx x={100} y={650} s={30} c={C.violet} w={800} a="start">claim B: C = needsCredits</Tx>
          <Courier x={740} y={300} s={0.9} slip={false} /><Courier x={790} y={300} s={0.9} slip={false} />
          <Courier x={740} y={540} s={0.9} slip={false} />
        </g> : null}
        {/* threshold dial */}
        {S.on('10.48s') ? <g opacity={S.lin('10.48s', 10)}>
          <path d={`M${DX - 100},${DY} A100,100 0 0 1 ${DX + 100},${DY}`} fill="none" stroke={C.line} strokeWidth={14} />
          {[0, 1, 2, 3].map(k => <line key={k} x1={DX + Math.cos(dialA(k)) * 84} y1={DY - Math.sin(dialA(k)) * 84} x2={DX + Math.cos(dialA(k)) * 116} y2={DY - Math.sin(dialA(k)) * 116} stroke={k === 3 ? C.text : C.dim} strokeWidth={k === 3 ? 6 : 3} />)}
          <line x1={DX} y1={DY} x2={DX + Math.cos(dialA(3)) * 90} y2={DY - Math.sin(dialA(3)) * 90} stroke={C.text} strokeWidth={6} strokeLinecap="round" />
          <circle cx={DX} cy={DY} r={10} fill={C.text} />
          <Tx x={DX} y={DY + 46} s={28} c={C.text} w={700}>threshold 3/3</Tx>
        </g> : null}
      </Svg>
      <Lb at="7.20s" x={850} y={268} s={40} c={C.amber} wt={800} mono>2/3</Lb>
      <Lb at="9.44s" x={850} y={508} s={40} c={C.violet} wt={800} mono>1/3</Lb>
      <Lb at="12.48s" x={850} y={320} s={26} c={C.red} wt={700}>✗ below 3/3</Lb>
      <Lb at="12.48s" d={4} x={850} y={560} s={26} c={C.red} wt={700}>✗ below 3/3</Lb>
      <Svg>
        <Grid x={GX} y={GY} q={Q} ink={0.7} hl={S.on('14.32s') ? {'3,4': C.violet} : {}} sw={2.5} />
        {pen > 0 ? <g opacity={pen * (1 - out * 0.8)}>
          <Tx x={sq.x + Q / 2} y={sq.y + Q * 0.62} s={24} c={rgba(C.violet, 0.85)} w={500} mono>¬isEntryAllowed</Tx>
          <Tx x={sq.x + Q / 2 + 5} y={sq.y + Q * 0.72} s={24} c={rgba(C.violet, 0.6)} w={500} mono>needsCredits</Tx>
        </g> : null}
        {S.on('16.76s') ? <Slot x={1010} y={640} k="AMBIG" q={36} ink={S.lin('16.76s', 20)} /> : null}
      </Svg>
      <Lb at="16.76s" x={1010} y={592} s={26} c={C.dim} wt={600}>finding</Lb>
      {/* the two readings, slid out side by side */}
      {out > 0 ? <>
        <div style={{position: 'absolute', left: lerp(sq.x, 480, out), top: lerp(sq.y, 740, out), opacity: out, padding: '6px 16px', borderRadius: 10, border: `2px dashed ${C.violet}`, ...txt(28, 600, C.violet, true)}}>reading 1: ¬isEntryAllowed</div>
        <div style={{position: 'absolute', left: lerp(sq.x, 1040, out), top: lerp(sq.y, 740, out), opacity: out, padding: '6px 16px', borderRadius: 10, border: `2px dashed ${C.violet}`, ...txt(28, 600, C.violet, true)}}>reading 2: needsCredits</div>
      </> : null}
      <Lb at="14.32s" x={GX} y={GY + 7 * Q + 14} w={7 * Q} center s={26} c={C.violet} wt={600}>both readings, one square</Lb>
      {/* the trick, restated */}
      {S.on('20.88s') ? (
        <div style={{position: 'absolute', left: 100, top: 900, display: 'flex', alignItems: 'center', gap: 34, opacity: S.lin('20.88s', 8)}}>
          <div style={{position: 'relative', ...txt(32, 600, C.dim)}}>flip the property
            <div style={{position: 'absolute', left: -4, right: -4, top: '52%', height: 4, background: C.dim, transform: `scaleX(${S.ease('23.36s', 10)})`, transformOrigin: 'left'}} />
          </div>
          <div style={{...txt(34, 800, C.text), opacity: S.lin('23.36s', 10, 6)}}>translate three times, check the copies agree, by proof</div>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S5-4
const TESTS: Partial<Record<FKey, [string, string]>> = {
  IMPOSSIBLE: ['M ⊨ ¬P', '15.20s'], INVALID: ['M ∧ P ⊨ ¬C', '18.48s'], VALID: ['M ∧ P ⊨ C', '21.52s'], SATISFIABLE: ['neither', '23.68s'],
};
const INK22: Record<FKey, string> = {COMPLEX: '7.20s', AMBIG: '8.44s', NOTRANS: '9.20s', IMPOSSIBLE: '15.20s', INVALID: '18.48s', VALID: '21.52s', SATISFIABLE: '23.68s'};
// S5-4: a pencil dropped down the seven findings, stopping at the first that applies
export const F22: React.FC = () => {
  const S = useS();
  const LX = 420, Y0 = 236, DY = 92, Q = 40;
  const rowY = (i: number) => Y0 + i * DY + (i >= 3 ? 24 : 0);
  const mv = S.ease('1.68s', 20);
  // the pencil: waits above the top slot, then drops, tapping, and stops at INVALID (row 4)
  const drop = S.lin('25.40s', S.at('26.80s') - S.at('25.40s'));
  const py = S.on('25.40s') ? lerp(rowY(0), rowY(4), drop) : Y0 - 40;
  const tap = S.on('25.40s') && drop < 1 ? Math.abs(Math.sin(drop * Math.PI * 4)) * 10 : 0;
  const stopped = S.on('26.80s');
  return (
    <>
      <H color={C.amber}>The verdict ladder</H>
      <Svg>
        {ORDER.map((k, i) => {
          const grey = stopped && i > 4 ? 1 - 0.65 * S.lin('26.80s', 10) : 1;
          return <g key={k} transform={`translate(${(1 - mv) * 300},0)`} opacity={Math.min(1, mv * 1.5)}><Slot x={LX} y={rowY(i)} k={k} q={Q} ink={S.lin(INK22[k], 16)} o={grey} hl={stopped && i === 4 ? S.lin('26.80s', 8) : 0} /></g>;
        })}
        {/* brackets */}
        {S.on('5.44s') ? <path d={`M${LX - 24},${rowY(0)} h-16 V${rowY(2) + Q} h16`} fill="none" stroke={C.slate} strokeWidth={4} opacity={S.lin('5.44s', 10)} /> : null}
        {S.on('11.68s') ? <path d={`M${LX - 24},${rowY(3)} h-16 V${rowY(6) + Q} h16`} fill="none" stroke={C.slate} strokeWidth={4} opacity={S.lin('11.68s', 10)} /> : null}
        {S.on('3.96s') ? <Pencil x={1660} y={py + Q / 2 + tap * 0} r={0} s={1.3} o={S.lin('3.96s', 10)} /> : null}
        {S.on('3.96s') ? <line x1={1580} y1={py + Q / 2} x2={1650} y2={py + Q / 2} stroke={rgba(C.you, 0.5)} strokeWidth={3} strokeDasharray="4 6" opacity={S.on('25.40s') ? 1 : 0} /> : null}
      </Svg>
      <Lb at="5.44s" x={60} y={rowY(1) - 8} w={290} right s={28} c={C.slate} wt={700} wrap>translation problems</Lb>
      <Lb at="11.68s" x={60} y={rowY(4) + 10} w={290} right s={28} c={C.slate} wt={700}>logic</Lb>
      {ORDER.map((k, i) => TESTS[k] ? <Lb key={k} at={TESTS[k]![1]} d={4} x={1300} y={rowY(i) - 2} s={TESTS[k]![0] === 'neither' ? 30 : 32} c={i === 6 ? C.amber : C.text} wt={600} mono={TESTS[k]![0] !== 'neither'} it={TESTS[k]![0] === 'neither'}>{TESTS[k]![0]}</Lb> : null)}
      <Lb at="26.80s" x={1560} y={rowY(4) + 56} s={26} c={C.you} wt={700}>the first that applies wins</Lb>
      <Illus x={1300} y={rowY(6) + 60} t="for example" at="26.80s" />
    </>
  );
};

// ---------------------------------------------------------------- S5-5
// S5-5: one blue region sliding through four positions against the amber
export const F23: React.FC = () => {
  const S = useS();
  const FX = 160, FY = 240, FW = 1220, FH = 700;
  const AC = {x: 720, y: 600}, AR = 260, BR = 105;
  const P0 = {x: 1180, y: 420}, P1 = {x: 690, y: 620}, P2 = {x: 1180, y: 780}, P3 = {x: 980, y: 560};
  const a = S.ease('9.68s', 22), b = S.ease('12.48s', 22), c = S.ease('14.56s', 22);
  let p = P0;
  p = {x: lerp(p.x, P1.x, a), y: lerp(p.y, P1.y, a)};
  p = {x: lerp(p.x, P2.x, b), y: lerp(p.y, P2.y, b)};
  p = {x: lerp(p.x, P3.x, c), y: lerp(p.y, P3.y, c)};
  const shrink = S.ease('19.44s', 26);
  const br = BR * (1 - shrink);
  const verdict = S.on('22.00s') ? ['impossible', C.red] : S.on('19.44s') ? null : S.on('14.56s') ? ['satisfiable', C.amber] : S.on('12.48s') ? ['invalid', C.red] : S.on('9.68s') ? ['valid', C.green] : null;
  const vk = S.on('22.00s') ? '22.00s' : S.on('14.56s') ? '14.56s' : S.on('12.48s') ? '12.48s' : '9.68s';
  return (
    <>
      <H color={C.blue}>Four pictures of entailment</H>
      <Svg>
        <defs><clipPath id="amb23"><circle cx={AC.x} cy={AC.y} r={AR} /></clipPath></defs>
        {S.on('0.40s') ? <g opacity={S.lin('0.40s', 10)}>
          <rect x={FX} y={FY} width={FW} height={FH} rx={24} fill={rgba('#000000', 0.25)} stroke={C.line} strokeWidth={3} />
          <Tx x={FX + 26} y={FY + 44} s={28} c={C.dim} w={700} a="start">every situation</Tx>
        </g> : null}
        {S.on('5.60s') ? <circle cx={AC.x} cy={AC.y} r={AR * S.ease('5.60s', 16)} fill={rgba(C.amber, 0.22)} stroke={C.amber} strokeWidth={4} /> : null}
        {S.on('1.44s') && br > 1 ? <>
          <circle cx={p.x} cy={p.y} r={br * S.ease('1.44s', 14)} fill={rgba(C.blue, 0.45)} stroke={C.blue} strokeWidth={4} />
          {S.on('17.52s') ? <circle cx={p.x} cy={p.y} r={br} fill={rgba(C.green, 0.25 * S.lin('17.52s', 8))} clipPath="url(#amb23)" /> : null}
        </> : null}
        {S.on('17.52s') && !S.on('19.44s') ? <g opacity={S.lin('17.52s', 8)}>
          <Tx x={P3.x - 70} y={P3.y + 150} s={28} c={C.green} w={800}>C true</Tx>
          <Tx x={P3.x + 110} y={P3.y + 150} s={28} c={C.red} w={800}>C false</Tx>
          <line x1={P3.x - 60} y1={P3.y + 120} x2={P3.x - 30} y2={P3.y + 70} stroke={C.green} strokeWidth={2} />
          <line x1={P3.x + 100} y1={P3.y + 120} x2={P3.x + 60} y2={P3.y + 70} stroke={C.red} strokeWidth={2} />
        </g> : null}
        {S.on('22.00s') ? <g opacity={S.lin('22.00s', 10)}><circle cx={P3.x} cy={P3.y} r={20} fill="none" stroke={C.red} strokeWidth={3} strokeDasharray="6 6" /></g> : null}
      </Svg>
      {/* legend */}
      <Lb at="1.44s" x={1440} y={300} w={420} s={30} c={C.blue} wt={700} wrap><span style={{display: 'inline-block', width: 26, height: 26, borderRadius: 13, background: rgba(C.blue, 0.6), border: `3px solid ${C.blue}`, marginRight: 12, verticalAlign: 'middle'}} />allowed by the policy and the premises</Lb>
      <Lb at="5.60s" x={1440} y={420} w={420} s={30} c={C.amber} wt={700} wrap><span style={{display: 'inline-block', width: 26, height: 26, borderRadius: 13, background: rgba(C.amber, 0.4), border: `3px solid ${C.amber}`, marginRight: 12, verticalAlign: 'middle'}} />the conclusion is true</Lb>
      {verdict ? <div key={vk} style={{position: 'absolute', left: 1440, top: 600, ...txt(64, 800, verdict[1] as string), opacity: S.lin(vk, 8)}}>{verdict[0]}</div> : null}
      <Lb at="17.52s" x={1440} y={690} s={32} c={C.amber} wt={600} out="19.44s">it depends</Lb>
      <Lb at="22.00s" x={1440} y={690} w={440} s={32} c={C.red} wt={600} wrap>no situation fits</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S5-6
// S5-6: one square holding two pencilled answers, each unfolding a world (callback S5-2)
export const F24: React.FC = () => {
  const S = useS();
  const merge = S.ease('5.20s', 16);
  const intoSolver = S.ease('5.76s', 18);
  const GX = 120, GY = 500, Q = 50;
  const sq = {x: GX + 5 * Q, y: GY + 3 * Q};
  const slide = S.ease('22.24s', 18);
  const diff = S.lin('25.52s', 10);
  const card = (i: number, k: string) => {
    if (!S.on(k)) return null;
    const p = S.ease(k, 14);
    const hl = (t: string) => <span style={{color: diff > 0 ? C.amber : C.text, background: rgba(C.amber, 0.25 * diff), borderRadius: 6, padding: '0 4px'}}>{t}</span>;
    return (
      <div style={{position: 'absolute', left: lerp(sq.x + 20, 492, p), top: lerp(sq.y, i === 0 ? 500 : 660, p), width: 950 * p, overflow: 'hidden', opacity: Math.min(1, p * 1.6), boxSizing: 'border-box', padding: '14px 20px', borderRadius: 12, border: `2.5px solid ${i === 0 ? C.red : C.green}`, background: C.panel2, whiteSpace: 'nowrap'}}>
        <div style={{...txt(26, 600, C.text, true)}}>{i === 0 ? <>{hl('creditUnit = 0')} · fee = 35.75 · entry = false</> : <>{hl('creditUnit = 3')} (15 credits) · fee = 38.125 · entry = true</>}</div>
        <div style={{...txt(26, 700, i === 0 ? C.red : C.green), marginTop: 6}}>{i === 0 ? 'C can be true' : 'C can be false'}</div>
      </div>
    );
  };
  return (
    <>
      <H color={C.amber}>The park, verified</H>
      {/* three slips return, agree, and merge into one claim */}
      {[0, 1, 2].map(i => S.on('0.56s') && merge < 1 ? <Slip key={i} x={100} y={lerp(236 + i * 66, 236, merge)} w={720} i={i} col={C.amber} solid={1} s={24} o={S.lin('0.56s', 8, i * 4) * (1 - merge)} /> : null)}
      <Lb at="4.96s" x={850} y={250} s={48} c={C.amber} wt={800} mono out="5.76s">3/3</Lb>
      {merge > 0 ? (
        <div style={{position: 'absolute', left: lerp(100, 1180, intoSolver), top: lerp(236, 270, intoSolver), transform: `scale(${lerp(1, 0.25, intoSolver)})`, transformOrigin: 'top left', opacity: (1 - intoSolver) * merge, boxSizing: 'border-box', padding: '12px 20px', borderRadius: 12, border: `3px solid ${C.amber}`, background: rgba(C.amber, 0.12)}}>
          <div style={{...txt(26, 500, C.text, true)}}>P (and (= ageClass SENIOR) isLowSeason (= totalAdmissionFund 35.4))</div>
          <div style={{...txt(26, 700, C.amber, true), marginTop: 6}}>C (not isEntryAllowed)</div>
        </div>
      ) : null}
      {S.on('5.76s') ? <Lb at="5.76s" x={100} y={240} s={28} c={C.dim} wt={600}>the claim, translated three times: all three agree</Lb> : null}
      <Svg>
        {S.on('5.20s') ? <Solver x={1300} y={300} light={S.on('6.88s') ? 1 : 0.3} o={S.lin('5.20s', 10)} /> : null}
        {S.on('6.88s') ? <Slot x={1440} y={276} k="SATISFIABLE" q={34} ink={S.lin('6.88s', 18)} /> : null}
        <Grid x={GX} y={GY} q={Q} ink={0.7} hl={S.on('8.40s') ? {'3,5': C.amber} : {}} sw={2.5} />
        {S.on('8.40s') ? <Mark x={sq.x + Q * 0.32} y={sq.y + Q * 0.5} s={0.7} c={C.red} p={S.ease('8.40s', 10)} /> : null}
        {S.on('14.56s') ? <Mark x={sq.x + Q * 0.7} y={sq.y + Q * 0.52} ok s={0.6} c={C.green} p={S.ease('14.56s', 10)} /> : null}
        {slide > 0 ? <>
          <MiniReceipt x={1470} y={lerp(560, 470, slide)} ok={false} s={0.55} o={slide} />
          <MiniReceipt x={1470} y={lerp(720, 640, slide)} ok s={0.55} o={slide} />
        </> : null}
      </Svg>
      <Lb at="8.40s" x={GX} y={GY + 7 * Q + 10} w={7 * Q} center s={26} c={C.amber} wt={600}>the entry square</Lb>
      {card(0, '10.80s')}
      {card(1, '15.44s')}
      <Lb at="22.24s" d={10} x={1600} y={480} w={300} s={26} c={C.dim} wt={600} wrap>no credits: over</Lb>
      <Lb at="22.24s" d={14} x={1600} y={650} w={300} s={26} c={C.dim} wt={600} wrap>15 credits: under</Lb>
      <Lb at="25.52s" x={560} y={860} s={36} c={C.amber} wt={800}><span style={{fontFamily: MONO, color: C.amber}}>creditUnit 0 → 3</span><span style={{color: C.text}}>: exactly the loophole</span></Lb>
    </>
  );
};

// ---------------------------------------------------------------- S5-7
// S5-7: evidence tabs unfolding under each finding (callback S5-6)
export const F25: React.FC = () => {
  const S = useS();
  const Q = 30;
  const row1: [FKey, number][] = [['VALID', 100], ['INVALID', 480], ['IMPOSSIBLE', 880], ['SATISFIABLE', 1340]];
  const row2: [FKey, number][] = [['AMBIG', 100], ['NOTRANS', 900], ['COMPLEX', 1480]];
  const bright = S.lin('12.40s', 10);
  const tab = (x: number, y: number, w: number, h: number, k: string, children: React.ReactNode) => {
    if (!S.on(k)) return null;
    const p = S.ease(k, 16);
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h * p, overflow: 'hidden', boxSizing: 'border-box', borderRadius: '0 0 14px 14px', border: `2px solid ${rgba(C.paper, 0.45 + 0.45 * bright)}`, borderTop: 'none', background: rgba(C.paper, 0.05 + 0.07 * bright), padding: '12px 16px'}}>
        {children}
      </div>
    );
  };
  return (
    <>
      <H color={C.paper}>Feedback you can act on</H>
      <Svg>
        {[...row1.map(([k, x]) => [k, x, 260] as const), ...row2.map(([k, x]) => [k, x, 640] as const)].map(([k, x, y]) => (
          <Slot key={k} x={x} y={y} k={k} q={Q} ink={1} o={S.lin('1.52s', 12)} />
        ))}
      </Svg>
      {row1.slice(0, 3).map(([k, x]) => tab(x, 300, 340, 110, '2.64s', <div style={{...txt(28, 600, C.text)}}>the rules used</div>))}
      <Lb at="5.16s" x={100} y={430} w={1160} center s={28} c={C.dim} wt={600}>re-checkable with a theorem prover</Lb>
      {tab(1340, 300, 520, 200, '6.40s', <>
        <div style={{...txt(24, 600, C.text, true), padding: '6px 10px', border: `2px solid ${C.red}`, borderRadius: 8}}>creditUnit = 0 · entry = false</div>
        <div style={{...txt(24, 600, C.text, true), padding: '6px 10px', border: `2px solid ${C.green}`, borderRadius: 8, marginTop: 10}}>creditUnit = 3 · entry = true</div>
      </>)}
      {tab(100, 680, 740, 120, '8.00s', <div style={{...txt(28, 600, C.text), whiteSpace: 'normal'}}>two readings + an assignment that separates them</div>)}
      {tab(900, 680, 520, 120, '10.04s', <div style={{...txt(28, 600, C.text), whiteSpace: 'normal'}}>the text it couldn't translate</div>)}
      <Lb at="14.24s" x={0} y={900} w={1920} center s={44} c={C.text} wt={800}>the evidence is the most useful part</Lb>
    </>
  );
};
