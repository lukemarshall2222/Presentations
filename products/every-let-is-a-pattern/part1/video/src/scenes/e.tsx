// S0209 Six places: the six patterns pulled out of their lines by a magnet (Matter.js, baked once).
import React, {useMemo} from 'react';
import Matter from 'matter-js';
import {C, FONT, H, useS, rgba} from '../kit';
import {Lab} from '../motifs';
import {lerp, cl01, smooth, mono, mix} from '../world';
import {paintRust} from '../rustkit';
import {LET_TUPLE, SIX_IF_LET, SIX_WHILE_LET, SIX_FN, PLUS_ONE, FOR_ENUM} from '../code';

const FS = 30, CWD = FS * 0.6, PADX = 20, LINE_H = 61, BODY_H = 54;
const lineOf = (code: string, i: number) => code.split('\n')[i].trim();
// each line, where it sits, its pattern's columns, and whether it can deal with a value that doesn't match
const SIX = [
  {t: lineOf(PLUS_ONE, 3), x: 130, y: 220, c0: 0, n: 7, at: 'm', can: true},
  {t: LET_TUPLE, x: 1250, y: 236, c0: 4, n: 9, at: 'l', can: false},
  {t: SIX_IF_LET, x: 100, y: 400, c0: 7, n: 11, at: 'il', can: true},
  {t: SIX_WHILE_LET, x: 1170, y: 420, c0: 10, n: 9, at: 'wl', can: true},
  {t: lineOf(FOR_ENUM, 2), x: 120, y: 820, c0: 4, n: 14, at: 'fr', can: false},
  {t: SIX_FN, x: 990, y: 880, c0: 21, n: 7, at: 'pr', can: false},
];
const home = (k: typeof SIX[0]) => ({x: k.x + PADX + (k.c0 + k.n / 2) * CWD, y: k.y + LINE_H / 2});
const bodyW = (n: number) => n * CWD + 28;
const CX = 960, CY = 615, MX = 960, MY = 462;

type Snap = {x: number; y: number; a: number}[];
/** The magnet: a pull towards the centre on every body, each step; high air friction so they settle. One snapshot a frame. */
const bake = (n: number): Snap[] => {
  const {Engine, Bodies, Body, Composite} = Matter;
  (Matter.Common as any)._seed = 3;
  const e = Engine.create({positionIterations: 10, velocityIterations: 8});
  e.gravity.y = 0;
  const bs = SIX.map(k => { const h = home(k); return Bodies.rectangle(h.x, h.y, bodyW(k.n), BODY_H, {chamfer: {radius: 10}, frictionAir: 0.05, restitution: 0.25, friction: 0.3, density: 0.002}); });
  bs.forEach((b: any, i: number) => { Body.setInertia(b, b.inertia * 4); Body.setVelocity(b, {x: 0, y: -3}); Body.setAngularVelocity(b, (Matter.Common.random() - 0.5) * 0.02); void i; });
  Composite.add(e.world, [...bs, Bodies.rectangle(MX, MY, 140, 120, {isStatic: true})]);
  const out: Snap[] = [];
  for (let k = 0; k < n; k++) {
    out.push(bs.map((b: any) => ({x: b.position.x, y: b.position.y, a: b.angle})));
    for (let j = 0; j < 4; j++) {
      bs.forEach((b: any) => Body.applyForce(b, b.position, {x: (CX - b.position.x) * 0.000008 * b.mass, y: (CY - b.position.y) * 0.000008 * b.mass}));
      Engine.update(e, 1000 / 30 / 4);
    }
  }
  return out;
};

/** A horseshoe magnet, poles down. on 0..1 shows its field. */
const Magnet: React.FC<{x: number; y: number; on: number; o: number}> = ({x, y, on, o}) => {
  const red = mix('#7d828d', '#d8443c', on), dark = mix('#4d525c', '#8f2721', on);
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      {[0, 1, 2].map(i => <path key={i} d={`M-34,${58 + i * 6} Q0,${92 + i * 26} 34,${58 + i * 6}`} fill="none" stroke={C.gold} strokeWidth={2.5} strokeDasharray="5 6" opacity={on * (0.75 - i * 0.2)} />)}
      <path d="M-58,40 V-10 A58,58 0 0 1 58,-10 V40 H22 V-10 A22,22 0 0 0 -22,-10 V40 Z" fill={red} stroke={dark} strokeWidth={3} />
      <path d="M-50,30 V-10 A50,50 0 0 1 -20,-56" fill="none" stroke="#fff" strokeWidth={4} opacity={0.22} />
      <rect x={-58} y={40} width={36} height={20} rx={3} fill="#d9dde4" stroke="#8a909b" strokeWidth={2} />
      <rect x={22} y={40} width={36} height={20} rx={3} fill="#d9dde4" stroke="#8a909b" strokeWidth={2} />
    </g>
  );
};

