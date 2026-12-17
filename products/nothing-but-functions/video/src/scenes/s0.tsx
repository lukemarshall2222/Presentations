// Scenes for section 0: Cold open
import React from 'react';
import {C, MONO, rgba, useS} from '../kit';
import {Illus, Layer, Term, Gear, BetaGear, BG, Twin, Ledger, Cap, Tx, lerp, cl, gx, txt, CW} from '../motifs';

// ---------------------------------------------------------------- F01: a function, given an input
export const F01: React.FC = () => {
  const S = useS();
  const src = '(λx. x² + 1)(3)', s = 110, X = 960, Y = 540;
  const n = [...src].length;
  // typing: glyph i appears between line (0.08 s) and "input" (2.2 s)
  const typed = Math.floor(lerp(0, n + 0.99, S.lin('0.1s', S.at('2.1s') - S.at('0.1s'))));
  const strip = S.ease('3.6s', 18);       // λx. and the brackets slide off along the rack
  const lift = S.ease('4.3s', 10);         // the 3 lifts out
  const drop = S.ease('4.3s', 20, 8);      // and drops into the hole
  const close = S.ease('5.2s', 16);        // 3² + 1 centres
  const fold = S.ease('8.0s', 14);
  const hole = 5, three = 13;
  const hx = gx(X, src, hole, s, 'middle'), tx0 = gx(X, src, three, s, 'middle');
  // after the swap, 3² + 1 (glyphs 5..10) recentres
  const shift = lerp(0, X - (gx(X, src, 5, s, 'middle') + gx(X, src, 10, s, 'middle')) / 2, close);
  const op: Record<number, number> = {}, off: Record<number, [number, number]> = {};
  for (let i = 0; i < n; i++) {
    if (i >= typed) op[i] = 0;
    const gone = [0, 1, 2, 3, 4, 11, 12, 14].includes(i);
    if (gone) { op[i] = (op[i] ?? 1) * (1 - strip); off[i] = [-strip * 260, 0]; }
    else off[i] = [shift, 0];
  }
  op[three] = 0; // the 3 is drawn on its own
  op[hole] = 1 - drop;
  const read = (k: string) => S.on(k) ? 1 - S.lin(k, 18, 10) : 0;
  const glow: Record<number, number> = {5: read('6.0s'), 6: read('6.24s'), 8: read('6.92s'), 10: read('6.92s')};
  // the 3, in flight
  const t3x = lerp(tx0, hx, drop) + shift, t3y = Y - 90 * lift * (1 - drop) - Math.sin(drop * Math.PI) * 120;
  // rack under the baseline, and the gear rolling in along it
  const rackOn = S.ease('2.96s', 16) * (1 - S.lin('8.0s', 14));
  const rx0 = X - tw2(src, s) / 2 - 30, rx1 = X + tw2(src, s) / 2 + 30, ry = Y + 38;
  const gr = 60, rollIn = S.ease('2.96s', 24);
  const toCorner = S.ease('8.0s', 22);
  const gxp = lerp(lerp(2050, rx1 - 120, rollIn), BG.x, toCorner), gyp = lerp(ry + gr + 2, BG.y, toCorner);
  const grr = lerp(gr, BG.r, toCorner);
  const rot = (1 - rollIn) * 400 + S.ease('3.6s', 12) * 36 + toCorner * 36;
  const teeth = 34;
  return (
    <>
      <Layer>
        {/* rack */}
        {rackOn > 0 ? <g opacity={rackOn}>
          <line x1={rx0} y1={ry} x2={rx1} y2={ry} stroke={C.dim} strokeWidth={4} />
          {Array.from({length: teeth}, (_, i) => {
            const xx = rx0 + (i + 0.5) * (rx1 - rx0) / teeth;
            return <path key={i} d={`M${xx - 9} ${ry} L${xx - 5} ${ry + 14} L${xx + 5} ${ry + 14} L${xx + 9} ${ry}`} fill="none" stroke={C.dim} strokeWidth={3} opacity={cl(rackOn * teeth / (i + 1) * 0.6)} />;
          })}
        </g> : null}
        {fold < 1 ? <g opacity={1 - fold}>
          <Term x={X} y={Y} src={src} s={s} a="middle" holes op={op} off={off} glow={glow} />
          {typed > three && (S.on('4.3s') || true) ? <text x={t3x} y={t3y} fontSize={s} fill={C.paper} fontFamily={MONO} textAnchor="middle" fontWeight={500}
            style={glow[5] ? {filter: `drop-shadow(0 0 ${8 * glow[5]}px ${C.paper})`} : undefined}>3</text> : null}
        </g> : null}
        {/* cursor */}
        {!S.on('2.4s') ? <rect x={gx(X, src, Math.min(typed, n - 1), s, 'middle') + (typed >= n ? s * CW * 0.6 : -s * CW * 0.5)} y={Y - s * 0.8} width={6} height={s * 0.95} fill={C.text} opacity={Math.floor(S.f / 12) % 2 ? 0.9 : 0.2} /> : null}
        {fold > 0 ? <text x={X} y={Y} fontSize={s * 1.15} fill={C.paper} fontFamily={MONO} textAnchor="middle" fontWeight={700} opacity={fold} transform={`translate(${X} ${Y}) scale(${0.7 + 0.3 * fold}) translate(${-X} ${-Y})`}>10</text> : null}
        <Gear x={gxp} y={gyp} r={grr} teeth={BG.teeth} rot={rot} hub={false} o={S.lin('2.96s', 8)} beta />
      </Layer>
      <Illus x={1590} y={150} at="2.96s" />
    </>
  );
};
const tw2 = (src: string, s: number) => [...src].length * s * CW;

