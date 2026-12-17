// Part 1: A string is a collection too, and push_str / push.
import React from 'react';
import {C, FONT, MONO, H, Svg, Arrow, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, rustGeom, paintRust} from '../rustkit';
import {Lab, Illus, Tick} from '../motifs';
import {monoStack} from '../palette';
import {Tray, trayGeom} from '../tray';
import {CODE, OUT, GREETINGS} from '../values';

const chip = (t: string, c: string, o = 1) => <span style={{display: 'inline-block', marginRight: 14, marginBottom: 12, padding: '8px 20px', borderRadius: 999, border: `2.5px solid ${rgba(c, 0.75)}`, background: rgba(c, 0.12), color: c, fontFamily: FONT, fontWeight: 700, fontSize: 30, opacity: o}}>{t}</span>;

// ------------------------------------------------------------------ S0501 Two string types
export const S0501: React.FC = () => {
  const S = useS();
  const L = {x: 110, y: 270, w: 800, h: 560}, Rt = {x: 1010, y: 270, w: 800, h: 560};
  const a = S.sp('core'), b = S.sp('string');
  const win = S.ease('view', 20);
  const lid = S.ease('under', 26);
  // the bytes inside the String, computed from its text
  const word = 'hello';
  const bytes = [...new TextEncoder().encode(word)];
  const g = trayGeom(Rt.x + (Rt.w - (32 + 5 * 110 + 4 * 12)) / 2, Rt.y + 330, 5, 110, 100);
  const strip = '··········hello··········';
  const hs = strip.indexOf('hello');
  const sc = 34 * 0.6;
  return (<>
    <H at="core" color={C.teal}>Two string types</H>
    {/* &str: a window over text stored elsewhere */}
    {S.on('core') ? <div style={{position: 'absolute', left: L.x, top: L.y, width: L.w, height: L.h, opacity: Math.min(1, a * 1.5), transform: `translateY(${(1 - a) * 30}px)`, borderRadius: 24, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(C.teal, 0.5)}`, borderTop: `6px solid ${C.teal}`}}>
      <div style={{position: 'absolute', left: 36, top: 28, fontFamily: monoStack(MONO), fontSize: 64, fontWeight: 700, color: C.teal}}>&amp;str</div>
      <div style={{position: 'absolute', left: 40, top: 118, fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.dim}}>a string slice · core language</div>
      <div style={{position: 'absolute', left: 40, top: 190}}>{chip('borrowed', C.teal, S.ease('core', 10, 20))}{chip('fixed', C.teal, S.ease('core', 10, 28))}{chip('UTF-8', C.teal, S.ease('core', 10, 36))}</div>
      {S.on('view') ? <div style={{position: 'absolute', left: 40, top: 330, width: 720, opacity: win}}>
        <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, letterSpacing: 2, textTransform: 'uppercase'}}>in the program</div>
        <div style={{position: 'relative', marginTop: 12, height: 80, borderRadius: 10, background: rgba(C.slate, 0.16), border: `2px solid ${rgba(C.slate, 0.4)}`, fontFamily: monoStack(MONO), fontSize: 34, lineHeight: '76px', paddingLeft: 20, color: rgba(C.dim, 0.75), whiteSpace: 'pre', overflow: 'hidden'}}>
          {strip.slice(0, hs)}<span style={{color: '#e8d48a'}}>{word}</span>{strip.slice(hs + word.length)}
          {/* the window frame */}
          <div style={{position: 'absolute', left: 20 + hs * sc - 10, top: -4 + (1 - win) * -40, width: word.length * sc + 20, height: 84, border: `5px solid ${C.teal}`, borderRadius: 8, boxShadow: `0 0 18px ${rgba(C.teal, 0.6)}`}} />
        </div>
        <div style={{marginTop: 16, fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.text}}>a view of text stored somewhere else</div>
      </div> : null}
      {S.on('view') ? <Illus x={L.w - 190} y={330} o={win} /> : null}
    </div> : null}
    {/* String: owned and growable; under the lid, a tray of bytes */}
    {S.on('string') ? <div style={{position: 'absolute', left: Rt.x, top: Rt.y, width: Rt.w, height: Rt.h, opacity: Math.min(1, b * 1.5), transform: `translateY(${(1 - b) * 30}px)`, borderRadius: 24, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(C.teal, 0.5)}`, borderTop: `6px solid ${C.teal}`}}>
      <div style={{position: 'absolute', left: 36, top: 28, fontFamily: monoStack(MONO), fontSize: 64, fontWeight: 700, color: C.teal}}>String</div>
      <div style={{position: 'absolute', left: 40, top: 118, fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.dim}}>standard library</div>
      <div style={{position: 'absolute', left: 40, top: 190}}>{chip('owned', C.teal, S.ease('string', 10, 20))}{chip('growable', C.teal, S.ease('string', 10, 28))}{chip('mutable', C.teal, S.ease('string', 10, 36))}{chip('UTF-8', C.teal, S.ease('string', 10, 44))}</div>
    </div> : null}
    {S.on('under') ? <>
      <Tray g={g} vals={bytes.map(String)} s={38} label="Vec<u8>" o={lid} />
      {bytes.map((_, i) => <Lab key={i} x={g.cellX(i)} y={g.y + g.H + 10} w={g.cw} center s={30} c={'#e8d48a'} mono o={S.ease('under', 10, 24 + i * 3)}>{word[i]}</Lab>)}
      <Lab x={g.x} y={g.y + g.H + 62} s={26} c={C.dim} o={S.ease('under', 10, 40)}>bytes that must be valid UTF-8</Lab>
    </> : null}
    {/* the lid, lifting off the tray */}
    {S.on('string') ? <div style={{position: 'absolute', left: g.x - 14, top: g.y - 14, width: g.W + 28, height: g.H + 110, borderRadius: 18, background: `linear-gradient(180deg, #3a4150, #2a2f3a)`, border: `2px solid ${rgba(C.slate, 0.6)}`, transformOrigin: '50% 0%', transform: `perspective(900px) rotateX(${lid * 75}deg) translateY(${-lid * 40}px)`, opacity: (1 - lid) * Math.min(1, b * 1.5), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.dim}}>underneath?</div> : null}
    {S.on('under') ? <Illus x={Rt.x + Rt.w - 190} y={Rt.y + 290} o={lid} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0502 Making a String
const LANG = ['Arabic', 'Czech', 'English', 'Hebrew', 'Hindi', 'Japanese', 'Korean', 'Chinese', 'Portuguese', 'Russian', 'Spanish'];
const RTL = /[֐-ۿ]/;
export const S0502: React.FC = () => {
  const S = useS();
  const X = 110, s = 30;
  const ys = [250, 350, 450];
  const codes = [CODE.s11, CODE.s12, CODE.s13];
  const RX = 1250, RY = 330;
  const filled = S.on('two') && S.ease('two', 14, 10) >= 1;
  const lift = S.ease('any', 20);
  return (<>
    <H at="new" color={C.teal}>Making a String</H>
    {codes.map((c, i) => <RustCard key={i} x={X} y={ys[i] - 40 * lift} s={s} at={i === 0 ? 'new' : 'two'} d={i === 2 ? 4 : 0} code={c} style={{opacity: 1 - 0.55 * lift}} />)}
    <Svg>
      <Arrow x1={X + 26 * s * 0.6 + 90} y1={ys[0] + 44 - 40 * lift} x2={RX - 14} y2={RY + 30} at="new" d={6} color={C.dim} w={4} bend={-30} />
      <Arrow x1={X + 39 * s * 0.6 + 90} y1={ys[1] + 44 - 40 * lift} x2={RX - 14} y2={RY + 60} at="two" d={6} color={C.teal} w={4} />
      <Arrow x1={X + 41 * s * 0.6 + 90} y1={ys[2] + 44 - 40 * lift} x2={RX - 14} y2={RY + 90} at="two" d={6} color={C.teal} w={4} bend={30} />
    </Svg>
    {S.on('new') ? <div style={{position: 'absolute', left: RX, top: RY - 40 * lift, width: 520, height: 120, borderRadius: 18, background: '#1b1e25', border: `3px solid ${rgba(C.teal, 0.7)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: monoStack(MONO), fontSize: 40, fontWeight: 700, opacity: S.ease('new', 12, 14)}}>
      {filled ? <span style={{color: C.text}}>{OUT.s13[0]}</span> : <span style={{color: C.dim}}>(empty)</span>}
    </div> : null}
    {S.on('same') ? <Lab x={RX} y={RY + 140 - 40 * lift} s={28} c={C.dim} o={S.ease('same', 14) * (1 - lift)}>same result · the choice is style</Lab> : null}
    {/* eleven greetings, one by one; Arabic and Hebrew set from the right */}
    {S.on('any') ? <div style={{position: 'absolute', left: 90, top: 560, width: 1740, height: 440, borderRadius: 18, background: '#1b1e25', border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`, opacity: lift}} /> : null}
    {S.on('any') ? GREETINGS.map((gr, i) => {
      const col = i < 6 ? 0 : 1, row = i < 6 ? i : i - 6;
      const p = S.sp('any', 10 + i * 7);
      const rtl = RTL.test(gr);
      const line = `String::from("${gr}")`;
      return (
        <div key={i} style={{position: 'absolute', left: 130 + col * 880, top: 590 + row * 66, width: 840, height: 60, display: 'flex', alignItems: 'center', gap: 22, opacity: Math.min(1, p * 1.5), transform: `translateX(${(1 - p) * (rtl ? 60 : -60)}px)`}}>
          <span style={{fontFamily: monoStack(MONO), fontSize: 34, whiteSpace: 'pre'}}>{paintRust(line)}</span>
          <span style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim}}>{LANG[i]}</span>
        </div>
      );
    }) : null}
  </>);
};

