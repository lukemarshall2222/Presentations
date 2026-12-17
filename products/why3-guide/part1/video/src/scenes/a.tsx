// Chapters 0 and 1: opening, what Why3 is.
import React from 'react';
import {whiteBalance} from '@remotion/effects/white-balance';
import {C, FONT, MONO, In, T, H, Svg, Arrow, rgba, useS} from '../kit';
import {W, Code, GoalChip, Fx, Badge, Lbl, Txt, Desk, lerp, clamp01, type Status} from './_shared';

/** The Why3 wordmark: "Why3" with a green 3. */
export const Wordmark: React.FC<{s?: number; o?: number}> = ({s = 64, o = 1}) => (
  <span style={{fontFamily: FONT, fontSize: s, fontWeight: 800, color: C.text, opacity: o, letterSpacing: -1, whiteSpace: 'nowrap'}}>Why<span style={{color: W.proved}}>3</span></span>
);

// ---------------------------------------------------------------- S0001 One claim, every integer
const PINS = [
  {k: 'p1', x: 600, v: '−3', sq: '9'},
  {k: 'p2', x: 800, v: '0', sq: '0'},
  {k: 'p3', x: 1080, v: '7', sq: '49'},
  {k: 'p4', x: 1600, v: '1,000,000', sq: '10¹²'},
];
const LY = 660;
// the squares shown on the pins, checked
[[-3, 9], [0, 0], [7, 49]].forEach(([v, s]) => { if (v * v !== s) throw new Error('pin square'); });
const Bracket: React.FC<{x: number; y: number; h: number; dir: 1 | -1; color: string; sw: number}> = ({x, y, h, dir, color, sw}) => {
  const w = h * 0.16 * dir;
  return <path d={`M${x + w},${y - h / 2} L${x},${y - h / 2} L${x},${y + h / 2} L${x + w},${y + h / 2}`} fill="none" stroke={color} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round" />;
};
export const S0001: React.FC = () => {
  const S = useS();
  const close = S.ease('all', 26);
  const shrink = S.ease('why3', 26);
  const lit = S.lin('all', 20, 12);
  // brackets: swing in from off-screen round the whole line, then shrink to the wordmark top left
  const lx = lerp(lerp(-260, 40, close), 96, shrink), rx = lerp(lerp(2180, 1880, close), 326, shrink);
  const by = lerp(LY, 110, shrink), bh = lerp(360, 104, shrink), rot = (1 - close) * 40;
  const sw = lerp(12, 7, shrink);
  return (
    <>
      <In at="claim" x={0} y={210} w={1920} from="fade">
        <div style={{display: 'flex', justifyContent: 'center', color: C.text}}><Code code="forall x:int. x * x >= 0" size={60} /></div>
      </In>
      <Svg>
        <defs>
          <linearGradient id="nl" gradientUnits="userSpaceOnUse" x1="0" x2="1920" y1="0" y2="0">
            <stop offset="0" stopColor={C.line} stopOpacity={0.1} /><stop offset="0.3" stopColor={C.line} stopOpacity={0.8} />
            <stop offset="0.7" stopColor={C.line} stopOpacity={0.8} /><stop offset="1" stopColor={C.line} stopOpacity={0.1} />
          </linearGradient>
        </defs>
        <line x1={0} y1={LY} x2={1920} y2={LY} stroke="url(#nl)" strokeWidth={8} />
        {Array.from({length: 33}).map((_, i) => <line key={i} x1={i * 60} y1={LY - 10} x2={i * 60} y2={LY + 10} stroke="url(#nl)" strokeWidth={3} />)}
        {/* the break between seven and a million */}
        <g opacity={S.lin('p4', 10)}>
          <rect x={1318} y={LY - 20} width={44} height={40} fill={C.bg} />
          <line x1={1316} y1={LY + 18} x2={1336} y2={LY - 18} stroke={C.dim} strokeWidth={4} />
          <line x1={1344} y1={LY + 18} x2={1364} y2={LY - 18} stroke={C.dim} strokeWidth={4} />
        </g>
        {lit > 0 ? <line x1={0} y1={LY} x2={1920} y2={LY} stroke={W.proved} strokeWidth={10} opacity={lit} /> : null}
        {PINS.map(p => {
          if (!S.on(p.k)) return null;
          const drop = S.sp(p.k);
          const o = 1 - 0.85 * S.lin('all', 16, 6);
          const top = LY - 150 * drop;
          return <g key={p.k} opacity={o}>
            <line x1={p.x} y1={LY} x2={p.x} y2={top} stroke={C.slate} strokeWidth={4} />
            <circle cx={p.x} cy={LY} r={9} fill={C.slate} />
          </g>;
        })}
        {S.on('all') || S.on('why3') ? (
          <g transform={`rotate(${-rot} ${lx} ${by})`}><Bracket x={lx} y={by} h={bh} dir={1} color={W.proved} sw={sw} /></g>
        ) : null}
        {S.on('all') || S.on('why3') ? (
          <g transform={`rotate(${rot} ${rx} ${by})`}><Bracket x={rx} y={by} h={bh} dir={-1} color={W.proved} sw={sw} /></g>
        ) : null}
      </Svg>
      {PINS.map(p => {
        if (!S.on(p.k)) return null;
        const drop = S.sp(p.k);
        const o = Math.min(1, drop * 1.5) * (1 - 0.85 * S.lin('all', 16, 6));
        return <React.Fragment key={p.k}>
          <div style={{position: 'absolute', left: p.x - 90, top: LY - 150 * drop - 64, width: 180, display: 'flex', justifyContent: 'center', opacity: o, color: C.text}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 10, padding: '6px 16px', borderRadius: 12, background: C.panel2, border: `2px solid ${C.slate}`, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text}}>
              {p.sq}<span style={{color: W.proved, fontFamily: FONT, fontSize: 26}}>✓</span>
            </div>
          </div>
          <div style={{position: 'absolute', left: p.x - 120, top: LY + 26, width: 240, textAlign: 'center', fontFamily: MONO, fontSize: 30, color: C.dim, opacity: o}}>{p.v}</div>
        </React.Fragment>;
      })}
      <Lbl at="p1" d={20} x={960} y={820} s={30} c={C.dim} w={600} center o={1 - S.lin('all', 12)}>tests visit only these points</Lbl>
      <Lbl at="all" d={20} x={960} y={820} s={34} c={W.proved} center o={1 - S.lin('why3', 10)}>a proof: every integer at once</Lbl>
      {S.on('why3') ? <div style={{position: 'absolute', left: 130, top: 66, opacity: S.lin('why3', 12, 14), color: C.text}}><Wordmark s={66} /></div> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0002 Title
export const KEY: {st: Status; word: string}[] = [
  {st: 'proved', word: 'proved'}, {st: 'unknown', word: 'unknown / obsolete'}, {st: 'invalid', word: 'invalid'}, {st: 'timeout', word: 'timeout'},
];
/** The four-chip key (S0-2, docked; called back in S7-1). */
export const ChipKey: React.FC<{at?: string; size?: number}> = ({at, size = 28}) => {
  const S = useS();
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: 14, color: C.text}}>
      {KEY.map((k, i) => {
        const o = at === undefined ? 1 : S.lin(at, 10, i * 9);
        return <div key={k.st} style={{opacity: o, transform: `translateX(${(1 - o) * 30}px)`}}><GoalChip name={k.word} status={k.st} size={size} /></div>;
      })}
    </div>
  );
};
export const S0002: React.FC = () => {
  const S = useS();
  const dock = S.ease('answer', 26, 10);
  return (
    <>
      <In at={0} x={0} y={250} w={1920} from="fade"><T s={128} w={800} center>First Proof</T></In>
      <In at={0} d={10} x={0} y={420} w={1920} from="fade"><T s={36} w={500} c={C.dim} center>What Why3 is, three tiny goals, and what a prover's answer means</T></In>
      <In at="three" x={0} y={560} w={1920} from="pop">
        <div style={{display: 'flex', justifyContent: 'center', gap: 40, color: C.text}}>
          {['G1', 'G2', 'G3'].map(g => <GoalChip key={g} name={g} status="pending" size={34} />)}
        </div>
      </In>
      {S.on('session') ? (
        <div style={{position: 'absolute', left: lerp(1360, 1590, dock), top: lerp(700, 836, dock), transform: `scale(${lerp(1, 0.55, dock)})`, transformOrigin: '0 0', color: C.text}}>
          <div style={{padding: '18px 24px', borderRadius: 18, background: rgba(C.panel, 0.9), border: `2px solid ${C.line}`}}>
            <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 12, opacity: S.lin('session', 10)}}>key</div>
            <ChipKey at="session" size={28} />
          </div>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0101 A platform, not a prover
const DOC = {x: 110, y: 400, w: 260, h: 320};
const WD = {x: 560, y: 420, w: 420};
const OUT = {x: 1170, y: 290, w: 680, h: 600};
const SLIP_END = [[650, 500], [770, 500], [890, 500]];
const AE = {x: 1200, y: 400};
/** A sealed goal slip. */
const Slip: React.FC<{x: number; y: number; o?: number; label?: string}> = ({x, y, o = 1, label = 'goal'}) => (
  <div style={{position: 'absolute', left: x - 44, top: y - 20, width: 88, height: 40, borderRadius: 6, background: '#efe6cf', border: `2px solid ${C.gold}`, opacity: o,
    display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 800, color: '#3a2c14'}}>{label}</div>
);
const Page: React.FC<{x: number; y: number; w: number; h: number; title: string}> = ({x, y, w, h, title}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 10, background: '#e9edf8', border: `3px solid ${C.slate}`, boxShadow: '0 16px 40px rgba(0,0,0,0.45)', color: '#1a2140'}}>
    <div style={{position: 'absolute', left: 0, top: 18, width: w, textAlign: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: '#1a2140'}}>{title}</div>
    {Array.from({length: 7}).map((_, i) => <div key={i} style={{position: 'absolute', left: 26, top: 80 + i * 32, width: [180, 140, 200, 120, 170, 150, 90][i], height: 10, borderRadius: 5, background: i % 3 === 0 ? '#5a74b8' : '#a9b3cf'}} />)}
  </div>
);
const SPINES = [
  {t: 'int', g: 0}, {t: 'real', g: 0}, {t: 'bool', g: 0}, {t: 'set', g: 0}, {t: 'map', g: 0},
  {t: 'array', g: 1}, {t: 'queue', g: 1}, {t: 'hash table', g: 1},
];
const SPINE_COL = ['#7fb2ff', '#c79bff', '#3fd6c6', '#e6c07b', '#f0a86b', '#5fc9b8', '#ff9d4d', '#b3bdd8'];
/** The standard-library shelf (S1-1; S2-1 calls back to its int spine). */
export const Shelf: React.FC<{x: number; y: number; at?: string; hide?: string[]}> = ({x, y, at, hide = []}) => {
  const S = useS();
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 520, height: 230, color: C.text}}>
      {SPINES.map((s, i) => {
        const o = at === undefined ? 1 : S.lin(at, 10, 6 + i * 4);
        if (hide.includes(s.t)) return null;
        return <div key={s.t} style={{position: 'absolute', left: i * 54 + s.g * 40, top: 160 - (s.t === 'hash table' ? 150 : 130), width: 48, height: s.t === 'hash table' ? 150 : 130, opacity: o, borderRadius: 5,
          background: rgba(SPINE_COL[i], 0.85), border: `2px solid ${SPINE_COL[i]}`, writingMode: 'vertical-rl', transform: 'rotate(180deg)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.bg}}>{s.t}</div>;
      })}
      <div style={{position: 'absolute', left: -14, top: 160, width: 520, height: 16, borderRadius: 4, background: '#7a6650', opacity: at === undefined ? 1 : S.lin(at, 10)}} />
      <div style={{position: 'absolute', left: 0, top: 186, width: 270, textAlign: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, opacity: at === undefined ? 1 : S.lin(at, 10, 30)}}>logic</div>
      <div style={{position: 'absolute', left: 310, top: 186, width: 170, textAlign: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, opacity: at === undefined ? 1 : S.lin(at, 10, 34)}}>programs</div>
    </div>
  );
};
/** The Why3 desk: a broad desk with a green sign. */
const BigDesk: React.FC<{x: number; y: number; w: number}> = ({x, y, w}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 150, color: C.text}}>
    <div style={{position: 'absolute', left: w / 2 - 110, top: 0, width: 220, height: 56, borderRadius: 12, background: rgba(W.proved, 0.2), border: `3px solid ${W.proved}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <span style={{fontFamily: FONT, fontSize: 44, fontWeight: 800, color: C.text}}>Why<span style={{color: W.proved}}>3</span></span>
    </div>
    <div style={{position: 'absolute', left: 0, top: 96, width: w, height: 20, borderRadius: 5, background: '#5a4a3a', border: '2px solid #7a6650'}} />
    <div style={{position: 'absolute', left: 24, top: 116, width: 14, height: 34, background: '#5a4a3a'}} />
    <div style={{position: 'absolute', left: w - 38, top: 116, width: 14, height: 34, background: '#5a4a3a'}} />
  </div>
);
export const S0101: React.FC = () => {
  const S = useS();
  const hand = S.ease('hand', 24);
  return (
    <>
      <H color={W.proved}>A platform, not a prover</H>
      <In at={0} x={DOC.x} y={DOC.y} from="left"><Page x={0} y={0} w={DOC.w} h={DOC.h} title="your .mlw file" /></In>
      <Lbl at="wml" x={DOC.x + DOC.w / 2} y={DOC.y + DOC.h + 20} s={26} c={C.teal} center>WhyML: specs + programs</Lbl>
      <In at={0} d={8} x={WD.x} y={WD.y} from="fade"><BigDesk x={0} y={0} w={WD.w} /></In>
      {/* outside Why3 */}
      <div style={{position: 'absolute', left: OUT.x, top: OUT.y, width: OUT.w, height: OUT.h, borderRadius: 22, border: `3px dashed ${rgba(C.slate, 0.35 + 0.5 * hand)}`, background: rgba(C.slate, 0.04 + 0.05 * hand), opacity: S.lin(0, 12, 10)}} />
      <Lbl at={0} d={10} x={OUT.x + 24} y={OUT.y - 44} s={26} c={C.dim} o={0.6 + 0.4 * hand}>outside Why3</Lbl>
      {[{n: 'Alt-Ergo', x: AE.x}, {n: 'Z3', x: AE.x + 220}, {n: 'CVC5', x: AE.x + 440}].map((d, i) =>
        <Desk key={d.n} x={d.x} y={AE.y} w={190} name={d.n} o={S.lin(0, 12, 14 + i * 4)} lit={i === 0 ? hand * (S.on('hand', 18) ? 1 : 0) : S.lin('auto', 10) * 0.4} />)}
      <Desk x={AE.x + 160} y={AE.y + 270} w={340} name="Coq (now Rocq)" pen o={S.lin(0, 12, 26)} lit={S.lin('inter', 10) * 0.4} color={C.violet} />
      <Lbl at="auto" x={AE.x + 315} y={AE.y + 128} s={26} c={C.blue} center>automatic · SMT solvers</Lbl>
      <Lbl at="inter" x={AE.x + 330} y={AE.y + 398} s={26} c={C.violet} center>interactive · you write the proof</Lbl>
      {/* goal slips rise from the file to the desk; one crosses the gap */}
      {S.on('vc') ? SLIP_END.map((e, i) => {
        const p = S.ease('vc', 22, i * 8);
        const sx = DOC.x + DOC.w / 2, sy = DOC.y + 140;
        let x = lerp(sx, e[0], p), y = lerp(sy, e[1], p) - Math.sin(Math.PI * p) * 80;
        if (i === 0 && S.on('hand')) { x = lerp(e[0], AE.x + 95, hand); y = lerp(e[1], AE.y - 20, hand) - Math.sin(Math.PI * hand) * 60; }
        return <Slip key={i} x={x} y={y} o={Math.min(1, p * 3)} />;
      }) : null}
      <Lbl at="vc" d={24} x={WD.x + WD.w / 2} y={WD.y - 60} s={26} c={C.gold} center>verification conditions</Lbl>
      {S.on('lib') ? <Shelf x={WD.x + 30} y={WD.y + 170} at="lib" /> : null}
      <Lbl at="lib" x={WD.x + WD.w / 2} y={WD.y + 440} s={26} c={C.dim} center>standard library</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0102 Two more jobs
const RV = {x0: 700, x1: 1220, y: 560, w: 130};
const STREAMS = [
  {n: 'C', y: 330, c: C.gold}, {n: 'Java', y: 470, c: C.red}, {n: 'Rust', y: 650, c: C.amber}, {n: 'Ada', y: 790, c: C.violet},
];
export const S0102: React.FC = () => {
  const S = useS();
  const riv = S.ease(0, 26, 4);
  const out = S.ease('extract', 24);
  return (
    <>
      <H color={C.teal}>Two more jobs</H>
      <Svg>
        <defs>
          {STREAMS.map((s, i) => <linearGradient key={i} id={`st${i}`} x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor={s.c} /><stop offset="0.75" stopColor={s.c} /><stop offset="1" stopColor={C.teal} /></linearGradient>)}
        </defs>
        {/* the river */}
        <path d={`M${RV.x0},${RV.y} L${lerp(RV.x0, RV.x1, riv)},${RV.y}`} stroke={rgba(C.teal, 0.75)} strokeWidth={RV.w} strokeLinecap="round" fill="none" />
        {/* the outflow to OCaml */}
        {out > 0 ? <path d={`M${RV.x1},${RV.y} L${lerp(RV.x1, 1470, out)},${RV.y}`} stroke={rgba(W.proved, 0.75)} strokeWidth={56} strokeLinecap="round" fill="none" /> : null}
        {/* four tributaries */}
        {STREAMS.map((s, i) => {
          const p = S.ease('middle', 26, i * 10);
          if (p <= 0) return null;
          const d = `M300,${s.y} C520,${s.y} 560,${RV.y + (s.y - RV.y) * 0.25} ${RV.x0 + 30},${RV.y + (s.y - RV.y) * 0.25}`;
          return <path key={i} d={d} stroke={`url(#st${i})`} strokeWidth={34} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} opacity={0.9} />;
        })}
      </Svg>
      <Txt x={(RV.x0 + RV.x1) / 2} y={RV.y - 30} s={44} w={800} c={C.bg} center width={500} o={riv} mono>WhyML</Txt>
      {STREAMS.map((s, i) => <Lbl key={s.n} at="middle" d={i * 10} x={110} y={s.y - 24} s={38} c={s.c}>{s.n}</Lbl>)}
      <Lbl at="middle" d={46} x={110} y={846} s={26} c={C.dim}>other verifiers translate into WhyML</Lbl>
      <In at="extract" d={16} x={1470} y={480} w={330} h={160} from="right">
        <div style={{width: 330, height: 160, boxSizing: 'border-box', borderRadius: 20, background: C.panel2, border: `3px solid ${W.proved}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, color: C.text}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
            <span style={{fontFamily: MONO, fontSize: 44, fontWeight: 700, color: C.text}}>OCaml</span>
            <span style={{width: 44, height: 44, borderRadius: 22, background: W.proved, color: C.bg, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 32, fontWeight: 800}}>✓</span>
          </div>
          <span style={{fontFamily: FONT, fontSize: 26, color: C.dim}}>correct by construction</span>
        </div>
      </In>
      <Lbl at="extract" d={4} x={1345} y={RV.y - 84} s={26} c={W.proved} center>extract</Lbl>
      <In at="free" x={160} y={916} w={1600} from="up">
        <div style={{textAlign: 'center', fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.slate, lineHeight: 1.35}}>
          open source (GNU LGPL 2.1) · opam and Debian packages<br />a rewrite of the earlier Why platform · usable as an OCaml library
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0103 Getting it
const CRATES = [
  {k: 'opam', name: 'opam', temp: -0.75, lines: ['opam install why3', '+ why3-ide', '+ why3-coq']},
  {k: 'docker', name: 'Docker', temp: 0, lines: ['docker pull …why3:1.9.0', 'browser mode:', 'WHY3IDE=web, port 8080']},
  {k: 'source', name: 'source', temp: 0.75, lines: ['./configure', 'make', 'make install']},
];
const CW = 540, CY = 250, CH = 470;
const Crate: React.FC<{name: string; lines: string[]; lid: number}> = ({name, lines, lid}) => (
  <div style={{position: 'relative', width: CW, height: CH, color: C.text}}>
    {/* the wordmark rising out of the open crate */}
    <div style={{position: 'absolute', left: 0, top: 120 - 90 * lid, width: CW, textAlign: 'center', opacity: lid}}>
      <span style={{display: 'inline-block', padding: '4px 22px', borderRadius: 14, background: '#f3f1ea', border: '3px solid #3a6b4f'}}>
        <span style={{fontFamily: FONT, fontSize: 54, fontWeight: 800, color: '#1d2a22'}}>Why<span style={{color: '#2f8f5a'}}>3</span></span>
      </span>
    </div>
    {/* crate body */}
    <div style={{position: 'absolute', left: 20, top: 150, width: CW - 40, height: CH - 160, boxSizing: 'border-box', borderRadius: 8, background: '#c9b48c', border: '6px solid #8a6f48', overflow: 'hidden'}}>
      {[0, 1, 2, 3].map(i => <div key={i} style={{position: 'absolute', left: 0, top: i * 78, width: '100%', height: 3, background: rgba('#8a6f48', 0.6)}} />)}
      <div style={{position: 'absolute', left: 0, top: 22, width: '100%', textAlign: 'center', fontFamily: FONT, fontSize: 46, fontWeight: 900, letterSpacing: 4, color: '#3b2a17', textTransform: 'uppercase'}}>{name}</div>
      <div style={{position: 'absolute', left: 0, top: 100, width: '100%', textAlign: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: '#2c1f10', lineHeight: 1.5}}>
        {lines.map(l => <div key={l} style={{color: '#2c1f10'}}>{l}</div>)}
      </div>
    </div>
    {/* lid */}
    <div style={{position: 'absolute', left: 10, top: 128 - 60 * lid, width: CW - 20, height: 30, borderRadius: 6, background: '#a88c5f', border: '5px solid #7a5f3a',
      transform: `translateX(${lid * 40}px) rotate(${6 * lid}deg)`, opacity: 1 - lid}} />
  </div>
);
export const S0103: React.FC = () => {
  const S = useS();
  return (
    <>
      <H color={C.gold}>Getting it</H>
      {CRATES.map((c, i) => {
        const lid = S.ease(c.k, 22, 6);
        const fx = lid > 0 ? [whiteBalance({temperature: c.temp * lid, tint: 0})] : [];
        return <In key={c.k} at={0} d={i * 6} x={0} y={0} from="fade">
          <Fx x={60 + i * 600} y={CY} w={CW} h={CH} effects={fx}><Crate name={c.name} lines={c.lines} lid={lid} /></Fx>
        </In>;
      })}
      {/* provers, outside all three crates */}
      {S.on('sep') ? <div style={{position: 'absolute', left: 100, top: 752, width: 1720, borderTop: `3px dotted ${C.slate}`, opacity: S.lin('sep', 12)}} /> : null}
      <Lbl at="sep" x={100} y={766} s={26} c={C.dim}>installed separately</Lbl>
      {[{n: 'Alt-Ergo', x: 640}, {n: 'Z3', x: 960}, {n: 'CVC5', x: 1220}, {n: 'Coq (now Rocq)', x: 1480}].map((d, i) =>
        <In key={d.n} at="sep" d={6 + i * 5} x={d.x} y={810} from="up"><Desk x={0} y={0} w={d.n.length > 8 ? 320 : 220} name={d.n} pen={i === 3} lit={i === 0 ? S.lin('ae', 10, 10) : 0} color={i === 3 ? C.violet : C.blue} /></In>)}
      <Svg><Arrow x1={330} y1={CY + CH + 6} x2={636} y2={846} at="ae" bend={-70} color={C.gold} w={5} /></Svg>
      <Lbl at="ae" d={8} x={300} y={880} s={26} c={C.gold}>also via opam</Lbl>
    </>
  );
};
