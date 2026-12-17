// Scenes for section 2: Simple types
import React from 'react';
import {C, H, Svg, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {Tm, Cap, Badge, Adapter, adW, ShapeI, Crate, txt, lerp, useFade, useShake, tw, chx, CW, badgeW} from '../motifs';

// ---------------------------------------------------------------- F06 One arrow
export const F06: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const vars: {t: string; k: 'circle' | 'tri' | 'sq'; at: string}[] = [
    {t: 'α', k: 'circle', at: '2.6s'}, {t: 'β', k: 'tri', at: '3.0s'}, {t: 'γ', k: 'sq', at: '3.8s'},
  ];
  const join = S.on('11.4s') ? S.ease('11.4s', 16) : 0;
  const press = S.on('grammar') ? S.ease('grammar', 18) : 0;
  const pulse = S.on('22.7s') ? Math.sin(Math.min(1, S.lin('22.7s', 24)) * Math.PI) : 0;
  const pul = (base = 1) => base + 0.18 * pulse;
  // examples: a lone γ, an adapter β → γ, then adapters nesting into (γ → α) → (α → (β → γ))
  const nest = (k: number) => S.on('18.8s') ? S.ease('18.8s', 12, k * 8) : 0;
  const seatLast = S.on('19.8s') ? S.sp('19.8s', 0, {damping: 9}) : 0;
  const EY = 720;
  return (
    <>
      <H color={C.lilac}>One arrow</H>
      {/* type variables, each with its shape */}
      <div style={{position: 'absolute', inset: 0, opacity: 1 - 0.0 * press}}>
        {vars.map((v, i) => S.on(v.at) ? (
          <div key={v.t} style={{position: 'absolute', left: 130 + i * 140, top: 270 - (1 - S.sp(v.at)) * 120, opacity: S.lin(v.at, 6), display: 'flex', alignItems: 'center', gap: 10, transform: `scale(${pul()})`}}>
            <ShapeI k={v.k} s={44} fill={rgba(C.lilac, 0.3)} />
            <Tm t={v.t} s={64} ty w={700} />
          </div>
        ) : null)}
      </div>
      {/* the two cards press into one line on "grammar" */}
      <div style={{position: 'absolute', left: lerp(100, 300, press), top: lerp(390, 540, press), opacity: S.on('3.8s') ? S.lin('3.8s', 12) * (1 - press) : 0, width: 560, padding: '16px 22px', borderRadius: 16, border: `2.5px solid ${C.lilac}`, background: rgba(C.lilac, 0.08), ...txt(30, 600, C.text)}}>
        a type variable is a type
      </div>
      <div style={{position: 'absolute', left: lerp(1000, 820, press), top: lerp(390, 540, press), opacity: S.on('13.0s') ? S.lin('13.0s', 12) * (1 - press) : 0, width: 720, padding: '16px 22px', borderRadius: 16, border: `2.5px solid ${C.lilac}`, background: rgba(C.lilac, 0.08), ...txt(30, 600, C.text)}}>
        if <Tm t="σ" s={30} ty /> and <Tm t="τ" s={30} ty /> are types, so is <Tm t="σ → τ" s={30} ty />
      </div>
      {press > 0 ? <Tm t="T = V | T → T" s={60} x={960} y={540} anchor="c" ty o={press} w={700} /> : null}
      {/* an arrow type is an adapter: two plugs join into one */}
      {S.on('11.4s') ? (
        <>
          {join < 1 ? <>
            <Badge t="σ" s={40} x={lerp(860, 1080, join)} y={300} anchor="c" o={1 - join} />
            <Badge t="τ" s={40} x={lerp(1460, 1240, join)} y={300} anchor="c" o={1 - join} />
          </> : null}
          <Adapter t="σ → τ" s={48} x={1160} y={300} anchor="c" o={join} glow={0} style={{transform: `scale(${pul()})`}} />
        </>
      ) : null}
      <Cap x={1160} w={600} center y={360} at="13.0s" s={30} c={C.lilac}>takes a σ, gives a τ</Cap>
      {/* examples */}
      {S.on('16.1s') ? <div style={{position: 'absolute', left: 130, top: EY - 30, opacity: S.lin('16.1s', 10), display: 'flex', alignItems: 'center', gap: 10}}><ShapeI k="sq" s={44} fill={rgba(C.lilac, 0.3)} /><Tm t="γ" s={52} ty w={700} /></div> : null}
      {S.on('16.8s') ? <Adapter t="β → γ" s={38} x={300} y={EY} o={S.lin('16.8s', 10)} /> : null}
      {S.on('18.8s') ? (
        <div style={{position: 'absolute', left: 0, top: 0}}>
          <Adapter t="γ → α" s={32} x={lerp(700, 640, nest(0))} y={EY + lerp(-80, 0, nest(0))} o={nest(0)} />
          <Adapter t="α → (β → γ)" s={32} x={lerp(1300, 1080 + 40, nest(1))} y={EY + lerp(-80, 0, nest(1))} o={nest(1)} />
          <div style={{position: 'absolute', left: 620, top: EY + 46, width: 1180, height: 4, background: rgba(C.lilac, 0.5 * seatLast)}} />
          {seatLast > 0 ? <Tm t="(γ → α) → (α → (β → γ))" s={44} x={1210} y={EY + 70} anchor="c" ty o={seatLast} w={700} /> : null}
        </div>
      ) : null}
      <Cap x={130} y={EY + 70} at="18.8s" s={26} c={C.dim}>nested as deep as you like</Cap>
      {/* not these */}
      {S.on('26.1s') ? <StruckT t="=α" x={1300} y={880} at="26.1s" /> : null}
      {S.on('27.4s') ? <StruckT t="→β" x={1480} y={880} at="27.4s" /> : null}
      <Cap x={1650} y={890} at="27.4s" s={28} c={C.dim}>not these</Cap>
      <Cap x={130} y={880} at="22.7s" s={30} c={C.lilac} wt={700}>α, β, γ here are types</Cap>
      <Illus x={1600} y={240} at="11.4s" />
    </>
  );
};
const StruckT: React.FC<{t: string; x: number; y: number; at: string}> = ({t, x, y, at}) => {
  const S = useS();
  const st = S.on(at) ? S.ease(at, 10, 10) : 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: S.lin(at, 8)}}>
      <Tm t={t} s={64} base={C.dim} c={C.dim} />
      <div style={{position: 'absolute', left: -8, top: 28, width: (tw(t, 48) + 16) * st, height: 5, background: C.red, transform: 'rotate(-12deg)', transformOrigin: 'left'}} />
    </div>
  );
};