// ---------------------------------------------------------------- F02: the term that never finishes
export const F02: React.FC = () => {
  const S = useS();
  const src = '(λx. xx)(λx. xx)', half = '(λx. xx)', s = 92, X = 960, Y = 470;
  const n = [...src].length;
  const typed = Math.floor(lerp(0, n + 0.99, S.lin('0.0s', S.at('3.8s'))));
  const lift = S.ease('6.48s', 14);
  const into = S.ease('7.68s', 18);
  const settle = S.ease('9.28s', 20);
  const ghost = S.ease('10.8s', 22);
  const op: Record<number, number> = {};
  for (let i = 0; i < n; i++) if (i >= typed) op[i] = 0;
  // during the step: the right half is lifted and copied into the holes; the left binder and brackets go
  const step = S.on('6.48s') && !S.on('9.28s', 20);
  const holeX = [gx(X, src, 5, s, 'middle'), gx(X, src, 6, s, 'middle')];
  const rhX = gx(X, src, 12, s, 'middle'); // centre of right half (approx.)
  const hw = [...half].length * s * CW;
  const strip = S.ease('8.3s', 14);
  for (let i = 8; i < 16 && S.on('6.48s'); i++) op[i] = 0;
  if (S.on('8.3s')) for (const i of [0, 1, 2, 3, 4, 7]) op[i] = 1 - strip;
  const lineOp = S.on('9.28s') ? 1 - settle : 1;
  const resOp = settle;
  // tally counter
  const count = S.on('14.48s') ? 3 : S.on('13.32s') ? 2 : 1;
  const blur = S.on('15.6s') ? S.lin('15.6s', 10) : 0;
  const cnt = S.on('9.28s', 20);
  const rerun = (k: string) => S.on(k) ? Math.sin(cl(S.lin(k, 16)) * Math.PI) : 0;
  const pulse = Math.max(rerun('13.32s'), rerun('14.48s'));
  const twin = S.ease('15.92s', 14);
  return (
    <>
      <Layer>
        {/* faint copy of the start, kept above */}
        {S.on('9.28s') ? <Term x={X} y={lerp(Y - 190, Y, ghost)} src={src} s={s} a="middle" plain ink={C.dim} o={0.45 * S.lin('9.28s', 10) * (1 - S.lin('11.7s', 14))} /> : null}
        {lineOp > 0 ? <g opacity={lineOp}><Term x={X} y={Y} src={src} s={s} a="middle" holes holeIdx={[5, 6]} op={op} /></g> : null}
        {step ? <>
          {/* the lifted argument, then two copies dropping into the two holes */}
          {[0, 1].map(k => {
            const cx = lerp(rhX, holeX[k] + (k ? 0.5 : -0.5) * hw * 0.32, into);
            const cy = lerp(Y - 150 * lift, Y - 20, into) - (into > 0 && into < 1 ? Math.sin(into * Math.PI) * 60 : 0);
            const sc = lerp(1, 0.3, into);
            return <g key={k} opacity={k === 1 ? cl(into * 4) : 1} transform={`translate(${cx} ${cy}) scale(${sc})`}><Term x={0} y={0} src={half} s={s} a="middle" plain ink={C.paper} /></g>;
          })}
        </> : null}
        {resOp > 0 ? <g opacity={resOp}><Term x={X} y={Y} src={src} s={s} a="middle" holes holeIdx={[5, 6]} hl={pulse ? [[0, 16, C.amber, 0.2 * pulse]] : undefined} /></g> : null}
        {/* exact match ticks under each glyph */}
        {S.on('11.2s') && !S.on('12.6s') ? Array.from({length: n}, (_, i) => <circle key={i} cx={gx(X, src, i, s, 'middle')} cy={Y + 36} r={5} fill={C.green} opacity={S.lin('11.2s', 8) * (1 - S.lin('12.3s', 8))} />) : null}
        {twin > 0 ? <g transform={`translate(0 ${(1 - twin) * 30})`}><Twin x={960} y={780} r={96} rot={S.on('15.92s') ? (S.f - S.at('15.92s')) * 1.6 : 0} o={twin} /></g> : null}
      </Layer>
      <Cap x={X} y={Y + 70} at="11.2s" out="12.6s" center width={800} s={30} c={C.green}>the same term</Cap>
      {/* hand tally counter */}
      {cnt ? <div style={{position: 'absolute', left: 1560, top: 380, width: 220, height: 150, opacity: S.lin('9.28s', 12, 20), borderRadius: 70, background: 'linear-gradient(180deg,#d8dde6,#8d939e)', border: '4px solid #5d636e', boxShadow: '0 14px 30px rgba(0,0,0,0.5)'}}>
        <div style={{position: 'absolute', left: 50, top: 40, width: 120, height: 70, borderRadius: 10, background: '#111318', border: '3px solid #3a404d', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: blur ? -((S.f * 9) % 70) : 0, textAlign: 'center', ...txt(54, 700, C.text, true), lineHeight: '70px', filter: blur ? `blur(${3 * blur}px)` : undefined}}>
            {blur ? <>{(S.f % 9) + 1}<br />{((S.f + 1) % 9) + 1}</> : count}
          </div>
        </div>
        <div style={{position: 'absolute', left: 175, top: -24, width: 30, height: 32, borderRadius: 8, background: '#b8bec8', border: '3px solid #5d636e', transform: `translateY(${(rerun('13.32s') + rerun('14.48s')) * 10}px)`}} />
      </div> : null}
      {cnt ? <Illus x={1580} y={560} at="9.28s" d={20} /> : null}
      <Cap x={960} y={918} at="15.92s" center width={900} s={28} c={C.dim}>two identical halves, each turning the other</Cap>
      <BetaGear ticks={['7.68s', '13.32s', '14.48s']} />
    </>
  );
};

