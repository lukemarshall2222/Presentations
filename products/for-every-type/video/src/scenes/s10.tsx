// Scenes for section 10: The wider world
import React from 'react';
import {linearGradient} from '@remotion/effects/linear-gradient';
import {C, H, rgba, useS} from '../kit';
import {Illus, Fx} from '../fx';
import {Term, Plate, TCard, Badge, Tag, Shelf, Cap, L, Mark, Q, tw, chx, ix, lerp, txt, clamp01} from '../motifs';

// ---------------------------------------------------------------- shared bits
/** A value travelling along a lane: a small mono chip, anchored by its left edge and lane centre. */
const Val: React.FC<{x: number; y: number; t: string; o?: number; c?: string}> = ({x, y, t, o = 1, c = C.text}) => o > 0 ? (
  <div style={{position: 'absolute', left: x, top: y - 30, height: 60, minWidth: 60, padding: '0 14px', boxSizing: 'border-box', opacity: o, borderRadius: 12, background: '#2d3139', border: `2.5px solid ${C.paper}`, display: 'flex', alignItems: 'center', justifyContent: 'center', whiteSpace: 'nowrap', ...txt(32, 700, c, true)}}>{t}</div>
) : null;
const valW = (t: string) => Math.max(60, tw(t, 32) + 28);
/** A grey sealed box: no label showing. lid: 0 shut, 1 lifted. */
const Sealed: React.FC<{x: number; y: number; w: number; h: number; o?: number; lid?: number; edge?: number}> = ({x, y, w, h, o = 1, lid = 0, edge = 0}) => o > 0 ? (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
    <div style={{position: 'absolute', left: 0, top: 16, width: w, height: h - 16, borderRadius: '0 0 10px 10px', opacity: 1 - lid, background: 'linear-gradient(180deg, #5a5f69, #3d414a)', border: `2.5px solid ${C.paper}`, boxSizing: 'border-box'}} />
    <div style={{position: 'absolute', left: -6, top: 0, width: w + 12, height: 20, borderRadius: 6, background: 'linear-gradient(180deg, #737884, #565b65)', border: `2.5px solid ${edge > 0 ? C.red : C.paper}`, boxSizing: 'border-box',
      transformOrigin: '0% 100%', transform: `translateY(${-lid * 22}px) rotate(${-lid * 11}deg)`, boxShadow: edge > 0 ? `0 0 ${22 * edge}px ${C.red}, 0 0 ${8 * edge}px ${C.red}` : undefined}} />
  </div>
) : null;
/** A function card: a title term, a type socket and a value lane running through. */
const MW = 640, MH = 320;
const Machine: React.FC<{x: number; y: number; o?: number; children?: React.ReactNode}> = ({x, y, o = 1, children}) => o > 0 ? (
  <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
    <Plate x={x} y={y} w={MW} h={MH} c={rgba(C.paper, 0.6)} />
    {/* the value lane */}
    <div style={{position: 'absolute', left: x - 2, top: y + 214, width: MW + 4, height: 72, background: rgba('#000000', 0.28), borderTop: `2px solid ${rgba(C.dim, 0.4)}`, borderBottom: `2px solid ${rgba(C.dim, 0.4)}`}} />
    {children}
  </div>
) : null;