// ---------------------------------------------------------------- F07 What types mean
export const F07: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const st = (k: string) => S.on(k) ? S.lin(k, 14) : 0;
  const press = (k: string) => S.on(k) ? Math.sin(Math.min(1, S.lin(k, 14)) * Math.PI) : 0;
  const split = S.on('sets') ? S.ease('sets', 16) : 0;
  const top = 1 - split;
  const fan = S.on('10.3s') ? S.ease('10.3s', 18) : 0;
  const fns = ['x ↦ x/2', 'x ↦ x + 0.5', 'x ↦ 0', 'x ↦ 3x'];
  const plugIn = S.on('15.4s') ? S.ease('15.4s', 14) : 0;
  return (
    <>
      <H color={C.lilac}>What types mean</H>
      <div style={{position: 'absolute', inset: 0, opacity: top}}>
        {/* stencils on blank crates */}
        {[{a: 'α', b: 'nat', k: '3.1s'}, {a: 'β', b: 'list', k: '5.2s'}].map((c, i) => (
          <div key={i}>
            <Crate x={110 + i * 250} y={300} w={210} h={150} label={st(c.k) > 0.5 ? c.b : c.a} s={44} />
            {press(c.k) > 0 ? <div style={{position: 'absolute', left: 120 + i * 250, top: 300 - 70 * (1 - press(c.k)), width: 190, height: 130, borderRadius: 8, border: `3px solid ${C.lilac}`, background: rgba(C.lilac, 0.15), opacity: press(c.k)}} /> : null}
          </div>
        ))}
        <Illus x={110} y={470} at="3.1s" t="for example" />
        {/* nat → real, and a fan of functions behind it */}
        {S.on('9.0s') ? <>
          {fns.map((f, i) => fan > 0 ? (
            <div key={f} style={{position: 'absolute', left: 1060 + fan * (i * 170 - 120), top: 250 + fan * (i % 2) * 40 - 20, transform: `rotate(${fan * (i - 1.5) * 6}deg)`, opacity: fan * 0.95, padding: '8px 14px', borderRadius: 10, background: C.panel2, border: `2px solid ${C.line}`}}>
              <Tm t={f} s={26} />
            </div>
          ) : null)}
          <Adapter t="nat → real" s={40} x={1300} y={390} anchor="c" o={S.lin('9.0s', 10)} />
        </> : null}
        <Cap x={1300} w={700} center y={460} at="10.3s" s={28} c={C.text}>all functions from naturals to reals</Cap>
        <Illus x={1600} y={200} at="10.3s" t="for example" />
        {S.on('14.5s') ? <>
          <Adapter t="(nat → int) → (int → nat)" s={36} x={1300} y={640} anchor="c" o={S.lin('14.5s', 10)} />
          <Adapter t="nat → int" s={26} x={lerp(500, 1300 - adW('(nat → int) → (int → nat)', 36) / 2 - adW('nat → int', 26) + 30, plugIn)} y={640} o={S.lin('15.4s', 8)} />
        </> : null}
        <Cap x={1300} w={700} center y={710} at="15.4s" s={28} c={C.dim}>its input is itself a function</Cap>
      </div>
      {/* sets and types, kept apart */}
      {split > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: split}}>
          <Svg><line x1={960} y1={260} x2={960} y2={960} stroke={C.dim} strokeWidth={3} strokeDasharray="12 12" /></Svg>
          {S.on('18.6s') ? (
            <div style={{opacity: S.lin('18.6s', 12)}}>
              <Tm t="ℕ = {0, 1, 2, …}" s={48} x={160} y={380} />
              <Svg>
                <line x1={160} y1={560} x2={960 * S.ease('18.6s', 30) + 0} y2={560} stroke={C.paper} strokeWidth={3} />
                {[0, 1, 2, 3, 4, 5, 6, 7].map(i => <circle key={i} cx={200 + i * 100} cy={560} r={10} fill={C.paper} opacity={S.lin('18.6s', 8, i * 3)} />)}
              </Svg>
            </div>
          ) : null}
          <Cap x={160} y={640} at="21.1s" s={34} c={C.paper} wt={700}>mathematics</Cap>
          {S.on('22.2s') ? <Crate x={1180} y={360} w={420} h={220} c={C.lilac} o={S.lin('22.2s', 10)}
            label={<div style={{textAlign: 'center'}}><Tm t="nat" s={50} ty w={700} /><div><Tm t="101" s={40} /></div></div>} /> : null}
          <Illus x={1180} y={600} at="22.2s" t="for example" />
          <Cap x={1180} y={650} at="23.8s" s={34} c={C.lilac} wt={700}>how a program represents it</Cap>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- F08 The two bracket rules match
