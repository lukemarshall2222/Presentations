// Scenes for section 9: The troubles, gone
import React from 'react';
import {C, H, Svg, Arrow, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {Tm, Cap, Badge, Trouble, KindCard, ShapeG, txt, lerp, useShake, tw, chx, CW, ix, Kind} from '../motifs';

// ---------------------------------------------------------------- F35 No self-application
export const F35: React.FC = () => {
  const S = useS();
  const s = 60, TX = 900, TY = 300;
  const T = 'Γ ⊢ MM : τ';
  const m1 = TX + chx(4, s), m2 = TX + chx(5, s);
  const b1 = S.on('8.1s') ? S.sp('8.1s') : 0, b2 = S.on('11.7s') ? S.sp('11.7s') : 0;
  const lift = S.on('15.8s') ? S.ease('15.8s', 16) : 0;
  const slide = S.on('16.8s') ? S.ease('16.8s', 20) : 0;
  const red = S.on('18.0s') ? Math.min(1, S.lin('18.0s', 8)) : 0;
  const PX = 900, PY = 640;
  const col = red > 0 ? C.red : C.lilac;
  return (
    <>
      <H color={C.red}>No self-application</H>
      <Trouble at="0.4s" strikes={['19.2s']} />
      {S.on('5.4s') ? <Tm t={T} s={s} x={TX} y={TY} show={S.lin('5.4s', 20) * 10 + 0.5} w={700} /> : null}
      <Cap x={TX} y={TY - 50} at="5.4s" s={28} c={C.dim}>suppose</Cap>
      {b1 > 0 && lift < 1 ? <Badge t="σ → τ" s={36} x={m1 - 40} y={TY + 130} anchor="c" o={Math.min(1, b1 * 1.5) * (1 - lift)} /> : null}
      {b2 > 0 && lift < 1 ? <Badge t="σ" s={36} x={m2 + 90} y={TY + 130} anchor="c" o={Math.min(1, b2 * 1.5) * (1 - lift)} /> : null}
      {b1 > 0 ? <Svg><line x1={m1} y1={TY + 76} x2={m1 - 30} y2={TY + 104} stroke={rgba(C.lilac, 0.6 * (1 - lift))} strokeWidth={3} /><line x1={m2} y1={TY + 76} x2={m2 + 70} y2={TY + 104} stroke={rgba(C.lilac, 0.6 * (1 - lift) * (b2 > 0 ? 1 : 0))} strokeWidth={3} /></Svg> : null}
      <Cap x={TX + 520} y={TY + 110} at="8.1s" s={26} c={C.dim}>Generation</Cap>
      {/* tracing paper: one outline slid over the other */}
      {lift > 0 ? (
        <div style={{opacity: lift}}>
          <div style={{position: 'absolute', left: PX - 60, top: PY - 90, width: 760, height: 220, borderRadius: 8, background: rgba('#ffffff', 0.06), border: `2px solid ${rgba('#ffffff', 0.18)}`}} />
          <div style={{position: 'absolute', left: PX, top: PY - 40, width: 300, height: 80, borderRadius: 40, border: `4px solid ${col}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tm t="σ → τ" s={40} c={col} /></div>
          <div style={{position: 'absolute', left: lerp(PX + 420, PX, slide), top: PY - 40, width: 140, height: 80, borderRadius: 40, border: `4px dashed ${col}`, background: rgba(col, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tm t="σ" s={40} c={col} /></div>
          {slide > 0.9 ? <div style={{position: 'absolute', left: PX + 150, top: PY + 60, ...txt(26, 600, col)}}>always more left over</div> : null}
        </div>
      ) : null}
      <Cap x={PX - 60} y={PY - 140} at="15.8s" s={28} c={C.text}>Uniqueness of Types: the same type</Cap>
      <Cap x={PX - 60} y={PY + 160} at="18.0s" s={40} c={C.red} wt={800}>σ → τ ≡ σ: impossible</Cap>
      <Cap x={100} y={520} at="19.2s" s={30} c={C.text} wt={700}>no term can be applied to itself</Cap>
      <Illus x={1600} y={960} at="15.8s" />
    </>
  );
};

// ---------------------------------------------------------------- F36 Normal forms, guaranteed
export const F36: React.FC = () => {
  const S = useS();
  const O = 'Ω = (λx. xx)(λx. xx)';
  const s = 48, OX = 700, OY = 560;
  const chain = S.on('5.2s') ? S.lin('5.2s', 24) : 0;
  const pr = S.on('9.2s') ? S.ease('9.2s', 12) : 0;
  const feed = S.on('10.0s') ? S.lin('10.0s', 20) : 0;
  const curl = S.on('10.0s') ? S.ease('10.0s', 24, 16) : 0;
  const glow = S.on('10.8s') ? Math.min(1, S.lin('10.8s', 8)) : 0;
  const crack = S.on('12.4s') && S.f - S.at('12.4s') < 24 ? (Math.floor((S.f - S.at('12.4s')) / 4) % 2 ? 0.4 : 1) : 0;
  const xi = [ix(O, 'xx'), ix(O, 'xx', 1)];
  const bx = OX + chx(ix(O, 'λx') + 1, s);
  return (
    <>
      <H color={C.red}>Normal forms, guaranteed</H>
      <Trouble strikes={[-20, '13.5s']} />
      {S.on('5.2s') ? (
        <div style={{position: 'absolute', left: 650, top: 270, display: 'flex', alignItems: 'center', gap: 16, opacity: S.lin('5.2s', 8)}}>
          {['(λx : α. (λy : α → β. yx)z)v', '→β', '(λy : α → β. yv)z', '→β', 'zv'].map((t, i) => (
            <div key={i} style={{opacity: chain * 5 > i ? 1 : 0, padding: i === 4 ? '2px 14px' : undefined, borderRadius: 10, border: i === 4 ? `3px solid ${C.green}` : undefined}}><Tm t={t} s={27} c={i === 4 ? C.green : undefined} /></div>
          ))}
        </div>
      ) : null}
      <Cap x={700} y={340} at="5.6s" s={26} c={C.green}>every typed computation ends</Cap>
      {S.on('7.1s') ? (
        <div style={{opacity: S.lin('7.1s', 10)}}>
          <Tm t={O} s={s} x={OX} y={OY} hl={glow > 0 ? [[xi[0], xi[0] + 2, C.red], [xi[1], xi[1] + 2, C.red]] : []} />
          <div style={{position: 'absolute', left: OX + tw(O, s) + 40, top: OY + 4, display: 'flex', alignItems: 'center', gap: 12}}>
            <span style={txt(26, 600, C.dim)}>steps</span>
            <span style={{...txt(40, 800, C.red, true), padding: '0 14px', borderRadius: 10, border: `2.5px solid ${C.red}`, background: rgba(C.red, 0.12)}}>61</span>
          </div>
          {crack > 0 ? <Svg>{xi.map(i => <polyline key={i} points={`${OX + chx(i, s) - 10},${OY - 6} ${OX + chx(i, s) + 14},${OY + 22} ${OX + chx(i, s) - 4},${OY + 36} ${OX + chx(i + 1, s) + 4},${OY + 62}`} fill="none" stroke={C.red} strokeWidth={4} opacity={crack} />)}</Svg> : null}
        </div>
      ) : null}
      {/* a label printer at the binder: it feeds out blank */}
      {pr > 0 ? (
        <div style={{opacity: pr * (1 - (S.on('12.0s') ? S.lin('12.0s', 10) : 0))}}>
          <Tm t=": ___" s={36} x={bx + 20} y={OY - 70} c={C.lilac} />
          <div style={{position: 'absolute', left: bx - 40 + (1 - pr) * 300, top: OY - 170, width: 150, height: 80, borderRadius: 12, background: C.panel2, border: `3px solid ${C.slate}`}}>
            <div style={{position: 'absolute', left: 20, bottom: -4, width: 110, height: 6, background: C.bg}} />
            <div style={{position: 'absolute', left: 10, top: 8, ...txt(22, 700, C.slate)}}>printer</div>
          </div>
          {feed > 0 ? <div style={{position: 'absolute', left: bx - 15 + curl * 40, top: OY - 92 + curl * 120, width: 100, height: 40 + feed * 40, background: '#e9e6dc', borderRadius: 4, transformOrigin: 'top', transform: `rotate(${curl * 50}deg)`, opacity: 1 - curl * 0.6}} /> : null}
        </div>
      ) : null}
      <Cap x={OX} y={OY + 90} at="10.0s" s={28} c={C.dim}>it can't even be written with types</Cap>
      <Cap x={OX} y={OY + 140} at="12.4s" s={28} c={C.red} wt={700}>contains xx</Cap>
      <Illus x={1600} y={960} at="9.2s" />
    </>
  );
};

// ---------------------------------------------------------------- F37 Not every function has a fixed point
export const F37: React.FC = () => {
  const S = useS();
  const FX = 900, MX = 1420, Y = 470, NX = 1160, NY = 760;
  const ms = S.on('12.5s') ? S.sp('12.5s') : 0, fs = S.on('14.6s') ? S.sp('14.6s') : 0;
  const tDown = S.on('20.6s') ? S.ease('20.6s', 20) : 0;
  const sDown = S.on('23.1s') ? S.ease('23.1s', 20) : 0;
  const bump = S.on('24.1s') ? S.sp('24.1s', 0, {damping: 7}) : 0;
  const red = S.on('24.1s');
  const carry = S.on('29.8s') ? S.ease('29.8s', 18) : 0;
  const tb = {x: lerp(FX + 40, NX - 70 - bump * 60, tDown), y: lerp(Y - 50, NY - 50, tDown)};
  const sb = {x: lerp(MX + 30, NX + 60 + bump * 60, sDown), y: lerp(Y - 50, NY - 50, sDown)};
  return (
    <>
      <H color={C.red}>Not every function has a fixed point</H>
      <Trouble strikes={[-20, -20, '25.5s']} />
      {S.on('4.5s') ? <Tm t="F : σ → τ" s={40} x={700} y={260} o={S.lin('4.5s', 10)} /> : null}
      {S.on('7.5s') ? (
        <div style={{position: 'absolute', left: 1020, top: 256, display: 'flex', alignItems: 'center', gap: 16, opacity: S.lin('7.5s', 10)}}>
          <Tm t="σ ≢ τ" s={40} ty />
          <svg width={110} height={50}><ShapeG k="circle" x={25} y={25} r={18} fill={rgba(C.lilac, 0.4)} /><ShapeG k="tri" x={80} y={25} r={20} fill={rgba(C.lilac, 0.4)} /></svg>
        </div>
      ) : null}
      {S.on('8.5s') ? <Tm t="FM =β M" s={40} x={1380} y={260} o={S.lin('8.5s', 10)} hl={[[3, 5, C.amber]]} /> : null}
      <Cap x={1380} y={320} at="8.5s" s={26} c={C.dim}>suppose</Cap>
      {/* M : σ, FM : τ, both reduce to N */}
      {S.on('types') ? <>
        <Tm t="FM" s={52} x={FX} y={Y} anchor="c" o={S.lin('types', 10)} w={700} />
        <Tm t="M" s={52} x={MX} y={Y} anchor="c" o={S.lin('types', 10)} w={700} />
      </> : null}
      {S.on('16.8s') ? (
        <Svg>
          <Arrow x1={FX + 20} y1={Y + 80} x2={NX - 30} y2={NY - 10} at="16.8s" color={C.dim} w={4} />
          <Arrow x1={MX - 20} y1={Y + 80} x2={NX + 30} y2={NY - 10} at="16.8s" color={C.dim} w={4} />
        </Svg>
      ) : null}
      <Cap x={FX - 160} y={Y + 160} at="16.8s" s={26} c={C.dim}>Church–Rosser</Cap>
      {S.on('18.3s') ? <Tm t="N" s={56} x={NX} y={NY} anchor="c" o={S.lin('18.3s', 10)} w={700} /> : null}
      {fs > 0 ? <Badge t="τ" plug s={34} x={tb.x} y={tb.y} c={red ? C.red : undefined} o={Math.min(1, fs * 1.5)} /> : null}
      {ms > 0 ? <Badge t="σ" plug s={34} x={sb.x} y={sb.y} c={red ? C.red : undefined} o={Math.min(1, ms * 1.5)} /> : null}
      <Cap x={NX + 230} y={NY - 40} at="20.6s" s={26} c={C.dim}>Subject Reduction</Cap>
      <Cap x={NX - 140} y={NY + 90} at="24.1s" s={36} c={C.red} wt={800}>contradiction</Cap>
      {/* everything good carries over, now typed */}
      {carry > 0 ? (
        <div style={{opacity: carry, transform: `translateY(${(1 - carry) * 60}px)`}}>
          {(['var', 'app', 'abs'] as Kind[]).map((k, i) => (
            <div key={k} style={{position: 'absolute', left: 100 + i * 180, top: 600}}>
              <KindCard k={k} x={0} y={0} w={160} h={110} s={0.65} />
              <Badge t="σ" s={22} x={110} y={0} />
            </div>
          ))}
          <div style={{position: 'absolute', left: 100, top: 760, display: 'flex', alignItems: 'center', gap: 12}}>
            <Tm t="(λx : σ. M)N →β M[x := N]" s={26} />
            <Badge t="ρ" s={22} />
          </div>
        </div>
      ) : null}
      <Cap x={100} y={820} at="29.8s" s={28} c={C.text}>and everything good carries over</Cap>
      <Illus x={1600} y={960} at="20.6s" />
    </>
  );
};
void useShake; void CW;