// ---------------------------------------------------------------- F30: parametricity
export const F30: React.FC = () => {
  const S = useS();
  const fX = 160, fY = 300, gX = 1080;
  const T = 'f : Πα : ∗. α → α', ts = 36;
  const laneY = fY + 250;
  const sock = {x: fX + 40, y: fY + 100, w: 220, h: 84};
  const peek = S.on('peek') ? S.ease('peek', 16) : 0;
  const leave = S.on('only') ? S.lin('only', 12) : 0;
  const dark = S.on('21.6s') ? S.lin('21.6s', 14) : 0;
  const alone = S.on('27.5s') ? S.ease('27.5s', 18) : 0;
  const keep = 1 - alone;
  const cardIn = S.on('7.8s') ? S.ease('7.8s', 14) : 0;
  const seal = S.on('11.0s') ? S.ease('11.0s', 10) : 0;
  // a value passes through f untouched
  const pv = S.on('11.0s', 10) ? S.ease('11.0s', 24, 10) : -1;
  // F: a number, then a list
  const p1 = S.on('13.1s') ? S.ease('13.1s', 30) : -1;
  const p2 = S.on('14.6s') ? S.ease('14.6s', 30) : -1;
  const lid = S.on('17.7s') ? S.ease('17.7s', 14) : 0;
  const idIn = S.on('25.8s') ? S.ease('25.8s', 16) : 0;
  const ID = 'λα : ∗. λx : α. x';
  // the type that stays: from the card title to the centre
  const TY = 'Πα : ∗. α → α';
  const tyS = lerp(ts, 60, alone);
  const tyX = lerp(fX + 30 + 4 * ts * 0.6, 960 - tw(TY, 60) / 2, alone), tyY = lerp(fY + 26, 440, alone);
  const Fo = peek * (1 - leave);
  const lane = (x0: number, p: number) => lerp(x0 - 100, x0 + MW + 20, p);
  return (
    <>
      <H color={C.teal}>Parametricity</H>
      <Illus x={1620} y={150} at="7.8s" />
      {/* f */}
      <Machine x={fX} y={fY} o={S.lin(0, 12) * keep}>
        <div style={{position: 'absolute', left: sock.x, top: sock.y, width: sock.w, height: sock.h, borderRadius: 10, border: `2.5px dashed ${rgba(C.violet, 0.7)}`, opacity: 1 - seal}} />
        <L x={sock.x + sock.w + 24} y={sock.y + 24} s={26} c={C.dim}>{seal > 0.5 ? 'a sealed box' : 'the type it is given'}</L>
        <Sealed x={sock.x} y={sock.y} w={sock.w} h={sock.h} o={seal} />
        {pv >= 0 ? <Val x={lane(fX, pv)} y={laneY} t="3" o={Math.min(1, pv * 6) * (1 - dark)} /> : null}
        {dark > 0 ? <div style={{position: 'absolute', left: fX + 3, top: fY + 86, width: MW - 6, height: MH - 89, borderRadius: '0 0 16px 16px', background: rgba('#05060a', 0.72 * dark)}} /> : null}
      </Machine>
      <Term x={fX + 30} y={fY + 26} t={T} s={ts} o={S.lin(0, 12)} mask={i => (i < 4 ? keep : 0)} />
      <Term x={tyX} y={tyY} t={TY} s={tyS} o={S.lin(0, 12)} />
      {cardIn > 0 && seal < 1 ? <TCard x={sock.x + sock.w / 2} y={lerp(fY - 40, sock.y + sock.h / 2, cardIn)} t="nat" s={30} o={Math.min(1, cardIn * 2) * (1 - seal)} /> : null}
      {/* F, for example: it peeks */}
      {Fo > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: Fo}}>
          <Machine x={gX} y={fY}>
            <Term x={gX + 30} y={fY + 26} t="F" s={ts} />
            <Illus x={gX} y={fY - 46} t="for example" />
            <L x={gX + 300} y={fY + 30} s={28} c={C.amber}>overloaded</L>
            {lid > 0 ? <TCard x={sock.x - fX + gX + sock.w / 2} y={sock.y + sock.h / 2 + 8} t="list" s={30} o={lid} /> : null}
            <Sealed x={sock.x - fX + gX} y={sock.y} w={sock.w} h={sock.h} lid={lid} edge={lid} />
            {p1 >= 0 ? <Val x={lane(gX, p1)} y={laneY} t={p1 < 0.5 ? '3' : '4'} o={Math.min(1, p1 * 6) * (p2 >= 0 ? 1 - Math.min(1, p2 * 5) : 1)} /> : null}
            {p2 >= 0 ? <Val x={p2 < 0.5 ? lane(gX, p2) - valW('[1, 2]') + 60 : lane(gX, p2)} y={laneY} t={p2 < 0.5 ? '[1, 2]' : '[]'} o={Math.min(1, p2 * 6)} /> : null}
          </Machine>
          <Cap x={gX} y={fY + MH + 30} at="17.7s" s={30} c={C.red} wt={700}>not parametric</Cap>
        </div>
      ) : null}
      {/* the only term that fits */}
      {idIn > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: Math.min(1, idIn * 2) * keep}}>
          <Plate x={gX + (1 - idIn) * 200} y={fY + 90} w={tw(ID, 40) + 60} h={96} c={C.teal} glow={0.4} />
          <Term x={gX + 30 + (1 - idIn) * 200} y={fY + 112} t={ID} s={40} />
          <L x={gX} y={fY + 206} s={28} c={C.dim} w={MW}>essentially the only term that fits</L>
        </div>
      ) : null}
      <Cap x={460} y={540} w={1000} center at="27.5s" s={34} c={C.text} wt={700}>the type alone tells you what it does</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F31: self-application, tamed
