// Chapter 6 (first half): Toolkit E (the module as a circuit assembly; bevelAlpha: the cured potting), P6-Q1,
// P6-W1 (two terminal blocks), P6-Q2.
import React from 'react';
import {bevelAlpha} from '@remotion/effects/bevel-alpha';
import {C, FONT, MONO, rgba, useS} from '../kit';
import {Fx} from '../fx';
import {QScene, QStrip, Banner, Toolkit, Listing, Illus, Lab, Why, q, md, ez, lin, clamp01, lerp, typeIn} from '../motifs';
import {LST, lines} from '../values';

export const STRIP6 = [md('Signatures `BTREE` and `ITEM`'), md('A functor `BTree` from `ITEM` to `BTREE`'), md('`ITEM` structures for ints and strings; trees, tests, and why')];

// ================================================================ the module, drawn as a circuit assembly
export const TERMS = ['initTree', 'insert', 'member', 'print'];
/** A small circuit assembly: a board with the Empty and Node parts and an "item" silk label, screw terminals along
    the bottom edge. coat: a clear conformal coat (0..1); resin: black potting fill from the bottom (0..1);
    bevel: >0 applies bevelAlpha to the cured block (only Toolkit E passes it); win: text in a clear window at the top;
    itemCover: 0..1 resin creeping over the item label; tint: border colour. */
