// Scenes for section 0: Cold open
import React from 'react';
import {C, H, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {Term, Plate, Slot, TCard, Grid, gridCell, Cap, L, tw, chx, ix, lerp, txt, useFade} from '../motifs';

const FUSED = [
  {t: 'λx : nat. x', b: 'nat → nat', k: '5.8s'},
  {t: 'λx : bool. x', b: 'bool → bool', k: '6.9s'},
  {t: 'λx : nat → bool. x', b: '(nat → bool) → nat → bool', k: '8.0s'},
];

/** A cast token fused to its type badge: term on top, a weld seam, the badge below. */
const Fused: React.FC<{x: number; y: number; t: string; b: string; lit: number; seam: number; o?: number}> = ({x, y, t, b, lit, seam, o = 1}) => {
  const w = Math.max(tw(t, 36), tw(b, 28)) + 48;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: 190, opacity: o}}>
      <Plate x={0} y={0} w={w} h={94} c={rgba(C.paper, 0.4 + 0.5 * lit)} glow={lit} fill={`linear-gradient(180deg, #3a3f49, #2b2f37)`} />
      <Term x={(w - tw(t, 36)) / 2} y={24} t={t} s={36} />
      <Plate x={0} y={98} w={w} h={72} c={rgba(C.violet, 0.5 + 0.5 * lit)} fill={rgba(C.violet, 0.12)} />
      <Term x={(w - tw(b, 28)) / 2} y={116} t={b} s={28} />
      {seam > 0 ? <div style={{position: 'absolute', left: 6, top: 93, width: w - 12, height: 6, borderRadius: 3, background: `linear-gradient(90deg, transparent, ${C.amber} ${seam * 100}%, transparent)`, boxShadow: `0 0 14px ${C.amber}`, opacity: Math.sin(Math.PI * Math.min(1, seam * 1.2)) * 0.9 + 0.1}} /> : null}
    </div>
  );
};