export const F08: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const r = S.on('3.4s') ? S.lin('3.4s', 12) : 0;
  const l = S.on('5.6s') ? S.lin('5.6s', 12) : 0;
  const lift = S.on('fit') ? S.ease('fit', 12) : 0;
  const slide = S.on('6.8s') ? S.ease('6.8s', 16) : 0;
  const lock = S.on('7.3s') ? S.sp('7.3s', 0, {damping: 10}) : 0;
  const shapesO = lift * (1 - (S.on('8.5s') ? S.lin('8.5s', 10) : 0) * 0.7);
  const px = S.on('12.8s') ? S.ease('12.8s', 14) : 0;
  const py = S.on('15.8s') ? S.ease('15.8s', 14) : 0;
  const ty = py > 0.9 ? 'τ' : px > 0.9 ? 'σ → τ' : 'ρ → σ → τ';
  const peel = S.on('18.6s') ? S.ease('18.6s', 22) : 0;
  const FY = 640, FX = 900;
  return (
    <>
      <H color={C.lilac}>The two bracket rules match</H>
      <Cap x={110} y={260} at={0} s={28} c={C.dim}>arrows group to the right</Cap>
      <Tm t="α₁ → α₂ → α₃" s={52} x={110} y={310} ty o={1 - r} />
      {r > 0 ? <Tm t="α₁ → (α₂ → α₃)" s={52} x={110} y={310} ty o={r} hl={[[5, 6, C.amber], [13, 14, C.amber]]} /> : null}
      <Cap x={1000} y={260} at="app" s={28} c={C.dim}>application groups to the left</Cap>
      {S.on('app') ? <Tm t="fxy" s={52} x={1000} y={310} o={S.lin('app', 10) * (1 - l)} /> : null}
      {l > 0 ? <Tm t="(fx)y" s={52} x={1000} y={310} o={l} hl={[[0, 1, C.amber], [3, 4, C.amber]]} /> : null}
      {/* the bracket shapes lift off and interlock like a plug in its socket */}
      {lift > 0 ? (
        <Svg>
          <g opacity={shapesO} transform={`translate(${lerp(560, 840 - 6 * lock, slide)}, ${lerp(400, 430, lift)})`}>
            <path d="M0,0 L120,0 L120,40 L80,40 L80,80 L0,80 Z" fill={rgba(C.lilac, 0.35)} stroke={C.lilac} strokeWidth={4} />
          </g>
          <g opacity={shapesO} transform={`translate(${lerp(1260, 920, slide)}, ${lerp(400, 430, lift)})`}>
            <path d="M0,40 L0,80 L120,80 L120,0 L40,0 L40,40 Z" fill={rgba(C.amber, 0.35)} stroke={C.amber} strokeWidth={4} />
          </g>
        </Svg>
      ) : null}
      <Cap x={960} w={600} center y={530} at="7.3s" s={28} c={C.text} out="8.5s">made for each other</Cap>
      {/* f with two sockets; each argument peels off one arrow */}
      {S.on('8.5s') ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('8.5s', 10)}}>
          <Tm t="f" s={64} x={FX} y={FY - 40} w={700} />
          <div style={{position: 'absolute', left: FX + 60, top: FY - 30}}>
            <Badge t={ty} s={40} sock={ty !== 'τ'} key={ty} />
          </div>
          {/* the used sockets, peeling away */}
          {px > 0.9 ? <PeelStrip t="ρ →" x={FX + 60} y={FY - 130} p={peel} k={0} /> : null}
          {py > 0.9 ? <PeelStrip t="σ →" x={FX + 220} y={FY - 130} p={peel} k={1} /> : null}
          {S.on('12.8s') ? <Badge t="ρ" plug s={36} x={lerp(430, FX + 66, px)} y={lerp(FY + 120, FY - 10, px)} o={Math.min(1, (1 - px) * 4)} /> : null}
          {S.on('12.8s') ? <Tm t="x : ρ" s={36} x={300} y={FY + 98} o={0.6} /> : null}
          {S.on('15.8s') ? <Badge t="σ" plug s={36} x={lerp(430, FX + 66, py)} y={lerp(FY + 210, FY - 10, py)} o={Math.min(1, (1 - py) * 4)} /> : null}
          {S.on('15.8s') ? <Tm t="y : σ" s={36} x={300} y={FY + 188} o={0.6} /> : null}
          <Cap x={FX + 380} y={FY + 100} at="12.8s" s={34} c={C.text} mono>fx : σ → τ</Cap>
          <Cap x={FX + 380} y={FY + 180} at="15.8s" s={34} c={C.text} mono>fxy : τ</Cap>
        </div>
      ) : null}
      <Cap x={110} y={940} at="19.6s" s={34} c={C.lilac} wt={700}>one argument, one arrow</Cap>
      <Illus x={1600} y={940} at="fit" />
    </>
  );
};
const PeelStrip: React.FC<{t: string; x: number; y: number; p: number; k: number}> = ({t, x, y, p, k}) => p > 0 ? (
  <div style={{position: 'absolute', left: x + p * (200 + k * 120), top: y - p * (60 + k * 20), transform: `rotate(${p * (25 + k * 20)}deg)`, opacity: 1 - p * 0.6, padding: '4px 12px', borderRadius: 8, border: `2.5px dashed ${C.lilac}`, background: rgba(C.lilac, 0.12)}}>
    <Tm t={t} s={34} ty />
  </div>
) : null;