export const Module: React.FC<{x: number; y: number; w?: number; h?: number; coat?: number; resin?: number; bevel?: number; win?: string | null; itemCover?: number; o?: number; s?: number; label?: string; termLit?: string | null; children?: React.ReactNode}> =
  ({x, y, w = 520, h = 300, coat = 0, resin = 0, bevel = 0, win, itemCover = 0, o = 1, s = 1, label, termLit, children}) => {
    if (o <= 0) return null;
    const tw = w / TERMS.length;
    const fillH = Math.round(h * clamp01(resin));
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h + 90, opacity: o, transform: `scale(${s})`, transformOrigin: '0 0'}}>
        {/* the board */}
        <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, borderRadius: 14, background: '#1f4a3a', border: '3px solid #2f6b54', overflow: 'hidden'}}>
          <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0}}>
            {[0.3, 0.5, 0.7].map(k => <path key={k} d={`M${w * 0.1},${h * k} L${w * 0.3},${h * k} L${w * 0.4},${h * (k + 0.12)} L${w * 0.9},${h * (k + 0.12)}`} fill="none" stroke="#3d7a5f" strokeWidth={3} />)}
            {TERMS.map((_, i) => <line key={i} x1={tw * (i + 0.5)} y1={h * 0.82} x2={tw * (i + 0.5)} y2={h} stroke="#c9a54a" strokeWidth={4} />)}
          </svg>
          {[{t: 'Empty', x: 0.12}, {t: 'Node', x: 0.56}].map(c => (
            <div key={c.t} style={{position: 'absolute', left: w * c.x, top: h * 0.4, width: w * 0.32, height: h * 0.3, borderRadius: 6, background: '#16191e', border: '2px solid #0b0d10', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 800, color: '#e8edf3'}}>{c.t}</div>
          ))}
          <div style={{position: 'absolute', left: w / 2 - 70, top: h * 0.08, width: 140, textAlign: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 800, color: '#e8edf3', border: '2px solid #e8edf3', borderRadius: 6}}>item</div>
          {children}
          {/* the conformal coat: a clear sheen brushed on */}
          {coat > 0 ? <div style={{position: 'absolute', left: 0, top: 0, width: w * coat, height: h, background: 'linear-gradient(115deg, rgba(255,255,255,0.05), rgba(255,255,255,0.22) 40%, rgba(255,255,255,0.06) 60%, rgba(255,255,255,0.16))'}} /> : null}
        </div>
        {/* the potting: black resin rising from the bottom; bevelAlpha shapes the cured block */}
        {resin > 0 ? (
          <Fx x={0} y={0} w={w} h={h} effects={bevel > 0 ? [bevelAlpha({edgeThickness: 4 + 22 * bevel, lightAngle: -60, lightIntensity: 1.0 * bevel})] : []}>
            <div style={{position: 'absolute', left: 0, top: h - fillH, width: w, height: fillH, borderRadius: 14, background: '#20262f'}} />
          </Fx>
        ) : null}
        {itemCover > 0 ? <div style={{position: 'absolute', left: w / 2 - 80, top: h * 0.08 - 6, width: 160 * itemCover, height: 44, borderRadius: 8, background: '#0d1014'}} /> : null}
        {win ? <div style={{position: 'absolute', left: w / 2 - 110, top: h * 0.06, width: 220, height: 50, borderRadius: 8, background: '#1f4a3a', border: `3px solid ${C.steelL}`, boxShadow: 'inset 0 0 14px rgba(255,255,255,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 22, fontWeight: 800, color: '#e8edf3', whiteSpace: 'nowrap'}}>{win}</div> : null}
        {/* the terminals stand clear below the block */}
        {TERMS.map((t, i) => (
          <div key={t} style={{position: 'absolute', left: tw * i, top: h - 4, width: tw, textAlign: 'center'}}>
            <div style={{margin: '0 auto', width: 46, height: 40, borderRadius: 6, background: 'linear-gradient(180deg,#d9c27a,#9c7f35)', border: `2px solid ${termLit === t ? C.gold : '#5e4b1d'}`, position: 'relative'}}>
              <div style={{position: 'absolute', left: 11, top: 8, width: 20, height: 20, borderRadius: 10, background: '#cfd6df', border: '2px solid #56657a'}} />
              <div style={{position: 'absolute', left: 13, top: 17, width: 16, height: 3, background: '#56657a', transform: 'rotate(-30deg)'}} />
            </div>
            <div style={{fontFamily: MONO, fontSize: 19, fontWeight: 700, color: termLit === t ? C.gold : C.steelL, marginTop: 6}}>{t}</div>
          </div>
        ))}
        {label ? <div style={{position: 'absolute', left: 0, top: -40, fontFamily: MONO, fontSize: 26, fontWeight: 800, color: C.text}}>{label}</div> : null}
      </div>
    );
  };
const Tag: React.FC<{x: number; y: number; t: string; o?: number; c?: string}> = ({x, y, t, o = 1, c = C.gold}) => (
  o <= 0 ? null : <div style={{position: 'absolute', left: x, top: y, opacity: o, padding: '4px 16px', borderRadius: 10, background: '#1b2738', border: `2px solid ${c}`, fontFamily: MONO, fontSize: 34, fontWeight: 800, color: c}}>{t}</div>
);

// ================================================================ S0601 Toolkit E: modules
export const S0601: React.FC = () => {
  const S = useS();
  const rows = [
    {at: 0, d: 14, k: md('`structure`:', C.steelL), t: md('a named package of declarations, `struct … end`.')},
    {at: 'sig', k: md('`signature`:', C.steelL), t: md('an interface, `sig … end`, listing types and the types of values.')},
    {at: 'fun', k: md('`functor F (X : SIG) = struct … end`:', C.steelL), t: 'a function from structures to structures.'},
    {at: 'colon', k: md('Transparent `S : SIG`'), t: <>checks the structure against the signature, and leaves its types visible. <b>Opaque {md('`S :> SIG`')}</b> also hides every type the signature doesn't define.</>},
    {at: 'where', k: md('`SIG where type t = …`', C.steelL), t: 'adds a definition to a signature, to keep one type visible.'},
  ];
  const MX = 1240, MY = 330;
  const coat = ez(S, 'colon', 24);
  const resin = ez(S, 'opaque', 30, 6);
  const bevel = ez(S, 'opaque', 20, 40);
  const win = S.on('keep') ? 'item = int' : null;
  const devO = lin(S, 0, 14, 24);
  return (
    <>
      <Toolkit title="Modules" rows={rows} w={1020} s={26} />
      <Module x={MX} y={MY} o={devO} coat={S.on('opaque', 30) ? 0 : coat} resin={resin} bevel={bevel} win={win} />
      <Tag x={MX} y={MY - 90} t=":" o={S.on('opaque') ? 1 - lin(S, 'opaque', 8) : lin(S, 'colon', 10)} />
      <Tag x={MX} y={MY - 90} t=":>" o={lin(S, 'opaque', 10, 8)} />
      <Lab x={MX + 80} y={MY - 80} s={22} c={C.dim} o={S.on('opaque') ? 1 - lin(S, 'opaque', 8) : lin(S, 'colon', 10, 10)}>clear coat: checked, still visible</Lab>
      <Lab x={MX + 100} y={MY - 80} s={22} c={C.dim} o={S.on('keep') ? 0 : lin(S, 'opaque', 10, 40)}>potted: only the terminals stand clear</Lab>
      <Lab x={MX + 100} y={MY - 80} s={22} c={C.dim} o={lin(S, 'keep', 10)}>a window kept clear: one type visible</Lab>
      <Illus x={MX} y={MY + 420} o={devO} t="circuit assembly: illustration" />
    </>
  );
};

// ================================================================ S0602 P6-Q1
export const S0602: React.FC = () => (
  <QScene k={6} card={1} cards={3} y={160} s={37} text={q('Polymorphism through modules. Define a signature `BTREE` for binary search tree structures that provide `initTree` (an empty tree), `insert`, `member`, and `print` (the contents in sorted order). The tree representation must be abstract, and `BTREE` must suit trees of any kind of item. Define a signature `ITEM` holding whatever a structure needs to know about a kind of item to build such a tree.')} />
);

// ================================================================ S0603 P6-W1: two terminal blocks
const TBlock: React.FC<{x: number; y: number; names: string[]; o?: number; capped?: string; capO?: number; lit?: string[]}> = ({x, y, names, o = 1, capped, capO = 0, lit = []}) => (
  o <= 0 ? null :
  <div style={{position: 'absolute', left: x, top: y, height: 120, width: names.length * 112 + 20, opacity: o, borderRadius: 10, background: 'linear-gradient(180deg,#3b4757,#232c38)', border: `2px solid ${rgba(C.steel, 0.6)}`}}>
    {names.map((n, i) => {
      const cap = n === capped ? capO : 0;
      return (
        <div key={n} style={{position: 'absolute', left: 10 + i * 112, top: 10, width: 104, textAlign: 'center'}}>
          <div style={{margin: '0 auto', width: 56, height: 50, borderRadius: 6, background: cap > 0 ? '#5d6c80' : 'linear-gradient(180deg,#d9c27a,#9c7f35)', border: `2px solid ${lit.includes(n) ? C.gold : '#5e4b1d'}`, position: 'relative'}}>
            {cap > 0 ? <div style={{position: 'absolute', inset: 6, borderRadius: 4, background: '#2a3442', opacity: cap}} /> :
              <><div style={{position: 'absolute', left: 15, top: 12, width: 22, height: 22, borderRadius: 11, background: '#cfd6df', border: '2px solid #56657a'}} />
                <div style={{position: 'absolute', left: 17, top: 22, width: 18, height: 3, background: '#56657a', transform: 'rotate(-30deg)'}} /></>}
          </div>
          <div style={{fontFamily: MONO, fontSize: n.length > 7 ? 17 : 20, fontWeight: 700, color: cap > 0 ? C.dim : lit.includes(n) ? C.gold : C.steelL, marginTop: 8, whiteSpace: 'nowrap'}}>{n}</div>
        </div>
      );
    })}
  </div>
);
export const S0603: React.FC = () => {
  const S = useS();
  const itemCode = lines('sigs', 1, 7), btCode = lines('sigs', 9, 17);
  const sI = typeIn(S, itemCode, 16, 80);
  const sB = typeIn(S, btCode, S.at('bt'), S.at('bt', 60));
  const IB = {x: 780, y: 250}, BB = {x: 780, y: 560};
  const wires = ez(S, 'wires', 30, 10);
  const capO = ez(S, 'undef', 14);
  // the miniature from Problem 1, to the right of ITEM's block; wires run from its arguments to ITEM's terminals
  const MN = {x: 1310, y: 262};
  const lift = ez(S, 'wires', 18);
  const termX = (i: number) => IB.x + 10 + i * 112 + 52;
  const ch = 12, ax = (c: number) => MN.x + 16 + (c + 1) * ch;      // centre of the character run starting at column c (2 chars)
  const srcY = MN.y + 84;
  const src = [{x: ax(7), y: srcY}, {x: ax(10), y: srcY}, {x: ax(29), y: srcY}];
  const dst = [1, 2, 3].map(i => ({x: termX(i), y: IB.y + 120}));
  return (
    <>
      <QStrip k={6} card={1} cards={3} text={STRIP6[0]} shrink />
      <Listing x={100} y={206} w={640} s={20} code={itemCode} show={sI} />
      <Listing x={100} y={460} w={640} s={20} code={btCode} show={sB} o={lin(S, 'bt', 8)} />
      <TBlock x={IB.x} y={IB.y} names={['item', 'lt', 'eq', 'toString']} o={lin(S, 0, 14, 40)} lit={wires >= 1 ? ['lt', 'eq', 'toString'] : []} />
      <Lab x={IB.x} y={IB.y - 40} s={22} mono c={C.text} o={lin(S, 0, 14, 40)}>ITEM</Lab>
      <TBlock x={BB.x} y={BB.y} names={['item', 'tree', 'initTree', 'insert', 'member', 'print']} o={lin(S, 'bt', 14, 20)} capped="tree" capO={capO} />
      <Lab x={BB.x} y={BB.y - 40} s={22} mono c={C.text} o={lin(S, 'bt', 14, 20)}>BTREE</Lab>
      {capO > 0 ? <Lab x={BB.x + 122 - 30} y={BB.y + 128} w={170} center s={19} c={C.dim} o={capO}>capped: no definition</Lab> : null}
      {/* the miniature, and the wires lifting off its arguments */}
      {S.on('wires', -10) ? <div style={{position: 'absolute', left: MN.x, top: MN.y, width: 470, opacity: lin(S, 'wires', 10, -10), padding: '10px 16px', boxSizing: 'border-box', borderRadius: 10, background: '#0b1626', border: `1.5px solid ${rgba(C.line, 0.9)}`, transform: `translateY(${-lift * 6}px)`}}>
        <div style={{fontFamily: FONT, fontSize: 17, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, marginBottom: 6}}>from Problem 1</div>
        <div style={{fontFamily: MONO, fontSize: 20, color: C.text, whiteSpace: 'pre'}}>member <span style={{color: C.gold}}>lt eq</span> x t    printtree <span style={{color: C.gold}}>pr</span> t</div>
      </div> : null}
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        {wires > 0 ? src.map((a, i) => {
          const b = dst[i];
          const dep = 70 + i * 26;
          const d = `M${a.x},${a.y} C${a.x},${a.y + dep + 60} ${b.x},${b.y + dep + 40} ${b.x},${b.y}`;
          return <path key={i} d={d} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="900" strokeDashoffset={900 * (1 - wires)} />;
        }) : null}
      </svg>
      <Why x={780} y={740} w={1040} s={23} lines={[
        {at: 'wires', d: 30, t: md('`ITEM` is what Problem 1\'s functions were handed one at a time: the ordering, the equality, how to print; here they travel with the item type itself.')},
        {at: 'undef', d: 10, t: md('`BTREE` names `tree` with no definition, so the representation isn\'t part of the interface. `item` is a type too, so `BTREE` fits a tree of any item.')},
      ]} />
      <Illus x={1340} y={BB.y - 40} o={lin(S, 0, 14, 40)} t="terminal blocks: illustration" />
      <Banner at="undef" d={70}>A signature says what you may use, and nothing about how it's built.</Banner>
    </>
  );
};

// ================================================================ S0604 P6-Q2
export const S0604: React.FC = () => (
  <QScene k={6} card={2} cards={3} y={230} s={50} text={q('Define a functor `BTree` that takes a structure matching `ITEM` and produces a structure matching `BTREE`.')} />
);
void lerp;
