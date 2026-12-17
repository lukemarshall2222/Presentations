// Scenes for section 3: Problem 3, four substitutions
import React from 'react';
import {C, FONT, MONO, rgba, useS, Ring} from '../kit';
import {Illus} from '../fx';
import {Tm, QCard, Strip, RuleMini, Ans, Plain, Note, Glow, Spark, txt, cw, gx, useP, useFade, mo, lerp, paint, HUES} from '../motifs';

// ---------------------------------------------------------------- F07 Q: four substitutions
/** A cryptogram-style key strip: the letter in a box, an arrow, what replaces it. */
const KeyStrip: React.FC<{from: string; to: string; n?: number}> = ({from, to, n}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 12, whiteSpace: 'nowrap'}}>
    {n ? <span style={txt(24, 800, C.dim)}>{n}</span> : null}
    <span style={{padding: '2px 12px', border: `2.5px dashed ${C.slate}`, borderRadius: 6, ...txt(30, 700, C.text, true)}}>{from}</span>
    <span style={txt(30, 700, C.slate, true)}>↦</span>
    <span style={{padding: '2px 12px', border: `2.5px solid ${C.slate}`, borderRadius: 6, background: rgba(C.slate, 0.12), ...txt(30, 700, C.text, true)}}>{paint(to)}</span>
  </div>
);
export const F07: React.FC = () => {
  const S = useS();
  const items = [
    {k: '(a)', t: '(λx. y(λy. xy))[y := λz. zx]', keys: [['y', 'λz. zx']]},
    {k: '(b)', t: '((xyz)[x := y])[y := z]', keys: [['x', 'y'], ['y', 'z']]},
    {k: '(c)', t: '((λx. xyz)[x := y])[y := z]', keys: [['x', 'y'], ['y', 'z']]},
    {k: '(d)', t: '(λy. yyx)[x := yz]', keys: [['x', 'yz']]},
  ];
  return (
    <>
      <QCard k={3} h={740}>
        <div style={{position: 'absolute', left: 40, top: 84, ...txt(34, 600, C.text)}}>Work out these four substitutions. Watch for variables that could get captured.</div>
        {items.map((it, i) => {
          if (!S.on('2.40s', i * 3)) return null;
          const p = S.sp('2.40s', i * 3, {damping: 15, stiffness: 140});
          const x = 40 + (i % 2) * 680, y = 156 + Math.floor(i / 2) * 250;
          return (
            <div key={i} style={{position: 'absolute', left: x, top: y - (1 - p) * 50, width: 660, height: 226, opacity: Math.min(1, p * 1.6), transform: `rotate(${(1 - p) * (i % 2 ? 4 : -4)}deg)`, borderRadius: 16, background: C.bg, border: `2px solid ${C.line}`}}>
              <div style={{position: 'absolute', left: 22, top: 18, ...txt(28, 700, C.slate)}}>{it.k}</div>
              <div style={{position: 'absolute', left: 74, top: 16, ...txt(32, 500, C.text, true), whiteSpace: 'pre'}}>{paint(it.t)}</div>
              <div style={{position: 'absolute', left: 74, top: 78, display: 'flex', flexDirection: it.keys.length > 1 ? 'row' : 'column', gap: 34}}>
                {it.keys.map((k, j) => <KeyStrip key={j} from={k[0]} to={k[1]} n={it.keys.length > 1 ? j + 1 : undefined} />)}
              </div>
              <div style={{position: 'absolute', left: 74, top: 150, height: 0, width: 540, borderTop: `2px dotted ${rgba(C.slate, 0.5)}`}} />
              <div style={{position: 'absolute', left: 74, top: 162, ...txt(24, 600, C.dim)}}>key</div>
            </div>
          );
        })}
        <Note x={40} y={668} at="5.84s" c={C.amber} s={32} it>watch for capture</Note>
        <Illus x={1180} y={672} at="2.40s" />
      </QCard>
      <Ring x={1760} y={160} />
    </>
  );
};

