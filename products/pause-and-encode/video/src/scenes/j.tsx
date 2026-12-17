// Chapter 6 (second half) and the outro: P6-W2 (pot it, leave a window), P6-Q3, P6-W3 (two sealed units, one
// inspection report; duotone: the two tree types), S1 outro (timecard callback).
import React from 'react';
import {duotone} from '@remotion/effects/duotone';
import {C, FONT, MONO, rgba, useS} from '../kit';
import {Fx} from '../fx';
import {QScene, QStrip, Banner, Listing, Illus, Lab, Why, Timecard, q, md, ez, lin, clamp01, lerp, typeIn} from '../motifs';
import {V, LST} from '../values';
import {STRIP6, Module, TERMS} from './i';

// ================================================================ S0605 P6-W2: pot it, but leave a window
export const S0605: React.FC = () => {
  const S = useS();
  const code = LST.functor;
  const show = typeIn(S, code, 16, S.at('cmp', -12));
  const scroll = S.on('full') ? 2 * ez(S, 'full', 16) : 0;
  const MX = 1340, MY = 300, MW = 470, MH = 300;
  const resin = ez(S, 'hide', 30);
  const itemCover = S.on('keeps') ? 0 : ez(S, 'item', 24);
  const win = S.on('keeps', 10) ? 'item = I.item' : null;
  const cmpW = ez(S, 'cmp', 24, 6);
  const lead = ez(S, 'full', 24, 10);
  const devO = lin(S, 0, 14, 24);
  // the I : ITEM block on the input side (left), with lt and eq terminals
  const IBX = 1270, IBY = 360;
  const tY = (i: number) => IBY + 30 + i * 62;
  // the comparison points inside the board
  const cp = [{x: MX + 150, y: MY + 250}, {x: MX + 240, y: MY + 250}];
  const pTerm = {x: MX + (MW / TERMS.length) * 3.5, y: MY + MH + 16};
  return (
    <>
      <QStrip k={6} card={2} cards={3} text={STRIP6[1]} shrink />
      <Listing x={100} y={206} w={1010} h={14 * 19 * 1.42 + 19 * 1.1 + 4} s={19} code={code} show={show} scroll={scroll} hl={[
        {at: 'cmp', a: 8, b: 13, until: 'hide'},
        {at: 'hide', a: 1, b: 1, until: 'full'},
        {at: 'full', a: 15, b: 15},
      ]} />
      <Why x={100} y={622} w={1010} s={22} gap={8} lines={[
        {at: 'cmp', d: 20, t: md('The body is Problem 1\'s code, with the relations taken from `I` instead of from arguments.')},
        {at: 'hide', d: 20, t: md('`:>` (opaque): outside the functor, `tree` is abstract. Nobody can see `Empty` or `Node`, so nobody can build an unordered tree by hand. Only `insert` builds trees.')},
        {at: 'keeps', t: md('`where type item = I.item`: without it, `item` would be hidden too, and you couldn\'t insert anything. With it, an `IntTree` inserts ints.')},
        {at: 'full', d: 20, t: md('`TextIO.print`: inside the structure, `print` is our own function, so the real output must be named in full.')},
      ]} />
      <Lab x={MX} y={MY - 70} s={22} c={C.dim} o={devO}>the potted block again, open before the resin</Lab>
      <Module x={MX} y={MY} w={MW} h={MH} o={devO} resin={resin} itemCover={itemCover} win={win} termLit={lead > 0 ? 'print' : null}>
        {/* comparison points, lit when the I block's wires reach them */}
        {cp.map((p, i) => <div key={i} style={{position: 'absolute', left: p.x - MX - 30, top: p.y - MY - 4, width: 60, height: 26, borderRadius: 6, background: cmpW >= 1 ? C.gold : '#5d6c80', fontFamily: MONO, fontSize: 15, fontWeight: 800, color: '#0a1422', textAlign: 'center', lineHeight: '26px'}}>{['I.lt', 'I.eq'][i]}</div>)}
      </Module>
      {/* I : ITEM */}
      <div style={{position: 'absolute', left: IBX - 120, top: IBY - 10, width: 110, height: 150, opacity: devO, borderRadius: 10, background: 'linear-gradient(180deg,#3b4757,#232c38)', border: `2px solid ${rgba(C.steel, 0.6)}`}}>
        <div style={{position: 'absolute', left: 0, top: -34, width: 160, fontFamily: MONO, fontSize: 20, fontWeight: 800, color: C.text}}>I : ITEM</div>
        {['lt', 'eq'].map((n, i) => <div key={n} style={{position: 'absolute', left: 14, top: 22 + i * 62, display: 'flex', alignItems: 'center', gap: 8}}>
          <div style={{width: 30, height: 30, borderRadius: 6, background: 'linear-gradient(180deg,#d9c27a,#9c7f35)', border: `2px solid ${cmpW >= 1 ? C.gold : '#5e4b1d'}`}} />
          <div style={{fontFamily: MONO, fontSize: 20, fontWeight: 700, color: cmpW >= 1 ? C.gold : C.steelL}}>{n}</div>
        </div>)}
      </div>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        {cmpW > 0 && resin < 1 ? cp.map((p, i) => {
          const a = {x: IBX - 76, y: tY(i) - 3}, d = `M${a.x},${a.y} C${a.x + 140},${a.y} ${p.x},${p.y - 140} ${p.x},${p.y}`;
          return <path key={i} d={d} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="800" strokeDashoffset={800 * (1 - cmpW)} opacity={1 - resin} />;
        }) : null}
        {/* the grey lead: from inside, out through the resin to TextIO.print, not to the block's own print terminal */}
        {lead > 0 ? <path d={`M${MX + MW - 60},${MY + 200} L${MX + MW + 20},${MY + 200} L${MX + MW + 20},${MY + MH + 150}`} fill="none" stroke={C.steelL} strokeWidth={4} strokeDasharray="500" strokeDashoffset={500 * (1 - lead)} /> : null}
      </svg>
      {lead >= 1 ? <div style={{position: 'absolute', left: MX + MW - 150, top: MY + MH + 150, padding: '4px 12px', borderRadius: 8, background: '#2a3442', border: `2px solid ${C.steelL}`, fontFamily: MONO, fontSize: 21, fontWeight: 800, color: C.steelL, opacity: lin(S, 'full', 10, 34)}}>TextIO.print</div> : null}
      {lead > 0 ? <Lab x={MX + MW - 400} y={MY + MH + 156} w={230} right s={19} c={C.dim} o={lin(S, 'full', 10, 40)}>not our own print</Lab> : null}
      <Lab x={MX} y={MY + MH + 100} s={20} c={C.dim} o={S.on('keeps', 10) ? lin(S, 'keeps', 10, 10) : 0}>window: <span style={{fontFamily: MONO}}>where type item = I.item</span></Lab>
      <Illus x={MX + MW - 260} y={MY + MH + 230} o={devO} t="potted block: illustration" />
      <Banner at="full" d={70}><span>Opaque, except for the one type the user needs: <span style={{fontFamily: MONO}}>:&gt;</span> with <span style={{fontFamily: MONO}}>where type</span>.</span></Banner>
    </>
  );
};

