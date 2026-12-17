// Scenes for section 1: Simple types in ninety seconds
import React from 'react';
import {C, H, Svg, Arrow, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {Tx, Cap, Pan, Wire, Shelf, Rule, Grid, lerp, txt, useFade, CW, tw, cxOf} from '../motifs';

// ---------------------------------------------------------------- F03: terms, types, judgements
export const F03: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const lift = S.on('12.24s') ? S.ease('12.24s', 16) : 0;
  const ctx = S.on('15.12s') ? S.ease('15.12s', 20) : 0;
  const mLit = S.on('16.16s') ? S.lin('16.16s', 10) : 0;
  const aLit = S.on('17.12s') ? S.lin('17.12s', 10) : 0;
  const rise = S.on('21.28s') ? S.ease('21.28s', 18) : 0;
  const JX = 1040, JY = 560, JS = 80;
  const jt = 'Γ ⊢ M : A';
  return (
    <>
      <H color={C.blue}>Terms, types, judgements</H>
      {/* types */}
      <Cap x={100} y={436} at="4s" s={30} c={C.dim} wt={700}>types</Cap>
      <Tx x={260} y={420} t="nat" s={56} c={C.lilac} w={600} o={fade('4s')} />
      <Tx x={500} y={420} t="α" s={56} c={C.lilac} w={600} o={fade('4.56s')} />
      <Tx x={500 + 4 * CW * 56} y={420} t="β" s={56} c={C.lilac} w={600} o={fade('4.56s')} />
      <Tx x={500 + 2 * CW * 56} y={420} t="→" s={56} c={C.lilac} w={600} o={fade('5.84s')} />
      {/* terms */}
      <Cap x={100} y={596} at="7.52s" s={30} c={C.dim} wt={700}>terms</Cap>
      <Tx x={260} y={580} t="x" s={56} c={C.paper} o={fade('7.52s')} />
      <Tx x={380} y={580} t="M N" s={56} c={C.amber} o={fade('8.64s')} />
      {S.on('9.36s') ? <>
        <Tx x={620} y={580} t="λx" s={56} c={C.blue} o={fade('9.36s')} />
        <Tx x={620 + 2 * CW * 56} y={580 - 22 * lift} t=" : A" s={56} c={lift > 0.5 ? C.lilac : C.blue} o={fade('9.36s')} glow={lift > 0 && lift < 1 ? rgba(C.lilac, 0.8) : undefined} />
        <Tx x={620 + 6 * CW * 56} y={580} t=". M" s={56} c={C.paper} o={fade('9.36s')} />
      </> : null}
      <Cap x={260} y={680} at="12.24s" s={30} c={C.dim}>every function says the type of its input</Cap>
      {/* ∗ above the types */}
      {S.on('19.6s') ? <Tx x={447} y={240 + (1 - S.ease('19.6s', 14)) * -50} t="∗" s={84} c={C.rose} w={700} o={S.lin('19.6s', 8)} center /> : null}
      <Svg>
        {rise > 0 ? <>
          <line x1={260 + 1.5 * CW * 56} y1={420} x2={260 + 1.5 * CW * 56 + (447 - 260 - 1.5 * CW * 56) * rise} y2={420 - (420 - 345) * rise} stroke={rgba(C.rose, 0.8)} strokeWidth={3} />
          <line x1={500 + 2.5 * CW * 56} y1={420} x2={500 + 2.5 * CW * 56 + (447 - 500 - 2.5 * CW * 56) * rise} y2={420 - (420 - 345) * rise} stroke={rgba(C.rose, 0.8)} strokeWidth={3} />
        </> : null}
      </Svg>
      <Tx x={260} y={800} t="nat : {r|∗}" s={56} c={C.lilac} w={600} o={fade('22.64s')} />
      <Cap x={260} y={884} at="25.76s" s={34} c={C.text}>nat is a type</Cap>
      {/* the judgement, read as a ruling */}
      {S.on('judge') ? <>
        <Pan x={JX - 50} y={JY - 150} w={640} h={290} c={rgba(C.paper, 0.25)} o={S.lin('judge', 12)} />
        <Cap x={JX - 10} y={JY - 130} at="judge" s={32} c={C.dim} it>in the matter of Γ: M has type A</Cap>
        <Tx x={JX} y={JY} t="Γ" s={JS} c={C.slate} o={S.lin('judge', 12)} />
        <Tx x={JX + CW * JS} y={JY} t=" ⊢ " s={JS} c={C.paper} o={S.lin('judge', 12)} />
        <Tx x={JX + 4 * CW * JS} y={JY} t="M" s={JS} c={C.paper} o={S.lin('judge', 12)} glow={mLit > 0 ? rgba(C.paper, mLit) : undefined} w={mLit > 0.5 ? 700 : 500} />
        <Tx x={JX + 5 * CW * JS} y={JY} t=" : A" s={JS} c={aLit > 0 ? C.lilac : C.paper} o={S.lin('judge', 12)} glow={aLit > 0 ? rgba(C.lilac, aLit) : undefined} />
      </> : null}
      <Illus x={JX + tw(jt, JS) - 200} y={JY + 100} t="one way to read it" at="judge" d={8} />
      {ctx > 0 && ctx < 1 ? <Tx x={lerp(JX, 1008, ctx)} y={lerp(JY, 782, ctx)} t="Γ" s={lerp(JS, 40, ctx)} c={C.slate} /> : null}
      <Shelf x={1000} y={780} w={820} s={36} o={ctx} label="Γ" items={[{t: 'x : {v|nat}'}, {t: 'f : {v|nat → nat}'}]} />
      <Illus x={1000} y={890} t="for example" at="15.12s" d={10} />
    </>
  );
};