// ---------------------------------------------------------------- F08 W: substitutions (a) and (b)
export const F08: React.FC = () => {
  const S = useS();
  const P = useP();
  const fade = useFade();
  const s = 56, TX = 520, TY = 330, HY = 214;
  const c0 = cw(s);
  const T0 = 'λx. y(λy. xy)';
  const vq = P('7.92s', 12);
  const drop = P('12.56s', 16);
  const landed = drop >= 1;
  // hover term λz. zx over the first y (index 4)
  const hx0 = TX + 4 * c0 - 2 * c0, hy0 = HY;
  const hx = lerp(hx0, TX + 4 * c0, drop), hy = lerp(hy0, TY, drop);
  const hov = S.on('2.67s') ? S.lin('2.67s', 10) : 0;
  // capture: the outer λx's wire swings onto the free x
  const snap = S.on('5.52s') ? (S.f < S.at('6.2s') ? S.ease('5.52s', 8) : 1 - S.ease('6.2s', 8)) : 0;
  const bx = gx(TX, s, 1), btop = TY + s * 0.18;
  const fxX = gx(hx0, s, 6), fxTop = hy0 + s * 0.18;
  const first = fade('10.08s', '12.56s', 8);
  const glint = fade('14.72s', '15.9s', 8);
  const hueF = {1: HUES[0], 6: HUES[3], 14: HUES[1]};
  // (b)
  const bq1 = P('18.08s', 10), bq2 = P('19.52s', 10);
  const BX = 520, BY = 640;
  return (
    <>
      <Strip k={3}>Four substitutions: {mo('(a)', C.slate)} and {mo('(b)', C.slate)}</Strip>
      <RuleMini glow={[{row: 2, at: '2.67s'}, {row: 1, at: 'ren'}, {row: 2, at: 'res'}, {row: 2, at: 'b'}]} />
      <div style={{position: 'absolute', left: 430, top: TY + 10, ...txt(36, 700, C.slate)}}>(a)</div>
      <Note x={TX + 21 * c0 + 40} y={TY + 14} at={0} s={34} c={C.dim}>{mo('[y := λz. zx]', C.dim)}</Note>
      {!landed ? (
        <Tm x={TX} y={TY} s={s} t={T0} wires lift={4} st={(i) => {
          if (i === 1) return {ch2: 'v', q: vq};
          if (i === 10) return {ch2: 'v', q: vq, dx: 7 * c0 * drop};
          if (i === 4) return drop > 0 ? {o: 1 - drop} : undefined;
          if (i >= 5) return {dx: 7 * c0 * drop};
          return undefined;
        }} />
      ) : (
        <Tm x={TX} y={TY} s={s} t="λv. (λz. zx)(λy. vy)" wires lift={4} hueOf={hueF} />
      )}
      {hov > 0 && !landed ? <Tm x={hx} y={hy} s={s} t={drop > 0 ? '(λz. zx)' : ' λz. zx '} wires hueOf={{2: HUES[3]}} o={hov} /> : null}
      {snap > 0 ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <path d={`M${bx} ${btop} C${bx} ${btop - 120} ${lerp(bx, fxX, snap)} ${fxTop - 90} ${lerp(bx, fxX, snap)} ${lerp(btop - 60, fxTop, snap)}`} fill="none" stroke={HUES[0]} strokeWidth={3.5} strokeLinecap="round" />
        </svg>
      ) : null}
      <Spark x={fxX} y={fxTop - 6} p={S.on('5.6s') ? S.lin('5.6s', 18) : 0} />
      <Note x={fxX + 30} y={HY - 30} at="5.6s" out="6.3s" c={C.red} s={28}>captured</Note>
      <Note x={TX - 10} y={TY + 98} at="7.92s" out="9.2s" s={26}>rename the binder first: x ↦ v</Note>
      {first > 0 ? <div style={{position: 'absolute', left: TX + 4 * c0 - 8, top: TY - 2, width: c0 + 16, height: c0 + 16 + s * 0.4, borderRadius: '50%', border: `3px solid ${rgba(C.text, first)}`}} /> : null}
      <Note x={TX + 3 * c0} y={TY + 98} at="10.08s" out="12.56s" s={26}>free: only this y is replaced</Note>
      {landed ? <Glow x={TX} y={TY} s={s} a={18} b={19} c={HUES[1]} o={glint} /> : null}
      {landed ? <Glow x={TX} y={TY} s={s} a={14} b={15} c={HUES[1]} o={glint} /> : null}
      <Note x={TX + 13 * c0} y={TY + 98} at="14.72s" s={26}>bound: stays put</Note>
      <Ans x={TX} y={TY + 150} at="15.76s" s={38}>λv. (λz. zx)(λy. vy)</Ans>
      {/* (b) */}
      {S.on('b') ? (
        <>
          <div style={{position: 'absolute', left: 430, top: BY + 10, ...txt(36, 700, C.slate), opacity: S.lin('b', 10)}}>(b)</div>
          <Tm x={BX} y={BY} s={s} t="xyz" o={S.lin('b', 10)} st={(i) => {
            if (i === 0) return bq2 > 0 ? {ch: 'y', ch2: 'z', q: bq2} : {ch2: 'y', q: bq1};
            if (i === 1) return {ch2: 'z', q: bq2};
            return undefined;
          }} />
          <Note x={BX + 4 * c0} y={BY + 18} at="18.08s" s={30} c={C.dim}>{mo('[x := y]', C.dim)}</Note>
          <Note x={BX + 4 * c0 + 190} y={BY + 18} at="19.52s" s={30} c={C.dim}>{mo('then [y := z]', C.dim)}</Note>
          <Ans x={BX} y={BY + 100} at="20.72s" s={38}>zzz</Ans>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- F09 W: substitutions (c) and (d)
export const F09: React.FC = () => {
  const S = useS();
  const P = useP();
  const fade = useFade();
  const s = 56, c0 = cw(s);
  const CX = 520, CY = 290;
  // the grille: a card with holes over the free variables (y, z at 5, 6)
  const gIn = P('1.76s', 14), gOut = P('7.68s', 14);
  const gy = CY - 60 * (1 - gIn) - 80 * gOut, go = gIn * (1 - gOut);
  const gx0 = CX - 14, gw = 7 * c0 + 28, gh = s * 1.3 + 8;
  const hole = (i: number) => `M${CX + i * c0 - gx0 + 4} 8 h${c0 - 8} v${gh - 16} h${-(c0 - 8)} Z`;
  const k1 = S.on('2.92s') ? S.ease('2.92s', 30) : 0, k1o = 1 - P('4.3s', 10);
  const k2 = S.on('c2') ? S.ease('c2', S.at('6.72s') - S.at('c2')) : 0, k2o = 1 - P('7.68s', 10);
  const yq = P('6.72s', 10);
  // (d)
  const DX = 520, DY = 620;
  const into = S.on('11.64s') ? (S.f < S.at('d2') ? S.ease('11.64s', 12) : 1 - S.ease('d2', 14)) : 0;
  const uq = P('15.04s', 12);
  const sub = P('15.92s', 14);
  const done = sub >= 1;
  const showD = S.on('d');
  return (
    <>
      <Strip k={3}>Four substitutions: {mo('(c)', C.slate)} and {mo('(d)', C.slate)}</Strip>
      <RuleMini glow={[{row: 2, at: '1.76s'}, {row: 2, at: 'c2'}, {row: 2, at: '11.64s'}, {row: 1, at: 'd2'}]} />
      <div style={{position: 'absolute', left: 430, top: CY + 10, ...txt(36, 700, C.slate)}}>(c)</div>
      <Note x={CX + 8 * c0 + 30} y={CY + 16} at={0} s={32} c={C.dim}>{mo('((λx. xyz)[x := y])[y := z]', C.dim)}</Note>
      <Tm x={CX} y={CY} s={s} t="λx. xyz" st={(i) => (i === 5 ? {ch2: 'z', q: yq} : undefined)} />
      {go > 0 ? (
        <svg width={gw} height={gh} style={{position: 'absolute', left: gx0, top: gy, opacity: go, overflow: 'visible'}}>
          <path d={`M0 0 h${gw} v${gh} h${-gw} Z ${hole(5)} ${hole(6)}`} fillRule="evenodd" fill="#3a4150" stroke={C.slate} strokeWidth={2.5} />
          {[1, 4].map(i => <text key={i} x={CX + (i + 0.5) * c0 - gx0} y={gh / 2 + 9} textAnchor="middle" fill="#5a6273" fontFamily={MONO} fontSize={26}>✕</text>)}
        </svg>
      ) : null}
      {go > 0 ? <div style={{position: 'absolute', left: gx0, top: gy + gh + 8, opacity: go, ...txt(24, 600, C.dim)}}>grille: holes only over free variables</div> : null}
      {k1 > 0 && k1o > 0 ? (
        <div style={{position: 'absolute', left: lerp(CX - 120, CX + 2.5 * c0, k1), top: CY - 70, opacity: k1o, padding: '2px 12px', border: `2.5px dashed ${C.slate}`, borderRadius: 8, background: C.bg, ...txt(28, 700, C.text, true)}}>x ↦ y</div>
      ) : null}
      <Note x={CX + 3 * c0} y={CY - 112} at="3.6s" out="c2" c={C.amber} s={28}>no hole for x: changes nothing</Note>
      {k2 > 0 && k2o > 0 ? (
        <div style={{position: 'absolute', left: lerp(CX - 120, CX + 4.6 * c0, k2), top: CY - 70, opacity: k2o, padding: '2px 12px', border: `2.5px dashed ${C.slate}`, borderRadius: 8, background: C.bg, ...txt(28, 700, C.text, true)}}>y ↦ z</div>
      ) : null}
      <Ans x={CX} y={CY + 130} at="7.68s" s={38}>λx. xzz</Ans>
      <Illus x={1600} y={214} at="1.76s" />
      {/* (d) */}
      {showD ? (
        <>
          <div style={{position: 'absolute', left: 430, top: DY + 10, ...txt(36, 700, C.slate), opacity: S.lin('d', 10)}}>(d)</div>
          <Note x={DX + 11 * c0 + 30} y={DY + 16} at="d" s={32} c={C.dim}>{mo('(λy. yyx)[x := yz]', C.dim)}</Note>
          {!done ? (
            <Tm x={DX} y={DY} s={s} t="λy. yyx" wires lift={4} o={S.lin('d', 10)} hueOf={uq > 0.5 ? {1: HUES[2]} : {}} st={(i) => {
              if (i === 1 || i === 4 || i === 5) return {ch2: 'u', q: uq};
              if (i === 6) return {o: 1 - Math.max(into, sub)};
              return undefined;
            }} />
          ) : (
            <Tm x={DX} y={DY} s={s} t="λu. uu(yz)" wires lift={4} hueOf={{1: HUES[2]}} />
          )}
          {/* the incoming yz: captured on the way in, then backed out, then dropped in after the rename */}
          {S.on('11.64s') && !done ? (() => {
            const p = sub > 0 ? sub : into;
            const xx = DX + 6 * c0 - (sub > 0 ? 0 : 0), yy = lerp(DY - 110, DY, p);
            const cap = sub > 0 ? 0 : into;
            return (
              <>
                {cap > 0.5 ? <div style={{position: 'absolute', left: xx - 4, top: yy + 4, width: c0 + 8, height: s * 1.2, borderRadius: 8, border: `3px solid ${C.red}`}} /> : null}
                <Tm x={sub > 0 ? xx : xx} y={yy} s={s} t={sub > 0 ? '(yz)' : 'yz'} st={(i) => {
                  if (sub > 0) return {c: C.dim};
                  if (i === 0) return {c: cap > 0.5 ? HUES[0] : C.dim};
                  return {c: C.dim};
                }} />
                {sub > 0 ? null : (
                  <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: cap}}>
                    <path d={`M${gx(DX, s, 1)} ${DY + s * 0.18} C${gx(DX, s, 1)} ${DY - 60} ${gx(xx, s, 0)} ${yy - 40} ${gx(xx, s, 0)} ${yy + s * 0.18}`} fill="none" stroke={HUES[0]} strokeWidth={3.5} />
                  </svg>
                )}
              </>
            );
          })() : null}
          <Note x={DX + 8 * c0} y={DY - 90} at="11.9s" out="d2" c={C.red} s={28}>captured</Note>
          <Note x={DX - 10} y={DY + 98} at="15.04s" out="t" s={26}>rename the binder: y ↦ u</Note>
          <Ans x={DX} y={DY + 140} at="16.6s" s={38}>λu. uu(yz)</Ans>
        </>
      ) : null}
      <Plain>Substitute only free variables, and rename any λ that would capture one.</Plain>
    </>
  );
};