export const F01: React.FC = () => {
  const S = useS();
  const fade = useFade();
  // ---- the shelf of fused castings
  const gone = S.ease('28.1s', 24);
  let fx = 130;
  const fused = FUSED.map((u, i) => {
    const w = Math.max(tw(u.t, 36), tw(u.b, 28)) + 48;
    const x0 = fx; fx += w + 60;
    const inn = S.ease('4.4s', 18, i * 5);
    const lit = S.on(u.k) ? Math.max(0.25, 1 - S.lin(u.k, 30) * 0.75) : 0;
    return <Fused key={i} x={x0 + (1 - inn) * 260 + gone * 1900} y={300} t={u.t} b={u.b} lit={S.on('4.4s') ? lit : 0} seam={S.on('11.2s') ? S.lin('11.2s', 24, i * 3) : 0} o={inn} />;
  });
  const dots = S.on('8.0s') ? S.lin('8.0s', 14) * (1 - gone) : 0;
  // ---- the mould card
  const MX = 960, MY = 640, s = 52;
  const full = 'λα : ∗. λx : α. x';
  const tx0 = MX - tw(full, s) / 2;
  const pre = S.on('22.4s') ? S.ease('22.4s', 16) : 0;
  const cardIn = S.ease('jam', 16);
  const bright = S.on('18.2s') ? S.lin('18.2s', 12) : 0;
  const cardL = lerp(tx0 + 8 * s * 0.6 - 40, tx0 - 40, pre), cardR = tx0 + tw(full, s) + 40;
  // jam
  const push = S.ease('16.2s', 10);
  const fall = S.on('slot') ? S.ease('slot', 14) : 0;
  const jam = S.on('16.2s') && !S.on('slot');
  const shake = jam && S.f < S.at('16.2s') + 18 ? Math.sin((S.f - S.at('16.2s')) * 2.2) * 6 * (1 - S.lin('16.2s', 18)) : 0;
  // drops
  const drops = [{k: '24.6s', t: 'nat', c: 'λx : nat. x'}, {k: '25.3s', t: 'bool', c: 'λx : bool. x'}, {k: '26.0s', t: 'nat → bool', c: 'λx : nat → bool. x'}];
  const ai = ix(full, 'α', 1);
  const pourNow = drops.findIndex(d => S.on(d.k) && !S.on(d.k, 21));
  const pourP = pourNow >= 0 ? S.lin(drops[pourNow].k, 8, 6) * (1 - S.lin(drops[pourNow].k, 6, 15)) : 0;
  const slotOpen = pre * (pourNow >= 0 ? 1 - 0.7 * Math.sin(Math.PI * S.lin(drops[pourNow].k, 18)) : 1);
  return (
    <>
      <H color={C.teal}>Which one is <i>the</i> identity?</H>
      <Illus x={1620} y={150} at="4.4s" />
      {/* shelf rail */}
      <div style={{position: 'absolute', left: 100, top: 486, width: 1720, height: 12, borderRadius: 6, background: 'linear-gradient(180deg, #4a5060, #343947)', opacity: S.lin('4.4s', 12)}} />
      {fused}
      {dots > 0 ? <L x={fx + 10} y={350} s={56} c={C.dim} o={dots} wt={800}>· · ·</L> : null}
      <Cap x={1420} y={430} at="11.2s" out="jam" s={28} c={C.dim}>stuck at one type each</Cap>
      {/* the mould card */}
      {S.on('jam') ? (
        <>
          <Plate x={cardL} y={MY - 30} w={cardR - cardL} h={s * 1.3 + 60} c={pre > 0 ? C.teal : rgba(C.paper, 0.5 + 0.4 * bright)} glow={bright * 0.6} o={cardIn} style={{transform: `translateY(${(1 - cardIn) * 40}px)`}} />
          <Slot x={MX} y={MY - 30} R={30} open={slotOpen} o={pre} glow={pourP} />
          <Term x={tx0} y={MY + (1 - cardIn) * 40} t={full} s={s} o={cardIn}
            mask={i => (i < 8 ? pre : 1)}
            spans={[{a: 0, b: 8, dx: -(1 - pre) * 80}, ...(pourP > 0 || S.on('24.6s') ? [{a: ai, b: ai + 1, c: pourNow >= 0 ? C.violet : C.violet, glow: pourP}] : [])]}
            wires={[{a: 1, b: [ai], c: C.teal, below: true, p: S.on('22.4s') ? S.ease('22.4s', 18, 8) : 0}]} />
          {/* the socket */}
          {pre < 1 ? (
            <div style={{position: 'absolute', left: cardL - 30, top: MY - 8, width: 60, height: 62, borderRadius: 10, opacity: cardIn * (1 - pre), border: `3px solid ${jam ? C.red : C.violet}`, background: rgba(jam ? C.red : C.violet, jam ? 0.3 : 0.14), boxShadow: jam ? `0 0 26px ${C.red}` : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(34, 700, jam ? C.red : C.violet, true)}}>α</div>
          ) : null}
        </>
      ) : null}
      {/* the plug that jams */}
      {S.on('16.2s') && fall < 1 ? (
        <div style={{position: 'absolute', left: lerp(cardL - 420, cardL - 230, push) + shake, top: MY - 4 + fall * 300, opacity: 1 - fall, transform: `rotate(${fall * -25}deg)`}}>
          <div style={{padding: '8px 22px', borderRadius: 12, background: '#2d3139', border: `3px solid ${C.paper}`, ...txt(32, 700, C.paper, true)}}>3 : <span style={{color: C.violet}}>nat</span></div>
        </div>
      ) : null}
      <Cap x={cardL - 420} y={MY + 80} at="16.2s" out="slot" s={34} c={C.red} mono wt={700}>α ≠ nat</Cap>
      <Cap x={MX - 300} y={MY + 110} w={600} center at="22.4s" out="24.6s" s={28} c={C.teal}>the type is an input</Cap>
      {/* type cards dropping into the slot, and the castings they make */}
      {drops.map((d, i) => {
        if (!S.on(d.k)) return null;
        const p = S.ease(d.k, 10);
        const o = 1 - S.lin(d.k, 6, 10);
        const ej = S.ease(d.k, 16, 12);
        const tx = 330 + i * 560, ty = 900;
        return (
          <React.Fragment key={i}>
            {o > 0 ? <TCard x={MX} y={lerp(MY - 230, MY - 40, p)} t={d.t} s={30} o={o} scale={lerp(1, 0.6, p)} /> : null}
            {S.on(d.k, 12) ? (
              <div style={{position: 'absolute', left: lerp(MX, tx, ej), top: lerp(MY + 40, ty, ej), transform: 'translate(-50%, -50%)', opacity: Math.min(1, ej * 3)}}>
                <div style={{position: 'relative', width: tw(d.c, 32) + 44, height: 70, borderRadius: 14, background: 'linear-gradient(180deg, #3a3f49, #2b2f37)', border: `2.5px solid ${C.teal}`, boxShadow: `0 0 ${20 * (1 - ej)}px ${C.teal}`}}>
                  <Term x={22} y={14} t={d.c} s={32} />
                </div>
              </div>
            ) : null}
          </React.Fragment>
        );
      })}
      <div style={{position: 'absolute', left: 100, top: 950, width: 1720, height: 10, borderRadius: 5, background: rgba(C.teal, 0.35), opacity: S.on('24.6s') ? S.lin('24.6s', 12) : 0}} />
      <Cap x={1500} y={964} at="28.1s" s={26} c={C.teal}>one mould, every type</Cap>
      {void fade}
    </>
  );
};