export const F31: React.FC = () => {
  const S = useS();
  const T0 = 'λx. xx', s0 = 64;
  const x0 = 960 - tw(T0, s0) / 2, y0 = 240;
  const typed = S.on('typed') ? S.lin('typed', 12) : 0;
  const erase = S.on('erase') ? S.ease('erase', 14) : 0;
  const slide = S.on('erase', 10) ? S.ease('erase', 16, 10) : 0;
  const grow = S.on('erase', 26) ? S.ease('erase', 14, 26) : 0;
  const labs = S.on('2.8s') ? S.lin('2.8s', 10) * (1 - typed) : 0;
  const ly = y0 + s0 * 1.3 + 16;
  // the illustration: the argument's required size keeps outgrowing the function
  const il = S.on('4.0s') ? S.lin('4.0s', 6) * (1 - typed) : 0;
  const k = S.on('4.0s') ? Math.min(3, (S.f - S.at('4.0s')) / 8) : 0;
  const A = 70 * Math.pow(1.4, k), B = A * 1.4, cy = 560;
  // the casting
  const fx1 = chx(x0, s0, 4), fx2 = chx(x0, s0, 5);
  const badge = S.on('8.6s') ? S.ease('8.6s', 14) : 0;
  const LX = 180, LY = 500, LW = 640, LH = 220;
  const BIG = 'x (σ → σ) : (σ → σ) → σ → σ';
  const SM = 'x σ : σ → σ', smW = tw(SM, 30) + 44, smH = 64;
  const cav = {x: LX + 24, y: LY + 104, w: smW + 30, h: smH + 26};
  const feed1 = S.on('10.8s') ? S.ease('10.8s', 14) : 0;
  const big = S.on('10.8s', 12) ? S.ease('10.8s', 16, 12) : 0;
  const feed2 = S.on('15.2s') ? S.ease('15.2s', 14) : 0;
  const small = S.on('15.2s', 12) ? S.ease('15.2s', 16, 12) : 0;
  const seat = S.on('18.6s') ? S.ease('18.6s', 18) : 0;
  const smX = lerp(1200, cav.x + 15, seat), smY = lerp(LY + 20, cav.y + 13, seat);
  const FULL = 'λx : (Πα : ∗. α → α). x (σ → σ)(x σ)', fs = 36;
  const fa = [...FULL], fl = fa.length;
  const fX = 960 - tw(FULL, fs) / 2, fY = 820;
  const a1 = ix(FULL, ').') + 1, a2 = ix(FULL, '(σ');
  const isAnn = (i: number) => (i >= 2 && i < a1) || (i >= a2 && i < a2 + 7) || i === fl - 3 || i === fl - 2 || i === a2 + 7 || i === fl - 1;
  // what is left after erasing: λ x . x x, closing up into λx. xx where the term stands
  const keep = [0, 1, a1, a1 + 2, a2 + 8], dest = [0, 1, 2, 4, 5];
  const kX = 960 - tw(T0, fs) / 2;
  const kSpans = keep.map((ki, j) => ({a: ki, b: ki + 1, dx: slide * (kX + dest[j] * fs * 0.6 - (fX + ki * fs * 0.6))}));
  const write = S.on('18.6s', 10) ? S.f - S.at('18.6s', 10) : -1;
  const gone = 1 - erase;
  const LOOP = '(λx. xx)(λx. xx)', ls = 56;
  const lx = 960 - tw(LOOP, ls) / 2, lyy = 480;
  const loop = S.on('25.5s') ? S.ease('25.5s', 16) : 0;
  return (
    <>
      <H color={C.teal}>Self-application, tamed</H>
      {/* the forbidden term, grey; it leaves when the types are erased below */}
      <Term x={x0} y={y0} t={T0} s={s0} spans={[{a: 0, b: 6, c: C.dim}]} o={1 - erase} />
      {labs > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: labs}}>
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={10} height={10}>
            <path d={`M${fx1},${y0 + s0 * 1.2} L${fx1 - 30},${ly + 6}`} stroke={C.dim} strokeWidth={2.5} fill="none" />
            <path d={`M${fx2},${y0 + s0 * 1.2} L${fx2 + 30},${ly + 6}`} stroke={C.dim} strokeWidth={2.5} fill="none" />
          </svg>
          <L x={fx1 - 250} w={210} y={ly} s={28} c={C.text} style={{textAlign: 'right'}}>function</L>
          <L x={fx2 + 40} y={ly} s={28} c={C.text}>argument</L>
        </div>
      ) : null}
      {il > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: il}}>
          <div style={{position: 'absolute', left: 900 - A, top: cy - A / 2, width: A, height: A, borderRadius: 10, background: 'linear-gradient(180deg, #4a4f59, #353941)', border: `2.5px solid ${C.paper}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(30, 700, C.text, true)}}>x</div>
          <div style={{position: 'absolute', left: 940, top: cy - B / 2, width: B, height: B, borderRadius: 10, border: `3px dashed ${C.amber}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(30, 700, C.amber, true)}}>x</div>
          <L x={900 - 300} w={290} y={cy + 150} s={24} c={C.dim} style={{textAlign: 'right'}}>function</L>
          <L x={950} y={cy + 150} s={24} c={C.amber}>the argument it needs</L>
          <Illus x={1620} y={150} />
          {S.on('4.9s') ? <Mark x={1350} y={cy} s={64} o={S.lin('4.9s', 6)} /> : null}
        </div>
      ) : null}
      {/* λ2: x is polymorphic */}
      <L x={x0 - 200} y={y0 + 10} s={44} mono c={C.teal} wt={700} o={typed * gone}>λ2</L>
      {badge > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: badge * gone}}>
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={10} height={10}>
            <line x1={chx(x0, s0, 1)} y1={y0 + s0 * 1.2} x2={chx(x0, s0, 1)} y2={y0 + 120} stroke={C.violet} strokeWidth={2.5} />
          </svg>
          <Badge x={chx(x0, s0, 1) - (tw('Πα : ∗. α → α', 28) + 28) / 2} y={y0 + 120} t="Πα : ∗. α → α" s={28} />
          <Shelf x={100} y={340} w={280} h={70} />
          <Tag x={120} y={347} t="σ : ∗" s={28} typ />
        </div>
      ) : null}
      {/* one mould cast at two sizes */}
      {feed1 > 0 && big < 1 ? <TCard x={lerp(fx1, LX + LW / 2, feed1)} y={lerp(y0 + 40, LY + 20, feed1)} t="σ → σ" s={30} o={1 - big} /> : null}
      {big > 0 ? (
        <div style={{position: 'absolute', left: LX, top: LY, width: LW, height: LH, opacity: Math.min(1, big * 2) * gone, transform: `scale(${lerp(0.4, 1, big)})`, transformOrigin: '50% 0%', borderRadius: 16, background: 'linear-gradient(180deg, #3a3f49, #2b2f37)', border: `2.5px solid ${C.teal}`, boxSizing: 'border-box'}}>
          <Term x={22} y={22} t={BIG} s={32} />
          <div style={{position: 'absolute', left: cav.x - LX, top: cav.y - LY, width: cav.w, height: cav.h, borderRadius: 12, border: `3px dashed ${seat > 0.9 ? C.green : rgba(C.violet, 0.8)}`, boxSizing: 'border-box', background: rgba('#000000', 0.25)}} />
          <Term x={cav.x - LX + (cav.w - tw('σ → σ', 30)) / 2} y={cav.y - LY + 26} t="σ → σ" s={30} o={0.5 * (1 - seat)} />
          <L x={cav.x - LX + cav.w + 24} y={cav.y - LY + 30} s={26} c={C.dim}>its input</L>
        </div>
      ) : null}
      {feed2 > 0 && small < 1 ? <TCard x={lerp(fx2, 1200 + smW / 2, feed2)} y={lerp(y0 + 40, LY + 20, feed2)} t="σ" s={30} o={1 - small} /> : null}
      {small > 0 ? (
        <div style={{position: 'absolute', left: smX, top: smY, width: smW, height: smH, opacity: Math.min(1, small * 2) * gone, transform: `scale(${lerp(0.4, 1, small)})`, transformOrigin: '50% 0%', borderRadius: 12, background: 'linear-gradient(180deg, #3a3f49, #2b2f37)', border: `2.5px solid ${seat > 0.9 ? C.green : C.teal}`, boxSizing: 'border-box', boxShadow: seat > 0.9 ? `0 0 18px ${rgba(C.green, 0.6)}` : undefined}}>
          <Term x={20} y={11} t={SM} s={30} />
        </div>
      ) : null}
      {write >= 0 && grow < 1 ? <Term x={fX} y={fY} t={FULL} s={fs} o={1 - grow} spans={kSpans} mask={i => clamp01(write - i) * (isAnn(i) ? 1 - erase : 1)} /> : null}
      {grow > 0 ? <Term x={960 - tw(T0, 56) / 2} y={fY - 13} t={T0} s={56} o={grow} /> : null}
      {/* the loop still has no type */}
      {loop > 0 ? (
        <>
          <Term x={lx} y={lyy} t={LOOP} s={ls} o={loop} />
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: loop}} width={10} height={10}>
            <defs><marker id="lh31" viewBox="0 0 10 10" markerWidth="22" markerHeight="22" refX="8" refY="5" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" fill={C.red} /></marker></defs>
            <path d={`M${lx + tw(LOOP, ls) * 0.75},${lyy - 6} C${lx + tw(LOOP, ls) * 0.75},${lyy - 90} ${lx + tw(LOOP, ls) * 0.25},${lyy - 90} ${lx + tw(LOOP, ls) * 0.25},${lyy - 12}`} fill="none" stroke={C.red} strokeWidth={4} markerEnd="url(#lh31)" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - loop} />
          </svg>
        </>
      ) : null}
      <Cap x={460} y={lyy + 100} w={1000} center at="27.3s" s={34} c={C.red} wt={700}>no type</Cap>
      <Cap x={460} y={lyy + 170} w={1000} center at="29.8s" s={34} c={C.green} wt={700}>every computation ends</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F32: a circle that holds
