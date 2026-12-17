// Scenes for section 8: Computing with types
import React from 'react';
import {grayscale} from '@remotion/effects/grayscale';
import {C, H, Svg, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {Tm, Cap, Badge, DTag, Rail, tagW, Mark, Crate, Lab, txt, lerp, tw, chx, CW, ix} from '../motifs';

// ---------------------------------------------------------------- F31 β with types
export const F31: React.FC = () => {
  const S = useS();
  const s = 44, BX = 300, BY = 270;
  const B = '(λx : σ. M)N  →β  M[x := N]';
  const plug = S.on('2.6s') ? S.ease('2.6s', 20) : 0;
  const drop = S.on('4.5s') ? S.ease('4.5s', 24) : 0;
  const nI = ix(B, 'N'), mI = ix(B, 'N', 1);
  const sI = ix(B, ': σ');
  // grey: on "never", back on "types" (about 4 s)
  const grey = S.on('15.7s') ? Math.min(S.lin('15.7s', 14), 1 - (S.on('19.9s') ? S.lin('19.9s', 14) : 0)) : 0;
  const meet = S.on('17.8s') ? Math.sin(Math.min(1, S.lin('17.8s', 30)) * Math.PI) : 0;
  const top = {x: 960, y: 440, t: '(λx : α. (λy : α → β. yx)z)v'};
  const L = {x: 560, y: 600, t: '(λy : α → β. yv)z'};
  const R = {x: 1360, y: 600, t: '(λx : α. zx)v'};
  const Bt = {x: 960, y: 760, t: 'zv'};
  const ts = 34;
  const nodes = [top, L, R, Bt];
  const badge = (i: number) => S.on('10.7s', i * 18) ? S.sp('10.7s', i * 18) : 0;
  const draw = S.on('8.5s') ? S.ease('8.5s', 20) : 0;
  return (
    <Fx x={0} y={0} w={1920} h={1080} effects={grey > 0.001 ? [grayscale({amount: grey})] : []}>
      <H color={C.lilac}>β with types</H>
      <Tm t={B} s={s} x={BX} y={BY} hide={[[sI - 1, sI + 3]]} />
      <Tm t=" : σ" s={s} x={BX + (sI - 1) * CW * s} y={BY + drop * 800} o={1 - drop} />
      {plug > 0 ? <Tm t="N" s={s} x={BX + lerp(nI, mI, plug) * CW * s} y={BY - Math.sin(plug * Math.PI) * 50} c={C.green} o={plug < 1 ? 1 : 0} /> : null}
      <Cap x={BX} y={BY + 70} at="2.6s" s={28} c={C.dim}>plug the argument into the holes, drop the annotation</Cap>
      {S.on('paths') ? (
        <div style={{opacity: S.lin('paths', 10)}}>
          <Rail x={120} y={460} w={tagW('v : α') + tagW('z : α → β') + 40} />
          <DTag t="v : α" x={130} y={400} />
          <DTag t="z : α → β" x={130 + tagW('v : α') + 20} y={400} />
        </div>
      ) : null}
      {S.on('6.7s') ? <Tm t={top.t} s={ts} x={top.x} y={top.y} anchor="c" o={S.lin('6.7s', 10)} /> : null}
      {draw > 0 ? (
        <>
          <Svg>
            {[[top, L], [top, R], [L, Bt], [R, Bt]].map(([a, b], i) => (
              <line key={i} x1={a.x + (b.x - a.x) * 0.15} y1={a.y + 50} x2={a.x + (b.x - a.x) * (0.15 + 0.7 * draw)} y2={a.y + 50 + (b.y - a.y - 60) * draw} stroke={i > 1 && meet > 0 ? C.text : C.dim} strokeWidth={4 + 3 * (i > 1 ? meet : 0)} />
            ))}
          </Svg>
          <Tm t={L.t} s={ts} x={L.x} y={L.y} anchor="c" o={draw} />
          <Tm t={R.t} s={ts} x={R.x} y={R.y} anchor="c" o={draw} />
          <Tm t={Bt.t} s={ts + 6} x={Bt.x} y={Bt.y} anchor="c" o={draw} w={700} />
        </>
      ) : null}
      {nodes.map((n, i) => badge(i) > 0 ? <Badge key={i} t="β" s={28} x={n.x + tw(n.t, i === 3 ? ts + 6 : ts) / 2 + 20} y={n.y + 22} o={Math.min(1, badge(i) * 1.5)} /> : null)}
      <Cap x={960} w={900} center y={860} at="10.7s" s={28} c={C.lilac} out="15.7s">every term along both paths: β</Cap>
      <Cap x={960} w={900} center y={860} at="15.7s" s={28} c={C.dim} out="19.9s">reduction never looks at types</Cap>
      <Cap x={960} w={900} center y={860} at="20.4s" s={30} c={C.text} wt={700}>Church–Rosser holds with types</Cap>
      <Illus x={1600} y={960} at="15.7s" />
    </Fx>
  );
};

// ---------------------------------------------------------------- F32 Substitution keeps types
export const F32: React.FC = () => {
  const S = useS();
  const BX = 300, BY = 470;
  const out = S.on('6.1s') ? S.ease('6.1s', 16) : 0;
  const into = S.on('7.6s') ? S.ease('7.6s', 18) : 0;
  const res = S.on('9.4s');
  const trace = S.on('11.1s') ? S.lin('11.1s', 30) : 0;
  const side = S.on('12.6s') ? S.ease('12.6s', 16) : 0;
  const over = S.on('16.6s') ? S.ease('16.6s', 18) : 0;
  const boardO = 1 - side * 0.75;
  const bays = [BX + 80, BX + 320];
  const Mod: React.FC<{x: number; y: number; t: string; c: string; o?: number}> = ({x, y, t, c, o = 1}) => (
    <div style={{position: 'absolute', left: x, top: y, width: 160, height: 90, opacity: o}}>
      <svg width={160} height={90} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <path d="M0,10 Q0,0 10,0 L150,0 Q160,0 160,10 L160,80 Q160,90 150,90 L95,90 L80,104 L65,90 L10,90 Q0,90 0,80 Z" fill={rgba(c, 0.2)} stroke={c} strokeWidth={3} />
      </svg>
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tm t={t} s={34} w={700} /></div>
    </div>
  );
  return (
    <>
      <H color={C.lilac}>Substitution keeps types</H>
      {S.on('2.4s') ? (
        <div style={{opacity: S.lin('2.4s', 12)}}>
          <div style={{position: 'absolute', left: 130, top: 260, ...txt(28, 700, C.text)}}>Substitution Lemma</div>
          <Tm t="Γ′, x : σ, Γ″ ⊢ M : τ   and   Γ′ ⊢ N : σ" s={32} x={130} y={310} />
          <Tm t="⇒   Γ′, Γ″ ⊢ M[x := N] : τ" s={32} x={130} y={360} />
        </div>
      ) : null}
      {/* hot-swapping a module: M is a board with two σ-shaped bays */}
      {S.on('copy') ? (
        <div style={{opacity: S.lin('copy', 10) * boardO}}>
          <div style={{position: 'absolute', left: BX, top: BY, width: 560, height: 200, borderRadius: 18, background: '#1a2a22', border: `3px solid ${C.paper}`}}>
            <div style={{position: 'absolute', left: 20, top: 12, ...txt(28, 800, C.paper, true)}}>{res ? 'M[x := N]' : 'M'}</div>
          </div>
          {bays.map((b, i) => <div key={i} style={{position: 'absolute', left: b - 6, top: BY + 64, width: 172, height: 120, borderRadius: 12, border: `2px dashed ${rgba(C.lilac, 0.6)}`}} />)}
          {bays.map((b, i) => <Mod key={'x' + i} x={b} y={BY + 70 - out * 260} t="x" c={C.lilac} o={1 - out} />)}
          {into > 0 ? bays.map((b, i) => <Mod key={'n' + i} x={lerp(1100, b, into)} y={lerp(BY + 70 - 150, BY + 70, into)} t="N" c={C.green} />) : null}
          <Badge t="τ" s={40} x={BX + 600} y={BY + 100} />
          {trace > 0 ? <Svg><line x1={BX + 590} y1={BY + 150} x2={BX + 590 + 300 * trace} y2={BY + 150} stroke={C.lilac} strokeWidth={4} /></Svg> : null}
          <Cap x={BX + 600} y={BY + 170} at="11.1s" s={26} c={C.lilac}>the type never flickered</Cap>
        </div>
      ) : null}
      {S.on('5.4s') && !S.on('7.6s') ? <Mod x={1100} y={BY + 70 - 150} t="N" c={C.green} o={S.lin('5.4s', 10)} /> : null}
      {S.on('5.4s') && !S.on('7.6s') ? <Tm t=": σ" s={32} x={1280} y={BY - 54} o={S.lin('5.4s', 10)} /> : null}
      {/* to the checker they look alike */}
      {side > 0 ? (
        <div style={{opacity: side}}>
          <Mod x={lerp(700, 860 - 0, over)} y={780} t="x" c={C.lilac} o={1 - 0.4 * over} />
          <Mod x={lerp(1060, 860, over)} y={780} t="N" c={C.green} o={0.85} />
          <Cap x={700} y={900} at="12.6s" s={28} c={C.dim} out="16.6s">x : σ and N : σ</Cap>
        </div>
      ) : null}
      <Cap x={1100} y={800} at="17.4s" s={30} c={C.text} wt={700}>the outlines coincide: alike to the type checker</Cap>
      <Illus x={1600} y={960} at="copy" />
    </>
  );
};

// ---------------------------------------------------------------- F33 Subject Reduction
export const F33: React.FC = () => {
  const S = useS();
  const same = S.on('7.0s') ? Math.min(1, S.lin('7.0s', 10)) : 0;
  const repack = S.on('10.6s') ? S.ease('10.6s', 14) : 0;
  const step = S.on('13.6s') ? S.ease('13.6s', 18) : 0;
  const KX = 130, KY = 610, KH = 70, ks = 28;
  const lines = [
    {l: '', t: 'Γ ⊢ (λx : σ. M)N : ρ', at: 'key'},
    {l: 'Generation (appl):', t: 'Γ ⊢ λx : σ. M : τ → ρ   and   Γ ⊢ N : τ', at: '20.9s'},
    {l: 'Generation (abst):', t: 'Γ, x : σ ⊢ M : ρ′   with   τ → ρ ≡ σ → ρ′', at: '24.1s'},
    {l: 'Substitution Lemma:', t: 'Γ ⊢ M[x := N] : ρ', at: '32.9s'},
  ];
  const forced = S.on('26.6s') ? Math.min(1, S.lin('26.6s', 10)) : 0;
  const seat = S.on('30.4s') ? S.ease('30.4s', 18) : 0;
  const E = '(λz : β. λu : γ. z)(yx)';
  return (
    <>
      <H color={C.lilac}>Subject Reduction</H>
      {S.on('2.2s') ? (
        <div style={{position: 'absolute', left: 130, top: 260, display: 'flex', alignItems: 'center', gap: 16, opacity: S.lin('2.2s', 12)}}>
          <span style={txt(30, 500, C.text)}>if</span><Tm t="Γ ⊢ L : ρ" s={32} hl={same ? [[8, 9, C.amber]] : []} />
          <span style={txt(30, 500, C.text)}>and</span><Tm t="L ↠β L′" s={32} />
          <span style={txt(30, 500, C.text)}>, then</span><Tm t="Γ ⊢ L′ : ρ" s={32} hl={same ? [[9, 10, C.amber]] : []} />
        </div>
      ) : null}
      {/* a crate repacked, its label untouched */}
      {S.on('nat') ? (
        <div style={{opacity: S.lin('nat', 10)}}>
          <Crate x={130} y={350} w={300} h={150} label={repack > 0.5 ? '8' : '3 + 5'} s={44} />
          <div style={{position: 'absolute', left: 175, top: 320, padding: '2px 14px', borderRadius: 8, background: C.bg, border: `2.5px solid ${C.lilac}`}}><Tm t="nat" s={30} ty /></div>
          <Illus x={130} y={510} t="for example" />
        </div>
      ) : null}
      {S.on('13.6s') ? (
        <div style={{opacity: S.lin('13.6s', 10)}}>
          <Tm t={E} s={32} x={560} y={380} o={1 - 0.5 * step} />
          <Tm t="→β λu : γ. yx" s={32} x={560 + 60} y={440} o={step} />
          <Badge t="γ → β" s={30} x={560 + tw(E, 32) + 30} y={400 + 40 * step} />
        </div>
      ) : null}
      <Cap x={1300} y={480} at="15.0s" s={26} c={C.lilac}>the type stays γ → β</Cap>
      {/* the key case, one line per beat */}
      {lines.map((ln, i) => S.on(ln.at) ? (
        <div key={i} style={{position: 'absolute', left: KX, top: KY + i * KH, display: 'flex', alignItems: 'center', gap: 20, opacity: S.lin(ln.at, 10)}}>
          <span style={{...txt(26, 700, C.dim), width: 280}}>{ln.l}</span>
          <Tm t={ln.t} s={ks} hl={i === 2 && forced ? [[27, 28, C.amber], [35, 36, C.amber]] : []} />
        </div>
      ) : null)}
      <Cap x={KX + 1100} y={KY + 2 * KH + 4} at="26.6s" s={28} c={C.amber} mono wt={700}>so τ ≡ σ</Cap>
      {S.on('30.4s') ? (
        <div style={{position: 'absolute', left: KX + 1100, top: KY + KH - 4, display: 'flex', alignItems: 'center', opacity: S.lin('30.4s', 8)}}>
          <div style={{transform: `translateX(${-(1 - Math.min(1, seat)) * 120}px)`, marginRight: 6}}><Badge t="τ" plug s={28} /></div>
          <Badge t="σ → ρ" sock s={28} glow={Math.max(0, Math.min(1, seat))} />
        </div>
      ) : null}
      <Mark x={KX + 300 + tw(lines[3].t, ks) + 60} y={KY + 3 * KH + 20} at="32.9s" s={44} />
      <Cap x={KX} y={KY - 50} at="key" s={26} c={C.dim}>the key case: a single β-step</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F34 Every computation ends
export const F34: React.FC = () => {
  const S = useS();
  const sprout = S.on('6.4s') ? S.ease('6.4s', 14) : 0;
  const ends = S.on('7.1s') ? S.lin('7.1s', 10) : 0;
  const meterIn = S.on('8.9s') ? S.ease('8.9s', 12) : 0;
  const steps = S.on('10.2s') ? Math.min(5, Math.floor((S.f - S.at('10.2s')) / 14) + 1) : 0;
  const bars = 5 - steps;
  const tall = S.on('16.7s') ? S.ease('16.7s', 16) : 0;
  const tilt = S.on('18.9s') ? S.ease('18.9s', 30) : 0;
  const mains = S.on('21.2s') ? S.ease('21.2s', 18) : 0;
  const inf = S.on('27.1s') ? S.lin('27.1s', 8) : 0;
  const terms = ['(λx : α. (λy : α → β. yx)z)v', '(λy : α → β. yv)z', 'zv'];
  const cur = Math.min(2, Math.floor(steps / 2.5));
  return (
    <>
      <H color={C.green}>Every computation ends</H>
      <div style={{position: 'absolute', left: 130, top: 255, display: 'flex', alignItems: 'center', gap: 14, opacity: S.on('2.0s') ? S.lin('2.0s', 12) : 0}}>
        <span style={txt(30, 700, C.text)}>Strong Normalisation:</span>
        <span style={txt(30, 500, C.text)}>every legal term reaches a normal form, whatever order you compute in</span>
      </div>
      {/* the two-way term: both paths end */}
      <div style={{opacity: 1 - mains * 0.6}}>
        {S.on('6.4s') ? (
          <div style={{opacity: sprout}}>
            <Tm t="(λx : α. (λy : α → β. yx)z)v" s={30} x={130} y={360} />
            <Svg>
              <line x1={300} y1={410} x2={240} y2={480} stroke={C.dim} strokeWidth={3} opacity={sprout} />
              <line x1={420} y1={410} x2={540} y2={480} stroke={C.dim} strokeWidth={3} opacity={sprout} />
            </Svg>
            {[180, 470].map((x, i) => (
              <div key={x} style={{position: 'absolute', left: x, top: 490, padding: '4px 16px', borderRadius: 10, border: `3px solid ${C.green}`, background: rgba(C.green, 0.15 * ends), opacity: ends}}><Tm t="zv" s={30} /></div>
            ))}
          </div>
        ) : null}
        <Cap x={130} y={570} at="7.1s" s={28} c={C.green} wt={700}>every path ends</Cap>
        {/* a battery meter that drops with every step */}
        {meterIn > 0 ? (
          <div style={{position: 'absolute', left: 820, top: 360, opacity: meterIn}}>
            <Tm t={terms[cur]} s={30} x={0} y={0} />
            <div style={{position: 'absolute', left: 0, top: 70, width: 110, height: 260, borderRadius: 14, border: `4px solid ${C.text}`}}>
              <div style={{position: 'absolute', left: 35, top: -16, width: 40, height: 12, borderRadius: 3, background: C.text}} />
              {[0, 1, 2, 3, 4].map(i => <div key={i} style={{position: 'absolute', left: 10, right: 10, bottom: 10 + i * 48, height: 38, borderRadius: 6, background: i < bars ? C.green : rgba(C.dim, 0.15)}} />)}
            </div>
            {S.on('14.2s') ? <div style={{position: 'absolute', left: 140, top: 160, ...txt(28, 700, C.green), whiteSpace: 'nowrap', opacity: S.lin('14.2s', 10)}}>normal form</div> : null}
          </div>
        ) : null}
        {/* a second, very tall meter: nobody says how high it starts */}
        {tall > 0 ? (
          <div style={{position: 'absolute', left: 1220, top: 300, width: 150, height: 660, overflow: 'hidden', opacity: 1 - mains}}>
            <div style={{position: 'absolute', left: 20, top: 650 - tall * 1500 + tilt * 700, width: 110, height: tall * 1500, borderRadius: 14, border: `4px solid ${C.amber}`, overflow: 'hidden'}}>
              {Array.from({length: 32}).map((_, i) => <div key={i} style={{position: 'absolute', left: 10, right: 10, bottom: 10 + i * 48, height: 38, borderRadius: 6, background: C.amber, opacity: 0.8}} />)}
            </div>
          </div>
        ) : null}
      </div>
      <Cap x={1440} y={400} at="18.9s" s={30} c={C.amber} wt={700} out="21.2s">finite, but how many steps?</Cap>
      <Cap x={130} y={640} at="12.7s" s={26} c={C.dim} out="21.2s">intuition only; proof not shown (Tait, 1967)</Cap>
      {/* a mains plug in a wall socket: a program that never ends */}
      {mains > 0 ? (
        <div style={{position: 'absolute', left: 1240, top: 380, opacity: mains}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 160, height: 200, borderRadius: 18, background: C.panel2, border: `3px solid ${C.paper}`}}>
            <div style={{position: 'absolute', left: 50, top: 60, width: 14, height: 40, borderRadius: 4, background: C.bg}} />
            <div style={{position: 'absolute', left: 96, top: 60, width: 14, height: 40, borderRadius: 4, background: C.bg}} />
          </div>
          <Svg style={{left: -1240, top: -380}}>
            <path d={`M1320,${480} C1320,650 1100,640 1060,760`} fill="none" stroke={C.paper} strokeWidth={10} />
          </Svg>
          <div style={{position: 'absolute', left: 220, top: 40, padding: '10px 26px', borderRadius: 14, border: `3px solid ${C.red}`, ...txt(64, 800, C.red, true), opacity: inf}}>∞</div>
          <div style={{position: 'absolute', left: 220, top: 150, ...txt(26, 600, C.text), opacity: inf, whiteSpace: 'nowrap'}}>a program that never ends</div>
          <div style={{opacity: inf}}><Illus x={220} y={200} t="for example" /></div>
        </div>
      ) : null}
      <Cap x={130} y={900} at="21.2s" s={28} c={C.text}>a language that can express every computable function has programs that never end</Cap>
      <Illus x={130} y={960} at="8.9s" t="intuition" />
    </>
  );
};
void chx;