// ---------------------------------------------------------------- F04: three rules, and flags
export const F04: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const back = S.on('flags') ? S.ease('flags', 20) : 0;
  const cardsO = 1 - 0.62 * back;
  const s = 30;
  // (appl) instance
  const IX = 700, IY = 520, IS = 34;
  const f1 = 'f : {v|nat → nat}';
  const fed = S.on('9.92s') ? S.ease('9.92s', 18) : 0;
  const gives = S.on('10.88s') ? S.ease('10.88s', 14) : 0;
  const natX = IX + 4 * CW * IS;
  // (abst) instance
  const AX = 1300 + 120, AY = 640, AS = 34;
  const then = S.on('17.36s') ? S.ease('17.36s', 22) : 0;
  const cw = CW * AS;
  return (
    <>
      <H color={C.blue}>Three rules, and flags</H>
      <div style={{position: 'absolute', inset: 0, opacity: cardsO}}>
        {/* (var) */}
        <Rule x={100} y={250} w={540} h={220} name="(var)" s={s} prem={[]} concl={{t: 'Γ ⊢ x : A'}} side="when x : A is in Γ" sideBelow o={fade('2.4s')} c={C.paper} nameC={C.paper} />
        <Shelf x={120} y={520} w={500} s={30} o={fade('2.4s', undefined, 14)} items={[{t: 'x : {v|nat}', lit: S.on('5.32s') ? 1 : 0}]} />
        {S.on('5.32s') ? <Tx x={lerp(174 + 4 * CW * 30, 220 + 4 * CW * 34, S.ease('5.32s', 18))} y={lerp(526, 650, S.ease('5.32s', 18))} t="nat" s={lerp(30, 34, S.ease('5.32s', 18))} c={C.lilac} w={700} /> : null}
        <Tx x={220} y={650} t="x :" s={34} c={C.paper} o={fade('5.32s')} />
        <Illus x={120} y={720} t="for example" at="5.32s" />
        {/* (appl) */}
        <Rule x={680} y={250} w={560} h={220} name="(appl)" s={s} gap={40} prem={[{t: 'Γ ⊢ M : A → B'}, {t: 'Γ ⊢ N : A'}]} concl={{t: 'Γ ⊢ M N : B'}} o={fade('appl')} c={C.amber} />
        {S.on('9.92s') ? <>
          <Tx x={IX} y={IY} t={f1} s={IS} c={C.paper} o={fade('9.92s')} />
          <Tx x={lerp(IX + 300, IX, fed)} y={IY + 56} t="3 : " s={IS} c={C.paper} o={fade('9.92s')} />
          <Tx x={lerp(IX + 300 + 4 * CW * IS, natX, fed)} y={IY + 56} t="nat" s={IS} c={C.lilac} o={fade('9.92s')} />
          {gives > 0 ? <>
            <div style={{position: 'absolute', left: natX - 6, top: IY + 22, width: (6 * CW * IS + 10) * gives, height: 4, background: C.red, borderRadius: 2}} />
            <div style={{position: 'absolute', left: natX - 6, top: IY + 78, width: (3 * CW * IS + 10) * gives, height: 4, background: C.red, borderRadius: 2}} />
            <div style={{position: 'absolute', left: IX - 10, top: IY + 118, width: 330 * gives, height: 3, background: C.paper}} />
            <Tx x={IX} y={IY + 124 + (1 - gives) * -20} t="f 3 : {v|nat}" s={IS} c={C.paper} o={gives} />
          </> : null}
          <Illus x={IX + 380} y={IY + 130} t="for example" at="9.92s" />
        </> : null}
        {/* (abst) */}
        <Rule x={1280} y={250} w={540} h={220} name="(abst)" s={s} gap={36} prem={[{t: 'Γ, x : A ⊢ M : B'}]} concl={{t: 'Γ ⊢ {b|λx : A.} M : A → B'}} o={fade('abst')} c={C.blue} />
        {S.on('15.36s') ? <>
          {/* the flag over M : B, folding into λx : A. and A → */}
          <div style={{position: 'absolute', left: AX + 8 * cw - 8, top: AY - 86, opacity: S.lin('15.36s', 10) * (1 - then), transform: `translateY(${then * 40}px)`}}>
            <div style={{position: 'absolute', left: 0, top: 0, padding: '2px 12px', borderRadius: 6, border: `2px solid ${C.slate}`, background: rgba(C.slate, 0.14), whiteSpace: 'nowrap'}}><Tx x={0} y={0} t="x : A" s={30} c={C.paper} style={{position: 'relative'}} /></div>
            <div style={{position: 'absolute', left: 6, top: 44, width: 4, height: 50, background: C.slate, borderRadius: 2}} />
          </div>
          <Tx x={AX + 8 * cw} y={AY} t="M" s={AS} c={C.paper} o={fade('15.36s')} />
          <Tx x={AX + 9 * cw} y={AY} t=" : " s={AS} c={C.paper} o={fade('15.36s')} />
          <Tx x={AX + lerp(12, 16, then) * cw} y={AY} t="B" s={AS} c={C.lilac} o={fade('15.36s')} />
          {then > 0 ? <>
            <Tx x={lerp(AX + 8 * cw, AX, then)} y={lerp(AY - 76, AY, then)} t="{b|λx : A.}" s={AS} o={then} />
            <Tx x={lerp(AX + 8 * cw, AX + 12 * cw, then)} y={lerp(AY - 76, AY, then)} t="{v|A →}" s={AS} o={then} />
          </> : null}
          {S.on('18.08s') ? <div style={{position: 'absolute', left: AX - 12, top: AY - 8, width: 17 * cw + 24, height: AS * 1.3 + 16, borderRadius: 10, border: `2.5px solid ${rgba(C.blue, S.lin('18.08s', 10))}`}} /> : null}
        </> : null}
      </div>
      {/* flags */}
      {S.on('22.88s') ? (() => {
        const FX = 640, FY = 770, lh = 52;
        const pole = S.on('26.32s') ? S.ease('26.32s', 20) : 0;
        const lines = ['x : {v|nat}', 'f x : {v|nat}', 'f (f x) : {v|nat}'];
        const tick = (i: number) => S.on('27.68s', i * 5) ? S.lin('27.68s', 8, i * 5) : 0;
        return (
          <>
            <div style={{position: 'absolute', left: FX, top: FY - 64, padding: '4px 14px', borderRadius: 6, border: `2px solid ${C.slate}`, background: rgba(C.slate, 0.16), opacity: S.lin('22.88s', 10)}}>
              <Tx x={0} y={0} t="x : {v|nat}" s={30} c={C.paper} style={{position: 'relative'}} />
            </div>
            <div style={{position: 'absolute', left: FX + 4, top: FY - 10, width: 4, height: (3 * lh) * pole, background: C.slate, borderRadius: 2}} />
            {lines.map((t, i) => (
              <React.Fragment key={i}>
                <Tx x={FX + 40} y={FY + i * lh} t={t} s={30} c={C.paper} o={S.lin('22.88s', 10, 6 + i * 3)} />
                <div style={{position: 'absolute', left: FX + 400, top: FY + i * lh + 8, opacity: tick(i), ...txt(30, 800, C.slate)}}>✓</div>
              </React.Fragment>
            ))}
            <Tx x={FX} y={FY + 3 * lh + 6} t="{b|λx : nat.} f (f x) : {v|nat → nat}" s={30} c={C.paper} o={S.lin('22.88s', 10, 15)} />
            <div style={{position: 'absolute', left: FX + 760, top: FY + 3 * lh + 10, opacity: S.on('27.68s', 15) ? S.lin('27.68s', 8, 15) : 0, ...txt(26, 600, C.dim)}}>past the pole's foot: x is not declared</div>
            <Illus x={FX + 520} y={FY - 56} t="for example" at="22.88s" />
          </>
        );
      })() : null}
    </>
  );
};

