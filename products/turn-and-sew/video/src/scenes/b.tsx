// Chapters 4–6: types (values and operations), types in ML, declaring functions (S0401–S0602).
import React from 'react';
import {dotGrid} from '@remotion/effects/dot-grid';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow, interpolate, CL} from '../kit';
import {QuiltView, Q, Piece, Listing, Illus, Fx, mlText, lerp, clamp01, charW, ARCS, BANDS, DOT, SEAM, TYP, VAL, FABRIC, Quilt} from '../motifs';

type K = string | number;
type SS = ReturnType<typeof useS>;
/** A frame between two cues (b may be 'END'). */
const btw = (S: SS, a: K, b: K | 'END', f: number) => {
  const A = S.at(a), B = b === 'END' ? S.dur - 12 : S.at(b);
  return A + (B - A) * f;
};
const fade = (S: SS, f0: number, dur = 12) => interpolate(S.f, [f0, f0 + dur], [0, 1], CL);
const ez = (S: SS, f0: number, dur = 18) => interpolate(S.f, [f0, f0 + dur], [0, 1], {...CL, easing: (t: number) => 1 - Math.pow(1 - t, 3)});
const Lab: React.FC<{x: number; y: number; c?: string; s?: number; o?: number; w?: number; center?: boolean; children?: React.ReactNode}> = ({x, y, c = C.dim, s = 24, o = 1, w, center, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, fontFamily: FONT, fontSize: s, fontWeight: 700, color: c, textAlign: center ? 'center' : undefined, whiteSpace: w ? undefined : 'nowrap'}}>{children}</div>
);
const Mono: React.FC<{x: number; y: number; s?: number; c?: string; o?: number; w?: number; center?: boolean; children?: React.ReactNode}> = ({x, y, s = 30, c = C.text, o = 1, w, center, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, fontFamily: MONO, fontSize: s, fontWeight: 700, color: c, whiteSpace: 'pre', textAlign: center ? 'center' : undefined}}>{children}</div>
);

