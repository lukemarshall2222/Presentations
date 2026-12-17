// Scenes for section 2: Types for K and S
import React from 'react';
import {halftoneLinearGradient} from '@remotion/effects/halftone-linear-gradient';
import {C, MONO, Svg, Ring, rgba, useS} from '../kit';
import {Fx} from '../fx';
import {At, PTag, QCard, QStrip, Legend, Ans, Banner, Term, Deriv, DRow, Cap, Badge, txt, lerp, mo, col, tw, lineX, flagX} from '../motifs';

export const P2Strip = () => (
  <QStrip><span>Find a type for each:</span>{mo('K := λxy. x', C.text)}<span style={{width: 20}} />{mo('S := λxyz. xz(yz)', C.text)}</QStrip>
);

const Marker: React.FC<{x: number; y: number; t: string; o?: number; c?: string}> = ({x, y, t, o = 1, c = C.grey}) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={22} fill={C.panel2} stroke={c} strokeWidth={4} />
    <text x={x} y={y + 9} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={26}>{t}</text>
  </g>
);

// ---------------------------------------------------------------- F07 Q: types for K and S
export const F07: React.FC = () => {
  const S = useS();
  const KX = 160, SX = 820, TY = 280, s = 48, cw = s * 0.6;
  const kt = 'K := λxy. x', st = 'S := λxyz. xz(yz)';
  // K: two markers arrive, x is kept, y leaves
  const kArr = S.on('4.8s') ? S.ease('4.8s', 14) : 0, kKeep = S.on('5.28s') ? S.ease('5.28s', 14) : 0;
  const KB = [560, 540];
  const kx = lerp(200, KB[0] - 40, kArr), kyx = lerp(200, KB[0] - 40, kArr);
  // S: three markers; z forks into two copies
  const sArr = S.on('7.76s') ? S.ease('7.76s', 14) : 0, fork = S.on('8.24s') ? S.ease('8.24s', 30) : 0;
  const BX = 1120, BY = 540, bcw = 48 * 0.6;
  const slot = (i: number) => BX + i * bcw + bcw / 2;
  const blink = (k: string) => S.on(k) ? (S.lin(k, 5) < 1 ? 1 - S.lin(k, 5) : S.lin(k, 5, 5)) : 1;
  return (
    <>
      <PTag k={2} title="Types for K and S" />
      <QCard y={200} h={640}>
        <div style={{position: 'absolute', left: 40, top: 24, ...txt(32, 600, C.text)}}>Find a type for each.</div>
      </QCard>
      <At x={KX} y={TY} at="3.84s" d={-6}><Term t={kt} s={s} paint={i => i === 10 && kKeep > 0.5 ? C.green : undefined} /></At>
      <Cap x={KX} y={TY + 74} at="4.8s" s={26} c={C.dim}>keeps its first argument</Cap>
      <At x={SX} y={TY} at="6.8s" d={-6}><Term t={st} s={s} /></At>
      <Cap x={SX} y={TY + 74} at="7.76s" s={26} c={C.dim}>shares its third argument with the other two</Cap>
      <Svg>
        {kArr > 0 ? (
          <>
            <path d={`M180,${KB[1] - 50} L${KB[0] - 40},${KB[1]}`} stroke={rgba(C.grey, 0.5)} strokeWidth={5} fill="none" opacity={kArr} />
            <path d={`M180,${KB[1] + 50} L${KB[0] - 40},${KB[1]}`} stroke={rgba(C.grey, 0.5)} strokeWidth={5} fill="none" opacity={kArr} />
            <rect x={KB[0] - 30} y={KB[1] - 32} width={64} height={64} rx={12} fill={rgba(kKeep > 0.5 ? C.green : C.slate, 0.15)} stroke={kKeep > 0.5 ? C.green : C.slate} strokeWidth={3} />
            <text x={KB[0] + 2} y={KB[1] + 11} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={30} fontWeight={700}>x</text>
            <Marker x={kx} y={lerp(KB[1] - 50, KB[1], kArr) - 0} t="x" o={1 - kKeep} />
            <Marker x={kyx + 140 * kKeep} y={lerp(KB[1] + 50, KB[1], kArr) + 90 * kKeep} t="y" o={1 - kKeep} />
          </>
        ) : null}
        {sArr > 0 ? (
          <>
            {[['x', -70, 0], ['y', 0, 3]].map(([t, dy, ci]) => (
              <g key={t as string}>
                <path d={`M880,${BY + (dy as number)} L${slot(ci as number)},${BY - 20}`} stroke={rgba(C.grey, 0.4)} strokeWidth={4} fill="none" />
                <Marker x={lerp(880, slot(ci as number), sArr)} y={lerp(BY + (dy as number), BY - 20, sArr)} t={t as string} o={1 - fork * 0.9} />
              </g>
            ))}
            <path d={`M880,${BY + 80} L980,${BY + 80}`} stroke={rgba(C.grey, 0.4)} strokeWidth={4} fill="none" />
            {fork > 0 ? [1, 4].map(ci => <path key={ci} d={`M980,${BY + 80} Q${slot(ci) - 40},${BY + 90} ${slot(ci)},${BY + 10}`} stroke={rgba(C.amber, 0.7)} strokeWidth={4} fill="none" opacity={Math.min(1, fork * 3)} />) : null}
            {fork === 0 ? <Marker x={lerp(880, 980, sArr)} y={BY + 80} t="z" /> : [1, 4].map(ci => <Marker key={ci} x={lerp(980, slot(ci), fork)} y={lerp(BY + 80, BY - 20, fork)} t="z" c={C.amber} o={1 - Math.max(0, fork - 0.85) / 0.15} />)}
          </>
        ) : null}
      </Svg>
      {sArr > 0 ? (
        <div style={{position: 'absolute', left: BX, top: BY - 50}}>
          <Term t="xz(yz)" s={48} paint={i => (i === 1 || i === 4) ? {opacity: fork > 0.85 ? 1 : 0, color: C.amber} : (i === 0 || i === 3) ? {opacity: sArr > 0.95 ? 1 : 0} : {opacity: 0.6}} />
        </div>
      ) : null}
      {S.on('10.4s') ? [KX + 6 * cw, SX + 6 * cw].map((x, k) => (
        <div key={k} style={{position: 'absolute', left: x - 30, top: 720, opacity: S.lin('10.4s', 8) * blink('11.36s')}}>
          <span style={txt(28, 600, C.dim)}>type: </span><Badge t="" kind="empty" s={34} style={{width: 180, verticalAlign: 'middle'}} />
        </div>
      )) : null}
      <Ring x={1760} y={160} />
    </>
  );
};

