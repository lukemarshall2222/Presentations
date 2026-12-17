// Scenes for section 0: Cold open
import React from 'react';
import {C, FONT, MONO, H, Svg, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {D, Pl, PX, PY, Defs, Cloth, Pts, SizeTag, Draw, Puff, Lbl, Txt, pathXY, valAt, lerp, clamp01, INK, CREAM} from '../motifs';

const cold = D.sim.cold;
const XA = cold.x[0], XB = cold.x[cold.x.length - 1];
const FX: number[] = D.cold.fx;

// ---------------------------------------------------------------- F01 Which curve would you trust?
export const F01: React.FC = () => {
  const S = useS();
  const z = S.ease('18.16s', 36);                       // the camera eases back
  const p: Pl = {x: 150, y: 262, w: 1620, h: 700, x0: lerp(-0.08, -0.45, z), x1: lerp(4.96, 5.45, z), y0: lerp(-3.4, -4.7, z), y1: lerp(3.4, 4.7, z)};
  const chalk = (i: number) => S.at('0.48s', i * 3);
  const twitch = (i: number) => { const t = S.f - S.at('3.76s', i); return t > 0 && t < 14 ? Math.sin(t * 1.6) * 9 * (1 - t / 14) : 0; };
  // the order-8 pen: inside the data from s2, then off the cloth on "beyond"
  const pen = S.on('s2') ? lerp(XA, XB, S.lin('s2', 140, 8)) : XA;
  const out = S.ease('19.92s', 40);
  const lo = lerp(XA, -0.45, out), hi = lerp(XB, 5.45, out);
  const p8 = cold.p8 ? D.cold.p8 : [];
  const p8d = S.on('19.92s') ? pathXY(p, FX, p8, hi, lo) : pathXY(p, FX, p8, pen, XA);
  const lineD = pathXY(p, FX, D.cold.line, XB, XA);
  const dimC = 1 - 0.67 * S.lin('23.56s', 16);
  // blink: a point blinks as the pen passes within reach (only once "chases" is said)
  const blink = (i: number) => {
    const x = cold.x[i], r = cold.r[i];
    if (Math.abs(valAt(FX, p8, x) - r) > 0.7 || !S.on('s2')) return 1;
    const passF = S.at('s2', 8) + ((x - XA) / (XB - XA)) * 140;
    const f0 = Math.max(passF, S.at('13.76s'));
    const t = S.f - f0;
    return t > 0 && t < 12 ? 1 + 0.7 * Math.sin((t / 12) * Math.PI) : 1;
  };
  const tick = (x: number, r: number, k: number) => {
    const q = S.ease('9.92s', 14, k * 5);
    if (q <= 0) return null;
    const ly = valAt(FX, D.cold.line, x);
    return <line key={k} x1={PX(p, x)} y1={PY(p, ly)} x2={PX(p, x)} y2={lerp(PY(p, ly), PY(p, r), q)} stroke={C.red} strokeWidth={3} opacity={dimC} />;
  };
  const sw1 = S.on('s1') ? Math.sin((S.f - S.at('s1', 20)) / 5) * 14 * Math.exp(-(S.f - S.at('s1', 20)) / 18) * (S.f > S.at('s1', 20) ? 1 : 0) : 0;
  const sw8 = S.on('s2') ? Math.sin((S.f - S.at('s2', 4)) / 5) * 12 * Math.exp(-(S.f - S.at('s2', 4)) / 18) * (S.f > S.at('s2', 4) ? 1 : 0) : 0;
  const nx = 4.0, ny = -2.3;
  return (
    <>
      <H color={C.gold}>Which curve would you trust?</H>
      <Svg>
        <Defs />
        <clipPath id="f01clip"><rect x={0} y={228} width={1920} height={777} /></clipPath>
        <Cloth p={p} xa={XA} xb={XB} o={S.lin(0, 12)} />
        <line x1={PX(p, p.x0)} y1={PY(p, 0)} x2={PX(p, p.x1)} y2={PY(p, 0)} stroke={rgba(C.slate, 0.35)} strokeWidth={2} />
        <g clipPath="url(#f01clip)">
          {S.on('s1') ? <Draw d={lineD} p={S.ease('s1', 26)} c={C.blue} w={5} o={dimC} /> : null}
          {S.on('9.92s') ? <g>{tick(0.643, 2.038, 0)}{tick(2.496, -2.627, 1)}{tick(3.007, -2.703, 2)}</g> : null}
          {S.on('s2') ? <path d={p8d} fill="none" stroke={C.red} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" opacity={dimC} /> : null}
          {S.on('s2') && !S.on('19.92s') && pen < XB ? <circle cx={PX(p, pen)} cy={PY(p, valAt(FX, p8, pen))} r={7} fill={C.red} /> : null}
        </g>
        <Pts p={p} xs={cold.x} rs={cold.r} r={10} o={i => clamp01((S.f - chalk(i)) / 5)} dy={twitch} sc={blink} />
        {cold.x.map((x: number, i: number) => <Puff key={i} x={PX(p, x)} y={PY(p, cold.r[i])} f={S.f} f0={chalk(i)} />)}
        {S.on('s1') ? <SizeTag ax={PX(p, 1.95)} ay={PY(p, valAt(FX, D.cold.line, 1.95))} tx={PX(p, 1.62)} ty={PY(p, -3.0)} t="order 1" o={S.lin('s1', 10, 18) * dimC} swing={sw1} /> : null}
        {S.on('s2') ? <SizeTag ax={PX(p, 1.0)} ay={PY(p, valAt(FX, p8, 1.0))} tx={PX(p, 1.12)} ty={PY(p, 2.95)} t="order 8" o={S.lin('s2', 10) * dimC} swing={sw8} /> : null}
        {S.on('21.04s') ? <g opacity={S.lin('21.04s', 10)}>
          <circle cx={PX(p, nx)} cy={PY(p, ny)} r={14} fill="none" stroke={C.text} strokeWidth={4} strokeDasharray="5 4" />
          <line x1={PX(p, nx)} y1={PY(p, p.y1) + 20} x2={PX(p, nx)} y2={PY(p, p.y0) - 20} stroke={rgba(C.text, 0.25)} strokeWidth={2} strokeDasharray="6 8" />
        </g> : null}
      </Svg>
      <Lbl at="19.92s" d={20} x={PX(p, 5.2) - 250} y={PY(p, -4.2) - 20} c={C.red} s={28} w={700}>beyond the data</Lbl>
      <Lbl at="19.92s" d={26} x={PX(p, -0.2) + 26} y={250} c={C.red} s={28} w={700}>beyond the data</Lbl>
      <Lbl at="21.04s" d={4} x={PX(p, nx) + 26} y={PY(p, ny) - 20} c={C.text} s={28} w={700}>a new point?</Lbl>
      {S.on('21.04s') ? <Illus x={PX(p, nx) + 26} y={PY(p, ny) + 22} at="21.04s" d={6} /> : null}
      <Illus x={1560} y={196} t="one simulation" at="0.48s" d={30} />
    </>
  );
};

// ---------------------------------------------------------------- F02 Title: the order ticket
const TICKET_LINES = [
  {k: '5.04s', t: '1 · classify: one bell per class'},
  {k: '8.32s', t: '2 · regression: least squares'},
  {k: '13.04s', t: '3 · bias against variance'},
  {k: '17.04s', t: '4 · choosing complexity'},
];
/** The tailor's order ticket: title at its head, ruled lines, a perforated stub. lines: per-line reveal 0..1. */
export const Ticket: React.FC<{x: number; y: number; w: number; reveal: number[]; sub: number; stub: number; extra?: {t: string; p: number}; s?: number}> = ({x, y, w, reveal, sub, stub, extra, s = 1}) => {
  const h = 760;
  const lineY = (i: number) => 300 + i * 92;
  const tear = clamp01(stub);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `scale(${s})`, transformOrigin: '0 0'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: w, height: extra ? 760 : 600, background: CREAM, borderRadius: extra ? 18 : '18px 18px 0 0', boxShadow: '0 30px 70px rgba(0,0,0,0.5)'}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 46, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 84, color: INK, letterSpacing: -1}}>Just Wiggly Enough</div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 158, textAlign: 'center', fontFamily: FONT, fontWeight: 500, fontSize: extra ? 38 : 34, color: '#6b5d45', opacity: sub}}>putting estimated distributions to work</div>
        <div style={{position: 'absolute', left: 60, right: 60, top: 222, height: 3, background: '#b9a979'}} />
        {[0, 1, 2, 3].map(i => (
          <div key={i} style={{position: 'absolute', left: 70, right: 70, top: lineY(i) - 54, height: 60, borderBottom: '2px solid #cdbf98'}} />
        ))}
        {TICKET_LINES.map((l, i) => (
          <div key={i} style={{position: 'absolute', left: 84, top: lineY(i) - 50, width: (w - 170) * clamp01(reveal[i]), overflow: 'hidden', whiteSpace: 'nowrap', fontFamily: FONT, fontStyle: 'italic', fontWeight: 600, fontSize: 40, color: '#3d3427'}}>{l.t}</div>
        ))}
        {extra ? <div style={{position: 'absolute', left: 84, top: lineY(4) - 56, width: w - 170, clipPath: `inset(0 ${100 - 100 * clamp01(extra.p)}% 0 0)`, fontFamily: FONT, fontStyle: 'italic', fontWeight: 800, fontSize: 42, lineHeight: 1.3, color: '#1f6b47', borderBottom: '2px solid #cdbf98'}}>{extra.t}</div> : null}
      </div>
      {extra ? null : (
        <div style={{position: 'absolute', left: 0, top: 600, width: w, height: 150, background: CREAM, borderRadius: '0 0 18px 18px', transformOrigin: '8% 0', transform: `translateY(${tear * tear * 520}px) rotate(${tear * 14}deg)`, opacity: 1 - clamp01((tear - 0.6) / 0.4)}}>
          <div style={{position: 'absolute', left: 14, right: 14, top: -2, borderTop: '5px dotted #8f8160'}} />
          <div style={{position: 'absolute', left: 0, right: 0, top: 48, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 30, letterSpacing: 6, color: '#6b5d45'}}>FITTING · No. 26</div>
        </div>
      )}
    </div>
  );
};

export const F02: React.FC = () => {
  const S = useS();
  const up = S.sp(0, 0, {damping: 18, stiffness: 90});
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: (1 - up) * 900}}>
        <Ticket x={460} y={150} w={1000} reveal={TICKET_LINES.map(l => S.lin(l.k, 24))} sub={S.lin('1.12s', 14)} stub={S.lin('18.64s', 26)} />
      </div>
    </>
  );
};
