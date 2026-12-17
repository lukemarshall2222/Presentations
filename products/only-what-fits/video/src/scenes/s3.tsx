// Scenes for section 3: Who writes the types? Church vs Curry
import React from 'react';
import {C, H, Svg, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {Tm, Cap, Badge, DTag, Rail, tagW, Wire, txt, lerp, useFade, tw, chx, ix, CW, badgeW, Lab} from '../motifs';

// ---------------------------------------------------------------- F10 Who writes the types?
export const F10: React.FC = () => {
  const S = useS();
  const sten = S.on('2.2s') ? S.ease('2.2s', 14) : 0;
  const lift = S.on('5.0s') ? S.ease('5.0s', 14) : 0;
  const right = S.on('7.5s') ? S.lin('7.5s', 12) : 0;
  const tag = S.on('9.0s') ? S.sp('9.0s', 0, {damping: 8}) : 0;
  const q = S.on('10.9s') ? S.lin('10.9s', 14) : 0;
  const blink = S.on('12.0s') ? (Math.floor((S.f - S.at('12.0s')) / 5) % 2 === 1 && S.f - S.at('12.0s') < 10 ? 0.3 : 1) : 1;
  const s = 64, LX = 220, RX = 1180, Y = 470;
  const painted = lift > 0;
  return (
    <>
      <H color={C.lilac}>Who writes the types?</H>
      <Svg><line x1={960} y1={250} x2={960} y2={960} stroke={C.line} strokeWidth={3} /></Svg>
      <Lab x={LX} y={300} c={C.blue} s={28}>Church-style (explicit)</Lab>
      <Lab x={RX} y={300} c={C.slate} s={28} o={0.5 + 0.5 * right}>Curry-style (implicit)</Lab>
      {/* left: a spray stencil paints the type at the binder */}
      <Tm t={painted ? 'λx : σ. M' : 'λx. M'} s={s} x={LX} y={Y} w={700} show={painted ? 3 + lift * 6 + 0.5 : undefined} key={painted ? 'p' : 'u'} />
      {painted ? null : null}
      {sten > 0 && lift < 1 ? (
        <div style={{position: 'absolute', left: LX + 2 * CW * s - 10, top: Y - 150 + sten * 120 - lift * 160, width: 230, height: 110, borderRadius: 12, border: `4px solid ${C.lilac}`, background: rgba(C.lilac, 0.18), opacity: 1 - lift,
          display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{...txt(48, 700, rgba(C.lilac, 0.9), true), letterSpacing: 6, border: `2px dashed ${C.lilac}`, padding: '0 14px', borderRadius: 6}}>: σ</div>
        </div>
      ) : null}
      {S.on('6.2s') ? <Svg><Wire x1={LX + chx(1, s)} y1={Y - 4} x2={LX + chx(8, s)} y2={Y - 4} p={S.ease('6.2s', 14)} c={C.blue} bend={-70} /></Svg> : null}
      <Cap x={LX} y={Y + 110} at="6.2s" s={28} c={C.dim}>the type, where x is introduced</Cap>
      {/* right: a blank tag hangs from the binder */}
      <div style={{opacity: 0.45 + 0.55 * right}}>
        <Tm t="λx. M" s={s} x={RX} y={Y} w={700} />
      </div>
      {tag > 0 ? (
        <div style={{position: 'absolute', left: RX + chx(1, s) - 4, top: Y + s * 1.15, transformOrigin: '4px 0', transform: `rotate(${(1 - tag) * 30}deg)`}}>
          <div style={{width: 3, height: 50, background: C.slate, marginLeft: 3}} />
          <div style={{width: 150, height: 86, marginLeft: -50, borderRadius: 12, border: `3px solid ${C.slate}`, background: rgba(C.slate, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 1}}>
            <span style={{...txt(56, 800, C.amber, true), opacity: q * blink}}>{'?'}</span>
          </div>
        </div>
      ) : null}
      <Cap x={RX + 200} y={Y + 190} at="9.0s" s={28} c={C.dim}>no types written</Cap>
      <Cap x={RX + 200} y={Y + 240} at="12.0s" s={30} c={C.amber} wt={700}>find some that fit</Cap>
      <Illus x={100} y={960} at="2.2s" />
    </>
  );
};

// ---------------------------------------------------------------- F11 Curry-style: solving for types
const JK = ['A', 'B', 'C', 'D', 'E', 'F'];
export const F11: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const T = '(λzu. z)(yx)';
  const s = 60, TX = 110, TY = 280;
  // the patch panel
  const PX = 1080, PY = 300, JW = 110;
  const jx = (i: number) => PX + 50 + i * JW;
  const jOn: Record<string, string> = {A: '6.6s', B: '6.6s', C: '9.8s', D: '9.8s', E: '15.9s', F: '15.4s'};
  const cord1 = S.on('13.4s') ? S.ease('13.4s', 16) : 0;
  const cord2 = S.on('19.6s') ? S.ease('19.6s', 16) : 0;
  const scheme = S.on('21.7s') ? S.ease('21.7s', 16) : 0;
  const listO = 1 - scheme;
  const same = (j: string) => (j === 'D' && cord1 > 0.9) || (j === 'F' && cord2 > 0.9) || (j === 'A' && cord1 > 0.9);
  const gone = (j: string) => scheme > 0 && (j === 'B' || j === 'D' || j === 'F');
  const dial = S.on('23.1s') ? S.lin('23.1s', 10) : 0;
  const LS: {t: string; at: string}[] = [
    {t: 'λzu. z : A → B', at: '6.6s'},
    {t: 'B ≡ C → D', at: '9.8s'},
    {t: 'z : A   and   z : D', at: '12.3s'},
    {t: 'y : E → F,   x : E', at: '15.4s'},
    {t: 'yx : A   and   yx : F', at: '19.6s'},
  ];
  const fills = [
    {t: 'x : β,  y : β → α,  z : α,  u : δ', r: 'δ → α', at: '23.1s'},
    {t: 'x : α → α,  y : (α → α) → β,  z : β,  u : γ', r: 'γ → β', at: '26.5s'},
    {t: 'x : α,  y : α → α → β,  z : α → β,  u : α → α', r: '(α → α) → α → β', at: '27.2s'},
  ];
  return (
    <>
      <H color={C.slate}>Curry-style: solving for types</H>
      <Tm t={T} s={s} x={TX} y={TY} w={700} />
      {/* blank badges over each variable */}
      {[2, 3, 6, 9, 10].map(i => (
        <div key={i} style={{position: 'absolute', left: TX + chx(i, s) - 18, top: TY - 34, width: 36, height: 26, borderRadius: 13, border: `2px dashed ${rgba(C.lilac, 0.7)}`, opacity: 1 - scheme}} />
      ))}
      {/* the constraint lines */}
      <div style={{opacity: listO}}>
        {LS.map((l, i) => S.on(l.at) ? (
          <Tm key={i} t={l.t} s={38} x={TX} y={TY + 120 + i * 70} o={S.lin(l.at, 10)} />
        ) : null)}
        <Cap x={TX + 560} y={TY + 266} at="13.4s" s={34} c={C.lilac} mono wt={700}>A ≡ D</Cap>
        <Cap x={TX + 560} y={TY + 406} at="19.6s" s={34} c={C.lilac} mono wt={700}>A ≡ F</Cap>
      </div>
      {/* the panel: one jack per letter; each equation is a patch cord */}
      <div style={{position: 'absolute', left: PX, top: PY - 70, width: 720, height: 220, borderRadius: 16, background: C.panel, border: `2px solid ${C.line}`}} />
      <Lab x={PX + 20} y={PY - 60} s={22}>patch panel</Lab>
      {JK.map((j, i) => {
        const on = S.on(jOn[j]) ? S.lin(jOn[j], 10) : 0;
        const col = same(j) ? C.amber : C.lilac;
        const dl = dial > 0 && (j === 'A' || j === 'C' || j === 'E');
        return (
          <div key={j} style={{position: 'absolute', left: jx(i) - 32, top: PY - 20, width: 64, opacity: gone(j) ? 1 - scheme * 0.8 : 1}}>
            <div style={{width: 64, height: 64, borderRadius: dl ? 32 : 14, border: `4px solid ${on ? col : C.line}`, background: on ? rgba(col, 0.25) : C.bg, boxShadow: on ? `0 0 16px ${rgba(col, 0.6 * on)}` : undefined, position: 'relative'}}>
              {dl ? <div style={{position: 'absolute', left: 28, top: 4, width: 4, height: 24, background: C.text, transformOrigin: '2px 24px', transform: `rotate(${(S.f - S.at('23.1s')) * 6}deg)`}} /> : null}
            </div>
            <div style={{textAlign: 'center', marginTop: 6, ...txt(32, 700, on ? col : C.dim, true), fontStyle: 'italic'}}>{j}</div>
          </div>
        );
      })}
      <Svg>
        {cord1 > 0 ? <Wire x1={jx(0)} y1={PY + 44} x2={jx(3)} y2={PY + 44} p={cord1} c={C.amber} bend={70} w={6} /> : null}
        {cord2 > 0 ? <Wire x1={jx(0)} y1={PY + 44} x2={jx(5)} y2={PY + 44} p={cord2} c={C.amber} bend={110} w={6} /> : null}
      </Svg>
      <Illus x={PX + 560} y={PY - 60} at={0} />
      {/* the scheme, then three fillings */}
      {scheme > 0 ? (
        <div style={{opacity: scheme}}>
          <Lab x={TX} y={TY + 110} s={24}>the general scheme</Lab>
          <Tm t="x : E, y : E → A, z : A, u : C" s={38} x={TX} y={TY + 150} />
          <Tm t="(λzu. z)(yx) : C → A" s={38} x={TX} y={TY + 210} />
        </div>
      ) : null}
      {fills.map((fl, i) => S.on(fl.at) ? (
        <div key={i} style={{position: 'absolute', left: TX, top: 640 + i * 96, opacity: S.lin(fl.at, 8), transform: `translateX(${(1 - S.sp(fl.at)) * -40}px)`, display: 'flex', alignItems: 'center', gap: 20}}>
          <Tm t={fl.t} s={32} />
          <span style={txt(32, 700, C.dim, true)}>⇒</span>
          <Badge t={fl.r} s={30} />
        </div>
      ) : null)}
      <Cap x={1240} y={940} at="27.2s" s={30} c={C.text}>many different types</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F12 Church-style: contexts and judgements
export const F12: React.FC = () => {
  const S = useS();
  const T = '(λz : β. λu : γ. z)(yx)';
  const s = 42, TX = 760, Y = 500;
  const carry = S.on('2.5s') ? S.lin('2.5s', 10) : 0;
  const free = S.on('5.0s') ? S.lin('5.0s', 10) : 0;
  const shelf = S.on('7.8s') ? S.ease('7.8s', 18) : 0;
  const land = S.on('9.3s') ? S.ease('9.3s', 16) : 0;
  const tog = S.on('11.2s') ? S.ease('11.2s', 16) : 0;
  const border = S.on('12.4s') ? S.ease('12.4s', 16) : 0;
  const settle = S.on('22.6s') ? S.ease('22.6s', 18) : 0;
  const tags = [{t: 'x : α → α', x: 130}, {t: 'y : (α → α) → β', x: 130 + tagW('x : α → α') + 20}];
  const tY = Y - 4;
  const ix1 = ix(T, 'yx') + 1, iy = ix(T, 'yx');
  const xX = TX + chx(ix1, s), yX = TX + chx(iy, s);
  const BX = TX + tw(T, s) + 30;
  const dy = -settle * 120;
  return (
    <>
      <H color={C.slate}>Church-style: contexts and judgements</H>
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${dy}px)`}}>
        <Tm t={T} s={s} x={TX} y={Y} w={600} hl={carry > 0 ? [[6, 7, C.lilac], [14, 15, C.lilac]] : []} ul={carry > 0 ? [[6, 7, C.lilac], [14, 15, C.lilac]] : []}
          style={{}} />
        {free > 0 ? <>
          <Tm t="y" s={s} x={TX + iy * CW * s} y={Y} c={C.text} w={800} />
          <Tm t="x" s={s} x={TX + ix1 * CW * s} y={Y} c={C.text} w={800} />
        </> : null}
        {/* the shelf */}
        {shelf > 0 ? (
          <div style={{position: 'absolute', inset: 0, transform: `translateX(${(1 - shelf) * -500}px)`, opacity: shelf}}>
            <Rail x={120} y={Y + 76} w={530} />
            {tags.map(t => <DTag key={t.t} t={t.t} x={t.x} y={tY} />)}
          </div>
        ) : null}
        {free > 0 ? (
          <Svg>
            {/* wires dangle, then land on their tags */}
            <Wire x1={xX} y1={Y + 54} x2={lerp(xX - 30, tags[0].x + tagW(tags[0].t) / 2, land)} y2={lerp(Y + 170, tY + 48, land)} p={free} c={C.paper} bend={land * 120 + 30} dot={land >= 1} />
            <Wire x1={yX} y1={Y + 54} x2={lerp(yX - 30, tags[1].x + tagW(tags[1].t) / 2, land)} y2={lerp(Y + 170, tY + 48, land)} p={free} c={C.paper} bend={land * 90 + 30} dot={land >= 1} />
          </Svg>
        ) : null}
        {/* the waybill: ⊢ and the type join, and the border closes */}
        {tog > 0 ? <>
          <Tm t="⊢" s={s + 8} x={lerp(700, 690, tog)} y={Y - 4} o={tog} w={700} />
          <Tm t=":" s={s} x={BX - 6} y={Y} c={C.lilac} o={tog} />
          <Badge t="γ → β" s={34} x={BX + 30 + (1 - tog) * 80} y={Y + 26} o={tog} />
        </> : null}
        {border > 0 ? (
          <Svg>
            <rect x={100} y={Y - 50} width={BX + 260 - 100} height={170} rx={18} fill="none" stroke={C.slate} strokeWidth={4} strokeDasharray={`${2 * (BX + 160 + 170)} 4000`} strokeDashoffset={2 * (BX + 160 + 170) * (1 - border)} />
          </Svg>
        ) : null}
        <Cap x={130} y={Y + 140} at="13.8s" s={28} c={C.slate} wt={700}>in this context</Cap>
        <Cap x={TX + 140} y={Y + 140} at="15.0s" s={28} c={C.paper} wt={700}>this term</Cap>
        <Cap x={BX + 30} y={Y + 140} at="15.9s" s={28} c={C.lilac} wt={700}>has this type</Cap>
        <Lab x={110} y={Y - 92} s={24} c={C.slate} o={border}>judgement</Lab>
        {S.on('20.1s') ? <div style={{position: 'absolute', left: BX - 160, top: Y - 92, padding: '4px 14px', borderRadius: '10px 10px 0 0', background: rgba(C.blue, 0.2), border: `2px solid ${C.blue}`, ...txt(24, 700, C.blue), opacity: S.lin('20.1s', 10)}}>Church-style from here on</div> : null}
      </div>
      <Cap x={130} y={250} at="2.5s" s={28} c={C.dim} out="4.88s" w={1600}>the bound variables carry their types at their λ's</Cap>
    </>
  );
};
void fadeNoop;
function fadeNoop() { return [badgeW, useFade] as unknown; }