// ---------------------------------------------------------------- F02: the promise
const GX = 100, GY = 380, GW = 1000, GH = 560;

export const F02: React.FC = () => {
  const S = useS();
  const draw = S.ease(0, 16);
  const tt = S.on('2.4s') ? S.ease('2.4s', 14) : 0;
  const ty = S.on('5.4s') ? S.ease('5.4s', 14) : 0;
  const a = gridCell(GX, GY, 0, GW, GH, 28), b = gridCell(GX, GY, 1, GW, GH, 28);
  const cy = a.y + 70;
  const x1 = a.x + a.w / 2, x2 = b.x + b.w / 2;
  const cord = S.on('11.0s') ? S.ease('11.0s', 16) : 0;
  const beads = [{k: '13.4s', t: 'unique types'}, {k: '14.7s', t: 'types preserved by computing'}, {k: '18.0s', t: 'computations end'}];
  const cards = [{k: '19.6s', t: 'Nat', ty: 'Πα : ∗. (α → α) → α → α'}, {k: '20.4s', t: 'Bool', ty: 'Πα : ∗. α → α → α'}, {k: '21.3s', t: 'List', ty: 'Πβ : ∗. (α → β → β) → β → β'}];
  const only = S.on('22.6s') ? S.ease('22.6s', 14) : 0;
  return (
    <>
      <H color={C.teal}>The promise</H>
      <Illus x={1620} y={150} at="11.0s" />
      <Grid x={GX} y={GY} w={GW} h={GH} s={28} draw={draw} rowLit={S.on('0.9s') ? S.lin('0.9s', 10) : 0}
        cells={[{c: C.blue, p: tt}, {c: C.teal, p: ty}, {}, {}]} />
      {/* Π chip and three unlabelled rule cards */}
      {S.on('7.1s') ? <div style={{position: 'absolute', left: b.x + b.w - 74, top: b.y + 14, width: 56, height: 52, borderRadius: 12, background: rgba(C.teal, 0.25), border: `2.5px solid ${C.teal}`, opacity: S.lin('7.1s', 10), transform: `scale(${0.6 + 0.4 * S.sp('7.1s')})`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(34, 700, C.teal, true)}}>Π</div> : null}
      {[0, 1, 2].map(i => {
        if (!S.on('8.8s')) return null;
        const p = S.ease('8.8s', 16, i * 3);
        return <div key={i} style={{position: 'absolute', left: lerp(b.x + b.w - 70, 1180 + i * 110, p), top: lerp(b.y + 20, 400 + Math.abs(i - 1) * 16, p), width: 92, height: 120, borderRadius: 12, transform: `rotate(${(i - 1) * 8 * p}deg)`, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2.5px solid ${C.teal}`, borderTop: `6px solid ${C.teal}`, opacity: Math.min(1, p * 2)}}>
          <div style={{position: 'absolute', left: 14, right: 14, top: 40, height: 4, background: rgba(C.teal, 0.6)}} />
          <div style={{position: 'absolute', left: 14, right: 30, top: 66, height: 4, background: rgba(C.text, 0.4)}} />
          <div style={{position: 'absolute', left: 14, right: 14, top: 80, height: 3, background: rgba(C.text, 0.6)}} />
          <div style={{position: 'absolute', left: 20, right: 24, top: 92, height: 4, background: rgba(C.text, 0.4)}} />
        </div>;
      })}
      {/* the green cord and its beads */}
      {cord > 0 ? (
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={10} height={10}>
          <line x1={x1} y1={cy} x2={x1 + (x2 - x1) * cord} y2={cy} stroke={C.green} strokeWidth={6} strokeLinecap="round" />
          {beads.map((bd, i) => {
            if (!S.on(bd.k)) return null;
            const p = S.ease(bd.k, 18);
            const xe = x2 - 70 + i * 50;
            return <circle key={i} cx={lerp(x1, xe, p)} cy={cy} r={16} fill={C.green} stroke="#0d0f13" strokeWidth={3} />;
          })}
        </svg>
      ) : null}
      {beads.map((bd, i) => (
        <Cap key={i} x={b.x + 14} y={cy + 30 + i * 38} at={bd.k} s={24} c={C.green} out="22.6s">{bd.t}</Cap>
      ))}
      <Cap x={a.x + 20} y={cy + 30} at="11.0s" s={26} c={C.blue}>simple types</Cap>
      {/* the data cards rising out of the teal cell */}
      {cards.map((cd, i) => {
        if (!S.on(cd.k)) return null;
        const p = S.ease(cd.k, 20);
        const X = 1180, Y = 590 + i * 130;
        return (
          <div key={i} style={{position: 'absolute', left: lerp(b.x + 20, X, p), top: lerp(b.y + 60, Y, p), width: 640, height: 112, opacity: Math.min(1, p * 2), borderRadius: 16, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2.5px solid ${C.teal}`, boxShadow: '0 14px 30px rgba(0,0,0,0.45)'}}>
            <div style={{position: 'absolute', left: 26, top: 26, ...txt(44, 800, C.text)}}>{cd.t}</div>
            <Term x={620 - tw(cd.ty, 22) - 20} y={40} t={cd.ty} s={22} />
          </div>
        );
      })}
      {only > 0 ? (
        <div style={{position: 'absolute', left: b.x, top: b.y + b.h - 90, width: b.w, display: 'flex', justifyContent: 'center', gap: 22, opacity: only}}>
          {['Π', '∗', '→'].map(g => <div key={g} style={{width: 70, height: 64, position: 'relative', borderRadius: 12, background: rgba(C.teal, 0.2), border: `2.5px solid ${C.teal}`}}><Term x={35 - 13.2} y={3} t={g} s={44} spans={[{a: 0, b: 1, c: C.teal}]} /></div>)}
        </div>
      ) : null}
      <Cap x={b.x} y={946} w={b.w} center at="22.6s" s={30} c={C.teal} wt={700}>nothing but types</Cap>
    </>
  );
};
