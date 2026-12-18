// Keywords and raw identifiers: words you can't use as names; r#.
import React from 'react';
import {C, FONT, H, useS, rgba} from '../kit';
import {CompilerMessage, TerminalCard} from '../rustkit';
import {R} from '../palette';
import {Illus, Lab} from '../motifs';
import {Code, codeX, codeY, PAPER, PAPER2, INK, INK2, mono, lerp, cl01, smooth, path} from '../world';
import {KW_IN_USE, KW_RESERVED, SLOTS, MATCH_ERR, RAW_MATCH_SRC, FOUND} from '../code';

// ------------------------------------------------------------------ S0601 Words you can't use as names
const PG = {x: 100, y: 210, w: 700, h: 760};
const KS = 24, KROW = 36, KCOL = 160;
const kwPos = (i: number) => ({x: PG.x + 44 + Math.floor(i / 10) * KCOL, y: PG.y + 104 + (i % 10) * KROW});
const rsPos = (i: number) => ({x: PG.x + 44 + Math.floor(i / 4) * KCOL, y: PG.y + 536 + (i % 4) * KROW});
const LIFT = ['fn', 'let', 'match', 'async'], LX = [900, 1020, 1170, 1370], LY = 236, LS = 44;
const ROWX = 900, RS = 30, RCW = RS * 0.6, ROWY = [430, 540, 650];
const SLOT_COL = SLOTS.map(l => l.indexOf('____')), SLOT_W = 5.6 * RCW;
const SLOT_NAME = ['function', 'variable', 'field'];
const slotX = (r: number) => ROWX + SLOT_COL[r] * RCW;
export const S0601: React.FC = () => {
  const S = useS();
  const page = S.sp('why', 30, {damping: 18});
  const lift = (k: number) => smooth(S.lin('four', 20, k * 14));
  const res = S.ease('reserved', 14);
  // match: lifted, dropped into the function's slot, pushed back out
  const drop = smooth(S.lin('name', 22, 6));
  const push = S.on('stops') ? S.sp('stops', 2, {damping: 10}) : 0;
  const red = S.ease('stops', 6);
  const mx = lerp(LX[2], slotX(0) + 4, drop), my = lerp(LY, ROWY[0], drop) - push * 86;
  const ms = lerp(LS, RS, drop);
  const err = S.lin('stops', 20, 10);
  return (<>
    <H at="why">Words you can't use as names</H>
    {/* the page of keywords */}
    <div style={{position: 'absolute', left: PG.x, top: PG.y, width: PG.w, height: PG.h, borderRadius: 8, background: `linear-gradient(90deg, ${PAPER2}, ${PAPER} 8%, ${PAPER} 92%, ${PAPER2})`, boxShadow: '0 20px 50px rgba(0,0,0,0.55)', opacity: cl01(page * 1.5), transform: `translateY(${(1 - page) * 40}px)`}}>
      <div style={{position: 'absolute', left: 44, top: 24, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: INK, letterSpacing: 1}}>keywords</div>
      <div style={{position: 'absolute', left: 44, right: 44, top: 66, height: 2, background: INK2, opacity: 0.5}} />
      <div style={{position: 'absolute', right: 44, top: 30, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: INK2, letterSpacing: 2}}>IN USE</div>
      <div style={{position: 'absolute', left: 30, right: 30, top: 476, height: 150 + 36, borderRadius: 8, background: rgba('#c9a227', 0.18 * res)}} />
      <div style={{position: 'absolute', left: 44, top: 486, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: INK2, letterSpacing: 2}}>RESERVED</div>
      <div style={{position: 'absolute', left: 200, top: 482, fontFamily: FONT, fontSize: 24, fontWeight: 700, fontStyle: 'italic', color: INK, opacity: res}}>mean nothing yet</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: PG.h - 56, textAlign: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 700, color: INK, opacity: S.ease('fifty', 12)}}>about fifty in all</div>
    </div>
    {[...KW_IN_USE.map((w, i) => ({w, ...kwPos(i), k: i})), ...KW_RESERVED.map((w, i) => ({w, ...rsPos(i), k: 39 + i}))].map(({w, x, y, k}) => {
      const li = k < 39 ? LIFT.indexOf(w) : -1;
      const o = S.ease('kw', 10, k * 0.7) * cl01(page * 1.5);
      const mark = (w === 'try' || w === 'gen') && k >= 39 ? S.ease('reserved', 12, 50) : 0;
      return (
        <div key={k} style={{position: 'absolute', left: x, top: y, height: KROW, lineHeight: `${KROW}px`, fontFamily: mono, fontSize: KS, fontWeight: 700, color: li >= 0 && S.on('four', li * 14) ? rgba(INK, 0.25) : INK, opacity: o, borderBottom: mark > 0 ? `3px solid ${rgba('#a2541e', mark)}` : undefined}}>{w}</div>
      );
    })}
    {/* the four lifted words */}
    {LIFT.map((w, k) => {
      if (!S.on('four', k * 14)) return null;
      if (w === 'match' && S.on('name', 6)) return null;
      const p = lift(k), src = kwPos(KW_IN_USE.indexOf(w));
      return <div key={w} style={{position: 'absolute', left: lerp(src.x, LX[k], p), top: lerp(src.y, LY, p) - Math.sin(p * Math.PI) * 40, fontFamily: mono, fontSize: lerp(KS, LS, p), fontWeight: 800, color: p > 0.5 ? R.kw : INK, textShadow: `0 ${8 * p}px ${16 * p}px rgba(0,0,0,0.5)`, lineHeight: 1.2}}>{w}</div>;
    })}
    {/* where names go: a function, a variable, a field */}
    {SLOTS.map((l, r) => {
      const o = S.ease('slots', 14, r * 20);
      const [a, b] = l.split('____');
      const bad = r === 0 ? red : 0;
      return (
        <div key={r} style={{position: 'absolute', left: ROWX, top: ROWY[r], height: RS * 1.5, lineHeight: `${RS * 1.5}px`, fontFamily: mono, fontSize: RS, whiteSpace: 'pre', color: R.ident, opacity: o}}>
          <span style={{color: R.kw}}>{a.split(' ')[0]}</span>{a.slice(a.split(' ')[0].length)}
          <span style={{display: 'inline-block', width: SLOT_W, height: RS * 1.2, verticalAlign: 'middle', borderRadius: 6, border: `3px dashed ${bad > 0 ? `rgba(255,107,107,${0.5 + 0.5 * bad})` : rgba(C.slate, 0.9)}`, background: rgba(C.red, 0.15 * bad), transform: `translateX(${bad > 0 && bad < 1 ? Math.sin(S.f * 1.7) * 5 : 0}px)`}} />
          {b}
          <div style={{position: 'absolute', left: SLOT_COL[r] * RCW, top: -30, fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.dim}}>{SLOT_NAME[r]}</div>
        </div>
      );
    })}
    {S.on('name', 6) ? <div style={{position: 'absolute', left: mx, top: my + (RS * 1.5 - ms * 1.2) / 2, fontFamily: mono, fontSize: ms, fontWeight: 800, lineHeight: 1.2, color: R.kw, transform: `rotate(${-8 * push}deg)`, textShadow: '0 6px 14px rgba(0,0,0,0.5)'}}>match</div> : null}
    {S.on('stops', 10) ? <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, clipPath: `inset(0 0 ${100 - (72 + 28 * err)}% 0)`}}>
      <CompilerMessage text={MATCH_ERR} x={ROWX} y={736} s={22} at="stops" d={10} stagger={2} />
    </div> : null}
    <Illus x={ROWX + 750 - 190} y={736 + 5 * 33 + 54} t="output trimmed" o={S.ease('stops', 10, 30)} />
    <Illus x={1660} y={ROWY[0] - 64} t="illustration" o={S.ease('slots', 10)} />
  </>);
};

