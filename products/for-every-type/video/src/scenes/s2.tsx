// Scenes for section 2: Terms that take types
import React from 'react';
import {C, H, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {Term, Plate, Slot, TCard, Grid, Cap, L, tw, chx, ix, lerp, txt, clamp01, Span, starPts} from '../motifs';

const POLY = 'λα : ∗. λx : α. x';

// ---------------------------------------------------------------- F06: the polymorphic identity
export const F06: React.FC = () => {
  const S = useS();
  const s = 72, tx = 960 - tw(POLY, s) / 2, ty = 290;
  const pre = S.on('1.1s') ? S.ease('1.1s', 12) : 0, body = S.on('2.3s') ? S.ease('2.3s', 12) : 0;
  const first = S.on('5.8s') ? Math.sin(Math.PI * S.lin('5.8s', 30)) : 0;
  // the star container
  const lift = S.on('9.0s') ? S.ease('9.0s', 22) : 0;
  const back = S.on('12.7s') ? S.ease('12.7s', 18) : 0;
  const big = lift * (1 - back);
  const sx = lerp(chx(tx, s, 5), 960, big), sy = lerp(ty + s * 0.65, 700, big), R = lerp(s * 0.25, 210, big);
  const slotO = S.on('16.3s') ? S.ease('16.3s', 12) : 0;
  // pours
  const pours = [{k: '18.9s', t: 'nat'}, {k: '26.3s', t: 'nat → bool'}];
  const pi = S.on('26.3s') ? 1 : S.on('18.9s') ? 0 : -1;
  const pk = pi >= 0 ? pours[pi].k : '18.9s';
  const drop = pi >= 0 ? S.ease(pk, 12) : 0;
  const flow = pi === 0 ? (S.on('21.1s') ? S.ease('21.1s', 16) : 0) : pi === 1 ? S.ease(pk, 16, 10) : 0;
  const flowOff = pi === 0 ? (S.on('24.4s') ? S.lin('24.4s', 14) : 0) : pi === 1 ? (S.on('28.2s') ? S.lin('28.2s', 14) : 0) : 0;
  const fl = flow * (1 - flowOff);
  const wireC = fl > 0.05 ? C.violet : C.teal;
  const l1 = '(λα : ∗. λx : α. x) nat →β λx : nat. x';
  const l2 = '(λα : ∗. λx : α. x)(nat → bool) →β λx : nat → bool. x';
  const ls = 36;
  const g = S.on('second') ? S.ease('second', 16) : 0;
  return (
    <>
      <H color={C.teal}>The polymorphic identity</H>
      <Plate x={tx - 40} y={ty - 34} w={tw(POLY, s) + 80} h={s * 1.3 + 68} c={rgba(C.teal, 0.3 + 0.5 * slotO)} o={S.lin('1.1s', 10)} />
      <Slot x={960} y={ty - 34} R={30} o={slotO} open={pi >= 0 ? 1 - 0.8 * Math.sin(Math.PI * S.lin(pk, 20)) : 1} glow={fl} />
      <Term x={tx} y={ty} t={POLY} s={s} mask={i => (i < 8 ? pre : body)}
        spans={[{a: 0, b: 7, glow: first}, {a: 5, b: 6, o: lift > 0 && back < 1 ? 0 : 1}, {a: 13, b: 14, c: fl > 0.3 ? C.violet : undefined, glow: fl}]}
        wires={[{a: 1, b: [13], c: wireC, below: true, p: body, sw: 4}, {a: 9, b: [16], c: C.blue, p: body, sw: 4}]} />
      {/* ∗ as a container of types */}
      {lift > 0 && back < 1 ? (
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={10} height={10}>
          <polygon points={starPts(sx, sy, R, R * 0.5)} fill={rgba(C.teal, 0.08)} stroke={C.teal} strokeWidth={lerp(5, 6, big)} strokeLinejoin="round" />
        </svg>
      ) : null}
      {[{t: 'nat', x: 900, y: 640}, {t: 'bool', x: 1030, y: 650}, {t: 'nat → bool', x: 960, y: 740}, {t: '', x: 880, y: 800}, {t: '', x: 1040, y: 810}, {t: '', x: 960, y: 560}].map((c, i) => {
        if (!S.on('10.2s')) return null;
        const p = S.ease('10.2s', 14, i * 3) * (1 - back);
        if (p <= 0) return null;
        return c.t ? <TCard key={i} x={c.x} y={lerp(c.y - 140, c.y, p)} t={c.t} s={26} o={p} />
          : <div key={i} style={{position: 'absolute', left: c.x - 34, top: lerp(c.y - 140, c.y, p) - 20, width: 68, height: 40, borderRadius: 10, opacity: p * 0.7, background: rgba(C.violet, 0.15), border: `2.5px solid ${rgba(C.violet, 0.6)}`}} />;
      })}
      <Cap x={1230} y={680} at="10.2s" out="12.7s" s={30} c={C.teal}>∗: the type of all types</Cap>
      <Cap x={tx} y={ty + 150} at="12.7s" out="nat" s={34} c={C.text}><span style={{color: C.violet, fontFamily: 'inherit'}}>α</span> <span style={{color: C.dim}}>:</span> <span style={{color: C.teal}}>∗</span>   <span style={{color: C.dim}}>α is a type</span></Cap>
      <Cap x={960 + tw(POLY, s) / 2 + 60} y={ty + 20} at="16.3s" out="18.9s" s={28} c={C.dim}>not an identity yet</Cap>
      {/* type cards poured into the slot */}
      {pi >= 0 && drop < 1 ? <TCard x={960} y={lerp(170, ty - 40, drop)} t={pours[pi].t} s={30} o={1 - clamp01(drop * 2 - 1)} /> : null}
      {pi >= 0 ? <TCard x={960} y={170} t={pours[pi].t} s={30} o={0} /> : null}
      {S.on('24.4s') ? <Term x={110} y={560} t={l1} s={ls} o={S.lin('24.4s', 12)} mask={i => clamp01((S.f - S.at('24.4s') - i * 0.5) / 3)} /> : null}
      {S.on('28.2s') ? <Term x={110} y={650} t={l2} s={ls} o={S.lin('28.2s', 12)} mask={i => clamp01((S.f - S.at('28.2s') - i * 0.4) / 3)} /> : null}
      <Cap x={110} y={510} at="21.1s" s={28} c={C.violet}>nat flows into every α</Cap>
      {/* the grid */}
      <Grid x={lerp(1920, 1260, g)} y={560} w={600} h={380} s={24} o={g}
        cells={[{c: C.blue, p: 0.6}, {c: C.teal, p: S.on('30.7s') ? S.ease('30.7s', 12) : 0, t: S.on('32.2s') ? <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: S.lin('32.2s', 10), ...txt(26, 800, C.teal)}}>second order</div> : undefined}, {}, {}]} />
      <Illus x={1620} y={150} at="9.0s" />
    </>
  );
};