// ---------------------------------------------------------------- S0401 What a type is
/** A value token with printer's registration marks. off shifts the mark ring (never aligning). */
const RegToken: React.FC<{x: number; y: number; t: string; c?: string; o?: number; mark?: number}> = ({x, y, t, c = VAL, o = 1, mark = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 170, height: 90, opacity: o}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 14, border: `3px solid ${c}`, background: rgba(c, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text}}>{t}</div>
    <svg width={44} height={44} viewBox="0 0 44 44" style={{position: 'absolute', left: 63 + mark, top: -52}}>
      <circle cx={22} cy={22} r={13} fill="none" stroke={c} strokeWidth={2.5} />
      <line x1={22} y1={2} x2={22} y2={42} stroke={c} strokeWidth={2.5} />
      <line x1={2} y1={22} x2={42} y2={22} stroke={c} strokeWidth={2.5} />
    </svg>
  </div>
);
export const S0401: React.FC = () => {
  const S = useS();
  const open = ez(S, S.at('case', 10), 30);
  const strF = btw(S, 'case', 'eq', 0.62);
  const CX = 130, CY = 270, CW = 760, CH = 520;
  const slide = ez(S, S.at('eq', 10), 40);
  const ok = S.on('eq', 52);
  const f2 = btw(S, 'eq', 'END', 0.45);
  const slide2 = ez(S, f2, 40);
  return (
    <>
      <H color={TYP}>What a type is</H>
      {/* the display case */}
      <In at="case" x={CX} y={CY} w={CW} h={CH} from="fade">
        <div style={{position: 'absolute', inset: 0, borderRadius: 18, border: `3px solid ${rgba(C.slate, 0.7)}`, background: 'linear-gradient(180deg,#141c38,#0e152c)', boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}} />
        <div style={{position: 'absolute', left: 30, top: CH - 56, fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.dim, letterSpacing: 2, textTransform: 'uppercase'}}>a type</div>
        {/* shelves */}
        {[190, 420].map((y, i) => <div key={i} style={{position: 'absolute', left: 30, width: 470, top: y, height: 8, borderRadius: 4, background: rgba(SEAM, 0.35)}} />)}
        {/* placard of operations on the door side */}
        <div style={{position: 'absolute', left: 530, top: 60, width: 200, height: 330, borderRadius: 10, background: rgba(C.gold, 0.08), border: `2px solid ${rgba(C.gold, 0.5)}`, padding: '14px 16px', boxSizing: 'border-box'}}>
          <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 800, color: C.gold, letterSpacing: 1.5, textTransform: 'uppercase'}}>operations</div>
          <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, marginTop: 14, lineHeight: 1.6}}>=<br />&lt;&gt;</div>
          <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 600, color: C.dim, marginTop: 10, lineHeight: 1.3}}>construct and inspect values</div>
        </div>
        {/* glass doors sliding open, clipped to the case */}
        <div style={{position: 'absolute', inset: 10, overflow: 'hidden', borderRadius: 12}}>
        <div style={{position: 'absolute', left: 4, top: 4, width: (CW - 28) / 2, height: CH - 28, background: 'linear-gradient(120deg, rgba(180,210,255,0.16), rgba(180,210,255,0.04))', border: `2px solid ${rgba('#b4d2ff', 0.35)}`, transform: `translateX(${-open * (CW / 2 - 30)}px)`, opacity: 1 - 0.7 * open}} />
        <div style={{position: 'absolute', left: CW / 2 - 10, top: 4, width: (CW - 28) / 2, height: CH - 28, background: 'linear-gradient(240deg, rgba(180,210,255,0.16), rgba(180,210,255,0.04))', border: `2px solid ${rgba('#b4d2ff', 0.35)}`, transform: `translateX(${open * (CW / 2 - 30)}px)`, opacity: 1 - 0.7 * open}} />
        </div>
      </In>
      {S.on('case', 30) ? (
        <>
          <RegToken x={CX + 50} y={CY + 96} t="true" o={fade(S, S.at('case', 30))} />
          <RegToken x={CX + 260} y={CY + 96} t="false" o={fade(S, S.at('case', 36))} />
          <Lab x={CX + 50} y={CY + 204} s={24} c={VAL} o={fade(S, S.at('case', 40))}>values of bool</Lab>
        </>
      ) : null}
      {S.f >= strF ? (
        <>
          <div style={{position: 'absolute', left: CX + 50, top: CY + 420 - 90 - 10, width: 200, height: 90, borderRadius: 14, border: `3px solid ${C.green}`, background: rgba(C.green, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text, opacity: fade(S, strF)}}>"foo"</div>
          <div style={{position: 'absolute', left: CX + 280, top: CY + 350, width: 220, padding: '6px 12px', borderRadius: 8, background: rgba(SEAM, 0.12), border: `1.5px solid ${rgba(SEAM, 0.5)}`, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: SEAM, opacity: fade(S, strF + 10), transform: 'rotate(-3deg)'}}>string: not built into the machine</div>
        </>
      ) : null}
      <In at="case" d={60} x={CX} y={CY + CH + 14} w={CW}><T s={26} w={700} c={C.dim}>a type = a set of values + a set of operations</T></In>
      {/* equality by registration marks */}
      {S.on('eq') ? (
        <>
          <Lab x={1010} y={290} s={26} c={C.dim}>BASIC TYPE: ATOMIC VALUES · ONE OPERATION FOR ALL: EQUALITY</Lab>
          <RegToken x={lerp(1030, 1300, slide)} y={420} t="true" />
          <RegToken x={lerp(1600, 1300, slide)} y={420} t="true" o={1 - 0.5 * slide} />
          {ok ? <Mono x={1500} y={432} s={44} c={C.green} o={fade(S, S.at('eq', 52))}>✓</Mono> : null}
          {ok ? <Mono x={1020} y={540} s={30} c={C.green} o={fade(S, S.at('eq', 52))}>true = true</Mono> : null}
          {S.f >= f2 ? (
            <>
              <RegToken x={lerp(1030, 1300, slide2)} y={700} t="true" o={fade(S, f2)} />
              <RegToken x={lerp(1680, 1490, slide2)} y={700} t="false" c={C.amber} o={fade(S, f2)} mark={22} />
              {S.f >= f2 + 46 ? <Mono x={1020} y={820} s={30} c={C.red} o={fade(S, f2 + 46)}>true = false   is false: the marks never meet</Mono> : null}
            </>
          ) : null}
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0402 Products and lists
const Mitten: React.FC<{x: number; y: number; label: string; c?: string; flip?: boolean; o?: number}> = ({x, y, label, c = C.amber, flip, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 130, height: 160, opacity: o}}>
    <svg width={130} height={160} viewBox="0 0 130 160" style={{position: 'absolute', left: 0, top: 0, transform: flip ? 'scaleX(-1)' : undefined}}>
      <path d="M40,20 C40,5 95,5 95,25 L98,110 C98,140 30,140 30,110 L28,70 C10,72 8,48 22,42 L30,46 Z" fill={rgba(c, 0.28)} stroke={c} strokeWidth={4} />
      <rect x={30} y={120} width={68} height={22} rx={6} fill={rgba(c, 0.5)} stroke={c} strokeWidth={3} />
    </svg>
    <div style={{position: 'absolute', left: 0, right: 0, top: 60, textAlign: 'center', fontFamily: MONO, fontSize: label.length > 3 ? 24 : 30, fontWeight: 700, color: C.text}}>{label}</div>
  </div>
);
/** A paper-chain link (an oval ring), horizontal or vertical. */
const Link: React.FC<{x: number; y: number; v: React.ReactNode; vert?: boolean; o?: number; c?: string}> = ({x, y, v, vert, o = 1, c = C.gold}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 130, height: 76, opacity: o, transform: vert ? 'rotate(0deg)' : undefined}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 38, border: `7px solid ${c}`, background: rgba(c, 0.08), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text}}>{v}</div>
  </div>
);
export const S0402: React.FC = () => {
  const S = useS();
  const pf = btw(S, 'pair', 'chain', 0.5), ps = btw(S, 'pair', 'chain', 0.72);
  const pullF = ez(S, pf, 24), pullS = ez(S, ps, 24);
  // chain: rebuild from the end on {cons}
  const c0 = S.at('cons', 4);
  const add = (k: number) => ez(S, c0 + 40 + k * 40, 22); // k=0: 3, 1: 2, 2: 1
  const LY = 760, LX0 = 1120; // right end of chain
  const linkX = (i: number) => LX0 - (2 - i) * 110; // i=0 (value 1) leftmost
  return (
    <>
      <H color={TYP}>Products and lists</H>
      {/* ---------- pair: mittens on one string */}
      <In at="pair" x={120} y={260} w={900}><Mono x={0} y={0} s={34}>(1, "one") : int * string</Mono></In>
      {S.on('pair', 10) ? (
        <>
          <Svg><path d={`M 230,350 Q 420,${430 - 40 * pullF} 610,350`} fill="none" stroke={SEAM} strokeWidth={3} opacity={fade(S, S.at('pair', 10))} /></Svg>
          <Mitten x={170} y={360 + 90 * pullF} label="1" c={C.blue} o={fade(S, S.at('pair', 14))} />
          <Mitten x={540} y={360 + 90 * pullS} label={'"one"'} c={C.amber} flip o={fade(S, S.at('pair', 20))} />
          {S.f >= pf ? <Mono x={90} y={640} s={28} c={C.blue} o={fade(S, pf + 14)}>first(1,"one") = 1</Mono> : null}
          {S.f >= ps ? <Mono x={470} y={640} s={28} c={C.amber} o={fade(S, ps + 14)}>second(1,"one") = "one"</Mono> : null}
        </>
      ) : null}
      {/* ---------- list: a paper chain */}
      {S.on('chain') ? (
        <Listing x={1180} y={250} w={640} s={24} o={fade(S, S.at('chain'))} code={`[1, 2, 3] : int list\n[] or nil   the empty list\nnull(x)     is x empty?\nhd(x)       the head\ntl(x)       the tail\na :: x      head a, tail x`} />
      ) : null}
      {/* the hook */}
      {S.on('chain', 20) ? (
        <>
          <Svg>
            <path d={`M ${LX0 + 150},${LY - 30} L ${LX0 + 150},${LY + 10} Q ${LX0 + 150},${LY + 40} ${LX0 + 120},${LY + 40}`} fill="none" stroke={C.slate} strokeWidth={6} opacity={fade(S, S.at('chain', 20))} />
          </Svg>
          <Lab x={LX0 + 168} y={LY - 20} s={24} c={C.slate} o={fade(S, S.at('chain', 20))}>[ ]</Lab>
        </>
      ) : null}
      {/* before {cons}: the whole chain [1,2,3]; from {cons}: rebuilt from the end */}
      {S.on('chain', 30) && !S.on('cons') ? [1, 2, 3].map((v, i) => <Link key={i} x={linkX(i)} y={LY} v={v} o={fade(S, S.at('chain', 30 + i * 6))} />) : null}
      {S.on('cons') ? [3, 2, 1].map((v, k) => {
        const i = 2 - k; const p = add(k);
        return p > 0 ? <Link key={v} x={lerp(linkX(i) - 160, linkX(i), p)} y={LY - 60 * (1 - p)} v={v} o={p} c={C.gold} /> : null;
      }) : null}
      {S.on('cons') ? (
        <>
          <Mono x={110} y={880} s={32} o={fade(S, c0)}>[1, 2, 3]</Mono>
          {['= 1::[2, 3]', '= 1::2::[3]', '= 1::2::3::[]'].map((t, k) => <Mono key={k} x={300 + k * 260} y={880} s={32} c={k === 2 ? C.gold : C.text} o={fade(S, c0 + 10 + k * 14)}>{t}</Mono>)}
          {S.on('cons', 170) ? <Lab x={110} y={950} s={26} c={C.gold} o={fade(S, S.at('cons', 170))}>:: groups from the right: 1::(2::(3::[]))</Lab> : null}
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0403 Functions as values
/** A vending machine: slot label, tray label, optional button panel. */
const Machine: React.FC<{x: number; y: number; w?: number; h?: number; name: React.ReactNode; slot: string; tray: string; o?: number; partial?: number; children?: React.ReactNode}> = ({x, y, w = 360, h = 520, name, slot, tray, o = 1, partial = 0, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 22, background: 'linear-gradient(180deg,#2a3566,#1a2246)', border: `3px solid ${rgba(C.blue, 0.8)}`, boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 18, textAlign: 'center', fontFamily: MONO, fontSize: Math.max(26, w * 0.085), fontWeight: 700, color: C.text}}>{name}</div>
    <div style={{position: 'absolute', left: w * 0.1, top: h * 0.2, width: w * 0.5, height: h * 0.45, borderRadius: 10, background: '#0a1024', border: `2px solid ${rgba(C.slate, 0.4)}`}}>{children}</div>
    {/* coin slot */}
    <div style={{position: 'absolute', left: w * 0.68, top: h * 0.22, width: w * 0.2, height: 12, borderRadius: 6, background: '#05080f', border: `2px solid ${C.gold}`}} />
    <div style={{position: 'absolute', left: w * 0.62, top: h * 0.22 + 22, width: w * 0.36, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.gold}}>{slot}</div>
    {/* buttons */}
    {[0, 1, 2, 3].map(i => (
      <div key={i} style={{position: 'absolute', left: w * 0.7, top: h * 0.36 + i * h * 0.075, width: w * 0.16, height: h * 0.05, borderRadius: 6, background: i >= 2 && partial > 0 ? rgba(C.red, 0.4 * partial + 0.15) : rgba(C.teal, 0.35), border: `2px solid ${i >= 2 && partial > 0 ? C.red : C.teal}`}} />
    ))}
    {partial > 0 ? <div style={{position: 'absolute', left: w * 0.6, top: h * 0.66, width: w * 0.36, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 800, color: C.red, opacity: partial}}>not available</div> : null}
    {/* tray */}
    <div style={{position: 'absolute', left: w * 0.1, top: h * 0.74, width: w * 0.8, height: h * 0.17, borderRadius: 10, background: '#05080f', border: `2px solid ${C.green}`}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: h * 0.74 + h * 0.17 + 6, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.green}}>{tray}</div>
  </div>
);
export const S0403: React.FC = () => {
  const S = useS();
  const MX = 140, MY = 260, MW = 420, MH = 600;
  const ins = btw(S, 'machine', 'apply', 0.3), out = btw(S, 'machine', 'apply', 0.46);
  const pIn = ez(S, ins, 26), pOut = ez(S, out, 26);
  const partF = btw(S, 'machine', 'apply', 0.78);
  const pa = fade(S, partF, 14);
  // f a b
  const a1 = S.at('apply', 50), a2 = S.at('apply', 110), a3 = S.at('apply', 190);
  const d1 = ez(S, a1, 26), d2 = ez(S, a2, 30), d3 = ez(S, a3, 26);
  return (
    <>
      <H color={TYP}>Functions as values</H>
      <In at="machine" x={0} y={0} from="fade">
        <Machine x={MX} y={MY} w={MW} h={MH} name="turn : Q -> Q" slot="domain A: a quilt" tray="range B: a quilt" partial={pa} />
      </In>
      {S.on('machine', 10) ? <Lab x={MX} y={MY + MH + 50} s={24} c={C.dim} o={fade(S, S.at('machine', 10))}>A -&gt; B: the functions from A to B</Lab> : null}
      {/* a quilt goes into the slot, a turned one into the tray */}
      {S.f >= ins - 10 && pIn < 1 ? <QuiltView x={lerp(MX + MW + 80, MX + MW * 0.72, pIn)} y={lerp(MY + 40, MY + MH * 0.15, pIn)} q={Q.b} s={lerp(90, 40, pIn)} o={fade(S, ins - 10, 10)} /> : null}
      {S.f >= out ? <QuiltView x={MX + MW / 2 - 40} y={lerp(MY + MH * 0.55, MY + MH * 0.755, pOut)} q={Q.tb} s={80} o={fade(S, out, 8)} /> : null}
      {S.f >= partF ? <Lab x={MX + MW + 50} y={MY + 300} s={24} c={C.red} o={pa}>partial: not defined for every element</Lab> : null}
      {S.f >= partF - 40 ? <Lab x={MX + MW + 50} y={MY + 250} s={24} c={C.green} o={fade(S, partF - 40)}>total: defined for every element</Lab> : null}
      {/* f a b = (f a) b */}
      {S.on('apply') ? (
        <>
          <Mono x={1130} y={270} s={40} o={fade(S, S.at('apply'))}>f a b</Mono>
          <Lab x={1130} y={330} s={24} c={C.dim} o={fade(S, S.at('apply', 10))}>f a  is the same as  f(a)</Lab>
          <Machine x={1130} y={400} w={240} h={340} name="f" slot="a" tray="" o={fade(S, S.at('apply', 20))} />
          {S.f >= a1 - 10 ? <Mono x={lerp(1430, 1300, d1)} y={lerp(380, 455, d1)} s={30} c={C.gold} o={1 - 0.8 * d1 * (S.f > a1 + 30 ? 1 : 0)}>a</Mono> : null}
          {S.f >= a2 ? <Machine x={lerp(1180, 1560, d2)} y={lerp(640, 560, d2)} w={190} h={260} name="f a" slot="b" tray="" o={fade(S, a2, 10)} /> : null}
          {S.f >= a3 - 10 ? <Mono x={lerp(1820, 1695, d3)} y={lerp(520, 607, d3)} s={30} c={C.gold} o={1 - 0.8 * d3 * (S.f > a3 + 30 ? 1 : 0)}>b</Mono> : null}
          {S.f >= a3 + 30 ? (
            <>
              <Mono x={1380} y={880} s={40} c={C.text} o={fade(S, a3 + 30)}>(f a) b</Mono>
              <Lab x={1380} y={940} s={24} c={C.dim} o={fade(S, a3 + 40)}>application groups from the left</Lab>
            </>
          ) : null}
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0501 Basic types, and new ones
const Tile: React.FC<{x: number; y: number; w?: number; h?: number; sym: string; name: string; vals: string; ops: string; c?: string; o?: number; lock?: number}> = ({x, y, w = 380, h = 300, sym, name, vals, ops, c = VAL, o = 1, lock = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${c}`, background: rgba(c, 0.1), padding: '16px 20px'}}>
    <div style={{position: 'absolute', right: 16, top: 14, fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.dim, textAlign: 'right', lineHeight: 1.3, whiteSpace: 'pre'}}>{ops}</div>
    <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim}}>{name}</div>
    <div style={{fontFamily: MONO, fontSize: 70, fontWeight: 700, color: c, marginTop: 18}}>{sym}</div>
    <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 600, color: C.text, marginTop: 14}}>{vals}</div>
    {lock > 0 ? (
      <div style={{position: 'absolute', right: 16, bottom: 14, display: 'flex', alignItems: 'center', gap: 8, opacity: lock}}>
        <svg width={30} height={34} viewBox="0 0 30 34"><rect x={3} y={14} width={24} height={18} rx={3} fill={C.gold} /><path d="M8,14 V9 a7,7 0 0 1 14,0 V14" fill="none" stroke={C.gold} strokeWidth={3.5} /></svg>
        <span style={{fontFamily: FONT, fontSize: 22, fontWeight: 800, color: C.gold}}>atomic</span>
      </div>
    ) : null}
  </div>
);
const DIRS: ['ne', 'se', 'sw', 'nw'] = ['ne', 'se', 'sw', 'nw'];
const DirSquare: React.FC<{x: number; y: number; d: string; s?: number; p?: number}> = ({x, y, d, s = 70, p = 1}) => {
  const cx = d.includes('e') ? s - 6 : 6, cy = d.startsWith('n') ? 6 : s - 6;
  return (
    <svg width={s} height={s} style={{position: 'absolute', left: x, top: y, overflow: 'visible'}}>
      <rect x={0} y={0} width={s} height={s} fill={FABRIC} stroke={SEAM} strokeWidth={2.5} />
      <circle cx={lerp(s / 2, cx, p)} cy={lerp(-30, cy, p)} r={8} fill={DOT} opacity={p} />
    </svg>
  );
};
export const S0501: React.FC = () => {
  const S = useS();
  const lockF = btw(S, 'tiles', 'dir', 0.72);
  const TY = 260, TW = 395, GAP = 25, TX = 100;
  const tiles = [
    {sym: 'bool', name: 'boolean', vals: 'true, false', ops: '=  <>', c: VAL},
    {sym: 'int', name: 'integer', vals: '… -1, 0, 1, 2 …', ops: '= <> < +\n* div mod', c: C.teal},
    {sym: 'real', name: 'real', vals: '0.0 … 3.14 …', ops: '= <> < +\n* /', c: C.amber},
    {sym: 'string', name: 'string', vals: '"foo"', ops: '=  <>', c: C.green},
  ];
  return (
    <>
      <H color={TYP}>Basic types, and new ones</H>
      {tiles.map((t, i) => (
        <Tile key={i} x={TX + i * (TW + GAP)} y={TY} w={TW} h={290} sym={t.sym} name={t.name} vals={t.vals} ops={t.ops} c={t.c} o={fade(S, S.at('tiles', 8 + i * 14))} lock={i === 3 ? fade(S, lockF, 14) : 0} />
      ))}
      {S.f >= lockF ? <Lab x={TX + 3 * (TW + GAP)} y={TY + 300} s={22} c={C.gold} o={fade(S, lockF + 6)} w={TW}>no picking a character straight out</Lab> : null}
      {S.on('dir') ? (
        <>
          <Mono x={TX} y={660} s={36} o={fade(S, S.at('dir'))}>datatype direction = ne | se | sw | nw;</Mono>
          {DIRS.map((d, i) => {
            const f0 = S.at('dir', 40 + i * 14), p = ez(S, f0, 20);
            const x = TX + 120 + i * 300;
            return S.f >= f0 ? (
              <div key={d} style={{position: 'absolute', left: x, top: 770, width: 230, height: 200, transform: `scale(${0.3 + 0.7 * p})`, opacity: p, transformOrigin: '50% 50%', boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.1)}}>
                <div style={{position: 'absolute', left: 18, top: 12, fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.violet}}>{d}</div>
                <DirSquare x={125} y={85} d={d} s={80} p={ez(S, f0 + 14, 16)} />
              </div>
            ) : null;
          })}
          {S.on('dir', 120) ? <Lab x={TX} y={720} s={26} c={C.violet} o={fade(S, S.at('dir', 120))}>value constructors: values of type direction, made out of nothing</Lab> : null}
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0502 Type constructors and names
export const S0502: React.FC = () => {
  const S = useS();
  const rows = [
    {t: 'list', c: 'list', n: 'postfix', e: 'string list'},
    {t: 'product', c: '*', n: 'infix', e: 'int*int'},
    {t: 'function', c: '->', n: 'infix', e: 'int -> bool'},
  ];
  const TX = 120, TY = 270;
  // the grouped type
  const TXT = 'int list -> (string*string) list';
  const s = 44, cw = charW(s), GX = 220, GY = 640;
  const p1 = ez(S, S.at('group', 30), 20), p2 = ez(S, S.at('group', 80), 20), p3 = ez(S, S.at('group', 130), 24);
  const bracket = (a: number, b: number, depth: number, p: number, c: string, label?: string) => {
    const x1 = GX + a * cw, x2 = GX + b * cw, y = GY + s * 1.3 + depth * 64;
    const xm = lerp(x1, x2, 0.5);
    return (
      <g opacity={p}>
        <path d={`M${x1},${y - 14} L${x1},${y} L${lerp(x1, x2, p)},${y}`} fill="none" stroke={c} strokeWidth={4} />
        {p > 0.98 ? <line x1={x2} y1={y - 14} x2={x2} y2={y} stroke={c} strokeWidth={4} /> : null}
        {label && p > 0.9 ? <text x={xm} y={y + 30} textAnchor="middle" fill={c} fontFamily={FONT} fontWeight={700} fontSize={24}>{label}</text> : null}
      </g>
    );
  };
  const tagP = ez(S, S.at('name', 30), 22);
  return (
    <>
      <H color={TYP}>Type constructors and names</H>
      {/* the table */}
      <In at="table" x={TX} y={TY} w={1000}>
        <div style={{display: 'flex', fontFamily: FONT, fontSize: 22, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: C.dim}}>
          <div style={{width: 220}}>type</div><div style={{width: 250}}>constructor</div><div style={{width: 200}}>notation</div><div>example</div>
        </div>
      </In>
      {rows.map((r, i) => (
        <In key={i} at="table" d={20 + i * 26} x={TX} y={TY + 44 + i * 58} w={1000}>
          <div style={{display: 'flex', alignItems: 'baseline', fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text}}>
            <div style={{width: 220}}>{r.t}</div>
            <div style={{width: 250, fontFamily: MONO, color: C.gold}}>{r.c}</div>
            <div style={{width: 200, color: C.dim}}>{r.n}</div>
            <div style={{fontFamily: MONO}}>{r.e}</div>
          </div>
        </In>
      ))}
      <In at="table" d={110} x={TX + 1100} y={TY + 50} w={560}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <svg width={40} height={170}><path d="M20,10 L20,160" stroke={C.dim} strokeWidth={3} /><polygon points="10,145 30,145 20,165" fill={C.dim} /></svg>
          <T s={26} w={700} c={C.dim}>decreasing precedence:<br /><span style={{fontFamily: MONO, color: C.gold}}>list</span> binds tightest</T>
        </div>
      </In>
      {/* bracketing in three passes */}
      {S.on('group') ? (
        <>
          <Mono x={GX} y={GY} s={s} o={fade(S, S.at('group'))}>{TXT}</Mono>
          <Svg>
            {bracket(0, 8, 0, p1, C.gold)}
            {bracket(12, 32, 0, p1, C.gold)}
            {bracket(13, 26, 1, p2, C.teal, 'a pair of strings')}
            {bracket(0, 8, 2, p3, C.violet, 'domain: int list')}
            {bracket(12, 32, 2, p3, C.violet, 'range: (string*string) list')}
          </Svg>
          {p1 > 0 ? <Lab x={GX} y={GY - 50} s={24} c={C.gold} o={p1}>1 · list</Lab> : null}
          {p2 > 0 ? <Lab x={GX + 160} y={GY - 50} s={24} c={C.teal} o={p2}>2 · *</Lab> : null}
          {p3 > 0 ? <Lab x={GX + 290} y={GY - 50} s={24} c={C.violet} o={p3}>3 · -&gt; splits it</Lab> : null}
        </>
      ) : null}
      {/* a name tag */}
      {S.on('name') ? (
        <>
          <Mono x={1240} y={890} s={34} o={fade(S, S.at('name'))}>type intpair = int*int;</Mono>
          <div style={{position: 'absolute', left: 1630, top: lerp(780, 820, tagP), opacity: tagP, transform: `rotate(${lerp(-14, -6, tagP)}deg)`}}>
            <svg width={60} height={60} style={{position: 'absolute', left: 30, top: 30}}><path d="M0,40 Q20,10 46,0" fill="none" stroke={SEAM} strokeWidth={2.5} /></svg>
            <div style={{padding: '6px 16px', borderRadius: 8, background: SEAM, color: '#2a2418', fontFamily: MONO, fontSize: 28, fontWeight: 700}}>intpair</div>
          </div>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0503 Quilts as data
export const S0503: React.FC = () => {
  const S = useS();
  const big = Q.big; // 4 rows × 2
  const s = 96;
  const pF = (f: number) => btw(S, 'peel', 'grid', f);
  const rowsP = ez(S, pF(0.3), 26), sqP = ez(S, pF(0.55), 26), pairP = ez(S, pF(0.8), 26);
  const X0 = 150, Y0 = 270;
  const rowGap = 24 * rowsP, colGap = 24 * sqP; // pitch 120 both ways once apart, so the dot grid lines up
  const gridOn = S.on('grid');
  const gp = ez(S, S.at('grid'), 30);
  const exOn = S.on('examples');
  const shrink = ez(S, S.at('examples'), 24);
  const PX = 560; // pairs grid left
  const decls = [
    {t: 'type quilt = row list;', f: pF(0.3)},
    {t: 'type row = square list;', f: pF(0.55)},
    {t: 'type square = texture*direction;', f: pF(0.8)},
    {t: 'datatype texture = arcs | bands;', f: pF(0.86)},
  ];
  const W = 2 * s + colGap, Hh = 4 * s + 3 * rowGap;
  return (
    <>
      <H color={TYP}>Quilts as data</H>
      {/* the dot grid, its own layer, behind the quilt: one dot per square */}
      {gridOn ? (
        // dots sit at the effect box's centre + k·gridSize: centre the box on square (row 1, col 0), then clip to the quilt
        // the effect multiplies its source by the dot mask, so the source is painted only over the quilt
        <div style={{position: 'absolute', left: 0, top: 0, opacity: gp * (1 - 0.6 * shrink)}}>
          <Fx x={X0 + s / 2 - 200} y={Y0 + s + 24 + s / 2 - 300} w={400} h={600} effects={[dotGrid({dotSize: 40, gridSize: s + 24})]}>
            <div style={{position: 'absolute', left: 138, top: 118, width: 2 * s + 24 + 28, height: 480, background: rgba(C.blue, 0.9)}} />
          </Fx>
        </div>
      ) : null}
      {/* the quilt coming apart: rows, then squares */}
      <div style={{position: 'absolute', left: 0, top: 0, opacity: fade(S, S.at('peel'), 14) * (gridOn ? 1 - 0.45 * gp : 1) * (1 - 0.7 * shrink)}}>
        {big.map((row, i) => row.map((sq, j) => (
          <Piece key={i + '_' + j} x={X0 + j * (s + colGap)} y={Y0 + i * (s + rowGap)} s={s} sq={sq} />
        )))}
      </div>
      {/* rows bracket labels */}
      {rowsP > 0 ? big.map((_, i) => <Lab key={i} x={X0 - 92} y={Y0 + i * (s + rowGap) + s / 2 - 14} s={22} c={C.gold} o={rowsP * (1 - 0.6 * shrink)}>row {i + 1}</Lab>) : null}
      {/* the pairs */}
      {pairP > 0 ? big.map((row, i) => (
        <div key={i} style={{position: 'absolute', left: PX, top: Y0 + i * (s + 24) + s / 2 - 22, opacity: pairP * (1 - 0.6 * shrink), fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, whiteSpace: 'pre'}}>
          {'['}{row.map((sq, j) => <span key={j}><span style={{color: sq[0] === 'arcs' ? ARCS : BANDS}}>({sq[0]},{sq[1]})</span>{j < row.length - 1 ? ', ' : ''}</span>)}{']'}{i < 3 ? ',' : ']'}
        </div>
      )) : null}
      {pairP > 0 ? (
        <>
          <Mono x={PX - 26} y={Y0 + s / 2 - 22} s={30} o={pairP * (1 - 0.6 * shrink)}>[</Mono>
        </>
      ) : null}
      {gridOn ? <Lab x={PX} y={Y0 + 4 * (s + 24) - 6} s={26} c={C.blue} o={gp * (1 - shrink)}>a picture becomes a grid of values</Lab> : null}
      {/* declarations */}
      {decls.map((d, i) => S.f >= d.f ? <Mono key={i} x={1180} y={290 + i * 56} s={28} c={i === 3 ? C.violet : C.text} o={fade(S, d.f + 4)}>{d.t}</Mono> : null)}
      {/* the source's examples */}
      {exOn ? (
        <>
          {[{q: Q.a, x: 160}, {q: Q.sab, x: 470}, {q: Q.fig89, x: 900}].map((e, i) => {
            const f0 = S.at('examples', 20 + i * 40);
            return S.f >= f0 ? (
              <div key={i}>
                <QuiltView x={e.x} y={770} q={e.q} s={i === 2 ? 70 : 80} o={fade(S, f0)} />
                <Mono x={e.x - 20} y={i === 2 ? 924 : 864} s={i === 2 ? 26 : 28} c={C.gold} o={fade(S, f0 + 8)}>{mlText(e.q)}</Mono>
              </div>
            ) : null;
          })}
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0601 Name, parameter, rule
export const S0601: React.FC = () => {
  const S = useS();
  const s = 52, cw = charW(s);
  const DECL = 'fun successor n = n + 1;';
  const DX = 220, DY = 300;
  const u = [
    {a: 4, b: 13, c: C.gold, l: 'name', f: btw(S, 'parts', 'parens', 0.42)},
    {a: 14, b: 15, c: C.teal, l: 'parameter', f: btw(S, 'parts', 'parens', 0.52)},
    {a: 18, b: 23, c: C.violet, l: 'rule', f: btw(S, 'parts', 'parens', 0.64)},
  ];
  const AP = 'successor(2+3)';
  const AX = 220, AY = 560;
  const lift = interpolate(S.f, [S.at('parens', 20), S.at('parens', 44), S.at('parens', 70), S.at('parens', 94)], [0, 1, 1, 0], CL);
  const wrapP = ez(S, S.at('parens', 70), 24);
  return (
    <>
      <H color={C.blue}>Name, parameter, rule</H>
      <Mono x={DX} y={DY} s={s} o={fade(S, S.at('parts', 6))}>{DECL}</Mono>
      <Svg>
        {u.map((x, i) => {
          const p = ez(S, x.f, 16);
          const x1 = DX + x.a * cw, x2 = DX + x.b * cw;
          return S.f >= x.f ? (
            <g key={i}>
              <line x1={x1} y1={DY + s * 1.32} x2={lerp(x1, x2, p)} y2={DY + s * 1.32} stroke={x.c} strokeWidth={6} strokeLinecap="round" />
              <text x={(x1 + x2) / 2} y={DY + s * 1.32 + 40} textAnchor="middle" fill={x.c} fontFamily={FONT} fontWeight={800} fontSize={26} opacity={p}>{x.l}</text>
            </g>
          ) : null;
        })}
      </Svg>
      {/* successor(2+3): the parentheses belong to the actual parameter */}
      {S.on('parens') ? (
        <>
          <div style={{position: 'absolute', left: AX, top: AY, fontFamily: MONO, fontSize: s, fontWeight: 700, color: C.text, whiteSpace: 'pre', opacity: fade(S, S.at('parens'))}}>
            <span>successor</span>
            <span style={{display: 'inline-block', transform: `translateY(${-lift * 46}px)`, color: wrapP > 0 ? C.amber : C.text}}>(</span>
            <span style={{color: wrapP > 0 ? C.amber : C.text}}>2+3</span>
            <span style={{display: 'inline-block', transform: `translateY(${-lift * 46}px)`, color: wrapP > 0 ? C.amber : C.text}}>)</span>
          </div>
          {wrapP > 0 ? (
            <>
              <div style={{position: 'absolute', left: AX + 9 * cw - 8, top: AY - 8, width: 5 * cw + 16, height: s * 1.4, borderRadius: 14, border: `3px solid ${C.amber}`, opacity: wrapP}} />
              <Lab x={AX + 9 * cw} y={AY + s * 1.5 + 6} s={26} c={C.amber} o={wrapP}>actual parameter: (2+3)</Lab>
              <Lab x={DX + 14 * cw - 30} y={DY - 50} s={26} c={C.teal} o={wrapP}>formal parameter: n</Lab>
              <Lab x={AX + 15 * cw + 30} y={AY + 14} s={26} c={C.dim} o={fade(S, S.at('parens', 100))}>the parentheses belong to it,<br />not to the application</Lab>
            </>
          ) : null}
        </>
      ) : null}
      {S.on('abs') ? (
        <>
          <Listing x={220} y={790} w={1000} s={32} o={fade(S, S.at('abs'))} code={'fun abs(n) = if n > 0 then n else 0 - n'} />
          <Lab x={1260} y={800} s={24} c={C.green} o={fade(S, S.at('abs', 30))}>n &gt; 0: n</Lab>
          <Lab x={1260} y={840} s={24} c={C.amber} o={fade(S, S.at('abs', 44))}>otherwise: 0 - n</Lab>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0602 Recursion
/** Fibonacci squares: sizes 1,1,2,3,5,8,13 placed right, up, left, down, right, up (units). */
const FIBSQ = [
  {v: 1, x: 0, y: 0, s: 1}, {v: 1, x: 1, y: 0, s: 1}, {v: 2, x: 0, y: -2, s: 2}, {v: 3, x: -3, y: -2, s: 3},
  {v: 5, x: -3, y: 1, s: 5}, {v: 8, x: 2, y: -2, s: 8}, {v: 13, x: -3, y: -15, s: 13},
];
export const S0602: React.FC = () => {
  const S = useS();
  // len ["hello","world"]
  const t0 = S.at('tally');
  const snip1 = ez(S, t0 + 10, 26), snip2 = ez(S, t0 + 70, 26), zero = ez(S, t0 + 130, 20);
  const LX = 150, LY = 520;
  const chip = (t: string, i: number, p: number) => (
    <div key={t} style={{position: 'absolute', left: lerp(LX + 100 + i * 190, 150 + i * 220, p), top: lerp(LY - 76, 700, p), padding: '10px 18px', borderRadius: 12, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.12), fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, opacity: 1 - 0.55 * p}}>"{t}"</div>
  );
  const U = 26; // px per unit
  const OX = 1290 + 3 * U, OY = 280 + 15 * U; // origin so the spiral box (x −3..10, y −15..6) sits at (1290, 280)
  const fibF = (k: number) => S.at('fib', 30 + k * 22);
  return (
    <>
      <H color={C.blue}>Recursion</H>
      <Listing x={120} y={260} w={980} s={26} o={fade(S, S.at('rec', 4))} code={`fun len(x) = if null(x) then 0\n             else 1 + len(tl(x))\nfun fib(n) = if n = 0 orelse n = 1 then 1\n             else fib(n-1) + fib(n-2)`} hl={[{at: 'rec', a: 1, b: 2, c: C.gold, until: 'fib'}, {at: 'fib', a: 3, b: 4, c: C.teal}]} />
      {S.on('tally') ? (
        <>
          <Mono x={LX} y={LY - 70} s={30} c={C.dim} o={fade(S, t0)}>len [</Mono>
          {chip('hello', 0, snip1)}
          {chip('world', 1, snip2)}
          <Mono x={LX + 520} y={LY - 70} s={30} c={C.dim} o={fade(S, t0)}>]</Mono>
          <Mono x={150} y={840} s={40} c={C.text} o={fade(S, t0 + 20)}>{'= ' + (snip1 > 0.9 ? '1 + ' : '') + (snip2 > 0.9 ? '1 + ' : '') + (zero > 0.9 ? '0' : '…')}</Mono>
          {zero > 0.9 ? <Mono x={150} y={900} s={40} c={C.green} o={fade(S, t0 + 160)}>= 2</Mono> : null}
          {snip2 > 0.9 ? <Lab x={LX + 200} y={LY - 66} s={28} c={C.dim} o={zero}>empty → 0</Lab> : null}
        </>
      ) : null}
      {/* Fibonacci squares spiral */}
      {S.on('fib') ? FIBSQ.map((q, k) => {
        const f0 = fibF(k);
        if (S.f < f0) return null;
        const p = ez(S, f0, 16);
        return (
          <div key={k} style={{position: 'absolute', left: OX + q.x * U, top: OY + q.y * U, width: q.s * U, height: q.s * U, boxSizing: 'border-box', border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.06 + 0.03 * k), opacity: p, transform: `scale(${0.6 + 0.4 * p})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: Math.max(22, Math.min(60, q.s * U * 0.4)), fontWeight: 700, color: C.text}}>{q.s >= 2 ? q.v : ''}</div>
        );
      }) : null}
      {S.on('fib') ? (
        <div style={{position: 'absolute', left: 1180, top: 856, display: 'flex', gap: 14}}>
          {[1, 1, 2, 3, 5, 8, 13].map((v, k) => (
            <div key={k} style={{opacity: fade(S, fibF(k)), textAlign: 'center'}}>
              <div style={{fontFamily: MONO, fontSize: 22, color: C.dim}}>fib({k})</div>
              <div style={{fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.teal}}>{v}</div>
            </div>
          ))}
        </div>
      ) : null}
    </>
  );
};