export const F32: React.FC = () => {
  const S = useS();
  const PT = 'Πα : ∗. α → α', ps = 36;
  const pw = tw(PT, ps) + 48, ph = 74;
  const cardIn = S.on('0.5s') ? S.ease('0.5s', 14) : 0;
  const region = S.on('4.7s') ? S.ease('4.7s', 18) : 0;
  const drop = S.on('4.7s', 10) ? S.ease('4.7s', 18, 10) : 0;
  const cx = 960, cyc = lerp(300, 600, drop);
  const px = cx - pw / 2, py = cyc - ph / 2;
  const ax = px + 24 + 1 * ps * 0.6, ay = py; // the Πα
  const cards = [
    {t: 'nat', x: 560, y: 430}, {t: 'nat → bool', x: 560, y: 600}, {t: 'bool', x: 560, y: 770},
    {t: 'bool → nat', x: 1360, y: 430}, {t: 'nat → nat', x: 1360, y: 600}, {t: 'bool → bool', x: 1360, y: 770},
  ];
  const sweep = (j: number) => (S.on('7.3s') ? S.ease('7.3s', 8, j * 3) : 0);
  const loop = S.on('8.2s') ? S.ease('8.2s', 16) : 0;
  const red = S.on('16.2s') ? S.lin('16.2s', 10) : 0;
  const green = S.on('19.9s') ? S.lin('19.9s', 10) : 0;
  const bar = S.on('13.9s') ? S.sp('13.9s') : 0;
  const lift = S.on('19.9s') ? S.ease('19.9s', 16) : 0;
  const lc = green > 0 ? C.green : red > 0 ? C.red : C.teal;
  const ld = `M${ax},${ay - 4} C${ax - 70},${ay - 190} ${px + pw - 40},${ay - 190} ${px + pw - 60},${ay - 6}`;
  return (
    <>
      <H color={C.teal}>A circle that holds</H>
      <Illus x={1620} y={150} at="4.7s" />
      {/* the ∗ region */}
      {region > 0 ? (
        <div style={{position: 'absolute', left: 340, top: 340, width: 1240, height: 510, opacity: region, transform: `scale(${lerp(0.85, 1, region)})`, borderRadius: 44, border: `3px solid ${rgba(C.teal, 0.7)}`, background: rgba(C.teal, 0.06), boxSizing: 'border-box'}}>
          <Term x={26} y={14} t="∗" s={60} />
        </div>
      ) : null}
      {cards.map((c, j) => region > 0 ? <TCard key={c.t} x={c.x} y={c.y} t={c.t} s={28} o={S.ease('4.7s', 12, 6 + j * 2)} glow={sweep(j) * (1 - (S.on('8.2s') ? S.lin('8.2s', 12) : 0))} /> : null)}
      {/* the arc from Πα sweeps over every card */}
      {S.on('7.3s') ? (
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={10} height={10}>
          {cards.map((c, j) => {
            const p = sweep(j);
            if (p <= 0) return null;
            const tx = c.x + (c.x < cx ? 90 : -90), ty = c.y;
            return <path key={j} d={`M${ax},${ay} Q${(ax + tx) / 2},${Math.min(ay, ty) - 120} ${tx},${ty}`} fill="none" stroke={C.teal} strokeWidth={3} opacity={0.75 - 0.45 * (S.on('8.2s') ? S.lin('8.2s', 12) : 0)} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />;
          })}
        </svg>
      ) : null}
      {/* the card itself */}
      {cardIn > 0 ? (
        <>
          <Plate x={px} y={py} w={pw} h={ph} c={C.teal} glow={loop * 0.5} o={cardIn} />
          <Term x={px + 24} y={py + (ph - ps * 1.3) / 2} t={PT} s={ps} o={cardIn} />
        </>
      ) : null}
      {/* the loop back onto itself */}
      {loop > 0 ? (
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={10} height={10}>
          <defs><marker id="lh32" viewBox="0 0 10 10" markerWidth="22" markerHeight="22" refX="8" refY="5" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" fill={lc} /></marker></defs>
          <path d={ld} fill="none" stroke={lc} strokeWidth={5} markerEnd="url(#lh32)" pathLength={100} strokeDasharray={red > 0 && green === 0 ? '6 4' : `${100 * loop} 200`} />
        </svg>
      ) : null}
      <Cap x={460} y={py + ph + 16} w={1000} center at="11.5s" s={40} c={C.teal} wt={800}>impredicative</Cap>
      {/* Russell's bar */}
      {bar > 0 && lift < 1 ? (
        <div style={{position: 'absolute', left: cx - 260, top: lerp(250, ay - 140, Math.min(bar, 1.05)) - lift * 160, width: 520, height: 46, opacity: Math.min(1, bar * 2) * (1 - lift), transform: 'rotate(-7deg)', borderRadius: 8, border: `2.5px solid ${C.red}`, background: `repeating-linear-gradient(45deg, ${rgba(C.red, 0.75)} 0 14px, #3a2a2c 14px 28px)`}} />
      ) : null}
      <Cap x={460} y={870} w={1000} center at="13.9s" out="19.9s" s={32} c={C.red} wt={700}>banned in Russell's theory of types</Cap>
      {S.on('22.4s') ? (
        <L x={460} y={870 + (1 - S.ease('22.4s', 14)) * 16} w={1000} center s={34} c={C.green} wt={800} o={S.lin('22.4s', 12)}>
          <span style={{color: C.green}}>λ2 is consistent</span> <span style={{color: C.dim, fontWeight: 600}}>(Girard)</span>
        </L>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- F33: the cost: inference
export const F33: React.FC = () => {
  const S = useS();
  const ts = 48;
  const r1 = 'λx. x : ', r1x = 600, r1y = 290;
  const r2 = 'λx. x x : ', r2x = 600, r2y = 420;
  const q1x = r1x + tw(r1, ts), q2x = r2x + tw(r2, ts);
  const ml = S.on('ml') ? S.lin('ml', 14) : 0;
  const dimRows = 1 - 0.5 * ml;
  const fill = S.on('4.5s') ? S.ease('4.5s', 12) : 0;
  const guesses = ['α → α', 'Πα : ∗. α → α', 'σ → σ', '(α → α) → α'];
  const flick = S.on('7.4s') && !S.on('9.4s');
  const gi = flick ? Math.floor((S.f - S.at('7.4s')) / 6) % (guesses.length + 1) : 0;
  const und = S.on('9.4s');
  // the bar
  const BX = 260, BY = 720, BW = 1400, BH = 44;
  const barOn = S.on('12.7s');
  const reveal = barOn ? S.ease('12.7s', 18) : 0;
  const mk = S.on('14.1s') ? S.ease('14.1s', 44) : 0;
  const mx = lerp(BX + 20, BX + BW - 130, mk);
  return (
    <>
      <H color={C.amber}>The cost: inference</H>
      {/* simple types: inferred */}
      <div style={{position: 'absolute', left: 0, top: 0, opacity: dimRows}}>
        <Cap x={200} y={r1y + 6} at="2.0s" s={32} c={C.blue} wt={700}>simple types</Cap>
        {S.on('3.1s') ? (
          <>
            <Term x={r1x} y={r1y} t={r1} s={ts} o={S.lin('3.1s', 10)} />
            <Q x={q1x} y={r1y + 2} s={52} o={S.lin('3.1s', 10) * (1 - fill)} />
            {fill > 0 ? <Term x={q1x} y={r1y} t="α → α" s={ts} o={fill} spans={[{a: 0, b: 5, glow: 1 - fill}]} /> : null}
            {fill > 0 ? <Mark x={q1x + tw('α → α', ts) + 50} y={r1y + 32} ok s={44} o={fill} /> : null}
          </>
        ) : null}
        {/* full λ2: no */}
        <Cap x={200} y={r2y + 6} at="full" s={32} c={C.teal} wt={700}>full λ2</Cap>
        {S.on('full') ? (
          <>
            <Term x={r2x} y={r2y} t={r2} s={ts} o={S.lin('full', 10)} />
            {gi === 0 || !flick ? <Q x={q2x} y={r2y + 2} s={52} c={und ? C.red : C.amber} o={S.lin('full', 10)} /> : (
              <Term x={q2x} y={r2y} t={guesses[gi - 1]} s={ts} spans={[{a: 0, b: 20, c: C.amber}]} o={0.75} />
            )}
            <Illus x={r2x} y={r2y + 76} t="for example" />
          </>
        ) : null}
        <Cap x={r2x} y={r2y + 120} at="9.4s" s={34} c={C.red} wt={700}>type inference is undecidable</Cap>
      </div>
      {/* the gradient bar */}
      {barOn ? (
        <>
          <Illus x={1620} y={150} />
          <Fx x={BX} y={BY} w={BW} h={BH} style={{WebkitMaskImage: `linear-gradient(90deg, #000 0, #000 ${reveal * BW}px, transparent ${reveal * BW + 1}px)`}}
            effects={[linearGradient({start: [0, 0.5], end: [1, 0.5], startColor: C.green, endColor: C.red})]}>
            <div style={{position: 'absolute', inset: 0, background: '#808080'}} />
          </Fx>
          <L x={BX} y={BY + BH + 20} s={28} c={C.green} wt={700} o={reveal}>simple types: inference automatic</L>
          <L x={BX + BW - 500} w={500} y={BY + BH + 20} s={28} c={C.red} wt={700} o={reveal} style={{textAlign: 'right'}}>full λ2: undecidable</L>
        </>
      ) : null}
      {mk > 0 ? (
        <>
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: Math.min(1, mk * 4)}} width={10} height={10}>
            <path d={`M${mx - 16},${BY - 34} L${mx + 16},${BY - 34} L${mx},${BY - 8} z`} fill={C.text} />
            <line x1={mx} y1={BY - 8} x2={mx} y2={BY + BH + 6} stroke={C.text} strokeWidth={4} />
          </svg>
          {S.on('20.1s') ? <L x={mx - 150} w={300} center y={BY - 90} s={32} c={C.text} wt={800} o={S.lin('20.1s', 8)}>ML, Haskell</L> : null}
        </>
      ) : null}
    </>
  );
};
