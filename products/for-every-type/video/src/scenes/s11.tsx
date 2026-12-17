// Scenes for section 11: Where it came from
import React from 'react';
import {C, H, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {Plate, Slot, Cap, L, lerp, txt} from '../motifs';

const CW = 460, CH = 170;
/** A casting: a name and year, with a tag line under it. Anchored top-left. */
const Casting: React.FC<{x: number; y: number; name: string; tag: string; tagO: number; o?: number; glow?: number}> = ({x, y, name, tag, tagO, o = 1, glow = 0}) => o > 0 ? (
  <div style={{position: 'absolute', left: x, top: y, width: CW, height: CH, opacity: o, boxSizing: 'border-box', padding: '18px 22px', borderRadius: 16, background: 'linear-gradient(180deg, #3a3f49, #2b2f37)', border: `2.5px solid ${C.teal}`, boxShadow: glow ? `0 0 ${26 * glow}px ${rgba(C.teal, 0.6)}` : '0 14px 30px rgba(0,0,0,0.45)'}}>
    <div style={{...txt(36, 800, C.text)}}>{name}</div>
    <div style={{marginTop: 8, opacity: tagO, ...txt(26, 600, C.teal)}}>{tag}</div>
  </div>
) : null;
/** A mould: a dark block with a pour slot on top and a spout below. Centred on cx. */
const Mould: React.FC<{cx: number; y: number; o: number; pour: number}> = ({cx, y, o, pour}) => o > 0 ? (
  <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
    <div style={{position: 'absolute', left: cx - 170, top: y, width: 340, height: 120, borderRadius: 18, background: 'linear-gradient(180deg, #4a4f59, #30343c)', border: `2.5px solid ${C.paper}`, boxSizing: 'border-box'}} />
    <div style={{position: 'absolute', left: cx - 60, top: y + 118, width: 120, height: 24, borderRadius: '0 0 12px 12px', background: '#30343c', border: `2.5px solid ${C.paper}`, borderTop: 'none', boxSizing: 'border-box'}} />
    <Slot x={cx} y={y} R={26} glow={pour} />
  </div>
) : null;

// ---------------------------------------------------------------- F34: where it came from
export const F34: React.FC = () => {
  const S = useS();
  const lx = 520, rx = 1400, my = 240;
  const g1 = S.on('2.6s') ? S.ease('2.6s', 18) : 0;
  const g2 = S.on('13.9s') ? S.ease('13.9s', 18) : 0;
  const tag1 = S.on('6.9s') ? S.lin('6.9s', 10) : 0;
  const tag2 = S.on('13.9s', 12) ? S.lin('13.9s', 10, 12) : 0;
  const move = S.on('14.8s') ? S.ease('14.8s', 20) : 0;
  const moulds = 1 - (S.on('14.8s') ? S.lin('14.8s', 12) : 0);
  const card = S.on('card') ? S.ease('card', 18) : 0;
  const away = card;
  // the balance swings and settles level
  const f0 = S.at('14.8s', 20);
  const t = Math.max(0, S.f - f0);
  const th = S.f >= f0 ? 0.13 * Math.exp(-t / 22) * Math.sin(t * 0.21) : 0;
  const PX = 960, PY = 560, HL = 440, SL = 250;
  const ex = (sgn: number) => PX + sgn * HL * Math.cos(th), ey = (sgn: number) => PY + sgn * HL * Math.sin(th);
  const panY = (sgn: number) => ey(sgn) + SL;
  const bal = move;
  const castPos = (sgn: number, mx: number) => ({x: lerp(mx - CW / 2, ex(sgn) - CW / 2, move), y: lerp(my + 150, panY(sgn) - CH - 4, move)});
  const c1 = castPos(-1, lx), c2 = castPos(1, rx);
  const pour1 = S.on('2.6s') ? Math.sin(Math.PI * S.lin('2.6s', 18)) : 0;
  const pour2 = S.on('13.9s') ? Math.sin(Math.PI * S.lin('13.9s', 18)) : 0;
  const rows = [
    {k: 'card', h: 'New:', c: C.teal, t: "terms that depend on types; Π-types"},
    {k: '27.7s', h: 'Kept:', c: C.green, t: 'every guarantee of simple types'},
    {k: '31.3s', h: 'Cost:', c: C.amber, t: "types can't always be inferred"},
  ];
  return (
    <>
      <H color={C.gold}>Where it came from</H>
      <Illus x={1620} y={150} at="2.6s" />
      <div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - away, transform: `translateX(${-away * 240}px)`}}>
        <Mould cx={lx} y={my} o={S.lin('2.0s', 10) * moulds} pour={pour1} />
        <Mould cx={rx} y={my} o={S.lin('13.0s', 10) * moulds} pour={pour2} />
        {/* the balance */}
        {bal > 0 ? (
          <div style={{position: 'absolute', left: 0, top: 0, opacity: bal}}>
            <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={10} height={10}>
              <path d={`M${PX - 110},${PY + 400} L${PX + 110},${PY + 400} L${PX},${PY + 330} z`} fill="#3a3f49" stroke={C.paper} strokeWidth={2.5} />
              <line x1={PX} y1={PY} x2={PX} y2={PY + 340} stroke={C.paper} strokeWidth={8} strokeLinecap="round" />
              {[-1, 1].map(sg => (
                <g key={sg}>
                  <line x1={ex(sg)} y1={ey(sg)} x2={ex(sg) - 250} y2={panY(sg)} stroke={rgba(C.paper, 0.7)} strokeWidth={2.5} />
                  <line x1={ex(sg)} y1={ey(sg)} x2={ex(sg) + 250} y2={panY(sg)} stroke={rgba(C.paper, 0.7)} strokeWidth={2.5} />
                </g>
              ))}
              <line x1={ex(-1)} y1={ey(-1)} x2={ex(1)} y2={ey(1)} stroke={C.paper} strokeWidth={10} strokeLinecap="round" />
              <circle cx={PX} cy={PY} r={14} fill={C.gold} />
            </svg>
          </div>
        ) : null}
        <Casting x={c1.x} y={c1.y} name="Girard, 1972" tag="System F, for proof theory" tagO={tag1} o={g1} glow={pour1} />
        <Casting x={c2.x} y={c2.y} name="Reynolds, 1974" tag="polymorphic lambda calculus, for programming" tagO={tag2} o={g2} glow={pour2} />
        {bal > 0 ? (
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: bal}} width={10} height={10}>
            {[-1, 1].map(sg => <rect key={sg} x={ex(sg) - 260} y={panY(sg) - 4} width={520} height={14} rx={7} fill="#4a4f59" stroke={C.paper} strokeWidth={2.5} />)}
          </svg>
        ) : null}
        <Cap x={460} y={400} w={1000} center at="17.4s" s={32} c={C.text} wt={700}>the same system, found twice</Cap>
      </div>
      {/* the ID card */}
      {card > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: card, transform: `translateY(${(1 - card) * 30}px)`}}>
          <Plate x={360} y={250} w={1200} h={500} c={C.teal} />
          <L x={410} y={276} s={44} mono c={C.teal} wt={700}>λ2</L>
          <div style={{position: 'absolute', left: 400, top: 352, width: 1120, height: 2.5, background: rgba(C.teal, 0.5)}} />
          {rows.map((r, i) => S.on(r.k) ? (
            <div key={r.h} style={{position: 'absolute', left: 410, top: 392 + i * 112 + (1 - S.ease(r.k, 14)) * 16, opacity: S.lin(r.k, 12), width: 1100, whiteSpace: 'nowrap', display: 'flex', gap: 28, alignItems: 'baseline'}}>
              <div style={{width: 120, ...txt(36, 800, r.c)}}>{r.h}</div>
              <div style={{...txt(36, 600, C.text)}}>{r.t}</div>
            </div>
          ) : null)}
        </div>
      ) : null}
      {S.on('35.9s') ? (
        <div style={{position: 'absolute', left: 360, top: 800 + (1 - S.ease('35.9s', 14)) * 16, opacity: S.lin('35.9s', 12), ...txt(34, 600, C.dim)}}>
          <span style={{color: C.dim}}>Further reading: </span><span style={{color: C.text, fontWeight: 800, fontStyle: 'italic'}}>Proofs and Types</span>
        </div>
      ) : null}
      <Cap x={360} y={860} at="38.9s" s={30} c={C.dim}>Girard, Lafont &amp; Taylor</Cap>
    </>
  );
};
