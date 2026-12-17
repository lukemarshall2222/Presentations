// Scenes for section 12: Outro
import React from 'react';
import {getLength, getPointAtLength} from '@remotion/paths';
import {C, M, In, H, rgba, useS} from '../kit';
import {TrustMap, CORNER, GREYFN, TILES, YARD, CRATE2, BARS, lerp, clamp01, txt, mono} from '../motifs';

/** A dotted trail along a path in map units, drawn up to p. */
const Trail: React.FC<{d: string; p: number; c: string; o?: number}> = ({d, p, c, o = 1}) => {
  if (p <= 0) return null;
  const L = getLength(d);
  const n = Math.floor((L * p) / 9);
  return (
    <g opacity={o}>
      {Array.from({length: n + 1}, (_, i) => {
        const pt = getPointAtLength(d, Math.min(L, i * 9));
        return <circle key={i} cx={pt.x} cy={pt.y} r={2.6} fill={c} />;
      })}
    </g>
  );
};

// ---------------------------------------------------------------- F34 Where the proof stops
/** S12-1: the complete map grows to the left half; a dotted trail walks from stop to stop as each recap
    line sets; the trail fades; the end card title. */
export const F34: React.FC = () => {
  const S = useS();
  const grow = S.ease(0, 30);
  const MW = 820;
  const mx = lerp(CORNER.x, 100, grow), my = lerp(CORNER.y, 250, grow), mw = lerp(CORNER.w, MW, grow);
  const fade = 1 - S.lin('38.8s', 20);
  const T = [
    {d: `M6,${TILES[0][1] + 11} L${TILES[0][0] + 11},${TILES[0][1] + 11} L${TILES[1][0] + 11},${TILES[1][1] + 11} L190,120`, at: '2.9s', c: M.tr},
    {d: `M${GREYFN[3][0] + 76},${GREYFN[3][1] + 12} Q150,250 198,232`, at: '10.9s', c: M.ex},
    {d: `M${YARD.x},${YARD.y - 8} H${YARD.x + YARD.w + 8} V${YARD.y + YARD.h + 8} H${YARD.x - 8} V${YARD.y - 8}`, at: '22.8s', c: C.red},
    {d: `M250,134 L${CRATE2.x + 20},134 L${CRATE2.x + 40},170 Q240,220 ${BARS[8][0] + 24},${BARS[8][1] + 4}`, at: '31.4s', c: C.green},
  ];
  const R = [
    {at: '2.9s', c: M.tr, k: 'Inward', a: <><span style={mono(24, M.tr, 700)}>external_body</span> and <span style={mono(24, M.tr, 700)}>assume_specification</span> are contracts Verus checks every call against, and never proves.</>},
    {at: '10.9s', c: M.ex, k: 'Outward', a: <>An unverified caller owes every <span style={mono(24, C.violet, 700)}>requires</span> and every trait <span style={mono(24, C.violet, 700)}>ensures</span>. Public APIs shouldn't have preconditions; <span style={mono(24, C.text, 700)}>-V check-api-safety</span> checks that.</>},
    {at: '22.8s', c: C.red, k: 'Audit', a: <><span style={mono(24, C.red, 700)}>--no-cheating</span> confines every assumption to trusted code, closed under its own references. Look for the results line.</>},
    {at: '31.4s', c: C.green, k: 'Build', a: <><span style={mono(24, C.green, 700)}>cargo verus</span> verifies the crates that opt in; <span style={mono(24, C.violet, 700)}>verus_only</span> is for use lines and attributes.</>},
  ];
  const end = S.lin('45.7s', 12);
  return (
    <>
      <H color={C.gold}>Where the proof stops</H>
      <TrustMap x={mx} y={my} w={mw} stage={10}>
        {T.map((t, i) => <Trail key={i} d={t.d} p={S.lin(t.at, 40)} c={t.c} o={fade} />)}
      </TrustMap>
      {R.map((r, i) => (
        <In key={i} at={r.at} x={980} y={250 + i * 180} w={840}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <div style={{width: 22, height: 22, borderRadius: 5, background: r.c}} />
            <div style={txt(32, 800, r.c)}>{r.k}</div>
          </div>
          <div style={{...txt(26, 600, C.text), lineHeight: 1.35, marginTop: 8}}>{r.a}</div>
        </In>
      ))}
      {end > 0 ? (
        <div style={{position: 'absolute', inset: 0, background: rgba('#16181d', 0.9 * end), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{...txt(110, 800, C.text), opacity: end, transform: `translateY(${(1 - end) * 20}px)`}}>Where the Proof Stops</div>
        </div>
      ) : null}
    </>
  );
};