export const S0209: React.FC = () => {
  const S = useS();
  const one = S.at('one'), off = S.at('not');
  const N = Math.max(2, off - one + 2);
  const snaps = useMemo(() => bake(N), [N]);
  const k = Math.max(0, Math.min(N - 1, S.f - one));
  const magOn = S.ease('one', 10) * (1 - S.ease('not', 10));
  const magO = S.ease('one', 12) * (1 - S.lin('not', 14, 40));
  const back = (i: number) => { const u = cl01((S.f - off - i * 3) / 20); return u; };
  const ret = SIX.map((_, i) => back(i));
  const away = (i: number) => S.f >= one && ret[i] < 1;
  const feat = S.on('feat') ? S.ease('feat', 12) * (1 - S.lin('one', 10)) : 0;
  const strike = S.ease('feat', 14, 14);
  const grpAt = (can: boolean) => S.ease('cant', 14, can ? 0 : 12);
  return (<>
    <H at="so">Six places</H>
    {/* six places, waiting */}
    {SIX.map((l, i) => {
      const w = l.t.length * CWD + 2 * PADX;
      const p = S.sp(l.at), shown = S.on(l.at);
      const g = grpAt(l.can), gc = l.can ? C.teal : C.red;
      const hx = l.x + PADX + l.c0 * CWD;
      return <React.Fragment key={i}>
        {!shown || p < 1 ? <div style={{position: 'absolute', left: l.x, top: l.y, width: w, height: LINE_H, borderRadius: 12, border: `2px dashed ${rgba(C.slate, 0.4)}`, opacity: S.ease('so', 12, i * 3) * (1 - cl01(p))}} /> : null}
        {shown ? <div style={{position: 'absolute', left: l.x, top: l.y, width: w, height: LINE_H, opacity: cl01(p * 1.5), transform: `translateY(${(1 - p) * 20}px)`}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 12, background: '#1b1e25', border: `2px solid ${rgba(mix(C.slate, gc, g), 0.45 + 0.4 * g)}`, borderLeft: `6px solid ${mix(C.violet, gc, g)}`, boxShadow: '0 10px 26px rgba(0,0,0,0.4)'}} />
          <div style={{position: 'absolute', left: PADX, top: 8, height: 45, lineHeight: '45px', fontFamily: mono, fontSize: FS, whiteSpace: 'pre'}}>
            {paintRust(l.t.slice(0, l.c0))}<span style={{opacity: away(i) ? 0 : 1}}>{paintRust(l.t.slice(l.c0, l.c0 + l.n))}</span>{paintRust(l.t.slice(l.c0 + l.n))}
          </div>
        </div> : null}
        {/* the gap it leaves, then the outline it keeps */}
        {away(i) ? <div style={{position: 'absolute', left: hx - 5, top: l.y + 8, width: l.n * CWD + 10, height: 45, borderRadius: 8, border: `2px dashed ${rgba(C.gold, 0.55)}`, opacity: S.lin('one', 8)}} /> : null}
        {ret[i] >= 1 ? <div style={{position: 'absolute', left: hx - 5, top: l.y + 8, width: l.n * CWD + 10, height: 45, borderRadius: 8, border: `2.5px solid ${C.gold}`, boxShadow: `0 0 ${14 * (1 - cl01((S.f - off - i * 3 - 20) / 12))}px ${rgba(C.gold, 0.8)}`}} /> : null}
      </React.Fragment>;
    })}
    {feat > 0 ? <div style={{position: 'absolute', left: CX - 200, width: 400, top: 580, textAlign: 'center', fontFamily: FONT, fontSize: 40, fontWeight: 700, color: C.dim, opacity: feat}}>
      <span style={{position: 'relative'}}>six features<span style={{position: 'absolute', left: -6, top: '52%', height: 4, width: `calc(${strike * 100}% + 12px)`, background: C.red, borderRadius: 2}} /></span>
    </div> : null}
    {/* the magnet and the bodies */}
    {S.on('one') ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><Magnet x={MX} y={MY} on={magOn} o={magO} /></svg> : null}
    {SIX.map((l, i) => {
      if (!away(i)) return null;
      const s = snaps[k][i], h = home(l), u = ret[i];
      const e = smooth(u), arc = -50 * Math.sin(Math.PI * u) * (1 - u);
      const x = S.f < off ? s.x : lerp(s.x, h.x, e), y = S.f < off ? s.y : lerp(s.y, h.y, u * u) + arc, a = S.f < off ? s.a : s.a * (1 - e);
      const w = bodyW(l.n);
      return <div key={i} style={{position: 'absolute', left: x - w / 2, top: y - BODY_H / 2, width: w, height: BODY_H, transform: `rotate(${a}rad)`, borderRadius: 10, background: '#2a2416',
        border: `2.5px solid ${C.gold}`, boxShadow: '0 12px 24px rgba(0,0,0,0.55), inset 0 2px 0 rgba(255,255,255,0.12)', textAlign: 'center', lineHeight: `${BODY_H - 5}px`, fontFamily: mono, fontSize: FS, whiteSpace: 'pre'}}>
        {paintRust(l.t.slice(l.c0, l.c0 + l.n))}
      </div>;
    })}
    {S.on('one', 40) && !S.on('not', 12) ? <Lab x={CX - 150} w={300} center y={724} s={34} c={C.gold} o={S.ease('one', 12, 40) * (1 - S.lin('not', 10))}>patterns</Lab> : null}
    {/* which places can deal with a value that doesn't match */}
    {S.on('cant') ? <div style={{position: 'absolute', left: 0, width: 1920, top: 590, display: 'flex', justifyContent: 'center', gap: 40, fontFamily: FONT, fontSize: 28, fontWeight: 700}}>
      {[true, false].map(can => <div key={String(can)} style={{display: 'flex', alignItems: 'center', gap: 12, opacity: grpAt(can), color: can ? C.teal : C.red}}>
        <div style={{width: 8, height: 34, borderRadius: 3, background: can ? C.teal : C.red}} />{can ? 'can deal with a value that doesn’t match' : 'can’t'}
      </div>)}
    </div> : null}
  </>);
};