// ---------------------------------------------------------------- F03: three pieces, and a ledger
const Part: React.FC<{c: string; t: string; sub: string; so?: number}> = ({c, t, sub, so = 1}) => (
  <div style={{width: 150, height: 150, borderRadius: 18, background: rgba(c, 0.16), border: `3px solid ${c}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 18px rgba(0,0,0,0.4)'}}>
    <div style={{...txt(t.length > 3 ? 40 : 52, 700, c, true), whiteSpace: 'nowrap'}}>{t}</div>
    <div style={{...txt(24, 600, C.text), marginTop: 6, opacity: so}}>{sub}</div>
  </div>
);
export const F03: React.FC = () => {
  const S = useS();
  const shrink = S.ease('9.72s', 22);
  const slide = S.ease('13.92s', 24);
  const sc = lerp(1, 0.62, shrink);
  const cx = lerp(960, 520, slide), cy = 560;
  const W = 1000, Hh = 300;
  const wells = [0, 1, 2, 3].map(i => -W / 2 + 140 + i * 240);
  const drop = (k: string, d = 0) => S.ease(k, 14, d);
  const pv = drop('3.76s'), pl = drop('5.12s'), pa = drop('5.12s', 12);
  const pg = S.ease('7.36s', 20);
  const tw = S.on('5.12s') && !S.on('6.4s');
  const twX = lerp(wells[1], wells[2], S.lin('5.12s', 12)) ;
  const ledg = S.ease('13.92s', 18, 8);
  const pulse = (k: string) => S.on(k) ? Math.sin(cl(S.lin(k, 24)) * Math.PI) : 0;
  return (
    <>
      <Cap x={960} y={200} at="0.8s" center width={1000} s={56} w={800}>the λ-calculus</Cap>
      <div style={{position: 'absolute', left: cx, top: cy, transform: `translate(-50%,-50%) scale(${sc})`, width: W, height: Hh}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 28, background: 'linear-gradient(180deg,#2a2f3a,#1d2129)', border: `4px solid ${C.line}`, boxShadow: '0 24px 60px rgba(0,0,0,0.5)'}} />
        {wells.map((wx, i) => <div key={i} style={{position: 'absolute', left: W / 2 + wx - 95, top: 55, width: 190, height: 190, borderRadius: 24, background: '#3a2228', boxShadow: 'inset 0 6px 16px rgba(0,0,0,0.6)', border: '2px solid #4a2e36'}} />)}
        {pv > 0 ? <div style={{position: 'absolute', left: W / 2 + wells[0] - 75, top: 75 - (1 - pv) * 60, opacity: pv}}><Part c={C.text} t="x" sub="variable" so={1 - shrink} /></div> : null}
        {pl > 0 ? <div style={{position: 'absolute', left: W / 2 + wells[1] - 75, top: 75 - (1 - pl) * 60, opacity: pl}}><Part c={C.blue} t="λx. M" sub="abstraction" so={1 - shrink} /></div> : null}
        {pa > 0 ? <div style={{position: 'absolute', left: W / 2 + wells[2] - 75, top: 75 - (1 - pa) * 60, opacity: pa}}><Part c={C.amber} t="MN" sub="application" so={1 - shrink} /></div> : null}
        {tw ? <svg style={{position: 'absolute', left: W / 2 + twX - 30, top: -150, overflow: 'visible'}} width={60} height={200}>
          <path d="M10 90 L26 190 M50 90 L34 190" stroke="#c9ced6" strokeWidth={7} strokeLinecap="round" fill="none" />
        </svg> : null}
        {pg > 0 ? <div style={{position: 'absolute', left: W / 2 + wells[3] - 95, top: 55, width: 190, height: 190, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column'}}>
          <svg width={160} height={160} viewBox="-80 -80 160 160"><Gear x={0} y={0} r={64} teeth={BG.teeth} rot={S.ease('7.6s', 12) * 36} hub={false} beta /></svg>
        </div> : null}
      </div>
      {/* the gear's flight from its corner into the fourth well */}
      {S.on('7.36s') && pg < 1 ? <Layer><Gear x={lerp(BG.x, 960 + wells[3], pg)} y={lerp(BG.y, cy, pg) - Math.sin(pg * Math.PI) * 120} r={lerp(BG.r, 64, pg)} teeth={BG.teeth} hub={false} beta /></Layer> : null}
      {!S.on('7.36s') ? <BetaGear /> : null}
      <Cap x={960} y={760} at="9.72s" out="13.92s" center width={1000} s={32} c={C.dim}>small enough to fit on a card</Cap>
      <Cap x={960} y={815} at="11.84s" out="13.92s" center width={1300} s={34} c={C.text}>powerful enough to compute anything a computer can</Cap>
      {ledg > 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: ledg, transform: `translateX(${(1 - ledg) * 80}px)`}}>
        <Ledger x={1010} y={330} w={780} h={420} s={30} q={[pulse('15.92s'), pulse('17.84s')]} />
      </div> : null}
      <Cap x={1420} y={770} at="21.04s" s={30} c={C.red} style={{border: `2.5px solid ${C.red}`, borderRadius: 10, padding: '6px 16px', background: rgba(C.red, 0.1)}}>the reason types exist</Cap>
      <Illus x={140} y={880} at="3.76s" />
    </>
  );
};
