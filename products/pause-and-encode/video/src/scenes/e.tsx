// Chapter 3 (second half): P3-Q3, P3-W3 (ribbon cable), P3-Q4, P3-W4 (stress-test rig; zigzag: the fracture).
import React from 'react';
import {zigzag} from '@remotion/effects/zigzag';
import {C, FONT, MONO, rgba, useS} from '../kit';
import {Fx} from '../fx';
import {QScene, QStrip, Banner, Listing, Pane, paneLines, Illus, Lab, Why, q, md, ez, lin, clamp01, lerp, typeIn} from '../motifs';
import {V, LST} from '../values';
import {STRIP3} from './d';

// ================================================================ S0306 P3-Q3
export const S0306: React.FC = () => (
  <QScene k={3} card={3} cards={4} y={220} s={50} text={q('Define `varsInExp`, which returns a list of the variables in an expression, with exactly one entry for each variable.')} />
);

// ================================================================ S0307 P3-W3: one wire per variable
export const S0307: React.FC = () => {
  const S = useS();
  const show = typeIn(S, LST.vars, 18, 70);
  const occ = V.p3.occ2;
  const STEP = 34;
  const visitF = (i: number) => S.at('add', 6 + i * STEP);
  // conductors in the order first seen, and which occurrence created each
  const cond: {v: string; i: number}[] = [];
  occ.forEach((o, i) => { if (o.added) cond.push({v: o.v, i}); });
  const TX = 1210, TY = 760, CX0 = 1150, CX1 = 1760, CY = 420, LH = 40;
  const condY = (k: number) => CY + 26 + k * LH;
  const ends = ez(S, 'each', 14);
  const cableO = lin(S, 0, 14, 30);
  return (
    <>
      <QStrip k={3} card={3} cards={4} text={STRIP3[2]} shrink />
      <Listing x={100} y={206} w={990} s={21} code={LST.vars} show={show} />
      <Pane x={100} y={490} w={990} s={22} lines={paneLines(LST.pane_vars, ['add', 'add', 'each', 'each'], [-6, 10, -30, 0])} />
      <Why x={100} y={690} w={980} s={24} lines={[
        {at: 'add', t: md('`vars` walks the expression left to right, carrying the list found so far.')},
        {at: 'each', t: md('`addVar` adds a name only if it isn\'t already there: each variable once, in the order first seen.')},
      ]} />
      <Lab x={CX0} y={230} w={640} s={22} c={C.dim} o={cableO}>the second test, its variable occurrences left to right:</Lab>
      <Lab x={CX0} y={264} w={660} s={17} mono c={C.text} o={cableO}>And (Or (Var "q", Var "p"), Or (Not (Var "q"), Var "r"))</Lab>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} opacity={cableO}>
        {/* the ribbon: grey, a stripe per conductor */}
        <rect x={CX0} y={CY} width={CX1 - CX0} height={Math.max(52, 52 + (cond.filter(c => S.f >= visitF(c.i)).length - 1) * LH)} rx={10} fill="#6f7a86" stroke="#4a535d" strokeWidth={3} />
        {cond.map((c, k) => {
          const p = clamp01((S.f - visitF(c.i)) / 12);
          if (p <= 0) return null;
          return <g key={c.v} opacity={p}>
            <line x1={CX0 + 14} y1={condY(k)} x2={CX0 + 14 + (CX1 - CX0 - 120) * p} y2={condY(k)} stroke={[C.gold, C.blue, C.green][k]} strokeWidth={10} strokeLinecap="round" />
          </g>;
        })}
        {/* the end connector */}
        <rect x={CX1 - 96} y={CY - 10} width={110} height={52 + 2 * LH + 20} rx={8} fill="#2a3442" stroke={ends > 0 ? C.gold : C.steelD} strokeWidth={3} opacity={0.95} />
        {cond.map((c, k) => S.f >= visitF(c.i) ? <text key={'e' + c.v} x={CX1 - 42} y={condY(k) + 10} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={30} fill={ends > 0 ? C.gold : C.text}>{c.v}</text> : null)}
        {/* taps from each occurrence up to its conductor */}
        {occ.map((o, i) => {
          const p = clamp01((S.f - visitF(i)) / 12);
          if (p <= 0) return null;
          const k = cond.findIndex(c => c.v === o.v);
          const x = TX + i * 140, y0 = TY - 34, y1 = condY(k);
          return <g key={'t' + i}>
            <line x1={x} y1={y0} x2={x} y2={lerp(y0, y1, p)} stroke={C.steelL} strokeWidth={3} />
            {p >= 1 ? <circle cx={x} cy={y1} r={o.added ? 10 : 8} fill={o.added ? C.text : C.gold} stroke="#0a1422" strokeWidth={2} /> : null}
          </g>;
        })}
      </svg>
      {occ.map((o, i) => {
        const vis = S.f >= visitF(i);
        const now = vis && S.f < visitF(i) + STEP;
        return <div key={i} style={{position: 'absolute', left: TX + i * 140 - 40, top: TY - 34, width: 80, height: 68, borderRadius: 12, opacity: cableO, background: now ? rgba(C.gold, 0.25) : '#1b2738', border: `3px solid ${now ? C.gold : vis ? C.steel : C.steelD}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 36, fontWeight: 800, color: C.text}}>{o.v}</div>;
      })}
      {occ.map((o, i) => !o.added && S.f >= visitF(i) + 10 ? <Lab key={'n' + i} x={TX + i * 140 - 80} y={TY + 44} w={160} center s={20} c={C.gold} o={lin(S, visitF(i), 10, 10)}>second tap, no new wire</Lab> : null)}
      <Illus x={CX0} y={880} o={cableO} t="ribbon cable: illustration" />
      <Banner at="each" d={20}>Carry what you've found so far; add a name only the first time.</Banner>
    </>
  );
};

// ================================================================ S0308 P3-Q4
export const S0308: React.FC = () => (
  <QScene k={3} card={4} cards={4} y={170} s={40} text={q('A tautology is an expression that is true under every assignment to its variables. Define `isTaut`, which returns `true` if its argument is a tautology. Hint: think of a game in which you try to falsify the expression and give up after trying everything. Use `varsInExp`, `eval`, and exceptions to run the search.')} />
);

// ================================================================ S0309 P3-W4: the stress-test rig
const EXPR = ['e1 = (p or q) and not p', 'p or not p', 'not (p and q) or p', 'p or q', 'not p or (not q or p)'];
export const S0309: React.FC = () => {
  const S = useS();
  const show = typeIn(S, LST.falsify, 18, 70);
  const T0 = V.p3.taut[0], T2 = V.p3.taut[2];
  const counter = V.p3.counter;
  // the trial tree: p at the root, q below, four leaves in the order the trials run
  const R = {x: 1450, y: 600}, Q = [{x: 1300, y: 690}, {x: 1600, y: 690}];
  const LV = ['TT', 'TF', 'FT', 'FF'].map((k, i) => ({k, x: 1225 + i * 150, y: 800}));
  const ISX = 1450, ISY = 520;
  // first: e1, one load, a fracture
  const f1 = S.at('first', 10);
  const loaded1 = S.f >= f1 + 12 && !S.on('every');
  const crack = S.on('first') && !S.on('every') ? clamp01((S.f - f1 - 14) / 8) : 0;
  const part = S.on('first') && !S.on('every') ? clamp01((S.f - f1 - 44) / 12) : 0;
  // every: four loads of the tautology
  const TS = 44, e0 = S.at('every', 16);
  const k = S.on('every') ? Math.min(3, Math.floor((S.f - e0) / TS)) : -1;
  const kt = S.on('every') ? clamp01(((S.f - e0) - k * TS) / TS) : 0;
  const trial = S.on('every') ? (S.f < e0 ? 'TT' : T2.trials[Math.max(0, k)]) : S.on('first') ? T0.trials[0] : '';
  const sw = (i: number) => (trial ? trial[i] === 'T' : null);
  const press = S.on('every') ? (S.f >= e0 ? Math.sin(clamp01(kt / 0.35) * Math.PI) : 0) : loaded1 ? Math.min(1, (S.f - f1 - 12) / 6) : 0;
  const evals = S.on('every') ? (S.f < e0 ? 0 : Math.min(4, k + (kt > 0.3 ? 1 : 0))) : S.on('first') && S.f > f1 + 12 ? T0.trials.length : 0;
  // the Fail tag's flight after each held load
  const targets = [[LV[0], Q[0]], [LV[1], Q[0], R], [LV[2], Q[1]], [LV[3], Q[1], R, {x: ISX, y: ISY}]];
  let tag: {x: number; y: number} | null = null;
  if (k >= 0 && kt > 0.4) {
    const pts = targets[k], u = clamp01((kt - 0.4) / 0.5) * (pts.length - 1);
    const j = Math.min(pts.length - 2, Math.floor(u)), r = u - j;
    tag = {x: lerp(pts[j].x, pts[j + 1].x, r), y: lerp(pts[j].y, pts[j + 1].y, r)};
  }
  const done = S.on('every') && (k === 3 && kt >= 0.9);
  const barLabel = S.on('every') ? EXPR[2] : EXPR[0];
  const BX = 1150, BY = 400, BW = 600, BH = 56;
  const barIn = S.on('every') ? ez(S, 'every', 14) : ez(S, 'first', 12);
  const rigO = lin(S, 0, 14, 30);
  const tblRows = V.p3.taut.map((t, i) => ({e: EXPR[i], r: t.taut ? 'true' : i === 0 ? `false, falsified by ${counter.slice().reverse().map(c => `${c.v} = ${c.b}`).join(', ')}` : 'false', n: String(t.trials.length), at: i === 0 ? 'first' : 'four', d: i === 0 ? 40 : (i - 1) * 6}));
  const visited = (i: number) => S.on('every') ? (k > i || (k === i && kt > 0.3)) : false;
  return (
    <>
      <QStrip k={3} card={4} cards={4} text={STRIP3[3]} shrink />
      <Listing x={100} y={206} w={950} s={21} code={LST.falsify} show={show} />
      {/* the pane, as a table */}
      <div style={{position: 'absolute', left: 100, top: 490, width: 950, borderRadius: 14, background: '#060c16', border: `2px solid ${rgba(C.steelD, 0.7)}`, padding: '10px 18px', boxSizing: 'border-box', opacity: lin(S, 'first', 12)}}>
        <div style={{display: 'flex', fontFamily: FONT, fontSize: 16, fontWeight: 800, letterSpacing: 1.5, textTransform: 'uppercase', color: C.dim, padding: '4px 0 8px'}}>
          <div style={{width: 290}}>Expression</div><div style={{width: 490}}>isTaut</div><div>Evaluations</div>
        </div>
        {tblRows.map((r, i) => {
          const o = lin(S, r.at, 10, r.d);
          return <div key={i} style={{display: 'flex', fontFamily: MONO, fontSize: 19, lineHeight: 1.6, opacity: o, borderTop: `1px solid ${rgba(C.line, 0.8)}`}}>
            <div style={{width: 290, color: C.text}}>{r.e}</div>
            <div style={{width: 490, color: r.r === 'true' ? C.green : C.red}}>{r.r}</div>
            <div style={{color: C.steelL}}>{r.n}</div>
          </div>;
        })}
      </div>
      <Why x={100} y={790} w={950} s={23} lines={[
        {at: 'first', d: 30, t: <><span style={{fontFamily: MONO}}>falsify e1 ["p","q"] []</span> returns <span style={{fontFamily: MONO}}>[{counter.map(c => `("${c.v}",${c.b})`).join(',')}]</span>: the counterexample.</>},
        {at: 'every', t: 'Raise says "this try failed"; the nearest handler tries the next one.'},
      ]} />
      {/* the rig */}
      <div style={{position: 'absolute', left: 0, top: 0, opacity: rigO}}>
        <div style={{position: 'absolute', left: 1120, top: 214, width: 250, height: 110, borderRadius: 12, background: 'linear-gradient(180deg,#4a596c,#2a3442)', border: `2px solid ${rgba(C.steel, 0.6)}`}}>
          {['p', 'q'].map((n, i) => {
            const on = sw(i);
            return <div key={n} style={{position: 'absolute', left: 24 + i * 110, top: 16, width: 90, height: 80}}>
              <div style={{position: 'absolute', left: 0, top: 0, width: 36, height: 74, borderRadius: 6, background: '#0a0f16', border: '2px solid #95a3b5'}}>
                <div style={{position: 'absolute', left: 4, top: on === null ? 26 : on ? 4 : 46, width: 24, height: 22, borderRadius: 4, background: on === null ? '#6f7f93' : on ? C.green : C.red}} />
              </div>
              <div style={{position: 'absolute', left: 44, top: 4, fontFamily: MONO, fontSize: 28, fontWeight: 800, color: C.text}}>{n}</div>
              <div style={{position: 'absolute', left: 44, top: 40, fontFamily: MONO, fontSize: 22, fontWeight: 800, color: on === null ? C.dim : on ? C.green : C.red}}>{on === null ? '·' : on ? 'T' : 'F'}</div>
            </div>;
          })}
        </div>
        <Lab x={1400} y={230} s={24} c={C.dim}>evaluations <span style={{fontFamily: MONO, fontSize: 34, color: C.text, fontWeight: 800}}>{evals}</span></Lab>
      </div>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} opacity={rigO}>
        {/* clamps and ram */}
        <rect x={BX - 40} y={BY - 30} width={44} height={BH + 60} rx={6} fill="#3b4757" stroke={C.steel} strokeWidth={2} />
        <rect x={BX + BW - 4} y={BY - 30} width={44} height={BH + 60} rx={6} fill="#3b4757" stroke={C.steel} strokeWidth={2} />
        <rect x={BX + BW / 2 - 18} y={BY - 70 + press * 20} width={36} height={60} rx={4} fill="#95a3b5" stroke={C.steelD} strokeWidth={2} />
        <polygon points={`${BX + BW / 2 - 26},${BY - 10 + press * 20} ${BX + BW / 2 + 26},${BY - 10 + press * 20} ${BX + BW / 2},${BY + 4 + press * 20}`} fill="#95a3b5" />
        {/* the trial tree, faint; visited leaves light */}
        <g opacity={0.9}>
          {Q.map((qq, i) => <line key={'r' + i} x1={R.x} y1={R.y} x2={qq.x} y2={qq.y} stroke={rgba(C.steel, 0.35)} strokeWidth={3} />)}
          {LV.map((l, i) => <line key={'q' + i} x1={Q[i >> 1].x} y1={Q[i >> 1].y} x2={l.x} y2={l.y} stroke={rgba(C.steel, 0.35)} strokeWidth={3} />)}
          <circle cx={R.x} cy={R.y} r={22} fill="#1b2738" stroke={rgba(C.steel, 0.6)} strokeWidth={2} /><text x={R.x} y={R.y + 8} textAnchor="middle" fontFamily={MONO} fontSize={22} fill={C.dim}>p</text>
          {Q.map((qq, i) => <g key={'n' + i}><circle cx={qq.x} cy={qq.y} r={22} fill="#1b2738" stroke={rgba(C.steel, 0.6)} strokeWidth={2} /><text x={qq.x} y={qq.y + 8} textAnchor="middle" fontFamily={MONO} fontSize={22} fill={C.dim}>q</text>
            <text x={(R.x + qq.x) / 2 + (i ? 16 : -16)} y={(R.y + qq.y) / 2} textAnchor="middle" fontFamily={MONO} fontSize={18} fill={C.dim}>{i ? 'F' : 'T'}</text></g>)}
          {LV.map((l, i) => <g key={'l' + i}>
            <rect x={l.x - 34} y={l.y - 20} width={68} height={40} rx={8} fill={visited(i) ? rgba(C.green, 0.2) : '#1b2738'} stroke={visited(i) ? C.green : rgba(C.steel, 0.5)} strokeWidth={2} />
            <text x={l.x} y={l.y + 8} textAnchor="middle" fontFamily={MONO} fontSize={22} fill={C.text}>{l.k}</text>
          </g>)}
          {S.on('first', 30) && !S.on('every') ? <circle cx={LV[0].x} cy={LV[0].y} r={44} fill="none" stroke={C.red} strokeWidth={4} opacity={lin(S, 'first', 10, 30)} /> : null}
        </g>
        {/* isTaut's own handler, at the top */}
        <rect x={ISX - 95} y={ISY - 24} width={190} height={44} rx={10} fill={done ? rgba(C.green, 0.25) : '#1b2738'} stroke={done ? C.green : rgba(C.steel, 0.5)} strokeWidth={2} />
        <text x={ISX} y={ISY + 7} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={20} fill={done ? C.green : C.dim}>{done ? 'isTaut: true' : 'isTaut'}</text>
        {tag && !done ? <g transform={`translate(${tag.x},${tag.y})`}><rect x={-30} y={-15} width={60} height={30} rx={6} fill={rgba(C.red, 0.9)} /><text y={7} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={16} fill="#fff">Fail</text></g> : null}
      </svg>
      {/* the test bar; zigzag (its only use) draws the fracture line */}
      {barIn > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: barIn}}>
          {[0, 1].map(h => (
            <div key={h} style={{position: 'absolute', left: BX + (h ? BW / 2 : 0), top: BY, width: BW / 2, height: BH, overflow: 'hidden', transform: `translate(${(h ? 1 : -1) * part * 14}px, ${part * 10}px) rotate(${(h ? 1 : -1) * part * 4}deg)`, transformOrigin: h ? '0% 100%' : '100% 100%',
              clipPath: part > 0 ? (h ? 'polygon(6% 0, 100% 0, 100% 100%, 0 100%, 8% 75%, 0 50%, 8% 25%)' : 'polygon(0 0, 100% 0, 92% 25%, 100% 50%, 92% 75%, 94% 100%, 0 100%)') : undefined}}>
              <div style={{position: 'absolute', left: h ? -BW / 2 : 0, top: 0, width: BW, height: BH, borderRadius: 8, background: 'linear-gradient(180deg,#dfe7f0,#8796aa)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 22, fontWeight: 800, color: '#0a1422'}}>{barLabel}</div>
            </div>
          ))}
          {crack > 0 && part <= 0 ? (
            <Fx x={BX + BW / 2 - 40} y={BY} w={80} h={BH} effects={[zigzag({colors: ['#1a0d08', '#1a0d08'], direction: 'vertical', thickness: 5, gap: 400, amplitude: 9 * crack, wavelength: 28, maskToSourceAlpha: true})]}>
              <div style={{position: 'absolute', left: -(BW / 2 - 40), top: 0, width: BW, height: BH, borderRadius: 8, background: 'linear-gradient(180deg,#dfe7f0,#8796aa)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 22, fontWeight: 800, color: '#0a1422'}}>{barLabel}</div>
            </Fx>
          ) : null}
        </div>
      ) : null}
      {S.on('every') && k >= 0 && kt > 0.25 && kt < 0.6 ? <Lab x={BX + BW / 2 - 60} y={BY + BH + 8} w={120} center s={22} c={C.green} wt={800}>holds</Lab> : null}
      {S.on('first', 26) && !S.on('every') ? <Lab x={BX + BW / 2 - 150} y={BY + BH + 4} w={300} center s={22} c={C.red} wt={800} o={lin(S, 'first', 10, 26)}>breaks: p = T, q = T</Lab> : null}
      <Illus x={1600} y={880} o={rigO} t="test rig: illustration" />
      <Banner at="four" d={30} s={27}>Raise to say "this try failed"; the handler tries the next. Escaping every handler: nothing left to try.</Banner>
    </>
  );
};
void FONT; void md;
