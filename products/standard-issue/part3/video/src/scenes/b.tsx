// Chapters 2 and 3: recursive and parametric datatypes (S0201–S0202); abstract types (S0301–S0304).
import React from 'react';
import {contourLines} from '@remotion/effects/contour-lines';
import {tear} from '@remotion/effects/tear';
import {C, FONT, MONO, In, H, Svg, Arrow, rgba, useS, Ring} from '../kit';
import {Session, ex, Exchange, exReplyAt, TypeChip, Tower, PlateD, towerLayout, VTree, treeOf, layoutTree, TPos, Question, Fx, Illus, Mono, Cap, paintML, clamp01, lerp, ERRC, TYC, VALC, CONC, KWC, val0, Ex} from '../motifs';
import {IPanel, runAll, valueOf, must, printed, SS} from '../p3motifs';

const LH = (s: number) => s * 1.42;
const valueAt = (S: SS, e: Ex, at: string | number, line = 0, d = 0, reply?: string | number) => exReplyAt(S, {e, at, d, reply}) + 14 + line * 10;
const typedEnd = (S: SS, e: Ex, at: string | number, d = 0) => S.at(at, d) + Math.ceil(e.phrase.length / 1.6);

// ---------------------------------------------------------------- S0201 Binary trees
const s0201 = new Session();
const B1 = {
  dt: ex(s0201, 'datatype btree = empty | leaf\n  | node of btree * btree;'),
  cl: ex(s0201, 'fun countleaves(empty) = 0\n  | countleaves(leaf) = 1\n  | countleaves(node(t1, t2)) =\n      countleaves(t1) + countleaves(t2);'),
  run: must(ex(s0201, 'countleaves(node(node(leaf, empty), leaf));'), '2'),
};
const BSRC: Record<string, string> = {r: 'node(node(leaf, empty), leaf)', 'r.0': 'node(leaf, empty)', 'r.0.0': 'leaf', 'r.0.1': 'empty', 'r.1': 'leaf'};
const BT = treeOf(valueOf(BSRC.r, s0201));
const COUNTS: Record<string, string> = Object.fromEntries(Object.entries(BSRC).map(([p, src]) => [p, printed(s0201, `countleaves(${src})`)]));
const RINGS = ['r', 'r.0', 'r.0.0', 'r.0.1', 'r.1'];
const DEPTH = (p: string) => p.split('.').length - 1;
export const S0201: React.FC = () => {
  const S = useS();
  const L = layoutTree(BT, 1230, 340, 200, 150);
  const rg = S.at('rings');
  const ringAt = (p: string) => rg + 6 + DEPTH(p) * 16;
  const back = S.at('back');
  const countAt = (p: string) => back + (2 - DEPTH(p)) * 18 + (p === 'r.1' ? 0 : 0);
  const fxO = S.lin(rg, 20) * (1 - 0.55 * S.lin('list', 14));
  // the region each subtree occupies, padded more for outer rings
  const box = (p: string) => {
    const ps = Object.keys(L).filter(q => q === p || q.startsWith(p + '.')).map(q => L[q]);
    const pad = 58 + (2 - DEPTH(p)) * 34;
    const x0 = Math.min(...ps.map(q => q.x)) - pad, x1 = Math.max(...ps.map(q => q.x)) + pad;
    const y0 = Math.min(...ps.map(q => q.y)) - pad * 0.8, y1 = Math.max(...ps.map(q => q.y)) + pad * 0.8;
    return {x0, x1, y0, y1};
  };
  const FX = {x: 1020, y: 210, w: 860, h: 600};
  const listO = S.lin('list', 12);
  return (
    <>
      <H>Recursive datatypes</H>
      <Exchange x={110} y={250} e={B1.dt} at="decl" s={30} />
      <Exchange x={110} y={540} e={B1.cl} at="count" s={30} />
      <Exchange x={110} y={790} e={B1.run} at="back" reply={countAt('r') + 16} s={28} />
      {/* contourLines: recursion follows the nested shape of the tree */}
      {S.on(rg) ? (
        <div style={{opacity: fxO}}>
          <Fx x={FX.x} y={FX.y} w={FX.w} h={FX.h} effects={[contourLines({lineColor: C.teal, lineWidth: 2.2, spacing: 16, scale: 140, complexity: 0.45, smoothness: 0.7, seed: 7, offsetY: (S.f - rg) * 0.6, opacity: 0.9, maskToSourceAlpha: true})]}>
            {RINGS.map(p => {
              const b = box(p); const on = clamp01((S.f - ringAt(p)) / 10);
              return <div key={p} style={{position: 'absolute', left: b.x0 - FX.x, top: b.y0 - FX.y, width: b.x1 - b.x0, height: b.y1 - b.y0, borderRadius: 999, background: rgba(C.bg, (0.3 + 0.25 * DEPTH(p)) * on)}} />;
            })}
          </Fx>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            {RINGS.map(p => {
              const b = box(p); const on = clamp01((S.f - ringAt(p)) / 10);
              const hot = S.f >= ringAt(p) && S.f < ringAt(p) + 30 ? 1 : 0;
              return <rect key={p} x={b.x0} y={b.y0} width={b.x1 - b.x0} height={b.y1 - b.y0} rx={(b.y1 - b.y0) / 2} fill="none" stroke={hot ? C.teal : rgba(C.teal, 0.55)} strokeWidth={hot ? 4 : 2.5} opacity={on} />;
            })}
          </svg>
        </div>
      ) : null}
      <VTree t={BT} x={0} y={0} lay={L} at="decl" s={28} style={p => ({c: L[p].leaf ? CONC : undefined, o: 1 - 0.55 * listO})} />
      <Illus x={1700} y={250} t="for example" />
      {Object.keys(BSRC).map(p => {
        const f0 = countAt(p);
        if (S.f < f0) return null;
        const q = L[p]; const pop = S.sp(f0);
        return <div key={p} style={{position: 'absolute', left: q.x + (L[p].leaf ? 46 : 44), top: q.y - 54, fontFamily: MONO, fontSize: 32, fontWeight: 800, color: VALC, background: rgba(C.bg, 0.9), border: `2px solid ${rgba(VALC, 0.7)}`, borderRadius: 10, padding: '0 10px', opacity: Math.min(1, pop * 1.5) * (1 - 0.55 * listO), transform: `scale(${0.7 + 0.3 * pop})`}}>{COUNTS[p]}</div>;
      })}
      {S.on('list') ? (
        <div style={{position: 'absolute', left: 1040, top: 780, opacity: listO}}>
          <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 600, whiteSpace: 'pre', lineHeight: 1.5}}>
            {paintML('datatype ')}<Slot S={S} />{paintML(' list =')}<br />
            {'  nil | :: of '}<Slot S={S} />{' * '}<Slot S={S} />{' list'}
          </div>
          <Cap x={0} y={110} w={820} s={24}><span style={{color: C.text}}>list</span> is a <span style={{color: TYC}}>type constructor</span>: it builds types from types <span style={{color: C.dim}}>(:: is written infix)</span></Cap>
        </div>
      ) : null}
    </>
  );
};
/** 'a as a slot that the instances int, string fill in turn. */
const Slot: React.FC<{S: SS}> = ({S}) => {
  const t = S.f - S.at('list');
  const fills = ["'a", 'int', 'string'];
  const k = t < 40 ? 0 : Math.floor((t - 40) / 36) % 3;
  const c = k === 0 ? TYC : C.teal;
  return <span style={{display: 'inline-block', border: `2px dashed ${c}`, borderRadius: 8, padding: '0 6px', color: c, fontWeight: 700}}>{fills[k]}</span>;
};