// ---------------------------------------------------------------- F09 Typing by common sense
export const F09: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const shake = useShake();
  const clip = S.on('0.8s') ? S.sp('0.8s') : 0;
  const lock = S.on('5.5s') ? S.ease('5.5s', 8) : 0;
  // application: N's badge slides into M's socket
  const AY = 480, MX = 140;
  const glow = S.on('12.7s') ? S.lin('12.7s', 8) * (1 - (S.on('14.0s') ? S.lin('14.0s', 10) : 0)) : 0;
  const fit = S.on('14.0s') ? S.ease('14.0s', 14) : 0;
  const out = S.on('16.5s') ? S.sp('16.5s') : 0;
  // abstraction fuses two badges
  const BX = 1000;
  const xl = S.on('20.8s') ? S.ease('20.8s', 14) : 0;
  const ml = S.on('21.8s') ? S.ease('21.8s', 14) : 0;
  const fuse = S.on('21.8s') ? S.ease('21.8s', 14, 12) : 0;
  const id = S.on('23.0s') ? S.ease('23.0s', 14) : 0;
  const idF = S.on('23.0s') ? S.ease('23.0s', 60, 10) : 0;
  const crack = S.on('32.2s') ? S.ease('32.2s', 10) : 0;
  return (
    <>
      <H color={C.lilac}>Typing by common sense</H>
      {/* M : σ, and one badge per variable */}
      <Tm t="M" s={48} x={110} y={270} w={700} />
      {clip > 0 ? <Badge t="σ" s={34} x={160 + 20 * (1 - clip)} y={300} o={clip} /> : <Tm t=" : σ" s={48} x={140} y={270} show={S.lin(0, 16) * 4} />}
      <Cap x={110} y={340} at="0.8s" s={26} c={C.dim}>M has type σ</Cap>
      {['x', 'y', 'z'].map((v, i) => {
        const k = `${4.4 + i * 0.3}s`;
        return S.on(k) ? (
          <div key={v} style={{position: 'absolute', left: 500 + i * 190, top: 268, display: 'flex', alignItems: 'center', gap: 10, opacity: S.lin(k, 8)}}>
            <Tm t={v} s={44} />
            <Badge t={['α', 'β', 'γ'][i]} s={30} style={{borderStyle: 'solid', boxShadow: lock > 0 ? `0 0 0 ${3 * lock}px ${rgba(C.lilac, 0.5)}` : undefined}} />
          </div>
        ) : null;
      })}
      <Cap x={500} y={340} at="5.5s" s={26} c={C.dim}>exactly one type each</Cap>
      {/* application: the plug test */}
      {S.on('appl') ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('appl', 10)}}>
          <div style={{position: 'absolute', left: MX - 20, top: AY - 60, width: 800, height: 300, borderRadius: 18, border: `2px solid ${rgba(C.amber, 0.5)}`}} />
          <div style={{position: 'absolute', left: MX, top: AY - 50, ...txt(26, 700, C.amber)}}>application</div>
          <Tm t="M" s={48} x={MX + 20} y={AY} w={700} />
          <Badge t="σ → τ" sock s={34} x={MX + 90} y={AY + 30} glow={glow} />
          <Tm t="N" s={48} x={MX + 450} y={AY} w={700} />
          {fit < 1 ? <Badge t="σ" plug s={34} x={lerp(MX + 520, MX + 96, fit)} y={AY + 30} o={1} /> : null}
          {out > 0 ? <>
            <Tm t="MN" s={48} x={MX + 20} y={AY + 120} w={700} />
            <Badge t="τ" s={34} x={MX + 120 + 40 * (1 - out)} y={AY + 150} o={out} />
          </> : null}
          <Cap x={MX + 300} y={AY + 130} at="14.0s" s={26} c={C.green}>N fits its input</Cap>
        </div>
      ) : null}
      {/* abstraction: two badges fuse into one arrow */}
      {S.on('abst') ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('abst', 10)}}>
          <div style={{position: 'absolute', left: BX - 20, top: AY - 60, width: 820, height: 300, borderRadius: 18, border: `2px solid ${rgba(C.blue, 0.5)}`}} />
          <div style={{position: 'absolute', left: BX, top: AY - 50, ...txt(26, 700, C.blue)}}>abstraction</div>
          <Tm t={id > 0.5 ? 'λx. x' : 'λx. M'} s={48} x={BX + 20} y={AY} w={700} />
          {fuse < 1 ? <>
            <Badge t="σ" s={32} x={BX + 50} y={AY + 110 - xl * 40 + fuse * 0} o={1 - fuse} />
            <Badge t="τ" s={32} x={BX + 200} y={AY + 110 - ml * 40} o={1 - fuse} />
          </> : null}
          {fuse > 0 ? <Badge t={idF > 0.5 ? 'σ → σ' : 'σ → τ'} s={34} x={BX + 220} y={AY + 30} o={fuse} /> : null}
          <Cap x={BX + 420} y={AY + 10} at="20.8s" s={26} c={C.dim}>x's type, then M's type</Cap>
          <Cap x={BX + 20} y={AY + 160} at="23.0s" s={26} c={C.dim}>the identity: σ → σ</Cap>
        </div>
      ) : null}
      {/* self-application: no type at all */}
      {S.on('28.2s') ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('28.2s', 10)}}>
          <Tm t="xx" s={56} x={140} y={830} w={700} />
          {S.on('31.0s') ? <Tm t="σ → τ ≡ σ" s={44} x={300} y={838} ty o={S.lin('31.0s', 10)} /> : null}
          {S.on('31.0s') ? <Badge t="?" s={34} x={140} y={800} crack={crack} c={crack > 0 ? C.red : undefined} o={1 - 0.5 * crack} /> : null}
          <Cap x={640} y={846} at="32.2s" s={30} c={C.red} wt={700}>no type at all</Cap>
        </div>
      ) : null}
      <Cap x={1020} y={AY + 196} at="35.9s" s={30} c={C.green} wt={700}>typable: M : σ for some σ</Cap>
      <Illus x={1600} y={960} at="appl" />
    </>
  );
};
void chx; void CW; void badgeW;