// ================================================================ S0606 P6-Q3
export const S0606: React.FC = () => (
  <QScene k={6} card={3} cards={3} y={200} s={44} text={q('Define `ITEM` structures for integers and strings, and use the `BTree` functor to make integer and string tree structures. Build specific trees, check whether particular items are in them, and print them. Choose your tests carefully and explain them.')} />
);

// ================================================================ S0607 P6-W3: two sealed units, one inspection report
export const S0607: React.FC = () => {
  const S = useS();
  const show = typeIn(S, LST.items, 16, S.at('twice', 20));
  const tint = ez(S, 'twice', 24, 6);
  const P = V.p6;
  const b = (x: boolean) => String(x);
  const rows = [
    {t: 'IntTree.print t', r: P.intPrint, w: 'sorted, and the second 30 was not stored again'},
    {t: 'IntTree.member (50, t)', r: b(P.m50), w: 'the root'},
    {t: 'IntTree.member (60, t)', r: b(P.m60), w: 'a leaf, reached by going right and then left'},
    {t: 'IntTree.member (55, t)', r: b(P.m55), w: 'absent, but it would sit between 50 and 60'},
    {t: 'IntTree.member (20, IntTree.initTree)', r: b(P.mEmpty), w: <>the empty tree; <span style={{fontFamily: MONO, fontSize: '0.9em'}}>IntTree.print IntTree.initTree</span> prints nothing</>},
    {t: 'StringTree.print s', r: P.strPrint, w: <>capitals sort before lower case; <span style={{fontFamily: MONO, fontSize: '0.9em'}}>"Fig"</span> and <span style={{fontFamily: MONO, fontSize: '0.9em'}}>"fig"</span> are different items</>},
    {t: 'StringTree.member ("fig", s)', r: b(P.fig), w: 'an exact match'},
    {t: 'StringTree.member ("FIG", s)', r: b(P.FIG), w: 'equality is exact, case included'},
  ];
  const rej = [
    {t: 'IntTree.Node (…)', w: 'the representation is hidden', at: S.at('mix', -100)},
    {t: 'IntTree.insert ("pear", t)', w: md('an `IntTree` item is an `int`'), at: S.at('mix', -50)},
    {t: 'StringTree.member ("x", t)', w: md('`t` is an `IntTree.tree`'), at: S.at('mix', 40)},
  ];
  const BXs = [1170, 1500], BY = 250, BS = 0.56;
  const offer = ez(S, 'mix', 26);
  const repO = lin(S, 'tests', 12);
  const block = (i: number, fx: boolean) => (
    <Fx x={BXs[i] - 20} y={BY - 50} w={340} h={260} effects={fx ? [duotone({darkColor: '#2b3440', lightColor: i ? C.green : C.blue, threshold: 0.5})] : []}>
      <Module x={20} y={50} s={BS} resin={1} win={i ? 'item = string' : 'item = int'} />
    </Fx>
  );
  return (
    <>
      <QStrip k={6} card={3} cards={3} text={STRIP6[2]} shrink />
      <Listing x={100} y={206} w={1010} s={17} code={LST.items} show={show} />
      {/* the two potted blocks; duotone (its only use) tints each in its own scheme on "applying the functor twice" */}
      {[0, 1].map(i => (
        <React.Fragment key={i}>
          <div style={{position: 'absolute', left: 0, top: 0, opacity: lin(S, 0, 14, 30) * (1 - tint)}}>{block(i, false)}</div>
          {tint > 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: tint}}>{block(i, true)}</div> : null}
          <Lab x={BXs[i]} y={BY - 44} s={22} mono wt={800} c={tint > 0.5 ? (i ? C.green : C.blue) : C.text} o={lin(S, 0, 14, 30)}>{i ? 'StringTree' : 'IntTree'}</Lab>
        </React.Fragment>
      ))}
      {/* the mismatch: StringTree.member offered the blue t; it won't connect */}
      {S.on('mix') ? <>
        <div style={{position: 'absolute', left: lerp(1290, 1630, offer), top: 474, opacity: lin(S, 'mix', 8), padding: '4px 14px', borderRadius: 8, background: rgba(C.blue, 0.25), border: `2px solid ${C.blue}`, fontFamily: MONO, fontSize: 22, fontWeight: 800, color: C.blue}}>t</div>
        <div style={{position: 'absolute', left: 1700, top: 478, opacity: lin(S, 'mix', 10, 26), fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.dim}}>won't connect</div>
      </> : null}
      {/* rejections, grey */}
      <div style={{position: 'absolute', left: 1170, top: 520, width: 650}}>
        {rej.map((r, i) => <div key={i} style={{opacity: clamp01((S.f - r.at) / 8), fontFamily: MONO, fontSize: 17, fontStyle: 'italic', color: C.dim, lineHeight: 1.5}}>(* rejected: {r.t}: <span style={{fontFamily: FONT}}>{r.w}</span> *)</div>)}
      </div>
      {/* the inspection report */}
      {repO > 0 ? <div style={{position: 'absolute', left: 100, top: 612, width: 1720, opacity: repO, transform: `translateY(${(1 - repO) * 20}px)`, borderRadius: 10, background: C.paper, boxShadow: '0 14px 34px rgba(0,0,0,0.5)', padding: '8px 20px', boxSizing: 'border-box'}}>
        <div style={{position: 'absolute', left: 820, top: -16, width: 80, height: 26, borderRadius: 6, background: 'linear-gradient(180deg,#dfe7f0,#8796aa)', border: '2px solid #56657a'}} />
        <div style={{display: 'flex', fontFamily: FONT, fontSize: 16, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: '#7a6a45', padding: '2px 0 4px', borderBottom: `2px solid ${rgba(C.ink, 0.3)}`}}>
          <div style={{width: 470}}>inspection report: test</div><div style={{width: 340}}>result</div><div style={{flex: 1}}>why</div><div style={{width: 40}} />
        </div>
        {rows.map((r, i) => {
          const at = `r${i + 1}`;
          const o = lin(S, at, 10);
          const tick = S.on(at, 24);
          return <div key={i} style={{display: 'flex', alignItems: 'center', height: 32, opacity: o, borderBottom: `1px dashed ${rgba(C.ink, 0.25)}`}}>
            <div style={{width: 470, fontFamily: MONO, fontSize: 18, fontWeight: 700, color: C.ink, whiteSpace: 'nowrap'}}>{r.t}</div>
            <div style={{width: 340, fontFamily: MONO, fontSize: 18, fontWeight: 800, color: r.r === 'false' ? '#a3322b' : '#1f6b3a', whiteSpace: 'nowrap'}}>{r.r}</div>
            <div style={{flex: 1, fontFamily: FONT, fontSize: 19, fontWeight: 600, color: C.ink, whiteSpace: 'nowrap'}}>{r.w}</div>
            <div style={{width: 40, fontFamily: FONT, fontSize: 26, fontWeight: 900, color: '#1f6b3a', opacity: tick ? lin(S, at, 8, 24) : 0}}>✓</div>
          </div>;
        })}
      </div> : null}
      <Illus x={1700} y={206} o={lin(S, 0, 14, 30)} />
      <Banner at="mix" d={60}>A functor builds one tree package per kind of item, each with its own sealed tree type.</Banner>
    </>
  );
};

