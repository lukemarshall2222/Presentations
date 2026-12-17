// Scenes for section 1: Simple types in ninety seconds
import React from 'react';
import {C, H, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {Term, Plate, Grid, gridCell, Cap, L, Rule, Tag, Shelf, Flag, Brace, Badge, tw, chx, ix, lerp, txt, clamp01} from '../motifs';

// ---------------------------------------------------------------- F03: types and judgements
export const F03: React.FC = () => {
  const S = useS();
  const shrink = S.on('judge') ? S.ease('judge', 22) : 0;
  // the grammar tree, drawn in its own box so it can shrink to the corner
  const leaf = (k: string, d = 0) => (S.on(k) ? S.ease(k, 14, d) : 0);
  const n1 = leaf('5.3s'), n2 = leaf('8.9s');
  const tree = (
    <div style={{position: 'absolute', left: 0, top: 0, width: 900, height: 520}}>
      <Term x={450 - tw('T = V | T → T', 48) / 2} y={0} t="T = V | T → T" s={48} spans={[{a: 0, b: 1, c: C.violet}, {a: 4, b: 5, c: C.violet}, {a: 8, b: 9, c: C.violet}, {a: 12, b: 13, c: C.violet}]} />
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={900} height={520}>
        {n1 > 0 ? <g opacity={n1} stroke={C.violet} strokeWidth={4}><line x1={330} y1={300} x2={230} y2={420} /><line x1={330} y1={300} x2={430} y2={420} /></g> : null}
        {n2 > 0 ? <g opacity={n2} stroke={C.violet} strokeWidth={4}><line x1={500} y1={170} x2={330} y2={270} /><line x1={500} y1={170} x2={670} y2={420} /></g> : null}
      </svg>
      {['α', 'β', 'γ'].map((g, i) => {
        const p = leaf('3.9s', i * 4);
        const X = [230, 430, 670][i];
        return p > 0 ? <div key={g} style={{position: 'absolute', left: X - 36, top: lerp(300, 420, p), width: 72, height: 66, opacity: p, borderRadius: 14, background: rgba(C.violet, 0.2), border: `2.5px solid ${C.violet}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(40, 700, C.violet, true)}}>{g}</div> : null;
      })}
      {n1 > 0 ? <div style={{position: 'absolute', left: 330 - 34, top: 270, width: 68, height: 60, borderRadius: 30, opacity: n1, background: C.panel2, border: `2.5px solid ${C.violet}`}}><Term x={34 - 14.4} y={8} t="→" s={36} /></div> : null}
      {n1 > 0 ? <Term x={110} y={240} t="α → β" s={30} o={n1 * (1 - shrink)} /> : null}
      {n2 > 0 ? <div style={{position: 'absolute', left: 500 - 34, top: 140, width: 68, height: 60, borderRadius: 30, opacity: n2, background: C.panel2, border: `2.5px solid ${C.violet}`}}><Term x={34 - 14.4} y={8} t="→" s={36} /></div> : null}
      {n2 > 0 ? <Term x={570} y={150} t="(α → β) → γ" s={30} o={n2 * (1 - shrink)} /> : null}
      {n2 > 0 ? <L x={150} y={90} s={30} c={C.dim} o={S.lin('8.9s', 12, 8) * (1 - shrink)}><span style={{color: C.violet}}>σ → τ</span>: functions from σ to τ</L> : null}
    </div>
  );
  const J = 'Γ ⊢ M : σ', js = 84;
  const jx = 960 - tw(J, js) / 2, jy = 300;
  const br = (k: string) => (S.on(k) ? S.ease(k, 12) : 0);
  const shelf = S.on('17.2s') ? S.ease('17.2s', 16) : 0;
  const bx = S.on('binder') ? S.ease('binder', 14) : 0;
  const B = 'λx : σ. M', bs = 64;
  const bxx = 960 - tw(B, bs) / 2, byy = 800;
  return (
    <>
      <H color={C.blue}>Types and judgements</H>
      <div style={{position: 'absolute', left: lerp(510, 1360, shrink), top: lerp(270, 250, shrink), transform: `scale(${lerp(1, 0.6, shrink)})`, transformOrigin: '0 0'}}>{tree}</div>
      <Illus x={1620} y={150} at="3.9s" />
      {S.on('judge') ? (
        <>
          <Term x={jx} y={jy} t={J} s={js} o={S.lin('judge', 12)} mask={i => clamp01((S.f - S.at('judge') - i * 2) / 4)} />
          <Brace x={chx(jx, js, 0) - 30} y={jy + js * 1.3 + 4} w={60} label="context" c={C.slate} p={br('12.3s')} />
          <Brace x={chx(jx, js, 4) - 30} y={jy + js * 1.3 + 4} w={60} label="term" c={C.paper} p={br('13.4s')} />
          <Brace x={chx(jx, js, 8) - 30} y={jy + js * 1.3 + 4} w={60} label="type" c={C.violet} p={br('14.3s')} />
          <Cap x={960 - 500} y={520} w={1000} center at="12.3s" s={30} c={C.dim}>in context Γ, term M has type σ</Cap>
        </>
      ) : null}
      {shelf > 0 ? (
        <>
          <Shelf x={150} y={600} w={330} h={190} o={shelf} />
          <Tag x={176} y={624} t="x : σ" s={34} o={shelf} />
          <Tag x={176} y={704} t="y : τ" s={34} o={S.lin('17.2s', 12, 6)} />
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: 0.5 * shelf}} width={10} height={10}>
            <path d={`M340,650 C600,620 ${chx(jx, js, 4)},560 ${chx(jx, js, 4) - 10},${jy + js * 1.3 + 8}`} fill="none" stroke={C.slate} strokeWidth={2.5} strokeDasharray="6 7" />
            <path d={`M340,730 C620,720 ${chx(jx, js, 4) + 20},580 ${chx(jx, js, 4) + 10},${jy + js * 1.3 + 8}`} fill="none" stroke={C.slate} strokeWidth={2.5} strokeDasharray="6 7" />
          </svg>
          <Cap x={150} y={810} at="17.2s" s={26} c={C.slate}>types of the free variables</Cap>
        </>
      ) : null}
      {bx > 0 ? (
        <>
          <Term x={bxx} y={byy} t={B} s={bs} o={bx}
            spans={[{a: 0, b: 1, glow: S.on('19.2s') ? Math.sin(Math.PI * S.lin('19.2s', 24)) : 0}, {a: 2, b: 6, o: S.on('19.2s') ? S.ease('19.2s', 10) : 0, dx: S.on('19.2s') ? (1 - S.ease('19.2s', 10)) * 40 : 40}]}
            wires={[{a: 1, b: [8], c: C.blue, p: S.on('20.9s') ? S.ease('20.9s', 14) : 0, h: 50}]} />
          <Cap x={bxx + tw(B, bs) + 40} y={byy + 18} at="20.9s" s={28} c={C.blue}>binds x in M</Cap>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- F04: three rules, and flags
const COLX = [100, 690, 1280], CW4 = 540;
export const F04: React.FC = () => {
  const S = useS();
  const fl = S.on('flags') ? S.ease('flags', 24) : 0;
  const demo = 1 - fl;
  const pos = (i: number) => ({x: lerp(COLX[i], 100, fl), y: lerp(250, 250 + i * 215, fl), k: lerp(1, 0.86, fl)});
  const rules = [
    {name: 'var', c: C.paper, prem: [], concl: 'Γ ⊢ x : σ', side: 'if x : σ ∈ Γ', at: '3.4s'},
    {name: 'appl', c: C.amber, prem: ['Γ ⊢ M : σ → τ', 'Γ ⊢ N : σ'], concl: 'Γ ⊢ MN : τ', at: 'appl'},
    {name: 'abst', c: C.blue, prem: ['Γ, x : σ ⊢ M : τ'], concl: 'Γ ⊢ λx : σ. M : σ → τ', at: 'abst'},
  ];
  // var demo
  const cp = S.on('5.7s') ? S.ease('5.7s', 16) : 0;
  // appl demo
  const slide = S.on('10.6s') ? S.ease('10.6s', 14) : 0;
  const flash = S.on('10.6s') ? Math.sin(Math.PI * clamp01((S.f - S.at('10.6s') - 10) / 14)) : 0;
  const gives = S.on('12.0s') ? S.ease('12.0s', 12) : 0;
  // abst demo
  const tagIn = S.on('17.0s') ? S.ease('17.0s', 12) : 0;
  const lam = S.on('19.3s') ? S.ease('19.3s', 12) : 0;
  const mv = S.on('24.1s') ? S.ease('24.1s', 18) : 0;
  const ax = COLX[2], dy = 560;
  return (
    <>
      <H color={C.blue}>Three rules, and flags</H>
      {rules.map((r, i) => {
        if (!S.on(r.at)) return null;
        const p = pos(i);
        const inn = S.ease(r.at, 14);
        return <Rule key={r.name} x={p.x} y={p.y + (1 - inn) * 40} w={CW4} name={r.name} c={r.c} prem={r.prem} concl={r.concl} side={r.side} s={26} o={inn} scale={p.k} />;
      })}
      {/* pins */}
      {demo > 0 ? (
        <div style={{opacity: demo}}>
          {/* var */}
          {S.on('3.4s') ? (
            <>
              <Shelf x={130} y={dy} w={220} h={90} o={S.lin('3.4s', 12)} />
              <Tag x={150} y={dy + 18} t="x : σ" s={32} o={S.lin('3.4s', 12)} />
              <Term x={180} y={dy + 220} t="x" s={48} o={S.lin('3.4s', 12)} />
              {cp > 0 ? <Term x={lerp(150 + 10 + 4 * 19.2, 180 + 4 * 28.8, cp)} y={lerp(dy + 26, dy + 220, cp)} t="σ" s={lerp(32, 48, cp)} /> : null}
              {cp > 0.9 ? <Term x={180 + 28.8} y={dy + 220} t=" :" s={48} o={S.lin('5.7s', 8, 12)} /> : null}
              <Cap x={130} y={dy + 310} at="5.7s" s={26} c={C.dim}>the declaration says σ</Cap>
            </>
          ) : null}
          {/* appl: two σ's cancel */}
          {S.on('appl') ? (
            <>
              <Term x={lerp(700, 790, slide)} y={dy + 40} t="M : σ → τ" s={40} o={S.lin('appl', 12) * (1 - gives)} spans={[{a: 4, b: 7, o: 1 - clamp01(flash * 2 - 0.4), glow: flash}]} />
              <Term x={lerp(1010, 930, slide)} y={dy + 120} t="N : σ" s={40} o={S.lin('appl', 12) * (1 - gives)} spans={[{a: 4, b: 5, o: 1 - clamp01(flash * 2 - 0.4), glow: flash}]} />
              {flash > 0 ? <div style={{position: 'absolute', left: 900 - 40 * flash, top: dy + 90 - 40 * flash, width: 80 * flash, height: 80 * flash, borderRadius: 99, background: rgba(C.amber, 0.5 * flash), boxShadow: `0 0 40px ${C.amber}`}} /> : null}
              {gives > 0 ? <Badge x={800} y={dy + 70} t="MN : τ" s={44} c={C.amber} o={gives} /> : null}
              <Cap x={720} y={dy + 230} at="12.0s" s={26} c={C.dim}>the σ's cancel; τ is left</Cap>
              <Illus x={720} y={dy + 290} t="illustration" at="10.6s" />
            </>
          ) : null}
          {/* abst: the declaration moves into the λ */}
          {S.on('17.0s') ? (
            <>
              <Shelf x={ax + 30} y={dy} w={260} h={90} o={tagIn * (1 - 0.6 * mv)} />
              <Tag x={lerp(ax + 50, ax + 80, mv)} y={lerp(dy + 18, dy + 160, mv)} t="x : σ" s={32} o={tagIn * (1 - clamp01(mv * 1.6 - 0.6))} />
              {mv < 1 ? <Term x={ax + 200} y={dy + 160} t="M : τ" s={40} o={tagIn * (1 - mv)} /> : null}
              {lam > 0 && mv < 1 ? <Term x={ax + 130} y={dy + 160} t="λx" s={40} o={lam * (1 - mv)} /> : null}
              {mv > 0 ? <Term x={ax + 60} y={dy + 160} t="λx : σ. M : σ → τ" s={40} o={mv} spans={[{a: 2, b: 6, glow: 1 - mv}, {a: 11, b: 14, glow: 1 - mv}]} /> : null}
              <Cap x={ax + 60} y={dy + 240} at="24.1s" s={26} c={C.blue}>the assumption moves into the λ</Cap>
            </>
          ) : null}
        </div>
      ) : null}
      {/* flags */}
      {S.on('30.0s') ? (() => {
        const rise = S.ease('30.0s', 14);
        const pole = S.on('30.8s') ? S.ease('30.8s', 20) * 330 : 0;
        const FX = 900, FY = 330;
        const lines = ['(1) … x …', '(2) … x …', '(3) … x …'];
        return (
          <>
            <Flag x={FX} y={FY + (1 - rise) * 60} t="x : σ" s={36} o={rise} pole={pole} />
            {lines.map((t, i) => {
              const lit = S.on('32.2s') ? S.lin('32.2s', 8, i * 7) : 0;
              return <Term key={i} x={FX + 50} y={FY + 90 + i * 85} t={t} s={36} o={0.25 + 0.75 * lit} spans={[{a: 8, b: 9, c: lit > 0.5 ? C.slate : undefined, glow: lit * 0.5}]} />;
            })}
            {pole > 0 ? <Term x={FX + 50} y={FY + 90 + 3 * 85 + 90} t="(4) … no x here" s={36} o={0.25 * S.lin('30.8s', 10)} /> : null}
            <Cap x={FX + 520} y={FY + 110} w={380} at="32.2s" s={28} c={C.slate}>lines beside the pole may use x : σ</Cap>
            <Illus x={1620} y={150} at="30.0s" />
          </>
        );
      })() : null}
    </>
  );
};

// ---------------------------------------------------------------- F05: safe, and rigid
export const F05: React.FC = () => {
  const S = useS();
  const red = 'three →β three';
  const rx = 640, ry = 290, rs = 44;
  const lhs = '(λx : nat. x) three';
  const full = lhs + ' →β three';
  const top = S.on('grid') ? 1 - 0.55 * S.ease('grid', 16) : 1;
  const tryB = S.on('3.9s') ? S.lin('3.9s', 24) : 0;
  const ride = S.on('5.8s') ? S.ease('5.8s', 22) : 0;
  const end = S.on('9.0s') ? S.ease('9.0s', 10) : 0;
  const ax0 = rx + tw(lhs + ' ', rs), ax1 = ax0 + tw('→β', rs);
  void red;
  // grid
  const gx = 100, gy = 590, gw = 720, gh = 400;
  const g = S.on('grid') ? S.ease('grid', 16) : 0;
  const cl = S.on('13.5s') ? S.ease('13.5s', 12) : 0;
  const c0 = gridCell(gx, gy, 0, gw, gh, 24);
  // copies
  const copies = [{t: 'λx : bool. x', b: 'bool → bool', k: '23.0s'}, {t: 'λx : nat → nat. x', b: '(nat → nat) → nat → nat', k: '23.4s'}, {t: 'λx : bool → bool. x', b: '…', k: '24.0s'}, {t: 'λx : … . x', b: '…', k: '24.3s'}];
  const run = S.on('24.0s') ? S.ease('24.0s', 30) : 0;
  return (
    <>
      <H color={C.blue}>Safe, and rigid</H>
      <div style={{opacity: top}}>
        <Term x={rx} y={ry} t={full} s={rs} o={S.lin(0, 12)} />
        {/* the type badge riding the reduction */}
        <Badge x={lerp(rx + tw('(λx : nat. x) ', rs) - 10, rx + tw(lhs + ' →β ', rs) - 10, ride)} y={ry + 74} t=": nat" s={30} />
        {tryB > 0 && tryB < 1 ? <Badge x={rx + tw('(λx : nat. x) ', rs) - 10 + 160 * tryB} y={ry + 74 + 60 * tryB * tryB} t=": bool" s={30} c={C.red} o={1 - tryB} /> : null}
        {end > 0 ? <div style={{position: 'absolute', left: ax1 + 6, top: ry + 6, width: 8, height: 46, borderRadius: 4, background: C.green, opacity: end}} /> : null}
        {ride > 0 && ride < 1 ? <div style={{position: 'absolute', left: ax0, top: ry + 60, width: (ax1 - ax0) * ride, height: 4, background: C.amber}} /> : null}
        {[{t: 'Uniqueness of Types', k: '3.9s'}, {t: 'Subject Reduction', k: '5.8s'}, {t: 'Strong Normalisation', k: '9.0s'}].map((u, i) => (
          <Cap key={i} x={260 + i * 480} y={ry + 170} w={440} center at={u.k} s={34} c={C.green} wt={700}>{u.t}</Cap>
        ))}
      </div>
      {/* the grid, small */}
      <Grid x={gx} y={gy} w={gw} h={gh} s={24} o={g} cells={[{c: C.blue, p: cl, t: cl > 0 ? (
        <div style={{position: 'absolute', inset: 0}}>
          <Term x={(c0.w - tw('λx : σ. M', 30)) / 2} y={18} t="λx : σ. M" s={30} o={cl} />
          {S.on('16.3s') ? <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={c0.w} height={c0.h}><line x1={60} y1={c0.h - 40} x2={c0.w - 80} y2={c0.h - 40} stroke={C.amber} strokeWidth={4} opacity={S.lin('16.3s', 10)} /><polygon points={`${c0.w - 80},${c0.h - 52} ${c0.w - 60},${c0.h - 40} ${c0.w - 80},${c0.h - 28}`} fill={C.amber} opacity={S.lin('16.3s', 10)} /></svg> : null}
          {S.on('16.3s') ? <L x={14} y={c0.h - 58} s={22} c={C.amber} o={S.lin('16.3s', 10)}>term</L> : null}
          {S.on('16.3s') ? <L x={c0.w - 56} y={c0.h - 58} s={22} c={C.amber} o={S.lin('16.3s', 10)}>term</L> : null}
        </div>) : undefined}, {}, {}, {}]} />
      <Cap x={c0.x} y={gy + gh + 6} at="19.0s" s={28} c={C.blue} wt={700}>first order</Cap>
      {/* rigid: copies multiplying */}
      {S.on('rigid') ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, WebkitMaskImage: 'linear-gradient(90deg, #000 0, #000 1620px, transparent 1880px)'}}>
          {[{t: 'λx : nat. x', b: 'nat → nat', k: 'rigid'}, ...copies].map((cp, i) => {
            if (!S.on(cp.k)) return null;
            const p = S.ease(cp.k, 14);
            const X = 880 + i * 340 + run * 0;
            return (
              <div key={i} style={{position: 'absolute', left: lerp(900, X, p), top: 590, opacity: Math.min(1, p * 2)}}>
                {cp.t ? <Plate x={0} y={0} w={320} h={70} c={rgba(C.paper, 0.6)} fill="linear-gradient(180deg, #3a3f49, #2b2f37)" /> : null}
                {cp.t ? <Term x={160 - tw(cp.t, 26) / 2} y={17} t={cp.t} s={26} /> : <L x={110} y={10} s={44} c={C.dim}>…</L>}
                {cp.b !== '…' ? <Plate x={0} y={74} w={320} h={50} c={C.violet} fill={rgba(C.violet, 0.12)} glow={S.on('22.5s') && i === 0 ? Math.sin(Math.PI * S.lin('22.5s', 16)) : 0} /> : null}
                {cp.b !== '…' ? <Term x={160 - tw(cp.b, 22) / 2} y={85} t={cp.b} s={22} /> : null}
              </div>
            );
          })}
          <Cap x={880} y={730} at="24.0s" s={30} c={C.dim}>one copy per type</Cap>
          </div>
      ) : null}
      <Illus x={1620} y={150} at="rigid" />
      {/* weak: the strip of number functions */}
      {S.on('weak') ? (
        <div style={{position: 'absolute', left: 900, top: 856, width: 920, height: 110}}>
          <L x={0} y={-44} s={24} c={C.dim} o={S.lin('weak', 10)}>FOR EXAMPLE, on numbers:</L>
          {['addition', 'multiplication', '', '', '', ''].map((t, i) => {
            const lit = i === 0 ? (S.on('26.5s') ? S.lin('26.5s', 8) : 0) : i === 1 ? (S.on('27.3s') ? S.lin('27.3s', 8) : 0) : 0;
            const x = [0, 200, 440, 560, 680, 800][i];
            const w = [180, 220, 100, 100, 100, 100][i];
            return <div key={i} style={{position: 'absolute', left: x, top: 10, width: w, height: 60, borderRadius: 30, opacity: S.lin('weak', 10, i * 2), background: lit ? rgba(C.green, 0.2 * lit) : '#1a1c21', border: `2.5px solid ${lit ? C.green : '#2c3038'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(24, 700, lit ? C.green : C.dim)}}>{lit ? t : ''}</div>;
          })}
          <Cap x={440} y={78} at="28.7s" s={26} c={C.dim}>and not much else</Cap>
        </div>
      ) : null}
    </>
  );
};