// ---------------------------------------------------------------- F07: twice
export const F07: React.FC = () => {
  const S = useS();
  const A = 'λx : σ. F(Fx)';
  const B = 'λα : ∗. λx : α. F(Fx)';
  const Cc = 'D ≡ λα : ∗. λf : α → α. λx : α. f(fx)';
  const s = 60, y = 290;
  const st1 = S.on('11.8s') ? S.ease('11.8s', 16) : 0;
  const st2 = S.on('12.9s') ? S.ease('12.9s', 16) : 0;
  const metal = S.on('6.8s') ? S.ease('6.8s', 12) : 0;
  const hop = S.on('2.7s') ? S.lin('2.7s', 30) : 0;
  const metalSpan = (a: number, b: number): Span => ({a, b, bg: rgba('#8a8f99', 0.45 * metal), lift: 3 * metal, c: metal > 0.5 ? '#e5e7eb' : undefined});
  const cav = (t: string, a: number, b: number, p: number, c = C.teal): Span => ({a, b, bg: rgba(c, 0.18 * p)});
  const xA = 960 - tw(A, s) / 2, xB = 960 - tw(B, s) / 2;
  const cs = 52, xC = 960 - tw(Cc, cs) / 2;
  const n1 = '(D nat →β λf : nat → nat. λx : nat. f(fx)';
  const L1 = 'D nat →β λf : nat → nat. λx : nat. f(fx)';
  const L2 = 'D nat suc ↠β λx : nat. suc(suc x)';
  const ls = 44;
  void n1;
  const brT = S.on('23.8s') ? S.ease('23.8s', 12) : 0, brB = S.on('25.5s') ? S.ease('25.5s', 12) : 0;
  const cyB = y + cs * 1.3 + 10;
  const span = (t: string, a: string, n = 0) => { const i = ix(t, a, n); return [chx(xC, cs, i) - cs * 0.3, chx(xC, cs, i + [...a].length - 1) + cs * 0.3]; };
  const [ta, tb] = span(Cc, 'λα : ∗.'), [fa, fb] = span(Cc, 'λf : α → α.'), [xa, xb] = span(Cc, 'λx : α.');
  const aIdx = [ix(Cc, 'α', 1), ix(Cc, 'α', 2), ix(Cc, 'α', 3)];
  return (
    <>
      <H color={C.teal}>Twice</H>
      <Illus x={1620} y={150} at="6.8s" />
      {st1 < 1 ? (
        <>
          <Plate x={xA - 40} y={y - 30} w={tw(A, s) + 80} h={s * 1.3 + 60} c={rgba(C.paper, 0.5)} o={1 - st1} fill="linear-gradient(180deg, #343941, #282c33)" />
          <Term x={xA} y={y} t={A} s={s} o={1 - st1} spans={[metalSpan(5, 6), metalSpan(8, 9), metalSpan(10, 11)]} />
          {hop > 0 && hop < 1 ? (
            <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={10} height={10}>
              <path d={`M${chx(xA, s, 11)},${y - 6} Q${chx(xA, s, 10.5)},${y - 50} ${chx(xA, s, 10)},${y - 6}`} fill="none" stroke={C.amber} strokeWidth={4} opacity={clamp01(hop * 3)} />
              <path d={`M${chx(xA, s, 10)},${y - 6} Q${chx(xA, s, 9)},${y - 70} ${chx(xA, s, 8)},${y - 6}`} fill="none" stroke={C.amber} strokeWidth={4} opacity={clamp01(hop * 3 - 1)} />
            </svg>
          ) : null}
          <Cap x={xA + tw(A, s) + 70} y={y + 14} at="6.8s" out="11.8s" s={28} c={C.dim}>fixed: one σ, one F</Cap>
        </>
      ) : null}
      {st1 > 0 && st2 < 1 ? <Term x={xB} y={y} t={B} s={s} o={st1 * (1 - st2)} spans={[{a: 0, b: 8, glow: 1 - st1}, cav(B, 13, 14, 1), metalSpan(16, 17), metalSpan(18, 19)]} /> : null}
      {st2 > 0 ? <Term x={xC} y={y} t={Cc} s={cs} o={st2}
        spans={[...aIdx.map(i => cav(Cc, i, i + 1, S.on('15.7s') ? 1 - S.lin('15.7s', 10) : 1)), cav(Cc, ix(Cc, 'f', 1), ix(Cc, 'f', 1) + 1, 1, C.blue), cav(Cc, ix(Cc, 'f', 2), ix(Cc, 'f', 2) + 1, 1, C.blue), {a: ix(Cc, 'λf'), b: ix(Cc, 'λx'), glow: 1 - st2}]} /> : null}
      {/* nat refills the α cavities */}
      {S.on('15.7s') ? <Term x={160} y={500} t={L1} s={ls} o={S.lin('15.7s', 12)} /> : null}
      <Cap x={160} y={570} at="16.9s" s={30} c={C.dim}>apply twice, for numbers</Cap>
      {S.on('19.8s') ? <Term x={160} y={680} t={L2} s={ls} o={S.lin('19.8s', 12)} spans={[{a: 6, b: 9, bg: rgba(C.blue, 0.18)}]} /> : null}
      {S.on('22.8s') ? <Term x={160 + tw(L2, ls) + 60} y={682} t="n ↦ n + 2" s={40} o={S.lin('22.8s', 12)} spans={[{a: 0, b: 9, c: C.green}]} /> : null}
      {/* one type argument, then two term arguments */}
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={10} height={10}>
        {brT > 0 ? <path d={`M${ta},${cyB} v14 h${(tb - ta) * brT} v-14`} fill="none" stroke={C.teal} strokeWidth={4} /> : null}
        {brB > 0 ? <path d={`M${fa},${cyB} v14 h${(fb - fa) * brB} v-14`} fill="none" stroke={C.blue} strokeWidth={4} /> : null}
        {brB > 0 ? <path d={`M${xa},${cyB} v14 h${(xb - xa) * brB} v-14`} fill="none" stroke={C.blue} strokeWidth={4} /> : null}
      </svg>
      <Cap x={ta} y={cyB + 22} at="23.8s" s={28} c={C.teal}>a type</Cap>
      <Cap x={fa} y={cyB + 22} at="25.5s" s={28} c={C.blue}>two terms</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F08: composition
export const F08: React.FC = () => {
  const S = useS();
  const T = '∘ ≡ λα, β, γ : ∗. λf : α → β. λg : β → γ. λx : α. g(fx)';
  const s = 38, x = 960 - tw(T, s) / 2, y = 270;
  const iB = ix(T, 'λα'), iF = ix(T, 'λf'), iG = ix(T, 'λg'), iX = ix(T, 'λx');
  const n = [...T].length;
  const out = S.on('20.2s') ? S.ease('20.2s', 18) * (1 - (S.on('23.3s') ? S.ease('23.3s', 18) : 0)) : 0;
  const maskT = (i: number) => {
    if (i < iB) return S.lin(0, 10);
    if (i < iF) return (S.on('1.5s') ? S.lin('1.5s', 10) : 0) * (1 - out);
    if (i < iG) return S.on('4.3s') ? S.lin('4.3s', 8) : 0;
    if (i < iX) return S.on('4.8s') ? S.lin('4.8s', 8) : 0;
    return S.on('7.0s') ? S.lin('7.0s', 8) : 0;
  };
  const body = ix(T, 'g(fx)');
  const glow = S.on('7.0s') ? Math.sin(Math.PI * S.lin('7.0s', 30)) : 0;
  const once = S.on('22.0s') ? Math.sin(Math.PI * S.lin('22.0s', 36)) : 0;
  const args = [{t: 'A', k: '8.8s', c: C.violet}, {t: 'B', k: '8.8s', c: C.violet}, {t: 'C', k: '8.8s', c: C.violet}, {t: 'F', k: '9.8s', c: C.paper}, {t: 'G', k: '9.8s', c: C.paper}];
  const R = 'λx : A. G(F x)';
  // triangle
  const P = {A: [260, 880], B: [560, 680], C: [860, 880]};
  return (
    <>
      <H color={C.teal}>Composition</H>
      <Term x={x} y={y} t={T} s={s} mask={maskT} spans={[{a: body, b: n, glow: glow + once}, {a: iB, b: iF - 1, glow: S.on('1.5s') ? Math.sin(Math.PI * S.lin('1.5s', 24)) : 0}]} />
      {once > 0 ? <div style={{position: 'absolute', left: x + body * s * 0.6 - 10, top: y - 6, width: 5 * s * 0.6 + 20, height: s * 1.3 + 12, borderRadius: 10, border: `3px solid ${rgba(C.amber, once)}`}} /> : null}
      <Cap x={x + body * s * 0.6 - 60} y={y + 64} at="7.0s" out="feed" s={26} c={C.dim}>g after f</Cap>
      {/* argument cards */}
      {args.map((a, i) => S.on(a.k) ? (
        <div key={i} style={{position: 'absolute', left: 620 + i * 110, top: 400 + (1 - S.ease(a.k, 12, (i % 3) * 3)) * 40, width: 84, height: 70, opacity: S.lin(a.k, 10, (i % 3) * 3), borderRadius: 12, background: rgba(a.c, 0.16), border: `2.5px solid ${a.c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(38, 700, a.c, true)}}>{a.t}</div>
      ) : null)}
      <Cap x={340} y={414} at="8.8s" s={30} c={C.dim}>feed it</Cap>
      {S.on('12.2s') ? (
        <>
          <L x={960 - 30} y={486} s={40} c={C.amber} o={S.lin('12.2s', 10)} mono>↓</L>
          <Term x={960 - tw(R, 48) / 2} y={540} t={R} s={48} o={S.lin('12.2s', 12)} />
          <Cap x={960 + tw(R, 48) / 2 + 40} y={552} at="12.2s" s={28} c={C.dim}>the composite</Cap>
        </>
      ) : null}
      {/* the arrow triangle */}
      {S.on('pic') ? (
        <>
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={10} height={10}>
            {(['A', 'B', 'C'] as const).map(k => <circle key={k} cx={P[k][0]} cy={P[k][1]} r={14} fill={C.violet} opacity={S.lin('pic', 10)} />)}
            {[['A', 'B', '13.9s', C.paper], ['B', 'C', '15.8s', C.paper], ['A', 'C', '16.9s', C.green]].map(([a, b, k, c]) => {
              if (!S.on(k)) return null;
              const p = S.ease(k, 16);
              const [x1, y1] = P[a as 'A'], [x2, y2] = P[b as 'A'];
              const L0 = Math.hypot(x2 - x1, y2 - y1) - 30, ang = Math.atan2(y2 - y1, x2 - x1);
              const sx = x1 + Math.cos(ang) * 18, sy = y1 + Math.sin(ang) * 18;
              const ex = sx + Math.cos(ang) * L0 * p, ey = sy + Math.sin(ang) * L0 * p;
              return <g key={a + b}><line x1={sx} y1={sy} x2={ex} y2={ey} stroke={c} strokeWidth={5} strokeLinecap="round" />{p > 0.9 ? <polygon points="0,0 -18,-9 -18,9" fill={c} transform={`translate(${ex},${ey}) rotate(${ang * 180 / Math.PI})`} /> : null}</g>;
            })}
          </svg>
          {(['A', 'B', 'C'] as const).map(k => <L key={k} x={P[k][0] - 12} y={P[k][1] + (k === 'B' ? -66 : 22)} s={36} c={C.violet} mono wt={700} o={S.lin('pic', 10)}>{k}</L>)}
          <Cap x={330} y={740} at="13.9s" s={34} c={C.paper} mono wt={700}>F</Cap>
          <Cap x={740} y={740} at="15.8s" s={34} c={C.paper} mono wt={700}>G</Cap>
          {S.on('16.9s') ? <Term x={560 - tw(R, 32) / 2} y={920} t={R} s={32} o={S.lin('16.9s', 12, 6)} /> : null}
        </>
      ) : null}
      {/* generics */}
      {out > 0 ? (
        <div style={{position: 'absolute', left: lerp(x + iB * s * 0.6, 1150, out), top: lerp(y, 720, out), opacity: Math.min(1, out * 2)}}>
          <div style={{padding: '10px 22px', borderRadius: 14, background: rgba(C.teal, 0.14), border: `2.5px solid ${C.teal}`}}>
            <Term x={0} y={0} t="⟨α, β, γ⟩" s={44} spans={[{a: 0, b: 9, c: C.teal}]} style={{position: 'relative'}} />
          </div>
        </div>
      ) : null}
      <Cap x={1150} y={830} at="20.2s" out="23.3s" s={30} c={C.teal}>what programmers call generics</Cap>
      <Illus x={1150} y={890} at="20.2s" />
      <Cap x={1150} y={660} at="23.3s" s={28} c={C.dim}>write it once, pass in the types</Cap>
      <Illus x={1620} y={150} at="pic" />
    </>
  );
};
