// Scenes for section 2: Problem 2, a renaming that needs a detour
import React from 'react';
import {C, FONT, MONO, rgba, useS, Ring} from '../kit';
import {Illus} from '../fx';
import {Tm, QCard, Strip, RuleMini, Ans, Plain, Note, Step, Verdict, txt, cw, gx, useP, useFade, mo, lerp} from '../motifs';

// ---------------------------------------------------------------- F05 Q: a renaming with a clash
export const F05: React.FC = () => {
  const S = useS();
  const P = useP();
  const fade = useFade();
  const s = 60, LX = 90, RX = 760, TY = 250;
  const L = 'λx. x(λz. y)', R = 'λz. z(λz. y)';
  const lift = P('4.88s', 8) * (1 - P('4.88s', 10, 32));
  const slide = P('4.88s', 22, 8);
  const fit = fade('5.9s', '6.7s', 8);
  const skel = S.on('4.88s') ? 1 - P('6.7s', 10) : 0;
  return (
    <>
      <QCard k={2} h={480}>
        <div style={{position: 'absolute', left: 40, top: 84, ...txt(34, 600, C.text)}}>Using the renaming rule, show that these two terms are α-equivalent.</div>
        <div style={{opacity: fade('2.00s')}}>
          <Tm x={LX} y={TY} s={s} t={L} wires lift={6} />
          <div style={{position: 'absolute', left: 560, top: TY, ...txt(s, 600, C.amber, true), lineHeight: `${s * 1.3}px`}}>=α</div>
          <Tm x={RX} y={TY} s={s} t={R} wires lift={6} />
        </div>
        {skel > 0 ? <Tm x={LX + (RX - LX) * slide} y={TY - 60 * lift} s={s} t={L} wires glyphs={false} lift={6} o={skel} /> : null}
        <Note x={RX} y={TY + 100} at="5.9s" out="6.7s" c={C.text} s={30}>same shape, different names</Note>
        {S.on('7.04s') ? <div style={{position: 'absolute', left: LX + 6 * cw(s) - 6, top: TY + 2, width: 3 * cw(s) + 12, height: s * 1.26, borderRadius: 10, border: `3px solid ${C.amber}`, opacity: S.lin('7.04s', 8), boxShadow: `0 0 18px ${rgba(C.amber, 0.4)}`}} /> : null}
        <Note x={LX} y={TY + 110} at="7.04s" c={C.amber} s={32}>z is already a binder inside</Note>
      </QCard>
      <Ring x={1760} y={160} />
    </>
  );
};

// ---------------------------------------------------------------- F06 W: go around the clash
const TWD = 110, THT = 96;
const NameTile: React.FC<{x: number; y: number; t: string; t2?: string; q?: number; c?: string; o?: number}> = ({x, y, t, t2, q = 0, c = C.text, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: TWD, height: THT, borderRadius: 14, background: `linear-gradient(180deg, #3b4150, #2c313c)`, border: `2.5px solid ${rgba(C.slate, 0.8)}`, boxShadow: '0 8px 18px rgba(0,0,0,0.5)', opacity: o, overflow: 'hidden'}}>
    <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(56, 700, c, true), opacity: 1 - q, transform: `translateY(${-q * 30}px)`}}>{t}</div>
    {t2 ? <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(56, 700, c, true), opacity: q, transform: `translateY(${(1 - q) * 30}px)`}}>{t2}</div> : null}
  </div>
);

