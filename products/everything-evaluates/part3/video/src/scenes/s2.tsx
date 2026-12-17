// Scenes for section 2: Types as arguments (S2-1 … S2-6)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Svg} from '../kit';
import {LeanCard, Info, paintLean} from '../lean';
import {Illus} from '../fx';
import {lerp, clamp01, mix, txt, Cap, Cont, useP, lean, cg, ig, ColBox, Plac, Tick, advEm} from '../motifs';

type K = string | number;

// ---------------------------------------------------------------- S2-1
type Seg = {t: string; k?: 'lt' | 'gt' | 'open' | 'close'};
const GREY: Seg[][] = [
  [{t: 'List'}, {t: '<', k: 'lt'}, {t: 'Nat'}, {t: '>', k: 'gt'}],
  [{t: 'List'}, {t: '<', k: 'lt'}, {t: 'String'}, {t: '>', k: 'gt'}],
  [{t: 'List'}, {t: '<', k: 'lt'}, {t: '(', k: 'open'}, {t: 'List'}, {t: '<', k: 'lt'}, {t: 'Point'}, {t: '>', k: 'close'}, {t: '>', k: 'gt'}],
];
export const F05: React.FC = () => {
  const {S, e, l} = useP();
  const FS = 58, ch = FS * 0.6;
  const RY = [280, 400, 520];
  const fold = e('20.96s', 22);
  const slide = e('20.96s', 26, 18);
  const merge = l('23.60s', 14);
  const back = e('38.16s', 18);
  return (
    <>
      <H color={C.teal} at="2.24s">Types take arguments</H>
      {['List Nat', 'List String', 'List (List Point)'].map((t, i) => (
        <In key={i} at={['5.20s', '8.24s', '11.04s'][i]} x={160} y={RY[i]} w={800} from="left">
          <div style={{position: 'relative', ...txt(FS, 700, C.teal, true)}}>
            {t}
            {i === 2 ? <div style={{position: 'absolute', left: 6 * ch, top: FS * 1.2, width: 10 * ch, height: 4, borderRadius: 2, background: rgba(C.teal, 0.55)}} /> : null}
          </div>
        </In>
      ))}
      {S.on('15.36s') ? (
        <div style={{position: 'absolute', left: lerp(1120, 160, slide), top: RY[0] - 64, opacity: S.lin('15.36s', 12) * (1 - merge)}}>
          <div style={{...txt(28, 700, C.slate), marginBottom: 12, opacity: 1 - slide}}>C#, Java</div>
        </div>
      ) : null}
      {S.on('15.36s') ? GREY.map((row, i) => (
        <div key={i} style={{position: 'absolute', left: lerp(1120, 160, slide), top: RY[i], opacity: S.lin('15.36s', 12, i * 4) * (1 - merge), ...txt(FS, 700, C.slate, true), display: 'flex'}}>
          {row.map((sg, j) => {
            if (!sg.k) return <span key={j} style={{color: C.slate}}>{sg.t}</span>;
            if (sg.k === 'lt') return <span key={j} style={{display: 'inline-block', width: ch, color: C.slate, transform: `scaleY(${1 - fold})`}}>{sg.t}</span>;
            if (sg.k === 'gt') return <span key={j} style={{display: 'inline-block', width: ch * (1 - fold), overflow: 'hidden', color: C.slate, transform: `scaleY(${1 - fold})`}}>{sg.t}</span>;
            if (sg.k === 'open') return <span key={j} style={{display: 'inline-block', width: ch * fold, overflow: 'hidden', color: C.slate, opacity: fold}}>(</span>;
            return <span key={j} style={{display: 'inline-block', width: ch, color: C.slate}}>{fold < 0.5 ? '>' : ')'}</span>;
          })}
        </div>
      )) : null}
      <Cap at="23.60s" x={160} w={1600} y={630} left s={34} c={C.text}>a space: how Lean passes any argument</Cap>
      {/* polymorphism, two senses */}
      <In at="26.88s" x={120} y={740} w={820} h={200} from="up">
        <div style={{position: 'relative', boxSizing: 'border-box', height: '100%', borderRadius: 18, border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.1), padding: '26px 34px', display: 'flex', alignItems: 'center'}}>
          <div style={{...txt(40, 800, C.text)}}>polymorphism <span style={{color: C.teal}}>=</span> types as arguments</div>
          <Tick x={740} y={-28} o={e('39.68s', 12)} s={64} />
        </div>
      </In>
      {S.on('33.28s') ? (
        <div style={{position: 'absolute', left: lerp(1000, 1040, back), top: 740, width: 780, height: 200, opacity: S.lin('33.28s', 12) * (1 - 0.6 * back), borderRadius: 18, border: `3px solid ${C.slate}`, background: rgba(C.slate, 0.08), boxSizing: 'border-box', padding: '22px 30px', display: 'flex', alignItems: 'center', gap: 30}}>
          <svg width={180} height={150}>
            <rect x={60} y={6} width={60} height={34} rx={6} fill="none" stroke={C.slate} strokeWidth={3} />
            <rect x={6} y={104} width={60} height={34} rx={6} fill="none" stroke={C.slate} strokeWidth={3} />
            <rect x={114} y={104} width={60} height={34} rx={6} fill="none" stroke={C.slate} strokeWidth={3} />
            <path d="M36,104 L36,72 L144,72 L144,104 M90,72 L90,40" fill="none" stroke={C.slate} strokeWidth={3} />
          </svg>
          <div style={{...txt(36, 700, C.slate), whiteSpace: 'normal'}}>subclasses overriding behaviour</div>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S2-2
export const F06: React.FC = () => {
  const {S, e, l} = useP();
  const BX = 1000, BY = 330, BW = 820, BH = 250, DW = 230;
  const pp = S.on('8.32s');
  const mark = (): {m: React.ReactNode; c: string; dash?: boolean} => {
    if (S.on('18.56s')) return {m: 'Nat', c: C.teal};
    if (S.on('11.96s')) return {m: 'α', c: C.teal};
    if (S.on('6.16s')) return {m: '', c: C.teal, dash: true};
    return {m: 'Float', c: C.teal};
  };
  const mk = mark();
  const fadeF = S.on('6.16s') && !S.on('11.96s') ? 1 : 0;
  const wash = S.on('17.52s') ? clamp01((S.f - S.at('17.52s')) / (S.at('18.56s') - S.at('17.52s'))) : 0;
  const washO = S.on('17.52s') ? 1 - l('18.56s', 18) : 0;
  const setN = S.on('16.16s');
  const panel = e('13.12s', 14);
  const zero = e('24.88s', 16);
  const slot = (label: string, k: number) => ({
    label, mark: fadeF ? <span style={{display: 'inline-block', width: 120, height: 44, border: `3px dashed ${rgba(C.teal, 0.6)}`, borderRadius: 8}} /> : mk.m, markC: mk.c,
    cargo: zero > 0 ? 'Nat.zero' : undefined, o: zero, cargoC: C.gold,
  });
  const RX = 1000, RY = 660;
  const placs = [['Nat : Type', '29.52s'], ['List String : Type', '30.08s'], ['PPoint Int : Type', '31.04s']];
  const gold = e('34.40s', 14);
  return (
    <>
      <H color={C.teal} at="0.00s">A point of any type</H>
      <LeanCard x={100} y={290} w={860} s={33} at="8.32s" lines={[
        'structure PPoint (α : Type) where', '  x : α', '  y : α', {t: '', at: '21.68s'},
        {t: 'def natOrigin : PPoint Nat :=', at: '21.68s'}, {t: '  { x := Nat.zero, y := Nat.zero }', at: '21.68s'},
      ]} />
      {S.on('2.96s') ? (
        <Cont x={BX} y={BY} w={BW} h={BH} doorW={DW} o={S.lin('2.96s', 12)} stencil={pp ? 'PPoint α' : 'Point.mk'} stencilS={30} stencilY={BH - 64} slotS={38}
          slots={[slot('x', 0), slot('y', 1)]}>
          {washO > 0 ? <div style={{position: 'absolute', left: (BW - DW) * (1 - wash), top: 0, width: (BW - DW) * wash, height: BH, background: `linear-gradient(90deg, ${rgba(C.teal, 0.05)}, ${rgba(C.teal, 0.35)})`, opacity: washO}} /> : null}
        </Cont>
      ) : null}
      {/* the reefer setpoint panel on the end wall */}
      {panel > 0 ? (
        <div style={{position: 'absolute', left: BX + BW - DW + 36, top: BY + 26, width: DW - 72, height: 86, opacity: panel, borderRadius: 10, background: '#0b0f0e', border: `3px solid ${C.teal}`, boxShadow: `0 0 ${setN && !S.on('18.56s', 10) ? 24 : 0}px ${C.teal}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{...txt(18, 700, C.dim), letterSpacing: 2}}>SET</div>
          <div style={txt(34, 700, C.teal, true)}>{setN ? 'Nat' : 'α'}</div>
        </div>
      ) : null}
      <Illus x={BX + BW - 170} y={BY + BH + 16} at="13.12s" />
      {/* the Type rack */}
      {S.on('28.56s') ? (
        <div style={{position: 'absolute', left: RX, top: RY, width: 820, height: 320, opacity: S.lin('28.56s', 12), borderRadius: 16, border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.06), boxSizing: 'border-box'}}>
          <div style={{position: 'absolute', left: 24, top: -22, padding: '0 12px', background: C.bg, ...txt(32, 700, C.teal, true)}}>Type</div>
        </div>
      ) : null}
      {placs.map(([t, k], i) => (
        <In key={i} at={k} x={RX + 40} y={RY + 40 + i * 92} w={740} from="right">
          <Plac s={36} style={{outline: gold > 0 ? `3px solid ${rgba(C.gold, gold)}` : undefined, outlineOffset: 4}}>{t}</Plac>
        </In>
      ))}
    </>
  );
};

// ---------------------------------------------------------------- S2-3
const RX_DEF = 'def replaceX (α : Type) (point : PPoint α) (newX : α) : PPoint α :=';
const RX_TY = 'replaceX : (α : Type) → PPoint α → α → PPoint α';
const allIdx = (s: string, sub: string) => { const r: number[] = []; let i = s.indexOf(sub); while (i >= 0) { r.push(i); i = s.indexOf(sub, i + 1); } return r; };
/** Two short slanted strokes: a ditto mark, centred at x, y (SVG). */
const Ditto: React.FC<{x: number; y: number; o: number; c?: string}> = ({x, y, o, c = C.teal}) => (
  <g opacity={o} stroke={c} strokeWidth={4} strokeLinecap="round">
    <line x1={x - 9} y1={y - 10} x2={x - 13} y2={y + 4} /><line x1={x + 5} y1={y - 10} x2={x + 1} y2={y + 4} />
  </g>
);
export const F07: React.FC = () => {
  const {S, e, l} = useP();
  const X = 100, Y = 280, s = 30;
  const g = cg(X, Y, s);
  const lift = e('8.88s', 12);
  const alphas = allIdx(RX_DEF, 'α').slice(1); // the later α's
  const box = {a: RX_DEF.indexOf('(α'), b: RX_DEF.indexOf('(α') + 10};
  const bx = (g.col(box.a) + g.col(box.b)) / 2, byTop = g.line(1) - lift * 8;
  const ditto = S.on('13.20s') && !S.on('21.76s');
  const dP = e('13.20s', 10);
  const arcP = e('21.76s', 22);
  // the reply
  const IX = 100, IY = 560, IS = 42;
  const gi = ig(IX, IY, IS);
  const ring = e('26.88s', 12);
  const pieces: [number, number, string][] = [
    [RX_TY.indexOf('PPoint α'), RX_TY.indexOf('PPoint α') + 8, '31.60s'],
    [RX_TY.indexOf('→ α →') + 2, RX_TY.indexOf('→ α →') + 3, '33.36s'],
    [RX_TY.lastIndexOf('PPoint α'), RX_TY.lastIndexOf('PPoint α') + 8, '34.56s'],
  ];
  const rA = RX_TY.indexOf('(α'), rB = rA + 10;
  const refer = e('36.96s', 22);
  const ringX = (gi.at(RX_TY, rA) + gi.at(RX_TY, rB)) / 2, ringY = gi.line(1) + gi.lh + 6;
  return (
    <>
      <H color={C.blue} at="0.00s">A function that takes a type</H>
      <LeanCard x={X} y={Y} w={1440} s={s} at="2.48s" marks={[{at: '4.40s', line: 2, a: 13, b: 22, c: C.gold}]} lines={[RX_DEF, '  { point with x := newX }']} />
      {lift > 0 ? <div style={{position: 'absolute', left: g.col(box.a) - 6, top: byTop + 2, width: 10 * g.cw + 12, height: g.lh - 4, borderRadius: 8, border: `3px solid ${C.teal}`, background: '#123029', boxShadow: `0 ${6 * lift}px 14px rgba(0,0,0,0.5)`, ...txt(s, 400, C.text, true), lineHeight: `${g.lh - 10}px`, paddingLeft: 6, boxSizing: 'border-box', opacity: lift}}>{paintLean('(α : Type)', 'b')}</div> : null}
      {/* ditto marks over the later α's */}
      {ditto ? alphas.map((a, i) => (
        <div key={i} style={{position: 'absolute', left: g.col(a) - 2, top: g.line(1) + 4, width: g.cw + 4, height: g.lh - 8, background: '#111318', opacity: dP}} />
      )) : null}
      <Svg>
        {ditto ? alphas.map((a, i) => <Ditto key={i} x={g.col(a) + g.cw / 2 + 4} y={g.line(1) + g.lh / 2 + 2} o={dP} />) : null}
        {ditto ? alphas.map((a, i) => {
          const x0 = g.col(a) + g.cw / 2;
          return <path key={'p' + i} d={`M${x0},${g.line(1) - 2} L${x0},${g.line(1) - 16 - i * 6} L${bx + 12 + i * 8},${g.line(1) - 16 - i * 6}`} fill="none" stroke={rgba(C.teal, 0.55)} strokeWidth={2} strokeDasharray="5 5" opacity={dP} />;
        }) : null}
        {arcP > 0 ? alphas.map((a, i) => {
          const x0 = g.col(a) + g.cw / 2;
          const h = 30 + i * 14;
          return <path key={'a' + i} d={`M${x0},${g.line(1) + 4} C${x0},${g.line(1) - h} ${bx},${g.line(1) - h} ${bx},${byTop + 2}`} fill="none" stroke={C.teal} strokeWidth={2.5} pathLength={1} strokeDasharray={`${arcP} 1`} />;
        }) : null}
      </Svg>
      <LeanCard x={X} y={460} w={560} s={s} at="24.64s" lines={['#check (replaceX)']} />
      <Info x={IX} y={IY} w={1440} s={IS} at="24.64s" d={8} lines={[RX_TY]} />
      {ring > 0 ? <div style={{position: 'absolute', left: gi.at(RX_TY, rA) - 8, top: gi.line(1) - 2, width: gi.at(RX_TY, rB) - gi.at(RX_TY, rA) + 16, height: gi.lh + 2, borderRadius: 999, border: `4px solid ${C.teal}`, opacity: ring, boxSizing: 'border-box'}} /> : null}
      {pieces.map(([a, b, k], i) => S.on(k) ? (
        <div key={i} style={{position: 'absolute', left: gi.at(RX_TY, a) - 4, top: gi.line(1), width: gi.at(RX_TY, b) - gi.at(RX_TY, a) + 8, height: gi.lh, borderRadius: 8, background: rgba(C.teal, 0.22), border: `2.5px solid ${C.teal}`, opacity: S.lin(k, 8), boxSizing: 'border-box'}} />
      ) : null)}
      <Svg>
        {refer > 0 ? pieces.map(([a, b], i) => {
          const x0 = (gi.at(RX_TY, a) + gi.at(RX_TY, b)) / 2, y0 = gi.line(1) + gi.lh;
          return <path key={i} d={`M${x0},${y0} C${x0},${y0 + 90 + i * 20} ${ringX},${ringY + 90 + i * 20} ${ringX},${ringY}`} fill="none" stroke={C.teal} strokeWidth={3} pathLength={1} strokeDasharray={`${refer} 1`} />;
        }) : null}
      </Svg>
      <Cap at="36.96s" y={900} s={36} c={C.teal}>the later parts refer back to that name</Cap>
      <Illus x={1580} y={230} at="13.20s" />
    </>
  );
};

// ---------------------------------------------------------------- S2-4
type Part = {t: string; k?: 'arg' | 'gone' | 'ty' | 'done'};
const ROWS: {parts: Part[]; at: string; sweep?: [string, string]}[] = [
  {at: '0.00s', parts: [{t: 'replaceX'}, {t: ' : '}, {t: '(α : Type) → PPoint α → α → PPoint α'}]},
  {at: '6.48s', sweep: ['7.52s', '9.92s'], parts: [{t: 'replaceX'}, {t: ' Nat', k: 'arg'}, {t: ' : '}, {t: '(α : Type) → ', k: 'gone'}, {t: 'PPoint α → α → PPoint α', k: 'ty'}]},
  {at: '18.56s', parts: [{t: 'replaceX'}, {t: ' Nat', k: 'done'}, {t: ' natOrigin', k: 'arg'}, {t: ' : '}, {t: 'PPoint Nat → ', k: 'gone'}, {t: 'Nat → PPoint Nat'}]},
  {at: '24.08s', parts: [{t: 'replaceX'}, {t: ' Nat natOrigin', k: 'done'}, {t: ' 5', k: 'arg'}, {t: ' : '}, {t: 'Nat → ', k: 'gone'}, {t: 'PPoint Nat'}]},
];
export const F08: React.FC = () => {
  const {S, e, l} = useP();
  const FS = 40, ch = FS * 0.6, RX = 120, RY0 = 270, RH = 92;
  const rowEl = (r: typeof ROWS[number], i: number) => {
    if (!S.on(r.at)) return null;
    const p = i === 0 ? 1 : S.ease(r.at, 24);
    const dim = ROWS[i + 1] && S.on(ROWS[i + 1].at) ? 0.45 : 0;
    const sw = r.sweep ? (S.on(r.sweep[0]) ? clamp01((S.f - S.at(r.sweep[0])) / (S.at(r.sweep[1]) - S.at(r.sweep[0]))) : 0) : 1;
    return (
      <div key={i} style={{position: 'absolute', left: RX, top: RY0 + i * RH, opacity: (i === 0 ? 1 : S.lin(r.at, 8)) * (1 - dim), display: 'flex', alignItems: 'baseline', ...txt(FS, 600, C.text, true)}}>
        {r.parts.map((pt, j) => {
          if (pt.k === 'done') return <span key={j} style={{color: C.gold, whiteSpace: 'pre'}}>{pt.t}</span>;
          if (pt.k === 'arg') return <span key={j} style={{display: 'inline-block', width: pt.t.length * ch * p, overflow: 'hidden', color: C.gold, opacity: p, whiteSpace: 'pre'}}>{pt.t}</span>;
          if (pt.k === 'gone') return <span key={j} style={{display: 'inline-block', width: advEm(pt.t, pt.t.length) * FS * (1 - p), overflow: 'hidden', opacity: 1 - p, whiteSpace: 'pre'}}>{paintLean(pt.t, j)}</span>;
          if (pt.k === 'ty') {
            // every α becomes Nat in one left-to-right sweep
            const n = pt.t.length;
            const out: React.ReactNode[] = [];
            let buf = '';
            [...pt.t].forEach((c, q) => {
              if (c === 'α') {
                if (buf) { out.push(<span key={q + 'b'}>{paintLean(buf, q)}</span>); buf = ''; }
                const lit = sw * n >= q;
                out.push(<span key={q} style={{color: C.teal, textShadow: lit && sw < 1 ? `0 0 14px ${C.teal}` : undefined}}>{lit ? 'Nat' : 'α'}</span>);
              } else buf += c;
            });
            if (buf) out.push(<span key="end">{paintLean(buf, 'e')}</span>);
            return <span key={j} style={{whiteSpace: 'pre'}}>{out}</span>;
          }
          return <span key={j} style={{whiteSpace: 'pre', color: j === 0 ? C.blue : C.text}}>{j === 0 ? pt.t : paintLean(pt.t, j)}</span>;
        })}
      </div>
    );
  };
  const cb = S.on('14.48s') ? S.lin('14.48s', 12) * (1 - l('17.20s', 12)) : 0;
  const x5 = e('29.44s', 14), y0 = e('30.96s', 14);
  return (
    <>
      <H color={C.blue} at="0.00s">Substitution, one level up</H>
      {ROWS.map(rowEl)}
      {cb > 0 ? (
        <div style={{position: 'absolute', left: RX + 12 * ch, top: RY0 + 2 * RH, opacity: 0.55 * cb, ...txt(FS, 600, C.dim, true)}}>
          add1 <span style={{color: C.gold}}>7</span> ⇒ <span style={{color: C.gold}}>7</span> + 1<span style={{...txt(28, 600, C.dim), fontStyle: 'italic', marginLeft: 30}}>n becomes 7, the same move</span>
        </div>
      ) : null}
      <LeanCard x={100} y={700} w={820} s={30} at="26.96s" lines={['#eval replaceX Nat natOrigin 5']} />
      <Info x={100} y={800} w={820} s={34} at="26.96s" d={10} lines={['{ x := 5, y := 0 }']} />
      {S.on('26.96s') ? (
        <Cont x={1020} y={730} w={800} h={220} stencil="PPoint.mk" stencilS={28} doorW={210} placard="PPoint Nat" o={S.lin('26.96s', 12)} slotS={52}
          slots={[{label: 'x', cargo: x5 > 0 ? '5' : undefined, o: x5}, {label: 'y', cargo: y0 > 0 ? '0' : undefined, o: y0}]} />
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S2-5
const SIGN = [
  'inductive Sign where', '  | pos', '  | neg', '',
  'def posOrNegThree (s : Sign) :', '    match s with | Sign.pos => Nat | Sign.neg => Int :=',
  '  match s with', '  | Sign.pos => (3 : Nat)', '  | Sign.neg => (-3 : Int)',
];
export const F09: React.FC = () => {
  const {S, e, l} = useP();
  const X = 100, Y = 250, s = 28;
  const g = cg(X, Y, s);
  const L6 = SIGN[5];
  const tPos = [L6.indexOf('Sign.pos'), L6.indexOf('Nat |') + 3];
  const tNeg = [L6.indexOf('Sign.neg'), L6.indexOf('Int') + 3];
  // lever: 0 centre, -1 pos, +1 neg; throws on Nat (17.20), Int (18.64), and on lockstep (27.44) to pos and back to neg
  let lv = 0;
  if (S.on('17.20s')) lv = lerp(0, -1, S.ease('17.20s', 10));
  if (S.on('18.64s')) lv = lerp(-1, 1, S.ease('18.64s', 10));
  if (S.on('27.44s')) lv = lerp(1, -1, S.ease('27.44s', 10));
  if (S.on('27.44s', 24)) lv = lerp(-1, 1, S.ease('27.44s', 10, 24));
  const lever = e('16.32s', 14);
  const bodyRod = e('20.32s', 16);
  const side = lv < -0.5 ? 'pos' : lv > 0.5 ? 'neg' : '';
  const lockLit = S.on('27.44s');
  const LX = 1290, LY = 470;
  const ang = lv * 32;
  const tyBar = e('15.04s', 10), boBar = e('20.32s', 10);
  return (
    <>
      <H color={C.teal} at="0.00s">Types that depend on values</H>
      <LeanCard x={X} y={Y} w={1060} s={s} lines={[
        {t: SIGN[0], at: '7.28s'}, {t: SIGN[1], at: '7.28s'}, {t: SIGN[2], at: '7.28s'}, {t: '', at: '11.12s'},
        ...SIGN.slice(4).map(t => ({t, at: '11.12s'})),
      ]} />
      <In at="9.28s" x={X + 540} y={g.line(2) - 8} from="left"><span style={{...txt(30, 700, C.violet, true), padding: '4px 16px', borderRadius: 999, border: `2.5px solid ${C.violet}`, background: rgba(C.violet, 0.14)}}>Sign.pos</span></In>
      <In at="10.08s" x={X + 760} y={g.line(2) - 8} from="left"><span style={{...txt(30, 700, C.violet, true), padding: '4px 16px', borderRadius: 999, border: `2.5px solid ${C.violet}`, background: rgba(C.violet, 0.14)}}>Sign.neg</span></In>
      {tyBar > 0 ? <div style={{position: 'absolute', left: X - 18, top: g.line(5) + 4, width: 8, height: 2 * g.lh - 8, borderRadius: 4, background: C.teal, opacity: tyBar}} /> : null}
      {boBar > 0 ? <div style={{position: 'absolute', left: X - 18, top: g.line(7) + 4, width: 8, height: 3 * g.lh - 8, borderRadius: 4, background: C.gold, opacity: boBar}} /> : null}
      {/* arms lit by the lever */}
      {side === 'pos' ? <ColBox g={g} line={6} a={tPos[0]} b={tPos[1]} c={C.teal} /> : null}
      {side === 'neg' ? <ColBox g={g} line={6} a={tNeg[0]} b={tNeg[1]} c={C.teal} /> : null}
      {lockLit && side === 'pos' ? <ColBox g={g} line={8} a={4} b={SIGN[7].length} c={C.gold} /> : null}
      {lockLit && side === 'neg' ? <ColBox g={g} line={9} a={4} b={SIGN[8].length} c={C.gold} /> : null}
      {/* the lever on its quay desk */}
      {lever > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: lever}}>
          <Svg>
            {/* rods */}
            <path d={`M${LX - 70},${LY + 20} L${g.col(54) + 30},${LY + 20} L${g.col(54) + 30},${g.line(6) + g.lh / 2} L${g.col(54) + 6},${g.line(6) + g.lh / 2}`} fill="none" stroke={C.teal} strokeWidth={5} />
            {bodyRod > 0 ? <path d={`M${LX - 70},${LY + 60} L${g.col(30) + 40},${LY + 60} L${g.col(30) + 40},${g.line(8) + 6} L${g.col(30) + 40},${g.line(9) + g.lh - 6}`} fill="none" stroke={C.gold} strokeWidth={5} pathLength={1} strokeDasharray={`${bodyRod} 1`} /> : null}
            {/* desk */}
            <rect x={LX - 90} y={LY} width={260} height={110} rx={14} fill="#262b35" stroke="#5d6676" strokeWidth={4} />
            <path d={`M${LX - 50},${LY} A90,90 0 0 1 ${LX + 130},${LY}`} fill="none" stroke={rgba('#ffffff', 0.15)} strokeWidth={14} />
            <g transform={`rotate(${ang} ${LX + 40} ${LY + 10})`}>
              <line x1={LX + 40} y1={LY + 10} x2={LX + 40} y2={LY - 120} stroke="#cfd3dc" strokeWidth={10} strokeLinecap="round" />
              <circle cx={LX + 40} cy={LY - 128} r={20} fill={C.violet} />
            </g>
            <text x={LX + 40} y={LY + 80} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={34}>s</text>
            <text x={LX - 70} y={LY - 70} textAnchor="end" fill={side === 'pos' ? C.violet : C.dim} fontFamily={MONO} fontWeight={700} fontSize={28}>pos</text>
            <text x={LX + 150} y={LY - 70} fill={side === 'neg' ? C.violet : C.dim} fontFamily={MONO} fontWeight={700} fontSize={28}>neg</text>
          </Svg>
          <Illus x={LX - 90} y={LY + 130} />
        </div>
      ) : null}
      {/* dependent types */}
      <In at="29.48s" x={100} y={720} w={1060} h={220} from="up">
        <div style={{boxSizing: 'border-box', height: '100%', borderRadius: 18, border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.1), padding: '24px 36px'}}>
          <div style={{...txt(52, 800, C.teal), opacity: l('32.08s', 12), clipPath: `inset(0 ${(1 - e('32.08s', 20)) * 100}% 0 0)`}}>dependent types</div>
          <div style={{...txt(40, 600, C.text), marginTop: 18}}>a type computed from a value</div>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S2-6
export const F10: React.FC = () => {
  const {S, e, l} = useP();
  const X = 230, Y = 250, W = 1460, HH = 560, DW = W / 2 - 30;
  const box = e('2.00s', 18);
  const glow = S.on('10.24s') ? Math.sin(Math.PI * clamp01((S.f - S.at('10.24s')) / 24)) : 0;
  const repl = e('13.36s', 16);
  const bar = e('17.12s', 14);
  const turn = e('18.08s', 14);
  const open = e('20.24s', 26);
  const v3 = e('22.16s', 14), vN = e('24.80s', 14);
  const join = e('25.60s', 26);
  const sp = (t: string, k: string, gl = false) => <span style={{textShadow: gl && glow > 0 ? `0 0 ${16 * glow}px ${C.gold}` : undefined}}>{paintLean(t, k)}</span>;
  const door = (left: boolean) => {
    const sx = lerp(1, 0.07, open);
    return (
      <div style={{position: 'absolute', left: left ? 20 : W / 2 + 10, top: 20, width: DW, height: HH - 40, transformOrigin: left ? 'left center' : 'right center', transform: `scaleX(${sx}) skewY(${(left ? -1 : 1) * 4 * open}deg)`, borderRadius: 8, boxSizing: 'border-box', border: '3px solid #5d6676', background: `repeating-linear-gradient(90deg, ${rgba('#ffffff', 0.045)} 0 4px, transparent 4px 22px), linear-gradient(180deg, #353c49, #2a303b)`, padding: '44px 40px', opacity: open > 0.98 ? 0 : 1}}>
        <div style={{...txt(36, 800, left ? C.gold : C.teal), opacity: 1 - open}}>{left ? 'the expression' : 'its type'}</div>
        <div style={{marginTop: 40, ...txt(36, 600, C.text, true), lineHeight: 1.6, opacity: 1 - open}}>
          {left ? (
            <>
              <div style={{opacity: 1 - repl, height: (1 - repl) * 58, overflow: 'hidden'}}>posOrNegThree {sp('Sign.pos', 'a', true)}</div>
              {repl > 0 ? <div style={{opacity: repl}}>{paintLean('match ', 'b')}{sp('Sign.pos', 'c', true)}{paintLean(' with', 'd')}<br />{paintLean('| Sign.pos => (3 : Nat) | …', 'e')}</div> : null}
            </>
          ) : (
            <div>{paintLean('match ', 'f')}{sp('Sign.pos', 'g', true)}{paintLean(' with', 'h')}<br />{paintLean('| Sign.pos => Nat | …', 'i')}</div>
          )}
        </div>
      </div>
    );
  };
  return (
    <>
      <H color={C.gold} at="0.00s">Evaluating in the type, too</H>
      <div style={{position: 'absolute', left: X, top: Y + (1 - box) * 40, width: W, height: HH, opacity: box * (1 - join), borderRadius: 14, border: '4px solid #5d6676', background: '#0d0f13', boxSizing: 'border-box'}}>
        {/* what is behind the doors */}
        <div style={{position: 'absolute', left: 0, top: 0, width: W / 2, height: HH, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: v3, ...txt(64, 700, C.gold, true)}}>{paintLean('(3 : Nat)', 'v')}</div>
        <div style={{position: 'absolute', left: W / 2, top: 0, width: W / 2, height: HH, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: vN, ...txt(72, 700, C.teal, true)}}>Nat</div>
        {door(true)}{door(false)}
        {/* the locking bar */}
        {bar > 0 ? (
          <div style={{position: 'absolute', left: 60, top: HH - 150 - (1 - bar) * 120 - open * 300, width: W - 120, height: 26, borderRadius: 13, background: '#cfd3dc', opacity: bar * (1 - open), boxShadow: '0 6px 12px rgba(0,0,0,0.5)'}}>
            <div style={{position: 'absolute', left: W / 2 - 60 - 22, top: -20, width: 44, height: 66, borderRadius: 10, background: C.violet, transformOrigin: '50% 30%', transform: `rotate(${turn * 90}deg)`}} />
            <div style={{position: 'absolute', left: W / 2 - 60 + 40, top: -58, ...txt(30, 700, C.violet, true), padding: '0 12px', borderRadius: 6, background: C.bg, border: `2px solid ${C.violet}`}}>Sign.pos</div>
          </div>
        ) : null}
      </div>
      {/* the two halves slide together */}
      {join > 0 ? (
        <div style={{position: 'absolute', left: 0, top: Y + 150, width: 1920, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22, opacity: join}}>
          <div style={{...txt(120, 800, C.gold, true), transform: `translateX(${(1 - join) * -300}px)`}}>3</div>
          <div style={{transform: `translateX(${(1 - join) * 300}px)`}}><Plac s={64}>: Nat</Plac></div>
          <div style={{position: 'relative', width: 90, height: 90}}><Tick x={0} y={0} s={90} o={e('25.60s', 12, 20)} /></div>
        </div>
      ) : null}
      <Cap at="31.28s" y={820} s={40}>the same rules, in both</Cap>
      <Illus x={X} y={Y + HH + 14} at="2.00s" />
    </>
  );
};