// ---------------------------------------------------------------- S0202 Trees with something in the leaves
const s0202 = runAll('fun append(nil, l) = l | append(h::t, l) = h :: append(t, l);');
const T2 = {
  dt: ex(s0202, "datatype 'a tree = empty | leaf of 'a\n  | node of 'a tree * 'a tree;"),
  fr: ex(s0202, 'fun frontier(empty) = []\n  | frontier(leaf(x)) = [x]\n  | frontier(node(t1, t2)) =\n      append(frontier(t1), frontier(t2));'),
  tree: ex(s0202, 'val tree = node(leaf("a"), node(leaf("b"), leaf("c")));'),
  ft: must(ex(s0202, 'frontier tree;'), '["a","b","c"]'),
};
const TT = treeOf(s0202.d.get('tree')!);
const FT = JSON.parse(val0(T2.ft).value) as string[];
// the same-frontier illustration: two trees of different shapes; their frontiers, computed, differ at one leaf
const SA = 'node(leaf 1, node(leaf 2, leaf 3))', SB = 'node(node(leaf 1, leaf 5), leaf 3)';
const TA = treeOf(valueOf(SA, s0202)), TB = treeOf(valueOf(SB, s0202));
const FA = JSON.parse(printed(s0202, `frontier(${SA})`)) as number[], FB = JSON.parse(printed(s0202, `frontier(${SB})`)) as number[];
const FIRSTDIFF = FA.findIndex((x, i) => x !== FB[i]);
if (FIRSTDIFF !== 1) throw new Error('same-frontier example: first difference at ' + FIRSTDIFF);
/** A leaf of a constructor tree drawn on its own (as VTree draws gold leaves), so it can fall away from its tree. */
const LeafChip: React.FC<{x: number; y: number; t: string; s?: number; c?: string; glow?: number}> = ({x, y, t, s = 26, c = VALC, glow = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: 'translate(-50%, -50%)', padding: `${s * 0.12}px ${s * 0.4}px`, borderRadius: 10, background: rgba(c, 0.16), backgroundColor: C.bg, backgroundImage: `linear-gradient(${rgba(c, 0.16)}, ${rgba(c, 0.16)})`, border: `2.5px solid ${rgba(c, 0.9)}`, color: c, fontFamily: MONO, fontWeight: 700, fontSize: s, whiteSpace: 'pre', boxShadow: glow ? `0 0 ${24 * glow}px ${rgba(c, 0.9 * glow)}` : undefined}}>{t}</div>
);
const leafPaths = (L: Record<string, TPos>) => Object.keys(L).filter(p => L[p].leaf).sort((a, b) => L[a].x - L[b].x);
export const S0202: React.FC = () => {
  const S = useS();
  const L = layoutTree(TT, 1290, 300, 170, 105);
  const GROUND = 740;
  const ftAt = S.at('drop', 62);
  const dropAt = (k: number) => typedEnd(S, T2.ft, 'drop', 62) + 4 + k * 11;
  const LP = leafPaths(L);
  const slotX = (k: number) => 1360 + k * 150;
  const C2 = S.at('same');
  const phaseC = S.lin(C2, 14);
  const LA = layoutTree(TA, 1210, 330, 95, 95), LB = layoutTree(TB, 1580, 330, 95, 95);
  const LPA = leafPaths(LA), LPB = leafPaths(LB);
  const stop = S.at('stop');
  const pairAt = (k: number) => k < FIRSTDIFF ? stop - 40 + k * 18 : stop + 8;
  const G2 = 760;
  return (
    <>
      <H>Trees with something in the leaves</H>
      <Exchange x={110} y={250} e={T2.dt} at="decl" s={30} />
      <Exchange x={110} y={530} e={T2.fr} at="frontier" s={30} />
      <Exchange x={110} y={780} e={T2.tree} at="drop" s={24} />
      <Exchange x={110} y={880} e={T2.ft} at={ftAt} reply={dropAt(FT.length) + 16} s={24} />
      {/* frontier tree: the leaves drop, left to right, onto the ground and form the list */}
      <div style={{position: 'absolute', inset: 0, opacity: (1 - phaseC) * S.lin('drop', 10)}}>
        <VTree t={TT} x={0} y={0} lay={L} at="drop" s={26} style={p => {
          const k = LP.indexOf(p);
          return k >= 0 && S.f >= dropAt(k) ? {hide: true} : undefined;
        }} />
        {LP.map((p, k) => {
          if (S.f < dropAt(k)) return null;
          const q = L[p]; const t = S.ease(dropAt(k), 16);
          return <LeafChip key={p} x={lerp(q.x, slotX(k), t)} y={lerp(q.y, GROUND, t)} t={q.n.label} />;
        })}
        <div style={{position: 'absolute', left: 1240, top: GROUND + 34, width: 560, height: 6, borderRadius: 3, background: rgba(C.slate, 0.5)}} />
        {S.f >= dropAt(FT.length) ? (
          <div style={{position: 'absolute', left: 1240, top: GROUND - 36, width: 600, display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 64, fontWeight: 300, color: C.dim, opacity: clamp01((S.f - dropAt(FT.length)) / 8)}}><span style={{marginLeft: 20}}>[</span><span style={{marginRight: 40}}>]</span></div>
        ) : null}
      </div>
      {/* same frontier, whatever the shapes (illustration): leaves drop in step, pair by pair, and stop at the first difference */}
      {phaseC > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: phaseC}}>
          <Illus x={1700} y={250} />
          {[[TA, LA, LPA, FA], [TB, LB, LPB, FB]].map(([t, L0, lp, fr], j) => (
            <React.Fragment key={j}>
              <VTree t={t as any} x={0} y={0} lay={L0 as any} at={C2} s={24} style={p => {
                const k = (lp as string[]).indexOf(p);
                return k >= 0 && k <= FIRSTDIFF && S.f >= pairAt(k) ? {hide: true} : undefined;
              }} />
              {(lp as string[]).map((p, k) => {
                if (k > FIRSTDIFF || S.f < pairAt(k)) return null;
                const q = (L0 as any)[p]; const tt = S.ease(pairAt(k), 14);
                const tx = (j === 0 ? 1250 : 1560) + k * 95;
                const bad = k === FIRSTDIFF && S.f >= pairAt(k) + 14;
                return <LeafChip key={p} x={lerp(q.x, tx, tt)} y={lerp(q.y, G2, tt)} t={String((fr as number[])[k])} s={24} c={bad ? ERRC : k < FIRSTDIFF && tt >= 1 ? C.green : VALC} glow={bad ? 0.5 + 0.5 * Math.abs(Math.sin((S.f - pairAt(k)) / 5)) : 0} />;
              })}
            </React.Fragment>
          ))}
          <div style={{position: 'absolute', left: 1200, top: G2 + 30, width: 300, height: 6, borderRadius: 3, background: rgba(C.slate, 0.5)}} />
          <div style={{position: 'absolute', left: 1510, top: G2 + 30, width: 300, height: 6, borderRadius: 3, background: rgba(C.slate, 0.5)}} />
          <Cap x={1200} y={830} w={640} s={26} o={1 - S.lin(stop, 10)}><span style={{fontFamily: MONO, color: C.text}}>frontier x = frontier y</span>: correct, but flattens both trees in full</Cap>
          {S.on(stop) ? <Cap x={1200} y={830} w={640} s={26} c={C.text} o={S.lin(stop, 10, 20)}>a leaf at a time, stopping at the <span style={{color: ERRC}}>first difference</span></Cap> : null}
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0301 Hide the representation
const MIX = (sep: 'val' | 'and') => `abstype color = blend of int*int*int
with val white = blend(0,0,0)
  and red = blend(15,0,0)
  and blue = blend(0,15,0)
  and yellow = blend(0,0,15)
  fun mix(parts:int, blend(r,b,y),
          parts':int, blend(r',b',y')) =
    if parts<0 orelse parts'<0 then white
    else let val tp = parts+parts'
             ${sep} rp = (parts*r+parts'*r') div tp
             ${sep} bp = (parts*b+parts'*b') div tp
             ${sep} yp = (parts*y+parts'*y') div tp
         in blend(rp,bp,yp) end
end;`;
export const s0301 = new Session();
const P1 = {
  abs: ex(s0301, MIX('val')),
  green: ex(s0301, 'val green = mix(2, yellow, 1, blue);'),
  black: ex(s0301, 'val black = mix(1, red, 2, mix(1, blue, 1, yellow));'),
};
// the peek: the same declarations as a plain datatype, so the representation prints
const peek = runAll(MIX('val').replace('abstype', 'datatype').replace('\nwith val white', ';\nval white').replace(/\nend;$/, ';'));
const HID = {green: printed(peek, 'mix(2, yellow, 1, blue)'), black: printed(peek, 'mix(1, red, 2, mix(1, blue, 1, yellow))')};
if (HID.green !== 'blend(0,5,10)' || HID.black !== 'blend(5,4,4)') throw new Error('mix: ' + JSON.stringify(HID));
export const S0301: React.FC = () => {
  const S = useS();
  const R = exReplyAt(S, {e: P1.abs, at: 'code', reply: 'reply'});
  const rows = P1.abs.lines.map((l, i) => ({t: l.k === 'val' ? `val ${l.name} = ${l.value} : ${l.type}` : (l as any).text, at: R + i * 10}));
  const pk = S.at('peek'), bk = S.at('black');
  const closeAt = S.dur - 34;
  const prog = S.f < pk ? 0 : S.f < closeAt ? 1.32 * S.ease(pk, 22) : 1.32 * (1 - S.ease(closeAt, 18));
  const CW = 620, CH = 220, CX = 1150, CY = 700;
  return (
    <>
      <H>Abstract types: only the interface shows</H>
      <Exchange x={110} y={240} e={P1.abs} at="code" rate={6} s={21} noReply />
      <IPanel x={1080} y={250} w={780} title="abstype color" rows={S.on('reply') ? rows : []} s={25} o={S.lin('panel', 14)} />
      {S.on('panel') && !S.on('reply') ? <Cap x={1110} y={330} w={720} s={26} o={S.lin('panel', 14, 10)}>the client sees only the functions;<br />the implementation type is hidden</Cap> : null}
      <Exchange x={110} y={790} e={P1.green} at="green" s={28} />
      <Exchange x={110} y={890} e={P1.black} at="black" s={28} />
      {/* the peek: a tear opens in the client's view and shows the representation behind it */}
      {S.on(pk, -10) ? (
        <div style={{opacity: S.lin(pk, 10, -10)}}>
          <div style={{position: 'absolute', left: CX, top: CY, width: CW, height: CH, borderRadius: 16, background: '#060914', border: `2px dashed ${rgba(C.amber, 0.6)}`}}>
            <div style={{position: 'absolute', left: 0, right: 0, top: CH / 2 - 44, textAlign: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, lineHeight: '44px', color: C.amber, whiteSpace: 'pre'}}>
              <div>green = {HID.green}</div>
              <div style={{opacity: S.lin(bk, 10)}}>black = {HID.black}</div>
            </div>
          </div>
          <Fx x={CX} y={CY} w={CW} h={CH} effects={prog > 0 ? [tear({progress: prog, angle: 90, rotation: 4, jaggedness: 14})] : []}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: 'linear-gradient(180deg, #24305e, #18203f)', border: `3px solid ${rgba(C.slate, 0.7)}`, boxSizing: 'border-box', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 50, whiteSpace: 'pre'}}>
              <div>green = <span style={{color: VALC}}>{val0(P1.green).value}</span> : <span style={{color: TYC}}>color</span></div>
              <div style={{opacity: S.lin(bk, 10)}}>black = <span style={{color: VALC}}>{val0(P1.black).value}</span> : <span style={{color: TYC}}>color</span></div>
            </div>
          </Fx>
          <Cap x={CX} y={CY + CH + 14} w={CW} s={22} center>a peek behind the interface: no client ever sees this</Cap>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0302 What the client can't do
const P2 = {
  pat: ex(s0301, 'fun f(blend(r,b,y)) = r;'),
  eq: ex(s0301, 'green = black;'),
  call: ex(s0301, 'mix(2, yellow, 1, blue);'),
};
if (P2.pat.lines[0].k !== 'tyerr' || P2.eq.lines[0].k !== 'tyerr') throw new Error('the client was let in');
export const S0302: React.FC = () => {
  const S = useS();
  const GX = 960;
  const m = S.at('match');
  const slide = S.ease(m, 26);
  const hit = clamp01((S.f - m - 26) / 6) * (1 - 0.6 * clamp01((S.f - m - 60) / 30)); // stays red: it stopped at the glass
  const eqG = S.lin('eq', 16, 30);
  const ins = S.at('inside');
  return (
    <>
      <H>What the client can&apos;t do</H>
      {/* the one-way mirror */}
      <div style={{position: 'absolute', left: GX - 16, top: 250, width: 32, height: 760, borderRadius: 10, background: `linear-gradient(90deg, ${rgba('#9fd8ff', 0.15)}, ${rgba('#cfe9ff', 0.55)}, ${rgba('#9fd8ff', 0.15)})`, boxShadow: `0 0 26px ${rgba('#9fd8ff', 0.35)}`, opacity: S.lin('mirror', 14)}} />
      <Cap x={GX - 300} y={260} w={270} s={22} c={C.dim} style={{textAlign: 'right', letterSpacing: 2, textTransform: 'uppercase'}} o={S.lin('mirror', 14)}>client</Cap>
      <Cap x={GX + 30} y={260} w={360} s={22} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}} o={S.lin('mirror', 14)}>implementation</Cap>
      {/* each side's view of the same two values */}
      <In at="mirror" d={8} x={140} y={320} w={760}>
        <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, lineHeight: 1.6, whiteSpace: 'pre'}}>
          <div>green = <span style={{color: VALC}}>{val0(P1.green).value}</span> : <span style={{color: TYC}}>color</span></div>
          <div>black = <span style={{color: VALC}}>{val0(P1.black).value}</span> : <span style={{color: TYC}}>color</span></div>
        </div>
      </In>
      <In at="mirror" d={14} x={GX + 50} y={320} w={820}>
        <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, lineHeight: 1.6, whiteSpace: 'pre'}}>
          <div>green = <span style={{color: CONC}}>{HID.green}</span></div>
          <div>black = <span style={{color: CONC}}>{HID.black}</span></div>
        </div>
      </In>
      {/* a client's pattern meets the glass and stops */}
      {S.on(m) ? (
        <div style={{position: 'absolute', left: lerp(140, GX - 410, slide), top: 500, fontFamily: MONO, fontSize: 32, fontWeight: 700, color: hit > 0 ? ERRC : CONC, border: `3px dashed ${hit > 0 ? ERRC : CONC}`, borderRadius: 14, padding: '6px 18px', boxShadow: hit ? `0 0 ${28 * hit}px ${rgba(ERRC, 0.8 * hit)}` : undefined, opacity: S.lin(m, 8)}}>blend(r, b, y)</div>
      ) : null}
      {S.f >= m + 30 ? <Cap x={140} y={580} w={760} s={24} c={ERRC} o={clamp01((S.f - m - 30) / 8)} style={{fontFamily: MONO}}>{(P2.pat.lines[0] as any).extra || (P2.pat.lines[0] as any).text}</Cap> : null}
      {/* equality between two colours greys out */}
      {S.on('eq') ? (
        <div style={{position: 'absolute', left: 140, top: 660, opacity: S.lin('eq', 10)}}>
          <div style={{fontFamily: MONO, fontSize: 44, fontWeight: 700, whiteSpace: 'pre'}}>green <span style={{color: lerp(0, 1, eqG) > 0.5 ? rgba(C.dim, 0.35) : C.text, textDecoration: eqG > 0.5 ? 'line-through' : 'none', textDecorationColor: ERRC}}>=</span> black</div>
          {eqG > 0 ? <div style={{marginTop: 10, fontFamily: MONO, fontSize: 22, color: ERRC, opacity: eqG, whiteSpace: 'pre', lineHeight: 1.4}}>{`${(P2.eq.lines[0] as any).text}\n  Looking for a: ${(P2.eq.lines[0] as any).want}\n  I have found a: ${(P2.eq.lines[0] as any).got}`}</div> : null}
        </div>
      ) : null}
      {/* the functions inside the with see blend: mix reaches through from the implementation's side */}
      {S.on(ins) ? (
        <>
          <div style={{position: 'absolute', left: GX + 50, top: 600, opacity: S.lin(ins, 10), fontFamily: MONO, fontSize: 26, fontWeight: 600, whiteSpace: 'pre', lineHeight: 1.5}}>
            <div>{paintML('fun mix(parts:int, ')}<span style={{color: CONC, fontWeight: 800, background: rgba(CONC, 0.15), borderRadius: 6}}>blend(r,b,y)</span>,</div>
            <div>{'        parts\':int, '}<span style={{color: CONC, fontWeight: 800, background: rgba(CONC, 0.15), borderRadius: 6}}>blend(r&apos;,b&apos;,y&apos;)</span>) = …</div>
          </div>
          <div style={{position: 'absolute', left: 140, top: 870, opacity: S.lin(ins, 10, 14), fontFamily: MONO, fontSize: 30, fontWeight: 700, whiteSpace: 'pre'}}>mix(2, yellow, 1, blue) <span style={{color: C.dim}}>→</span> <span style={{color: VALC}}>{val0(P2.call).value}</span> <span style={{color: C.dim}}>:</span> <TypeChip t={val0(P2.call).type} s={26} /></div>
          <Svg><Arrow x1={GX + 140} y1={690} x2={560} y2={862} at={ins} d={30} color={C.green} w={5} bend={-60} dur={20} /></Svg>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0303 The tempting and (pause 1)
const bad = new Session();
const BAD = bad.run(MIX('and'));
const BADMSG = BAD[0].k === 'tyerr' ? BAD[0].extra : '';
if (BADMSG !== 'Unbound value identifier: tp') throw new Error('the and version: ' + JSON.stringify(BAD));
// the tower as it stood before the let, for mix(2, yellow, 1, blue): the patterns' bindings, computed
const args = ex(peek, "val (parts, blend(r,b,y), parts', blend(r',b',y')) = (2, yellow, 1, blue);");
const tpB = ex(peek, "val tp = parts+parts';");
const ANDLINES = MIX('and').split('\n').slice(8, 12);
const VALLINES = MIX('val').split('\n').slice(8, 12);
export const S0303: React.FC = () => {
  const S = useS();
  const A = S.at('answer'), F = S.at('fix');
  const qO = 1 - S.lin(A, 10);
  const order = ['parts', 'r', 'b', 'y', "parts'", "r'", "b'", "y'"];
  const lines = args.lines.filter(l => l.k === 'val') as any[];
  const plates: PlateD[] = order.map((n, i) => { const l = lines.find(q => q.name === n); return {id: n, name: n, value: l.value, type: l.type, at: A + 8 + i * 3}; });
  const tpLine = val0(tpB);
  const allPlates: PlateD[] = [...plates, {id: 'tp', name: 'tp', value: tpLine.value, type: tpLine.type, at: F + 26}];
  const G = towerLayout(allPlates, {x: 1400, w: 420, base: 980, ph: 54, gap: 10});
  const probeStart = S.at('unbound');
  const probeP = clamp01((S.f - probeStart) / 50);
  const missed = S.f >= probeStart + 50;
  const fixP = S.lin(F, 14);
  const findP = S.ease(F, 18, 36);
  const top = G['parts'].y, bottom = G["y'"].y + 54;
  return (
    <>
      <H>The tempting <span style={{fontFamily: MONO, color: KWC}}>and</span></H>
      {qO > 0 ? (
        <div style={{opacity: qO}}>
          <In at="question" x={0} y={0} from="fade">
            <Question x={140} y={260} w={1360}>
              <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.text, marginBottom: 18}}>Written like this, <span style={{fontFamily: MONO}}>mix</span> is rejected. Why?</div>
              <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 600, whiteSpace: 'pre', lineHeight: 1.5}}>{ANDLINES.map((l, i) => <div key={i}>{paintML(l.slice(4))}</div>)}</div>
            </Question>
          </In>
          <Ring x={1680} y={360} />
        </div>
      ) : null}
      {S.on(A) ? (
        <>
          <div style={{position: 'absolute', left: 110, top: 270, opacity: S.lin(A, 10), fontFamily: MONO, fontSize: 27, fontWeight: 600, whiteSpace: 'pre', lineHeight: 1.6}}>
            {(fixP < 1 ? ANDLINES : VALLINES).map((l, i) => {
              const hl = i === 1 ? (missed && fixP === 0 ? ERRC : fixP > 0 ? C.green : null) : null;
              return <div key={i} style={{opacity: fixP > 0 && fixP < 1 ? 0.4 : 1, background: hl ? rgba(hl, 0.12) : undefined, borderRadius: 8}}>{paintML(l.slice(4))}</div>;
            })}
          </div>
          <Cap x={110} y={520} w={1150} s={28} c={C.text} o={S.lin(A, 10, 20) * (1 - fixP)}><span style={{color: KWC, fontFamily: MONO}}>and</span>: every right-hand side is evaluated first, in the environment outside the bindings</Cap>
          {missed && fixP < 1 ? <Cap x={110} y={620} w={1000} s={30} c={ERRC} wt={700} o={clamp01((S.f - probeStart - 50) / 8) * (1 - fixP)} style={{fontFamily: MONO}}>{BADMSG}</Cap> : null}
          {S.on(F) ? <Cap x={110} y={520} w={1150} s={28} c={C.text} o={S.lin(F, 10, 10)}>separate <span style={{color: KWC, fontFamily: MONO}}>val</span>s are sequential: <span style={{fontFamily: MONO}}>tp</span> is bound first</Cap> : null}
          <Tower plates={allPlates} at={A} x={1400} w={420} base={980} ph={54} gap={10} label="environment" />
          {/* the probe for tp runs down the plates */}
          {!S.on(F) && S.f >= probeStart ? (
            <div style={{position: 'absolute', left: 1376, top: lerp(top, bottom, probeP) - 10, width: 20, height: 20, borderRadius: 10, background: missed ? ERRC : C.amber, boxShadow: `0 0 16px ${missed ? ERRC : C.amber}`}} />
          ) : null}
          {!S.on(F) && S.f >= probeStart ? <div style={{position: 'absolute', left: 1384, top: top, width: 4, height: (bottom - top) * probeP, background: rgba(missed ? ERRC : C.amber, 0.5)}} /> : null}
          {S.on(F, 26) ? (
            <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
              <path d={`M 850 ${270 + 1.6 * 27 * 1.5} Q 1150 ${G.tp.y - 90} ${G.tp.x - 6} ${G.tp.y + 27}`} fill="none" stroke={C.green} strokeWidth={4} pathLength={1} strokeDasharray={`${findP} 2`} />
            </svg>
          ) : null}
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0304 Three ways to make a type
const s0304 = new Session();
const SETSRC = `abstype 'a set = set of 'a list
with val emptyset = set []
  fun singleton e = set [e]
  fun union(set l1, set l2) = set(l1 @ l2)
  fun member(e, set []) = false
    | member(e, set (h::t)) = (e = h) orelse member(e, set t)
  fun intersection(set [], s2) = set []
    | intersection(set (h::t), s2) =
        let val tl = intersection(set t, s2)
        in if member(h, s2) then union(singleton h, tl) else tl end
end;`;
const SET = ex(s0304, SETSRC);
const SETOPS = SET.lines.filter(l => l.k === 'val') as {name: string; type: string}[];
const MEMBER = SETOPS.find(o => o.name === 'member')!;
if (MEMBER.type !== "''a * ''a set -> bool") throw new Error('member: ' + MEMBER.type);
export const S0304: React.FC = () => {
  const S = useS();
  const W = 520, Y = 300, Hh = 420;
  const X = [110, 700, 1290];
  const card = (i: number, cue: string, title: React.ReactNode, sub: string, body: React.ReactNode) => (
    <In at={cue} x={X[i]} y={Y} w={W}>
      <div style={{height: Hh, position: 'relative'}}>{body}</div>
      <div style={{marginTop: 16, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.text}}>{title}</div>
      <div style={{marginTop: 6, fontFamily: FONT, fontSize: 24, fontWeight: 500, color: C.dim, lineHeight: 1.35}}>{sub}</div>
    </In>
  );
  const setP = S.lin('set', 12);
  const btn = (label: string, i: number, n: number) => (
    <div key={label} style={{display: 'flex', alignItems: 'center', gap: 14, height: Math.min(56, (Hh - 120) / n)}}>
      <div style={{width: 34, height: 34, borderRadius: 17, background: `radial-gradient(circle at 35% 30%, ${C.gold}, #a87a10)`, boxShadow: '0 4px 10px rgba(0,0,0,0.6)', flex: 'none'}} />
      <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.text}}>{label}</div>
    </div>
  );
  return (
    <>
      <H>Three ways to make a type</H>
      {card(0, 'abbrev', 'transparent binding', 'a name for a type, for readability',
        <div style={{position: 'absolute', left: 30, top: 60, width: W - 60, height: 260, borderRadius: 20, border: `3px dashed ${rgba('#cfe9ff', 0.6)}`, background: rgba('#cfe9ff', 0.05)}}>
          <div style={{position: 'absolute', left: 24, top: -24, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, background: rgba('#cfe9ff', 0.12), border: `2px solid ${rgba('#cfe9ff', 0.6)}`, borderRadius: 10, padding: '0 14px'}}>intpair</div>
          <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><TypeChip t="int * int" s={40} /></div>
        </div>)}
      {card(1, 'data', 'datatype', 'structural data: every constructor and its shape shown, to build and take apart',
        <div style={{position: 'absolute', left: 20, top: 40, width: W - 40, height: 340, borderRadius: 20, border: `2px solid ${rgba(C.line, 1)}`, background: `repeating-linear-gradient(0deg, ${rgba(C.blue, 0.05)} 0 1px, transparent 1px 28px), repeating-linear-gradient(90deg, ${rgba(C.blue, 0.05)} 0 1px, transparent 1px 28px)`}}>
          <div style={{position: 'absolute', left: 20, top: 14, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: TYC}}>btree</div>
          {[['empty', 70], ['leaf', 150]].map(([t, y]) => <div key={t as string} style={{position: 'absolute', left: 60, top: y as number, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: CONC, border: `3px solid ${CONC}`, borderRadius: 10, padding: '2px 14px', background: rgba(CONC, 0.15)}}>{t}</div>)}
          <svg width={W} height={340} style={{position: 'absolute', left: 0, top: 0}}>
            <line x1={330} y1={110} x2={270} y2={210} stroke={rgba(CONC, 0.7)} strokeWidth={4} /><line x1={330} y1={110} x2={390} y2={210} stroke={rgba(CONC, 0.7)} strokeWidth={4} />
            <rect x={240} y={210} width={60} height={46} rx={10} fill="none" stroke={C.dim} strokeWidth={3} strokeDasharray="6 6" />
            <rect x={360} y={210} width={60} height={46} rx={10} fill="none" stroke={C.dim} strokeWidth={3} strokeDasharray="6 6" />
          </svg>
          <div style={{position: 'absolute', left: 290, top: 86, width: 80, height: 50, borderRadius: 25, background: rgba(CONC, 0.4), border: `3px solid ${CONC}`, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.text, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>node</div>
          <div style={{position: 'absolute', left: 240, top: 270, width: 180, textAlign: 'center', fontFamily: MONO, fontSize: 20, color: TYC}}>btree * btree</div>
        </div>)}
      {card(2, 'abs', 'abstract type', 'defined by its behaviour: only the operations show',
        <div style={{position: 'absolute', left: 30, top: 40, width: W - 60, height: 360, borderRadius: 20, background: 'linear-gradient(160deg, #3a4670, #1a2142)', border: `3px solid ${rgba(C.slate, 0.7)}`, boxShadow: '0 20px 40px rgba(0,0,0,0.55)'}}>
          <div style={{position: 'absolute', left: 30, top: 26, display: 'flex', flexDirection: 'column', gap: 6, opacity: 1 - setP}}>
            {['op', 'op', 'op'].map((t, i) => <div key={i} style={{width: 34, height: 34, borderRadius: 17, background: `radial-gradient(circle at 35% 30%, ${C.gold}, #a87a10)`, marginBottom: 30}} />)}
          </div>
          {S.on('set') ? <div style={{position: 'absolute', left: 30, top: 20, opacity: setP, display: 'flex', flexDirection: 'column'}}>{SETOPS.map((o, i) => btn(o.name, i, SETOPS.length))}</div> : null}
        </div>)}
      {S.on('set') ? (
        <div style={{position: 'absolute', left: 1290, top: 900, width: 600, opacity: S.lin('set', 10, 16)}}>
          <Illus x={0} y={-40} t="for example" />
          <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 600, whiteSpace: 'pre'}}>member : <TypeChip t={MEMBER.type} s={26} /></div>
          <div style={{marginTop: 12, fontFamily: FONT, fontSize: 24, color: C.dim}}><span style={{fontFamily: MONO, color: C.text}}>member</span> uses <span style={{fontFamily: MONO, color: C.text}}>=</span>, so the set type is <TypeChip t="''a set" s={24} /></div>
        </div>
      ) : null}
    </>
  );
};
