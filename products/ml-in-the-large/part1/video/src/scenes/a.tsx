// Chapter 0 (cold open) and the first two scenes of chapter 1.
import React from 'react';
import {xyTranslate} from '@remotion/effects/translate';
import {C, FONT, MONO, H, rgba, useS} from '../kit';
import {HeapTree, SmlListing, Exchange, Fx, Illus, Lab, Mono, Disc, treePos, ez, lerp, clamp01, paintSml, colX, lineY} from '../motifs';
import {T0, IntH, show} from '../heap';
import {DECLS} from '../code';
import {Form, wordF} from './common';

// ================================================================ S0001 Where ML sits
const STREAM = ['s', 't', 'r', 'e', 'a', 'm', '\\n'];
const CELL = 52, PERIOD = STREAM.length * CELL;
const RIB = {x: 640, y: 470, w: 900, h: 92};
type Row = {lang: string; way: React.ReactNode; ml: React.ReactNode; at: string; mlAt: string};
export const S0001: React.FC = () => {
  const S = useS();
  const fStop = S.at('pascal');
  const off = (Math.min(S.f, fStop) * 3) % PERIOD;
  const cab = ez(S, S.at('cobol'), 18) * (1 - ez(S, fStop, 14));
  const rib = ez(S, S.at('streams'), 16);
  const up = ez(S, fStop, 22);
  const ribY = lerp(RIB.y, 236, up), ribX = lerp(RIB.x, 960 - RIB.w / 2 + 120, up);
  const rows: Row[] = [
    {lang: 'COBOL', way: 'input and output on particular devices, such as index-sequential files', ml: 'only streams of characters; far more concise; better at structuring data and algorithms', at: 'pascal', mlAt: 'pascal'},
    {lang: 'Pascal', way: <>data types, checked before running; Algol's local scope; {code(':=')} and {code('while')}</>, ml: 'the same types and scope; but expressions, not statements; no updating (references, rarely); recursion, not loops; functions are values', at: 'pascal', mlAt: 'exprs'},
    {lang: 'Lisp', way: 'functional too; programs as data', ml: 'types catch mistakes that pass unnoticed in Lisp', at: 'lisp', mlAt: 'lisp'},
    {lang: 'Ada', way: 'package · package interface · generic package', ml: <>structure ≈ package · signature ≈ interface · functor ≈ generic package <span style={{color: C.dim}}>(taking whole structures)</span></>, at: 'ada', mlAt: 'ada'},
  ];
  const X = 100, W = 1720, cols = [190, 640, 890];
  const rowH = [104, 150, 78, 104];
  let y = 410;
  return (
    <>
      <H>Where ML sits</H>
      {/* COBOL's drawers (illustration) */}
      {cab > 0 ? (
        <div style={{position: 'absolute', left: 150, top: 300, opacity: cab, transform: `translateY(${(1 - cab) * 30}px)`}}>
          <Lab x={0} y={-8} c={C.text} s={34}>COBOL</Lab>
          <svg width={380} height={470} style={{position: 'absolute', left: 0, top: 46}}>
            <rect x={6} y={6} width={360} height={440} rx={14} fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={4} />
            {[0, 1, 2, 3].map(i => (
              <g key={i}>
                <rect x={26} y={26 + i * 104} width={320} height={86} rx={8} fill={rgba(C.panel2, 0.9)} stroke={rgba(C.slate, 0.8)} strokeWidth={3} />
                <rect x={136} y={40 + i * 104} width={100} height={26} rx={4} fill={rgba('#ffffff', 0.85)} />
                <text x={186} y={59 + i * 104} textAnchor="middle" fontFamily="monospace" fontSize={15} fontWeight={700} fill="#223">{`ISAM ${i + 1}`}</text>
                <rect x={156} y={80 + i * 104} width={60} height={12} rx={6} fill={C.slate} />
              </g>
            ))}
          </svg>
          <Lab x={0} y={530} c={C.dim} s={24} w={400} weight={600}>I/O on particular devices: index-sequential files</Lab>
          <Illus x={0} y={600} />
        </div>
      ) : null}
      {/* ML's stream: one ribbon of characters, looping under xyTranslate; it stops on "Pascal" */}
      {rib > 0 ? (
        <div style={{position: 'absolute', left: ribX, top: ribY, opacity: rib}}>
          <Lab x={0} y={-54} c={C.teal} s={30}>ML: only streams{up < 0.5 ? <span style={{color: C.dim, fontWeight: 600}}> · sequences of characters</span> : null}</Lab>
          <div style={{position: 'absolute', left: 0, top: 0, width: RIB.w, height: RIB.h, overflow: 'hidden', borderRadius: 12, border: `2px solid ${rgba(C.teal, 0.5)}`}}>
            <Fx w={RIB.w + PERIOD} h={RIB.h} effects={[xyTranslate({x: -off, y: 0})]}>
              {Array.from({length: Math.ceil((RIB.w + PERIOD) / CELL) + 1}).map((_, i) => {
                const ch = STREAM[i % STREAM.length];
                return <div key={i} style={{position: 'absolute', left: i * CELL + 4, top: 14, width: CELL - 8, height: RIB.h - 28, borderRadius: 8, background: rgba(C.teal, ch === '\\n' ? 0.28 : 0.14), border: `2px solid ${rgba(C.teal, 0.6)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: ch === '\\n' ? 22 : 32, fontWeight: 700, color: C.text}}>{ch}</div>;
              })}
            </Fx>
          </div>
        </div>
      ) : null}
      {/* the comparison table, one row per language as it is named, ML's cell last */}
      {S.on('pascal') ? (
        <div style={{position: 'absolute', left: X, top: 386, width: W, display: 'flex', opacity: ez(S, fStop, 12), fontFamily: FONT, fontSize: 21, fontWeight: 800, letterSpacing: 2, color: C.dim, textTransform: 'uppercase'}}>
          <div style={{width: cols[0], paddingLeft: 22}}>Language</div><div style={{width: cols[1], paddingLeft: 8}}>Its way</div><div style={{width: cols[2], paddingLeft: 8, color: C.teal}}>ML</div>
        </div>
      ) : null}
      {rows.map((r, i) => {
        const top = y + 16; y += rowH[i] + 12;
        const d = i === 1 ? 14 : 0;
        if (!S.on(r.at, d)) return null;
        const p = S.sp(r.at, d), q = S.on(r.mlAt, r.mlAt === r.at ? d + 8 : 0) ? ez(S, S.at(r.mlAt, r.mlAt === r.at ? d + 8 : 0), 14) : 0;
        return (
          <div key={i} style={{position: 'absolute', left: X, top, width: W, height: rowH[i], display: 'flex', alignItems: 'center', boxSizing: 'border-box', borderRadius: 14, background: rgba(C.panel2, 0.88), border: `2px solid ${rgba(C.line, 0.9)}`, borderLeft: `8px solid ${C.blue}`, opacity: Math.min(1, p * 1.6), transform: `translateX(${(1 - p) * -40}px)`}}>
            <div style={{width: cols[0], paddingLeft: 16, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.blue}}>{r.lang}</div>
            <div style={{width: cols[1], paddingRight: 18, fontFamily: FONT, fontSize: 27, fontWeight: 500, color: C.text, lineHeight: 1.28}}>{r.way}</div>
            <div style={{width: cols[2], paddingRight: 18, fontFamily: FONT, fontSize: 27, fontWeight: 600, color: C.teal, lineHeight: 1.28, opacity: q}}>{r.ml}</div>
          </div>
        );
      })}
    </>
  );
};
const code = (t: string) => <span style={{fontFamily: MONO, fontSize: '0.92em'}}>{paintSml(t)}</span>;

// ================================================================ S0002 One example, all the way
const SLOTS = [300, 740, 1180, 1620];
const KINDS = ['decls', 'structure', 'signature', 'functor'] as const;
const NAMES = ['a few declarations', 'a structure', 'a signature', 'a functor'];
export const S0002: React.FC = () => {
  const S = useS();
  const cues = ['brace', 'struct', 'sig', 'functor'];
  const cy = 600;
  // the heap starts large at the centre, then settles into slot 1 as the brace forms
  const settle = ez(S, S.at('brace'), 20);
  return (
    <>
      <H sub={<>the <span style={{color: C.blue}}>core language</span> and the <span style={{color: C.violet}}>modules language</span></>}>ML is two languages</H>
      {S.f < S.at('brace') ? (
        <div style={{position: 'absolute', left: 0, top: 0, transform: `translate(${960 - SLOTS[0]}px, 0px)`}}>
          <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: `${SLOTS[0]}px ${cy}px`, transform: 'scale(1.8)', opacity: ez(S, 0, 14)}}>
            <Form kind="decls" cx={SLOTS[0]} cy={cy} p={0} />
          </div>
        </div>
      ) : null}
      {KINDS.map((k, i) => {
        if (!S.on(cues[i])) return null;
        const f0 = S.at(cues[i]);
        // each new form is a copy that slides out of the previous slot
        const slide = i === 0 ? 1 : ez(S, f0, 18);
        const cx = i === 0 ? lerp(960, SLOTS[0], settle) : lerp(SLOTS[i - 1], SLOTS[i], slide);
        const sc = i === 0 ? lerp(1.8, 1, settle) : 1;
        const p = ez(S, f0 + (i === 0 ? 6 : 10), 22);
        return (
          <React.Fragment key={k}>
            <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: `${cx}px ${cy}px`, transform: `scale(${sc})`}}>
              <Form kind={k} cx={cx} cy={cy} p={p} />
            </div>
            <Lab x={SLOTS[i] - 160} y={cy + 140} w={320} center c={[C.slate, C.blue, C.gold, C.violet][i]} s={28} o={ez(S, f0 + 14, 12)}>{NAMES[i]}</Lab>
          </React.Fragment>
        );
      })}
      {SLOTS.slice(0, 3).map((x, i) => S.on(cues[i + 1]) ? <div key={i} style={{position: 'absolute', left: x + 160, top: cy - 22, fontFamily: FONT, fontSize: 40, color: C.dim, opacity: ez(S, S.at(cues[i + 1]) + 12, 10)}}>→</div> : null)}
    </>
  );
};

// ================================================================ S0101 A session, and a heap
const POS1 = treePos(T0, 560, 165, 980, 330);
export const S0101: React.FC = () => {
  const S = useS();
  const id = 'S0101';
  const order: Record<string, number> = {'': 0, l: 1, r: 1, rl: 2, rr: 2};
  const fTree = S.at('tree');
  const fSort = S.at('sort');
  // heap sort: the items in the order heap sort takes them out (smallest first), computed by sorting with leq
  const items: {p: string; v: number}[] = Object.keys(POS1).map(p => {
    let n: any = T0; for (const c of p) n = c === 'l' ? n.l : n.r; return {p, v: n.i as number};
  });
  const sorted = [...items].sort((a, b) => (IntH.leq(a.v, b.v) ? (a.v === b.v ? 0 : -1) : 1));
  const restore = fSort + sorted.length * 12 + 40;
  const dimT = S.f < fSort ? 1 : 1 - 0.65 * ez(S, fSort, 10) + 0.65 * ez(S, restore, 16);
  const blink = S.on('prompt') && S.f >= S.at('prompt') + 6 && S.f < S.at('prompt') + 16 ? 0.1 : 0.85; // one blink, on "dialogue"
  const fPq = wordF(id, 'priority');
  return (
    <>
      <H>A session, and a heap</H>
      <div style={{position: 'absolute', left: 130, top: 280, width: 560, height: 110, borderRadius: 16, background: '#070b16', border: `2px solid ${rgba(C.slate, 0.45)}`, fontFamily: MONO, fontSize: 64, fontWeight: 700, color: C.text, padding: '10px 28px', boxSizing: 'border-box'}}>- <span style={{display: 'inline-block', width: 30, height: 56, background: C.text, verticalAlign: 'middle', opacity: blink}} /></div>
      <Lab x={130} y={410} s={28} c={C.dim} weight={600} o={S.on('prompt') ? ez(S, S.at('prompt') + 24, 12) : 0}>a dialogue: declarations in, replies out</Lab>
      {S.f >= fPq ? (
        <div style={{position: 'absolute', left: 140, top: 600, width: 700, opacity: ez(S, fPq, 14)}}>
          <Lab x={0} y={0} s={28} c={C.gold}>priority queues</Lab>
          <div style={{position: 'absolute', left: 0, top: 46, fontFamily: FONT, fontSize: 28, fontWeight: 500, color: C.text, width: 700}}><span style={{fontFamily: MONO}}>p ≤ q</span>: p runs no later than q</div>
        </div>
      ) : null}
      <HeapTree t={T0} pos={POS1} o={dimT}
        nodeO={p => S.on('tree', order[p] * 10) ? ez(S, fTree + order[p] * 10, 12) : 0}
        sign="≤" signO={S.on('leq') ? ez(S, S.at('leq'), 14) : 0} signC={C.gold} />
      {/* heap sort: items lift off one at a time into a row, smallest first */}
      {S.f >= fSort ? sorted.map((it, k) => {
        const f0 = fSort + 10 + k * 12;
        if (S.f < f0) return null;
        const t = ez(S, f0, 18);
        const tx = 1270 - (sorted.length - 1) * 65 + k * 130, ty = 880;
        return <Disc key={it.p} x={lerp(POS1[it.p].x, tx, t)} y={lerp(POS1[it.p].y, ty, t)} r={42} s={34} c={C.gold}>{it.v}</Disc>;
      }) : null}
      {S.f >= fSort + 10 + sorted.length * 12 ? <Lab x={1270 - 300} y={950} w={600} center s={26} c={C.gold} o={ez(S, fSort + 10 + sorted.length * 12, 12)}>heap sort: out one by one, smallest first</Lab> : null}
    </>
  );
};

// ================================================================ S0102 Types and values
const POS2 = treePos(T0, 500, 160, 1240, 500);
const TERM = show(T0);
/** The constructor spans of the term, each with the subtree it builds; a span lights its subtree when the cursor passes its end. */
const SPANS: {end: number; path: string}[] = (() => {
  const out: {end: number; path: string}[] = [];
  const walk = (n: any, p: string, s: string, base: number) => {
    // s is the printed subtree starting at index base of TERM
    if (n.k === 'L') { out.push({end: base + s.length, path: p}); return; }
    const sl = show(n.l), sr = show(n.r);
    const il = TERM.indexOf(sl, base), ir = TERM.indexOf(sr, il + sl.length);
    walk(n.l, p + 'l', sl, il); walk(n.r, p + 'r', sr, ir);
    out.push({end: base + s.length, path: p});
  };
  walk(T0, '', TERM, 0);
  return out.sort((a, b) => a.end - b.end);
})();
const DECL_LINES: Record<string, number[]> = {d1: [0], d2: [1], d3: [2], d4: [3, 4], d5: [5, 6], d6: [7], d7: [8, 9]};
export const S0102: React.FC = () => {
  const S = useS();
  const show_ = (i: number) => {
    const k = Object.keys(DECL_LINES).find(c => DECL_LINES[c].includes(i))!;
    return S.on(k) ? ez(S, S.at(k) + DECL_LINES[k].indexOf(i) * 4, 10) : 0;
  };
  const fRead = S.at('read'), RD = 70;
  const cur = S.f < fRead ? -1 : Math.min(TERM.length, Math.floor(((S.f - fRead) / RD) * TERM.length));
  const lit = (p: string) => SPANS.some(sp => cur >= sp.end && p.startsWith(sp.path));
  const TX = 1160, TY = 330, TS = 32;
  const fTop = S.at('top');
  return (
    <>
      <H>Types and values</H>
      <SmlListing x={90} y={250} w={900} s={26} code={DECLS} show={show_} />
      {/* the term, read left to right; each constructor's span lights its part of the drawing as it closes */}
      <div style={{position: 'absolute', left: TX, top: TY, fontFamily: MONO, fontSize: TS, fontWeight: 600, whiteSpace: 'pre', opacity: ez(S, 0, 14)}}>
        <span style={{color: C.dim, fontWeight: 700}}>t = </span>
        {TERM.split('').map((ch, i) => <span key={i} style={{color: cur < 0 ? C.slate : i < cur ? (/[LN]/.test(ch) ? C.gold : C.text) : rgba(C.slate, 0.55)}}>{ch}</span>)}
      </div>
      {cur >= 0 && cur < TERM.length ? <div style={{position: 'absolute', left: TX + (4 + cur) * TS * 0.6, top: TY + TS * 1.32, width: TS * 0.6, height: 5, background: C.gold}} /> : null}
      <HeapTree t={T0} pos={POS2} nodeO={p => (lit(p) ? 1 : 0.3)} hi={p => (S.on('top') && p === '' ? C.gold : null)} />
      <Exchange x={100} y={720} input="top t;" reply="> val it = 7 : int" f0={fTop} s={32} />
      {S.on('read') ? <Lab x={1120} y={880} s={24} c={C.dim} weight={600} w={720} center o={ez(S, fRead + RD, 14)}>a leaf holds an item; a node holds an item and two trees</Lab> : null}
    </>
  );
};