// ---------------------------------------------------------------- F05: computing, and a fixed output type
export const F05: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const TX = 160, TY = 330, TS = 60;
  const t = '({b|λx : nat.} f (f x))';
  const cw = CW * TS;
  const feed = S.on('2.56s') ? S.ease('2.56s', 16) : 0;
  const flow = S.on('4.56s') ? S.ease('4.56s', 26) : 0;
  const red = S.on('5.76s') ? S.ease('5.76s', 16) : 0;
  const cyc = ['0', '1', '7', '42'];
  const ci = S.on('13.2s') ? Math.min(3, Math.floor((S.f - S.at('13.2s')) / 9)) : -1;
  const heavy = S.on('9.6s') ? S.lin('9.6s', 10) : 0;
  const flick = S.on('19.68s') ? Math.sin(Math.PI * S.lin('19.68s', 14)) : 0;
  const coralOut = S.on('17.28s') ? S.lin('17.28s', 10) : 0;
  // binder x at col 2, bound x at col 16
  const bx = TX + 2.5 * cw, ux = TX + 16.5 * cw;
  return (
    <>
      <H color={C.blue}>Computing, and a fixed output type</H>
      <Shelf x={1180} y={250} w={640} s={32} items={[{t: 'f : {v|nat → nat}'}]} />
      <Illus x={1180} y={350} t="for example" />
      <Tx x={TX} y={TY} t={t} s={TS} o={1 - red} />
      <Tx x={lerp(TX + 22 * cw, TX + 20 * cw, feed)} y={lerp(TY + 110, TY, feed)} t="3" s={TS} c={C.paper} w={700} o={(S.on('2.56s') ? 1 : 0.0) * (1 - red)} />
      <Svg>
        <Wire x1={bx} y1={TY + 6} x2={ux} y2={TY + 6} h={70} c={C.blue} p={flow > 0 ? Math.min(1, flow * 2) : 0} o={1 - red} tok="3" tp={flow > 0.4 ? (flow - 0.4) / 0.6 : 0} ts={30} />
      </Svg>
      {red > 0 ? <>
        <Tx x={TX} y={TY} t="{a|→β}  f (f 3)" s={TS} o={red} />
      </> : null}
      {/* nat → nat, input slot and output slot */}
      {S.on('fixed') ? (() => {
        const Y = 600, o = S.lin('fixed', 12);
        return (
          <>
            <div style={{position: 'absolute', left: 160, top: Y, width: 260, height: 140, borderRadius: 16, border: `3px dashed ${rgba(C.lilac, 0.7)}`, opacity: o}} />
            <Tx x={290} y={Y + 32} t="nat" s={56} c={C.lilac} center o={o * (ci >= 0 ? 0 : 1)} />
            {ci >= 0 ? <Tx x={290} y={Y + 32} t={cyc[ci]} s={56} c={C.paper} w={700} center /> : null}
            <Tx x={470} y={Y + 32} t="→" s={56} c={C.lilac} o={o} />
            <div style={{position: 'absolute', left: 560, top: Y, width: 260, height: 140, borderRadius: 16, border: coralOut > 0 ? `4px dashed ${rgba(C.coral, coralOut)}` : `${3 + 3 * heavy}px solid ${C.lilac}`, opacity: o, boxShadow: heavy > 0 ? `0 0 ${20 * heavy}px ${rgba(C.lilac, 0.4)}` : undefined}} />
            <Tx x={690} y={Y + 32} t="nat" s={56} c={C.lilac} center o={o} w={heavy > 0.5 ? 800 : 500} />
            <div style={{position: 'absolute', left: 160, top: Y - 44, opacity: o, ...txt(28, 700, C.dim)}}>input{ci >= 0 ? <span style={{color: C.lilac}}> : nat</span> : null}</div>
            <div style={{position: 'absolute', left: 560, top: Y - 44, opacity: o, ...txt(28, 700, C.dim)}}>output</div>
            {ci >= 0 ? <><div style={{position: 'absolute', left: 160, top: Y + 170, opacity: 1, ...txt(30, 600, C.dim)}}>whatever goes in, a nat comes out</div><Illus x={160} y={Y + 220} t="for example" /></> : null}
          </>
        );
      })() : null}
      <Grid x={1060} y={520} cw={300} ch={170} tl={1} o={fade('grid')} flick={flick} s={28} />
      <Cap x={1230} y={940} at="19.68s" s={30} c={C.coral}>this is the part that changes</Cap>
    </>
  );
};