// ------------------------------------------------------------------ S0601 push_str and push
export const S0601: React.FC = () => {
  const S = useS();
  const X = 110, s = 28;
  const TX = 1240;
  // s1 grows by one cell per letter that arrives; s2 stays where it is
  const s2 = 'bar';
  const arrive = (k: number) => S.on('onto') ? S.ease('onto', 18, 10 + k * 9) : 0;
  const n = [0, 1, 2].filter(k => arrive(k) >= 1).length;
  const g1 = trayGeom(TX, 300, 3 + n, 80, 90, 10);
  const g2 = trayGeom(TX, 520, 3, 80, 90, 10);
  const target = trayGeom(TX, 300, 6, 80, 90, 10);
  const lo = S.ease('push', 18, 8);
  const g3 = trayGeom(TX, 770, lo >= 1 ? 3 : 2, 80, 90, 10);
  const g3full = trayGeom(TX, 770, 3, 80, 90, 10);
  return (<>
    <H at="push_str" color={C.teal}>push_str and push</H>
    <RustCard x={X} y={260} s={s} at="push_str" code={CODE.s15} hl={[{line: 1, at: 'push_str', d: 8, from: 2, to: 10, color: C.blue}]} />
    <TerminalCard x={770} y={258} at="push_str" d={24} lines={OUT.s15} />
    <RustCard x={X} y={450} s={s} at="slice" code={CODE.s16} hl={[{line: 2, at: 'onto', from: 3, to: 15, color: C.blue}]} />
    <TerminalCard x={770} y={500} at="still" lines={OUT.s16} />
    <RustCard x={X} y={750} s={s} at="push" code={CODE.s17} hl={[{line: 1, at: 'push', d: 4, from: 2, to: 13, color: C.blue}]} />
    <TerminalCard x={770} y={752} at="push" d={30} lines={OUT.s17} />
    {S.on('slice') ? <>
      <Tray g={g1} vals={['f', 'o', 'o', ...[0, 1, 2].map(k => arrive(k) >= 1 ? s2[k] : null)]} label="s1" s={44} valColor="#e8d48a" o={S.ease('slice', 12)} />
      <Tray g={g2} vals={s2.split('')} label="s2" s={44} valColor="#e8d48a" o={S.ease('slice', 12, 6)} />
      {[0, 1, 2].map(k => {
        const p = arrive(k);
        if (p <= 0 || p >= 1) return null;
        // the copy and its faint trail; the original letter stays put
        return [0.15, 0.3, 0.45, 0.6, 0.75, 1].filter(q => q <= p + 0.001).map((q, j, arr) => (
          <div key={k + '-' + j} style={{position: 'absolute', left: interpolate(q, [0, 1], [g2.cellX(k), target.cellX(3 + k)]), top: interpolate(q, [0, 1], [g2.cellTop, target.cellTop]) - Math.sin(q * Math.PI) * 40 + 8, width: 80, textAlign: 'center',
            fontFamily: monoStack(MONO), fontSize: 44, fontWeight: 700, color: '#e8d48a', opacity: j === arr.length - 1 ? 1 : 0.14 + 0.06 * j}}>{s2[k]}</div>
        ));
      })}
      <Lab x={g2.x + g2.W + 24} y={g2.y + 40} s={26} c={C.dim} o={S.ease('onto', 12, 30)}>copied, not taken</Lab>
    </> : null}
    <Tick x={g2.x + g2.W + 24} y={g2.y - 30} at="still" s={46} />
    {S.on('push') ? <>
      <Tray g={g3} vals={['l', 'o', lo >= 1 ? 'l' : null]} s={44} valColor="#e8d48a" label="s" o={S.ease('push', 12)} />
      {lo < 1 ? <div style={{position: 'absolute', left: interpolate(lo, [0, 1], [g3full.cellX(2) + 160, g3full.cellX(2)]), top: g3full.cellTop, width: 80, height: 90, borderRadius: 12, border: `2px solid ${rgba(C.gold, 0.8)}`, background: rgba(C.gold, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: monoStack(MONO), fontSize: 44, fontWeight: 700, color: C.gold, opacity: S.ease('push', 8, 4)}}>'l'</div> : null}
    </> : null}
  </>);
};