// ================================================================ S0701 Outro
const OUT = [
  'One type variable makes a tree of any item, but one item type per tree.',
  'Types tie the relations to the items, so mismatches can\'t compile; `void *` lets them through.',
  'A formula is a datatype, and exceptions run the search for a counterexample.',
  'A loop is a function that calls itself on the next state, once it has a state.',
  'Continuations make every call a tail call, without reducing the work.',
  'A functor makes one sealed tree package per kind of item.',
];
export const S0701: React.FC = () => {
  const S = useS();
  const drop = ez(S, 'thanks', 16);
  const out = clamp01((S.f - S.at('thanks', 18)) / 14);
  return (
    <>
      <div style={{position: 'absolute', left: 140, top: 110, fontFamily: FONT, fontSize: 52, fontWeight: 800, color: C.text, opacity: lin(S, 0, 14)}}>Six problems, one idea</div>
      {OUT.map((t, i) => {
        const k = `l${i + 1}`;
        const n = Math.round(t.length * lin(S, k, 30));
        const shown = t.slice(0, n);
        return (
          <div key={i} style={{position: 'absolute', left: 140, top: 200 + i * 70, display: 'flex', gap: 22, alignItems: 'baseline', opacity: S.on(k) ? 1 : 0}}>
            <div style={{fontFamily: MONO, fontSize: 28, fontWeight: 800, color: C.gold, width: 40}}>{i + 1}</div>
            <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 600, color: C.text}}>{md(shown)}</div>
          </div>
        );
      })}
      <Lab x={500} y={634} s={20} c={C.dim} o={lin(S, 0, 14, 10)}>the timecard from the start</Lab>
      <Timecard x={500} y={670} scale={0.76} drop={drop} punch={[1, 1, 1, 1]} extra out={out} o={lin(S, 0, 14, 10)} />
    </>
  );
};
void Why; void q;