// ---------------------------------------------------------------- F08 W: K, then S from the inside out
export const F08: React.FC = () => {
  const S = useS();
  const KX = 150, KY = 318, ks = 30, kcw = ks * 0.6;
  const kt = 'λx : α. λy : β. x';
  const hideK = (i: number) => (i >= 2 && i <= 5 && !S.on('2.32s')) || (i >= 10 && i <= 13 && !S.on('3.07s'));
  const arc = S.on('4.24s') ? S.ease('4.24s', 16) : 0;
  const ax1 = KX + 16 * kcw + kcw / 2, ax2 = KX + 1 * kcw + kcw / 2;
  // S as a flag derivation
  const DX = 110, DY = 430, LH = 52, s = 30, IND = 36;
  const xT = S.on('21.36s') ? 'x : α → β → γ' : 'x : ?';
  const yT = S.on('15.12s') ? 'y : α → β' : 'y : ?';
  const zT = S.on('10.56s') ? 'z : α' : 'z : ?';
  const unk = (t: string) => (i: number) => t.endsWith('?') && i === t.length - 1 ? C.dim : i >= 4 ? C.lilac : undefined;
  // the halftone screen: certainty spreading outward from z
  const HT = 'λx : α → β → γ. λy : α → β. λz : α. xz(yz)';
  const HX = lineX(DX, 0, IND, s, '(6)'), HY = DY + 8 * LH, hcw = s * 0.6, HW = Math.round(HT.length * hcw + 40), HH = LH + 12, hpad = 20;
  const u = (c: number) => (hpad + c * hcw + hcw / 2) / HW;
  const uz = u(col(HT, 'λz')), ux = u(0);
  const scr = S.on('35.28s') ? S.ease('35.28s', 14) * (1 - S.lin('39.0s', 9)) : 0;
  const slide = S.on('36.08s') ? S.ease('36.08s', 60) : 0;
  const forced = S.on('38.64s') ? S.ease('38.64s', 10) : 0;
  const first = lerp(uz, ux, slide), second = lerp(-0.05, -0.6, Math.max(slide, forced));
  const fx = scr > 0.01;
  const rows: DRow[] = [
    {k: 'f', d: 0, t: xT, at: 's', c: C.blue, close: '31.0s', hl: ['21.36s', '22.32s'], hc: C.lilac, paint: unk(xT)},
    {k: 'f', d: 1, t: yT, at: 's', c: C.blue, close: '30.48s', hl: ['15.12s', '16.0s'], hc: C.lilac, paint: unk(yT)},
    {k: 'f', d: 2, t: zT, at: 's', c: C.blue, close: '28.96s', hl: ['10.56s', '11.4s'], hc: C.lilac, paint: unk(zT)},
    {k: 'l', d: 3, n: '(1)', t: 'xz : β → γ', at: '24.0s', j: '(appl)'},
    {k: 'l', d: 3, n: '(2)', t: 'yz : β', at: '25.28s', j: '(appl)'},
    {k: 'l', d: 3, n: '(3)', t: 'xz(yz) : γ', at: '28.08s', j: '(appl on 1, 2)'},
    {k: 'l', d: 2, n: '(4)', t: 'λz : α. xz(yz) : α → γ', at: '28.96s', j: '(abst)', ji: true},
    {k: 'l', d: 1, n: '(5)', t: 'λy : α → β. λz : α. xz(yz) : (α → β) → α → γ', at: '30.48s', j: '(abst)', ji: true},
    {k: 'l', d: 0, n: '(6)', t: 'λx : α → β → γ. λy : α → β. λz : α. xz(yz) : (α → β → γ) → (α → β) → α → γ', at: '31.0s', j: '(abst)', ji: true, paint: i => scr > 0.01 && (i === 1 || i === col(HT, 'λy') + 1 || i === col(HT, 'λz') + 1) ? {color: C.blue, fontWeight: 800} : undefined},
  ];
  return (
    <>
      <P2Strip />
      {/* K, in one row across the top */}
      <At x={KX - 50} y={KY - 2} at="k"><span style={txt(32, 800, C.text)}>K</span></At>
      <At x={KX} y={KY} at="k"><Term t={kt} s={ks} paint={i => hideK(i) ? {opacity: 0} : (i >= 4 && i <= 5) || (i >= 12 && i <= 13) ? C.lilac : undefined} /></At>
      {arc > 0 ? (
        <Svg>
          <path d={`M${ax1},${KY - 2} Q${(ax1 + ax2) / 2},${KY - 64} ${ax2},${KY - 2}`} fill="none" stroke={C.grey} strokeWidth={3} strokeDasharray="400" strokeDashoffset={400 * (1 - arc)} />
        </Svg>
      ) : null}
      <Cap x={KX + 17 * kcw + 30} y={KY + 4} at="4.24s" s={26} c={C.dim}>gives back the α</Cap>
      <Ans x={KX + 17 * kcw + 280} y={KY - 6} at="8.28s" s={30}>K : α → β → α</Ans>
      {/* S */}
      <At x={DX} y={DY - 50} at="s"><span style={txt(28, 800, C.text)}>S, from the inside out</span></At>
      {/* the dot screen sits behind line (6)'s term */}
      {scr > 0 ? (
        <Fx x={Math.round(HX - hpad)} y={HY - 6} w={HW} h={HH} style={{opacity: 0.55 * scr}} effects={fx ? [halftoneLinearGradient({firstStopDotSize: 16, secondStopDotSize: 1, firstStopPosition: [first, 0.5], secondStopPosition: [second, 0.5], gridSize: 14, colorMode: 'solid', dotColor: '#b39dff'})] : []}>
          <div style={{position: 'absolute', inset: 0, background: 'rgba(22,24,29,0.02)'}} />
        </Fx>
      ) : null}
      <Deriv x={DX} y={DY} rows={rows} lh={LH} s={s} ind={IND} jx={900} />
      {scr > 0 ? <div style={{position: 'absolute', left: flagX(DX, 2, IND, s) + 5 * s * 0.6 + 40, top: DY + 2 * LH + 6, opacity: scr, ...txt(26, 700, C.lilac)}}>← innermost</div> : null}
      <Ans x={1060} y={KY - 6} at="32.8s" s={30}>S : (α → β → γ) → (α → β) → α → γ</Ans>
      <Banner>Work outward from the innermost variable, and every other type is forced.</Banner>
    </>
  );
};