export const F06: React.FC = () => {
  const S = useS();
  const P = useP();
  const fade = useFade();
  const TX = 440, TY = 236; // tray
  const OX = TX + 30, IX = TX + 250, SX = TX + 560, ty = TY + 44;
  // x tile: bump on "allowed:"
  const bump = S.on('1.76s') ? (S.f < S.at('2.72s') ? S.ease('1.76s', S.at('2.72s') - S.at('1.76s')) : 1 - S.ease('2.72s', 16, 4)) : 0;
  const xX = OX + (IX - TWD - 6 - OX) * bump;
  // swaps
  const sw1 = P('11.20s', 16), sw2 = P('22.88s', 16);
  const zX = lerp(lerp(IX, SX, sw1), IX, sw2), zY = ty - 60 * Math.sin(Math.PI * (sw1 < 1 ? sw1 : sw2));
  const uX = lerp(lerp(SX, IX, sw1), SX, sw2), uY = ty + 60 * Math.sin(Math.PI * (sw1 < 1 ? sw1 : sw2));
  const xq = P('20.16s', 12);
  const spare = P('7.36s', 14);
  // the current term
  const s = 50, CX = 1290, CY = 260;
  const inner = fade('15.60s', '17.2s', 10);
  const lx = 440, ly0 = 470, lg = 74;
  const lines = [
    {t: '1. λz. y  =α  λu. y', why: 'rename the inner binder; it binds nothing', at: '11.20s'},
    {t: '2. λx. x(λz. y)  =α  λx. x(λu. y)', why: 'renaming inside a subterm', at: 's2'},
    {t: '3. λx. x(λu. y)  =α  λz. z(λu. y)', why: 'now x → z is allowed', at: '20.16s'},
    {t: '4. λz. z(λu. y)  =α  λz. z(λz. y)', why: 'rename u back to z, inside', at: '22.88s'},
  ];
  const chain = P('24.76s', 14);
  return (
    <>
      <Strip k={2}>Show {mo('λx. x(λz. y)  =α  λz. z(λz. y)', C.text)}</Strip>
      <RuleMini glow={[{row: 1, at: '1.76s'}, {row: 1, at: 's1'}, {row: 1, at: 's2'}, {row: 1, at: 's3'}, {row: 1, at: 's4'}]} />
      {/* the sliding-tile tray */}
      <div style={{position: 'absolute', left: TX, top: TY, width: 440, height: 172, borderRadius: 18, background: '#2a2620', border: `2.5px solid #5a4c38`, boxShadow: 'inset 0 6px 16px rgba(0,0,0,0.5)'}} />
      {[OX, IX].map((x, k) => <div key={k} style={{position: 'absolute', left: x - 6, top: ty - 6, width: TWD + 12, height: THT + 12, borderRadius: 16, background: 'rgba(0,0,0,0.35)'}} />)}
      <div style={{position: 'absolute', left: OX - 45, top: TY + 172 + 6, width: TWD + 90, textAlign: 'center', whiteSpace: 'nowrap', ...txt(24, 600, C.dim)}}>outer binder</div>
      <div style={{position: 'absolute', left: IX - 45, top: TY + 172 + 6, width: TWD + 90, textAlign: 'center', whiteSpace: 'nowrap', ...txt(24, 600, C.dim)}}>inner binder</div>
      {spare > 0 ? (
        <>
          <div style={{position: 'absolute', left: SX - 30, top: TY, width: 170, height: 172, borderRadius: 18, background: '#2a2620', border: `2.5px dashed #5a4c38`, opacity: spare}} />
          <div style={{position: 'absolute', left: SX - 30, top: TY + 178, width: 170, textAlign: 'center', ...txt(24, 600, C.dim), opacity: spare}}>spare</div>
        </>
      ) : null}
      <NameTile x={xX} y={ty} t="x" t2="z" q={xq} c={C.teal} />
      <NameTile x={zX} y={zY} t="z" c={C.pink} />
      {spare > 0 ? <NameTile x={uX} y={uY} t="u" c={C.pink} o={spare} /> : null}
      <Illus x={TX} y={TY - 44} />
      <Verdict x={TX + 460} y={TY + 10} at="2.72s" out="s1" s={28}>z is a binder inside</Verdict>
      {/* the term, renamed in place */}
      <div style={{position: 'absolute', left: CX, top: CY - 50, ...txt(24, 700, C.dim), letterSpacing: 2, textTransform: 'uppercase'}}>the term</div>
      {inner > 0 ? <div style={{position: 'absolute', left: CX + 5 * cw(s) - 4, top: CY + 2, width: 7 * cw(s) + 8, height: s * 1.26, borderRadius: 10, border: `3px solid ${rgba(C.blue, inner)}`, background: rgba(C.blue, 0.1 * inner)}} /> : null}
      <Tm x={CX} y={CY} s={s} t="λx. x(λz. y)" wires lift={4} st={(i) => {
        if (i === 1 || i === 4) return {ch2: 'z', q: xq};
        if (i === 7) return sw2 > 0 ? {ch: 'u', ch2: 'z', q: sw2} : {ch2: 'u', q: sw1};
        return undefined;
      }} />
      <Note x={CX + 5.5 * cw(s)} y={CY + 76} at="12.48s" out="s2" s={24}>binds nothing</Note>
      {lines.map((l, k) => <Step key={k} x={lx} y={ly0 + k * lg} at={l.at} t={l.t} why={l.why} s={32} wx={680} />)}
      {chain > 0 ? (
        <>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
            <path d={`M${lx - 14} ${ly0 + lg + 8} h-14 V${ly0 + 3 * lg + 38} h14`} fill="none" stroke={C.green} strokeWidth={4} strokeDasharray={600} strokeDashoffset={600 * (1 - chain)} />
          </svg>
        </>
      ) : null}
      <Ans x={lx} y={ly0 + 4 * lg + 20} at="24.76s" s={36}>λx. x(λz. y)  =α  λz. z(λz. y)</Ans>
      <Plain>When a name is in the way, move it, do the rename, and move it back.</Plain>
    </>
  );
};
