// Chapter 3: functors (S0301 morph, S0302 whiteNoise + pause 3, S0303 applying, S0304 mirror and heaps of heaps).
import React from 'react';
import {whiteNoise} from '@remotion/effects/white-noise';
import {mirror} from '@remotion/effects/mirror';
import {C, FONT, MONO, H, rgba, useS, Ring} from '../kit';
import {SmlListing, Sml1, Fx, Lab, Mono, Mark, Disc, HeapTree, ModShape, Illus, treePos, ez, lerp, clamp01, paintSml, smlLine, lineY, colX} from '../motifs';
import {IntH, StrH, MaxH, HeapH, fill, show, ord0} from '../heap';
import type {Tree} from '../heap';
import {ITEM, FUNCTOR_LINES, STRING_ITEM} from '../code';
import type {FLine} from '../code';
import {Question, wordF} from './common';

// ================================================================ S0301 What the heap really needs
const FS = 21, FLH = FS * 1.42;
const COLA = FUNCTOR_LINES.slice(0, 13), COLB = FUNCTOR_LINES.slice(13);
const NROWS = 16; // column B before `val initial = 0` leaves
const CARD = {x: 60, y: 330, w: 1800};
const COLW = 895;
/** One line of the morph: changed tokens cross-fade from the structure's text to the functor's on their cues. */
const MorphLine: React.FC<{ln: FLine}> = ({ln}) => {
  const S = useS();
  if (!ln.tok) return <>{smlLine(ln.t) || ' '}</>;
  const parts: React.ReactNode[] = [];
  let rest = ln.t, k = 0;
  for (const tk of ln.tok) {
    const i = rest.indexOf(tk.now);
    parts.push(<React.Fragment key={k++}>{paintSml(rest.slice(0, i))}</React.Fragment>);
    const p = S.on(tk.cue) ? ez(S, S.at(tk.cue), 14) : 0;
    const glow = S.on(tk.cue) ? 1 : 0;
    parts.push(
      <span key={k++} style={{position: 'relative', display: 'inline-block', background: rgba(C.amber, 0.2 * glow), borderRadius: 6, boxShadow: glow ? `0 0 0 2px ${rgba(C.amber, 0.6)}` : undefined}}>
        {p < 1 ? <span style={{position: p > 0 ? 'absolute' : 'relative', left: 0, top: 0, opacity: 1 - p, transform: `translateY(${-14 * p}px)`, whiteSpace: 'pre'}}>{paintSml(tk.was)}</span> : null}
        {p > 0 ? <span style={{opacity: p, whiteSpace: 'pre'}}>{paintSml(tk.now)}</span> : null}
      </span>,
    );
    rest = rest.slice(i + tk.now.length);
  }
  parts.push(<React.Fragment key={k++}>{paintSml(rest)}</React.Fragment>);
  return <>{parts}</>;
};
const Col: React.FC<{lines: FLine[]; x: number; y: number}> = ({lines, x, y}) => {
  const S = useS();
  return (
    <div style={{position: 'absolute', left: x, top: y, width: COLW}}>
      {lines.map((ln, i) => {
        // lines only in the functor grow in on their cue; lines only in the structure shrink away on theirs
        const g = ln.only === 'fun' ? (S.on(ln.cue!) ? ez(S, S.at(ln.cue!), 14) : 0) : ln.only === 'str' ? 1 - (S.on(ln.cue!) ? ez(S, S.at(ln.cue!), 14) : 0) : 1;
        const changed = !!ln.tok || ln.only === 'fun';
        const cueOn = ln.tok ? ln.tok.some(t => S.on(t.cue)) : ln.only === 'fun' ? g > 0 : false;
        return (
          <div key={i} style={{height: FLH * g, overflow: 'hidden', opacity: g, fontFamily: MONO, fontSize: FS, lineHeight: 1.42, whiteSpace: 'pre', color: C.text, paddingLeft: 14, borderLeft: `5px solid ${changed && cueOn ? C.amber : 'transparent'}`}}>
            <MorphLine ln={ln} />
          </div>
        );
      })}
    </div>
  );
};
export const S0301: React.FC = () => {
  const S = useS();
  const fN = S.at('needs'), fF = S.at('formal'), fR = S.at('result'), fB = S.at('body');
  const top = CARD.y + 18;
  const cx = (c: number) => CARD.x + 20 + 5 + 14 + c * FS * 0.6;
  const line1 = FUNCTOR_LINES[0].t;
  const boxAt = (tok: string, f: number, label: string, color: string, lx = 0) => {
    const c0 = line1.indexOf(tok);
    const o = ez(S, f, 10);
    return (
      <div key={tok} style={{opacity: o}}>
        <div style={{position: 'absolute', left: cx(c0) - 5, top: top - 3, width: tok.length * FS * 0.6 + 10, height: FLH + 6, border: `3px solid ${color}`, borderRadius: 8, background: rgba(color, 0.12)}} />
        <Lab x={cx(c0) - 4 + lx} y={top - 46} s={24} c={color}>{label}</Lab>
      </div>
    );
  };
  return (
    <>
      <H>What the heap really needs</H>
      {S.on('needs') ? <SmlListing x={1290} y={70} w={560} s={22} code={ITEM} title="what a heap needs" color={C.gold} style={{opacity: ez(S, fN, 14)}} /> : null}
      <div style={{position: 'absolute', left: CARD.x, top: CARD.y, width: CARD.w, height: NROWS * FLH + 40, borderRadius: 18, background: '#0d1328', border: `2px solid ${rgba(C.slate, 0.45)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}} />
      <Col lines={COLA} x={CARD.x + 20} y={top} />
      <Col lines={COLB} x={CARD.x + 20 + COLW} y={top} />
      {S.on('formal') ? boxAt('Item: ITEM', fF, 'formal parameter', C.gold) : null}
      {S.on('result') ? boxAt('HEAP', fR, 'result signature', C.blue, 60) : null}
      {S.on('body') ? (
        <div style={{opacity: ez(S, fB, 12)}}>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            <path d={`M${CARD.x + 12},${top + FLH + 4} h-24 V${CARD.y + NROWS * FLH + 30} h24`} fill="none" stroke={C.violet} strokeWidth={5} />
            <path d={`M${CARD.x + 20 + COLW - 4},${top + 4} h-14 V${CARD.y + NROWS * FLH + 30} h14`} fill="none" stroke={C.violet} strokeWidth={5} />
          </svg>
          <Lab x={CARD.x} y={CARD.y + NROWS * FLH + 54} s={26} c={C.violet}>body: everything after =</Lab>
        </div>
      ) : null}
      {S.on('body') ? <Lab x={CARD.x + 420} y={CARD.y + NROWS * FLH + 54} s={26} c={C.dim} weight={600} o={ez(S, fB + 30, 12)}>item and leq are in the body because HEAP specifies them</Lab> : null}
    </>
  );
};

// ================================================================ S0302 Why intmax
const CTX = `
functor Heap(Item: ITEM): HEAP =
struct
  ...
  fun max(p, q) = if p leq q then q else p
  ...
  fun depth(L _) = 1
    | depth(N(i, l, r)) = 1 + max(depth l, depth r)
  ...
end`;
const CX = 160, CY = 400, CS = 30;
export const S0302: React.FC = () => {
  const S = useS();
  const fQ = S.at('q'), fA = S.at('ans'), fR = S.at('refuses'), fI = S.at('intmax');
  const fixed = S.on('intmax') ? ez(S, fI, 12) : 0;
  // the static: a burst on "refuses", settling to a hiss, gone once intmax is in
  const noise = !S.on('refuses') ? 0 : S.f < fR + 8 ? ez(S, fR, 8) : lerp(1, 0.55, ez(S, fR + 8, 20)) * (1 - fixed);
  const ty = lineY(CY, CS, 7), tx = colX(CX, CS, 30);
  const tokW = 'max(depth l, depth r)'.length * CS * 0.6;
  const fMads = wordF('S0302', 'mads');
  return (
    <>
      <H>Why intmax</H>
      <Question x={160} y={240} w={1300} o={ez(S, fQ, 10)}>Inside the functor, why may <span style={{fontFamily: MONO}}>depth</span> not use <span style={{fontFamily: MONO}}>max</span>, as the integer version did?</Question>
      <SmlListing x={CX} y={CY} w={1280} s={CS} code={CTX} line={(i, ln) => i === 6 ? <>{paintSml('    | depth(N(i, l, r)) = 1 + ')}<span style={{opacity: 0}}>{'max(depth l, depth r)'}</span></> : undefined}
        hl={[{at: 'ans', a: 4, b: 4, c: C.gold, until: 'refuses'}]} />
      {/* the offending expression, in its own layer so whiteNoise can burst on it */}
      <Fx x={tx - 6} y={ty - CS * 0.71 - 4} w={tokW + (fixed > 0 ? 3 * CS * 0.6 : 0) + 12} h={CS * 1.42 + 8} effects={noise > 0.01 ? [whiteNoise({amount: noise, seed: Math.floor(S.f / 2)})] : []}>
        <div style={{position: 'absolute', left: 6, top: 4, fontFamily: MONO, fontSize: CS, lineHeight: 1.42, whiteSpace: 'pre', background: '#0d1328'}}>
          {fixed > 0.5 ? paintSml('intmax(depth l, depth r)') : paintSml('max(depth l, depth r)')}
        </div>
      </Fx>
      {S.on('ans') ? <Lab x={colX(CX, CS, 44)} y={lineY(CY, CS, 4) - 17} s={26} c={C.gold} o={ez(S, fA + 10, 12) * (1 - fixed)} style={{fontFamily: MONO}}>: item * item -&gt; item</Lab> : null}
      {S.on('refuses') ? <Lab x={tx} y={ty + 30} s={30} c={C.red} o={ez(S, fR + 6, 10) * (1 - fixed)}>clash: item vs int</Lab> : null}
      {S.on('intmax') ? (
        <div style={{opacity: fixed}}>
          <Lab x={tx} y={ty + 30} s={30} c={C.green}>accepted</Lab>
          <Sml1 x={CX} y={CY + 10 * CS * 1.42 + 50} s={28} t="fun intmax(i: int, j) = if i <= j then j else i" />
        </div>
      ) : null}
      <Ring x={1680} y={330} />
      {S.f >= fMads ? <Lab x={CX} y={960} s={26} c={C.dim} weight={600} o={ez(S, fMads, 12)}>Mads Tofte reports making exactly this mistake when he first wrote the functor.</Lab> : null}
    </>
  );
};

// ================================================================ S0303 Applying a functor
const FN = {x: 760, y: 500, w: 1060, h: 250};
const ARG = {w: 300, h: 250};
const BODY = ['type item = Item.item', 'fun leq(p: item, q: item): bool = Item.leq(p, q)', 'datatype tree = L of item | N of item * tree * tree'];
export const S0303: React.FC = () => {
  const S = useS();
  const fAp = S.at('apply'), fIt = S.at('items'), fC = S.at('calls'), fF = S.at('first');
  const slide = S.on('apply') ? ez(S, fAp + 6, 26) : 0;
  const ax = lerp(180, FN.x - ARG.w - 34, slide);
  // "every item in the body re-sets as string, top to bottom, then reverts"
  const occ: {line: number; col: number}[] = [];
  BODY.forEach((b, li) => { const re = /\bitem\b/g; let m; while ((m = re.exec(b))) occ.push({line: li, col: m.index}); });
  const swapP = (k: number) => {
    if (!S.on('items')) return 0;
    const f0 = fIt + k * 4;
    return ez(S, f0, 8) * (1 - ez(S, fIt + occ.length * 4 + 40, 10));
  };
  const lineNode = (b: string, li: number) => {
    const parts: React.ReactNode[] = []; let last = 0; let k = 0;
    occ.filter(o => o.line === li).forEach(o => {
      const idx = occ.indexOf(o);
      parts.push(<React.Fragment key={k++}>{paintSml(b.slice(last, o.col))}</React.Fragment>);
      const p = swapP(idx);
      parts.push(<span key={k++} style={{color: p > 0.5 ? C.teal : C.text, fontWeight: p > 0.5 ? 800 : 500, background: p > 0.5 ? rgba(C.teal, 0.15) : undefined, borderRadius: 4}}>{p > 0.5 ? 'string' : 'item'}</span>);
      last = o.col + 4;
    });
    parts.push(<React.Fragment key={k++}>{paintSml(b.slice(last))}</React.Fragment>);
    return parts;
  };
  const [o1, t1] = StrH.replace('abe', StrH.initHeap(1));
  const [o2, t2] = StrH.replace('man', t1);
  const leafAt = [StrH.initHeap(1), t1, t2];
  const fOut1 = wordF('S0303', 'single'), fCall2 = wordF('S0303', 'man', 0);
  const stage = S.f < fOut1 ? 0 : S.f < fCall2 ? 1 : 2;
  const firstChars = [o1, 'abe', 'man'];
  const sl = STRING_ITEM.replace(/^\n/, '').split('\n');
  return (
    <>
      <H>Applying a functor</H>
      <SmlListing x={100} y={230} w={1250} s={22} code={sl.slice(0, 6).join('\n')} />
      <ModShape x={FN.x} y={FN.y} w={FN.w} h={FN.h} kind="functor" label="functor Heap(Item: ITEM): HEAP" color={C.violet} labelS={24}>
        {BODY.map((b, i) => <div key={i} style={{position: 'absolute', left: 60, top: 40 + i * 58, fontFamily: MONO, fontSize: 24, whiteSpace: 'pre', color: C.text}}>{lineNode(b, i)}</div>)}
      </ModShape>
      <ModShape x={ax} y={FN.y} w={ARG.w} h={ARG.h} kind="arg" label="StringItem" color={C.teal} labelS={24}>
        <div style={{position: 'absolute', left: 24, top: 90, fontFamily: MONO, fontSize: 26, whiteSpace: 'pre'}}>{paintSml('item = string')}</div>
      </ModShape>
      {S.on('items') ? <Sml1 x={FN.x} y={FN.y + FN.h + 26} s={30} t={sl[7]} o={ez(S, fIt + 10, 12)} /> : null}
      {/* the two replace calls on a one-leaf heap */}
      {S.on('calls') ? (
        <div style={{opacity: ez(S, fC, 12)}}>
          <Disc x={300} y={900} r={52} s={30} leaf c={C.teal}>{JSON.stringify(StrH.top(leafAt[stage]))}</Disc>
          <Lab x={190} y={820} w={220} center s={22} c={C.dim}>{['initHeap 1', 't1', 't2'][stage]}</Lab>
          {S.f >= fOut1 ? <Mono x={420} y={850} s={28} c={C.teal} o={ez(S, fOut1, 10)}>{`out1 = ${JSON.stringify(o1)}`}</Mono> : null}
          {S.f >= wordF('S0303', 'out', 1) ? <Mono x={420} y={905} s={28} c={C.teal} o={ez(S, wordF('S0303', 'out', 1), 10)}>{`out2 = ${JSON.stringify(o2)}`}</Mono> : null}
        </div>
      ) : null}
      {S.on('first') ? (
        <div style={{position: 'absolute', left: 820, top: 850, display: 'flex', gap: 46, opacity: ez(S, fF, 12)}}>
          {firstChars.map((s, i) => (
            <div key={i} style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, opacity: ez(S, fF + i * 10, 10)}}>
              {JSON.stringify(s)}<div style={{fontSize: 22, color: C.gold}}>{`first code ${ord0(s)}`}</div>
            </div>
          ))}
        </div>
      ) : null}
    </>
  );
};

// ================================================================ S0304 More heaps from the same functor
const M2 = MaxH.initHeap(2);
const MR3 = MaxH.replace(3, M2), MR9 = MaxH.replace(9, MR3[1]);
const POSM = treePos(M2, 300, 150, 1180, 380);
/** One edge sign, reflected in a mirror at the right edge of its window. The window shows the left half of a canvas
    twice as wide; `mirror` (invert: the left half shows the right half reflected) puts there whatever has crossed the line.
    As p goes 0 → 1 the sign slides right into the mirror line, and its reflection comes back out of it: `≤` becomes `≥`. */
const SignMirror: React.FC<{x: number; y: number; p: number; o: number}> = ({x, y, p, o}) => {
  const W = 56, Hh = 52;
  const gx = W * (0.5 + p); // the sign's centre, in canvas px
  const glyph = (left: number) => <div style={{position: 'absolute', left: left - W / 2, top: 0, width: W, height: Hh, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 36, fontWeight: 800, color: C.gold}}>≤</div>;
  return (
    <div style={{position: 'absolute', left: x - W / 2, top: y - Hh / 2, width: W, height: Hh, overflow: 'hidden', opacity: o}}>
      {p > 0 ? <Fx w={2 * W} h={Hh} effects={[mirror({direction: 'horizontal', position: 0.5, invert: true})]}>{glyph(gx)}</Fx> : null}
      {p < 1 ? glyph(gx) : null}
      {p > 0 && p < 1 ? <div style={{position: 'absolute', right: 0, top: 4, width: 3, height: Hh - 8, background: rgba('#ffffff', 0.5 * Math.sin(Math.PI * p))}} /> : null}
    </div>
  );
};
const A = fill(IntH, 2, [3, 4, 6]), B = fill(IntH, 2, [8, 9, 12]), Cc = fill(IntH, 2, [5, 7, 6]);
const HH = fill(HeapH, 2, [A, B, Cc]);
const POSH = treePos(HH, 740, 300, 960, 430);
export const S0304: React.FC = () => {
  const S = useS();
  const fI = S.at('intheap'), fL = S.at('largest'), fFl = S.at('flip'), fH = S.at('heaps');
  const r3 = wordF('S0304', 'three'), r9 = wordF('S0304', 'nine', 0);
  const stage = S.f < r3 ? 0 : S.f < r9 ? 1 : 2;
  const tree = [M2, MR3[1], MR9[1]][stage];
  const fl = S.on('flip') ? ez(S, fFl, 22) : 0;
  const maxO = S.on('heaps') ? 1 - ez(S, fH, 12) : 1;
  return (
    <>
      <H>More heaps from the same functor</H>
      <Sml1 x={100} y={250} s={34} t="structure IntHeap = Heap(IntItem)" o={ez(S, fI, 12)} />
      <div style={{position: 'absolute', left: 0, top: 0, opacity: maxO}}>
        {S.on('largest') && maxO > 0.01 ? (
          <div style={{opacity: ez(S, fL, 12)}}>
            <SmlListing x={100} y={360} w={720} s={26} title="an item structure for a largest-on-top heap" code={'type item = int\nfun leq(p: item, q) = p >= q\nval initial = 0'} hl={[{at: 'largest', a: 2, b: 2, c: C.amber}]} />
            <Illus x={100} y={560} t="for example" />
            <HeapTree t={tree} pos={POSM} color={C.amber} />
            {/* the outgoing tops: 0, then 3 */}
            {S.f >= r3 ? <Mono x={1480} y={330} s={28} c={C.teal} o={ez(S, r3, 10)}>{`out ${MR3[0]}  ← replace 3`}</Mono> : null}
            {S.f >= r9 ? <Mono x={1480} y={380} s={28} c={C.teal} o={ez(S, r9, 10)}>{`out ${MR9[0]}  ← replace 9`}</Mono> : null}
            {S.f >= r9 + 10 ? <Lab x={1080} y={620} w={500} center s={28} c={C.amber} o={ez(S, r9 + 10, 10)}>{`${MaxH.top(MR9[1])} on top`}</Lab> : null}
            {[['', 'l'], ['', 'r']].map(([a, b]) => <SignMirror key={b} x={(POSM[a].x + POSM[b].x) / 2 + (b === 'l' ? -30 : 30)} y={(POSM[a].y + POSM[b].y) / 2 - 16} p={fl} o={ez(S, fL + 10, 12)} />)}
          </div>
        ) : null}
      </div>
      {/* heaps of heaps: each node holds a small integer heap; nodes compare by their tops */}
      {S.on('heaps') ? (
        <div style={{opacity: ez(S, fH + 6, 14)}}>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            {[['', 'l'], ['', 'r']].map(([a, b]) => <line key={b} x1={POSH[a].x} y1={POSH[a].y} x2={POSH[b].x} y2={POSH[b].y} stroke={C.slate} strokeWidth={4} />)}
          </svg>
          {Object.keys(POSH).map((p, k) => {
            let n: any = HH; for (const c of p) n = c === 'l' ? n.l : n.r;
            const h = n.i as Tree<number>;
            const pp = treePos(h, 160, 78, POSH[p].x - 80, POSH[p].y - 50);
            const o = ez(S, fH + 10 + k * 10, 12);
            return (
              <div key={p} style={{opacity: o}}>
                <div style={{position: 'absolute', left: POSH[p].x - 140, top: POSH[p].y - 105, width: 280, height: 200, borderRadius: 28, background: `linear-gradient(${rgba(C.blue, 0.1)}, ${rgba(C.blue, 0.1)}), ${C.bg}`, border: `3px solid ${C.blue}`, boxSizing: 'border-box'}} />
                <HeapTree t={h} pos={pp} r={26} s={24} hi={q => (q === '' ? C.gold : null)} />
                <Lab x={POSH[p].x - 110} y={POSH[p].y + 102} w={220} center s={26} c={C.gold} style={{fontFamily: MONO}}>{`top ${IntH.top(h)}`}</Lab>
              </div>
            );
          })}
          {[['', 'l'], ['', 'r']].map(([a, b]) => <div key={b} style={{position: 'absolute', left: (POSH[a].x + POSH[b].x) / 2 + (b === 'l' ? -60 : 30), top: (POSH[a].y + POSH[b].y) / 2 - 30, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.gold, opacity: ez(S, fH + 50, 10)}}>≤</div>)}
          <Lab x={100} y={420} s={28} c={C.text} weight={600} w={560} o={ez(S, fH + 20, 12)}>items: integer heaps, compared by <span style={{fontFamily: MONO, color: C.gold}}>IntHeap.top</span></Lab>
          <Illus x={100} y={520} t="for example" o={ez(S, fH + 20, 12)} />
        </div>
      ) : null}
    </>
  );
};