// ------------------------------------------------------------------ S0602 Raw identifiers
const KX = 120, KY = 360;
const CX2 = 900, CY2 = 230, CS2 = 26;
export const S0602: React.FC = () => {
  const S = useS();
  const q = S.sp('put', 0, {damping: 14});
  const plain = smooth(S.lin('put', 20, 26));
  // the quotes shrink into r# and the pair splits: one to the definition, one to the call
  const shrink = smooth(S.lin('def', 16));
  const go = (cue: string) => smooth(S.lin(cue, 22, 12));
  const land = (cue: string) => smooth(S.lin(cue, 12, 26));
  const lit = (cue: string) => S.on(cue, 34) ? Math.max(0, 1 - S.lin(cue, 50, 34)) * 0.9 + 0.1 : 0;
  const ins = [{line: 0, col: 3, len: 2, p: land('def'), show: land('def'), color: R.fn, glow: lit('def')}, {line: 5, col: 12, len: 2, p: land('call'), show: land('call'), color: R.fn, glow: lit('call')}];
  const target = (line: number, col: number) => [codeX(CX2, CS2, [], line, col), codeY(CY2, CS2, line, 'src/main.rs')];
  const [dx, dy] = target(0, 3), [cx, cy] = target(5, 12);
  const wordW = 5 * 80 * 0.6;
  const qL = KX + 60, qR = KX + 60 + 70 + wordW + 20; // quote positions round the word
  const chipX0 = KX + 60 + 70 + wordW / 2 - 30, chipY0 = KY + 160;
  const Chip = (p: number, x: number, y: number, side: number) => (
    <div style={{position: 'absolute', left: lerp(chipX0 + side * 60, x, p), top: lerp(chipY0, y, p), height: CS2 * 1.5, lineHeight: `${CS2 * 1.5}px`, fontFamily: mono, fontSize: lerp(46, CS2, p), fontWeight: 700, color: R.fn, textShadow: `0 0 14px ${C.gold}`}}>r#</div>
  );
  return (<>
    <H at="need">Raw identifiers</H>
    {/* the headword, then the same letters set as a name inside quotation marks */}
    <div style={{position: 'absolute', left: KX + 60 + 70, top: KY + 10, fontFamily: mono, fontSize: 80, lineHeight: '110px', fontWeight: plain > 0.5 ? 400 : 800, color: plain > 0.5 ? R.fn : R.kw, opacity: plain > 0.4 && plain < 0.6 ? 0.4 : 1}}>match</div>
    {q > 0 && shrink < 1 ? <>
      <div style={{position: 'absolute', left: lerp(qL, chipX0 - 60, shrink), top: lerp(KY - 20, chipY0, shrink), fontFamily: 'Georgia, serif', fontSize: lerp(150, 40, shrink), lineHeight: 1, fontWeight: 700, color: C.gold, opacity: cl01(q * 1.5) * (1 - shrink), transform: `translateX(${(1 - q) * -40}px)`}}>{'“'}</div>
      <div style={{position: 'absolute', left: lerp(qR, chipX0 + 90, shrink), top: lerp(KY - 20, chipY0, shrink), fontFamily: 'Georgia, serif', fontSize: lerp(150, 40, shrink), lineHeight: 1, fontWeight: 700, color: C.gold, opacity: cl01(q * 1.5) * (1 - shrink), transform: `translateX(${(1 - q) * 40}px)`}}>{'”'}</div>
    </> : null}
    {S.on('def', 8) && land('def') < 1 ? Chip(go('def'), dx, dy, -1) : null}
    {S.on('def', 8) && land('call') < 1 ? Chip(go('call'), cx, cy, 1) : null}
    <Lab x={KX} y={KY + 250} w={640} center s={32} c={C.text} o={S.ease('raw', 12)}>a raw identifier</Lab>
    <Lab x={KX} y={KY + 300} w={640} center s={30} c={C.dim} o={S.ease('name', 12)}>a name, not the keyword</Lab>
    <Code code={RAW_MATCH_SRC} x={CX2} y={CY2} s={CS2} title="src/main.rs" ins={ins} o={S.ease('need', 14, 20)} />
    <Lab x={codeX(CX2, CS2, [], 0, 3)} y={CY2 - 36} s={24} c={C.gold} o={S.ease('def', 10, 26) * (1 - S.lin('call', 10, 20))}>{'↓'} where it's defined</Lab>
    <Lab x={codeX(CX2, CS2, [], 5, 39) + 2} y={codeY(CY2, CS2, 5, 'x') + 6} s={22} c={C.gold} o={S.ease('call', 10, 26)}>{'←'} where it's called</Lab>
    <TerminalCard x={CX2} y={690} w={520} s={26} at="call" d={50} cmd="cargo run -q" lines={[{t: FOUND, at: 'call', d: 76}]} />
    <Illus x={CX2 + 540} y={790} t="for example" o={S.ease('call', 10, 80)} />
    <Lab x={KX} y={860} w={720} s={28} c={C.teal} o={S.ease('other', 14)}>in another language, match may be just a name</Lab>
  </>);
};
void path;
