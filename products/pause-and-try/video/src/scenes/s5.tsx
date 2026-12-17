// Scenes for section 5: Problem 5, S and K
import React from 'react';
import {C, FONT, MONO, rgba, useS, Ring} from '../kit';
import {Illus} from '../fx';
import {Tm, QCard, Strip, RuleMini, Ans, Plain, Note, Step, txt, cw, useP, useFade, mo, lerp, paint, Pop} from '../motifs';

type K = string | number;
const CHIPS = (at: K, flash: K[][] = [[], []]) => [
  {t: 'K P Q ↠ P', at, flash: flash[0]},
  {t: 'S P Q R ↠\n  P R (Q R)', at, flash: flash[1]},
];

// ---------------------------------------------------------------- F12 Q: S and K
const Padlock: React.FC<{open?: number; size?: number; c?: string}> = ({open = 0, size = 44, c = C.slate}) => (
  <svg width={size} height={size * 1.2} viewBox="0 0 40 48" style={{overflow: 'visible', flex: 'none'}}>
    <path d={`M11 22 V14 a9 9 0 0 1 18 0 V${lerp(22, 14, open)}`} fill="none" stroke={c} strokeWidth={4} transform={`translate(${open * 9} ${-open * 6})`} />
    <rect x={6} y={21} width={28} height={23} rx={4} fill={rgba(c, 0.25)} stroke={c} strokeWidth={3} />
    <circle cx={20} cy={31} r={3} fill={c} />
    <rect x={18.5} y={32} width={3} height={6} fill={c} />
  </svg>
);
const KeyIcon: React.FC<{size?: number}> = ({size = 70}) => (
  <svg width={size} height={size * 0.5} viewBox="0 0 70 35">
    <circle cx={14} cy={17} r={10} fill="none" stroke={C.amber} strokeWidth={4} />
    <path d="M24 17 H64 M54 17 V27 M62 17 V25" fill="none" stroke={C.amber} strokeWidth={4} strokeLinecap="round" />
  </svg>
);
export const F12: React.FC = () => {
  const S = useS();
  const P = useP();
  const facts = [
    {k: '(b)', t: 'S K K ↠β I'},
    {k: '(c)', t: 'B U V W ↠β U(VW)'},
    {k: '(d)', t: 'S S S K K =β S K K K'},
  ];
  const keyOut = P('8.72s', 20);
  return (
    <>
      <QCard k={5} h={760}>
        <div style={{position: 'absolute', left: 40, top: 84, ...txt(34, 600, C.text)}}>Check what K and S do with their arguments, then prove the other three facts.</div>
        <Pop x={40} y={150} at="4.00s" from="left"><span style={{...txt(46, 600, C.text, true), whiteSpace: 'pre'}}>{paint('K := λxy. x')}</span></Pop>
        <Pop x={560} y={150} at="4.80s" from="left"><span style={{...txt(46, 600, C.text, true), whiteSpace: 'pre'}}>{paint('S := λxyz. xz(yz)')}</span></Pop>
        <Pop x={40} y={232} at="4.80s" d={8} from="fade"><span style={{...txt(32, 500, C.dim, true), whiteSpace: 'pre'}}>I := λx. x        B := S(KS)K</span></Pop>
        {/* (a), open */}
        <Pop x={40} y={310} at="5.84s">
          <div style={{width: 1340, height: 92, borderRadius: 14, border: `2px solid ${C.line}`, background: C.bg, display: 'flex', alignItems: 'center', gap: 22, padding: '0 24px', boxSizing: 'border-box'}}>
            <span style={txt(30, 700, C.slate)}>(a)</span>
            <span style={{...txt(36, 600, C.text, true), whiteSpace: 'pre'}}>K P Q ↠β P     S P Q R ↠β P R (Q R)</span>
            <span style={{marginLeft: 'auto'}}><Padlock open={1} c={C.amber} /></span>
          </div>
        </Pop>
        {S.on('8.72s') ? (
          <div style={{position: 'absolute', left: lerp(1240, 1000, keyOut), top: lerp(338, 470, keyOut), opacity: S.lin('8.72s', 6), transform: `rotate(${lerp(0, -20, keyOut)}deg)`}}><KeyIcon /></div>
        ) : null}
        {facts.map((f, i) => (
          <Pop key={i} x={40} y={430 + i * 96} at="10.32s" d={i * 3}>
            <div style={{width: 900, height: 80, borderRadius: 14, border: `2px solid ${C.line}`, background: C.bg, display: 'flex', alignItems: 'center', gap: 22, padding: '0 24px', boxSizing: 'border-box'}}>
              <span style={txt(30, 700, C.slate)}>{f.k}</span>
              <span style={{...txt(36, 600, C.text, true), whiteSpace: 'pre'}}>{f.t}</span>
              <span style={{marginLeft: 'auto'}}><Padlock /></span>
            </div>
          </Pop>
        ))}
        <Illus x={1000} y={690} at="10.32s" />
      </QCard>
      <Ring x={1760} y={160} />
    </>
  );
};

// ---------------------------------------------------------------- F13 W: what K and S do
const PEG = 64;
const Peg: React.FC<{x: number; y: number; t: string; o?: number; c?: string; s?: number}> = ({x, y, t, o = 1, c = C.orange, s = 30}) => (
  <div style={{position: 'absolute', left: x - PEG / 2, top: y - PEG / 2, width: PEG, height: PEG, borderRadius: PEG / 2, background: `radial-gradient(circle at 35% 30%, ${rgba(c, 0.55)}, ${rgba(c, 0.2)})`, border: `3px solid ${c}`, opacity: o, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(s, 700, C.text, true), boxShadow: '0 6px 12px rgba(0,0,0,0.5)'}}>{t}</div>
);
const Board: React.FC<{x: number; y: number; n: number; label: string; w?: number; o?: number}> = ({x, y, n, label, w = 440, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 150, opacity: o}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: 'linear-gradient(180deg, #3a3226, #2a241c)', border: '2.5px solid #5a4c38', boxShadow: '0 12px 26px rgba(0,0,0,0.45)'}} />
    <div style={{position: 'absolute', left: 18, top: 10, ...txt(28, 700, C.blue, true)}}>{label}</div>
    {Array.from({length: n}, (_, i) => <div key={i} style={{position: 'absolute', left: holeX(w, n, i) - 36, top: 88 - 36, width: 72, height: 72, borderRadius: 36, background: '#120f0b', boxShadow: 'inset 0 4px 8px rgba(0,0,0,0.8)'}} />)}
  </div>
);
const holeX = (w: number, n: number, i: number) => w / 2 + (i - (n - 1) / 2) * 110;

export const F13: React.FC = () => {
  const S = useS();
  const P = useP();
  const fade = useFade();
  const KX = 440, KY = 230, SX = 1000, SY = 230, BW = 440;
  const dimTop = 1 - 0.55 * P('b', 12);
  const drop = (k: K, d = 0) => (S.on(k, d) ? S.sp(k, d, {damping: 12, stiffness: 160}) : 0);
  // K board
  const kp = drop('0.64s'), kq = drop('0.64s', 6);
  const fall = P('1.84s', 22);
  // S board
  const sP = drop('3.92s'), sQ = drop('3.92s', 5), sR = drop('3.92s', 10);
  const split = P('5.84s', 18);
  // b board
  const bK1 = drop('b', 6), bK2 = drop('b', 12), bz = drop('14.32s');
  const toChip = P('8.80s', 16);
  return (
    <>
      <Strip k={5}>What K and S do with their arguments, then {mo('S K K ↠β I', C.text)}</Strip>
      <RuleMini chips={CHIPS('8.80s', [['16.28s'], []])} />
      <div style={{opacity: dimTop}}>
        <Board x={KX} y={KY} n={2} label="K := λxy." w={BW} />
        {kp > 0 ? <Peg x={KX + holeX(BW, 2, 0)} y={KY + 88 - (1 - kp) * 120} t="P" o={Math.min(1, kp * 2)} /> : null}
        {kq > 0 ? <Peg x={KX + holeX(BW, 2, 1)} y={KY + 88 - (1 - kq) * 120 + fall * 260} t="Q" o={Math.min(1, kq * 2) * (1 - fall)} /> : null}
        <Note x={KX + holeX(BW, 2, 1) + 40} y={KY + 160} at="1.84s" out="3.0s" s={24}>dropped</Note>
        {S.on('s') ? (
          <>
            <Board x={SX} y={SY} n={3} label="S := λxyz." w={BW + 40} o={S.lin('s', 10)} />
            {sP > 0 ? <Peg x={SX + holeX(BW + 40, 3, 0) - split * 40} y={SY + 88 - (1 - sP) * 120 + split * 120} t="P" o={Math.min(1, sP * 2)} /> : null}
            {sQ > 0 ? <Peg x={SX + holeX(BW + 40, 3, 1) + split * 80} y={SY + 88 - (1 - sQ) * 120 + split * 120} t="Q" o={Math.min(1, sQ * 2)} /> : null}
            {sR > 0 ? <Peg x={SX + holeX(BW + 40, 3, 2) - split * (holeX(BW + 40, 3, 2) - holeX(BW + 40, 3, 0) - 30)} y={SY + 88 - (1 - sR) * 120 + split * 120} t="R" o={Math.min(1, sR * 2)} /> : null}
            {split > 0 ? <Peg x={SX + holeX(BW + 40, 3, 2) + split * 40} y={SY + 88 + split * 120} t="R" o={split} /> : null}
            {split > 0.5 ? <div style={{position: 'absolute', left: SX + holeX(BW + 40, 3, 1) + 40, top: SY + 160, width: 200, height: 96, borderRadius: 48, border: `2.5px dashed ${rgba(C.orange, 0.7)}`, opacity: (split - 0.5) * 2}} /> : null}
          </>
        ) : null}
        <div style={{opacity: 1 - toChip, transform: `translate(${-toChip * 160}px, ${toChip * 60}px) scale(${1 - 0.3 * toChip})`}}>
          <Step x={KX} y={KY + 250} at="2.24s" t="K P Q → (λy. P)Q → P" s={32} />
          <Step x={SX} y={SY + 290} at="6.32s" t="S P Q R ↠ P R (Q R)" s={32} />
        </div>
      </div>
      <Illus x={KX} y={KY - 40} at={0} />
      {/* (b) */}
      {S.on('b') ? (
        <>
          <Board x={KX} y={590} n={3} label="S :=  λxyz." w={BW + 40} o={S.lin('b', 10)} />
          {bK1 > 0 ? <Peg x={KX + holeX(BW + 40, 3, 0)} y={590 + 88 - (1 - bK1) * 120} t="K" c={C.slate} o={Math.min(1, bK1 * 2)} /> : null}
          {bK2 > 0 ? <Peg x={KX + holeX(BW + 40, 3, 1)} y={590 + 88 - (1 - bK2) * 120} t="K" c={C.slate} o={Math.min(1, bK2 * 2)} /> : null}
          {bz > 0 ? <Peg x={KX + holeX(BW + 40, 3, 2)} y={590 + 88} t="z" c={C.blue} o={bz} /> : null}
          <Note x={KX + holeX(BW + 40, 3, 2) - 50} y={590 + 160} at="b" out="14.32s" s={24}>empty</Note>
          <Note x={KX + holeX(BW + 40, 3, 2) - 70} y={590 + 160} at="14.32s" c={C.blue} s={24}>becomes λz.</Note>
        </>
      ) : null}
      <Step x={980} y={600} at="14.32s" t="S K K →β (λyz. K z (y z)) K" s={30} />
      <Step x={980} y={660} at="14.32s" t="      →β λz. K z (K z)" s={30} />
      <Step x={980} y={720} at="16.28s" t="      ↠β λz. z" why="K shortcut, twice" s={30} />
      <Ans x={980} y={800} at="19.28s" s={38}>λz. z ≡ I</Ans>
    </>
  );
};

// ---------------------------------------------------------------- F14 W: B composes; both sides meet at K
const CW = 250, CH = 66;
const Cell: React.FC<{x: number; y: number; t?: string; at?: K; green?: number; flash?: number; label?: string}> = ({x, y, t, at, green = 0, flash = 0, label}) => {
  const S = useS();
  const on = at === undefined || S.on(at);
  const p = at !== undefined && on ? S.ease(at, 10) : 1;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: CW, height: CH, boxSizing: 'border-box', border: `2px solid ${rgba(C.slate, 0.7)}`, background: green ? rgba(C.green, 0.25 * green) : flash ? rgba(C.amber, 0.25 * flash) : '#efe9dc0d'}}>
      {on && t ? <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: p, ...txt(30, 600, green > 0.5 ? C.green : C.text, true), whiteSpace: 'pre'}}>{t}</div> : null}
    </div>
  );
};
export const F14: React.FC = () => {
  const S = useS();
  const P = useP();
  const fade = useFade();
  const LX = 440, LY = 220, LG = 52;
  const cl = ['B U V W  ≡  S(KS)K U V W', '         ↠  KS U (KU) V W', '         ↠  S(KU) V W', '         ↠  KU W (VW)', '         ↠  U(VW)'];
  const ca: K[] = ['0.88s', '2.64s', '3.52s', '4.80s', '5.84s'];
  // composition picture
  const v = P('9.04s', 16), u = P('10.00s', 16);
  const GX = 960, GY = 556; // crossword column top-left
  const lit = P('meet', 12);
  const fl = S.on('18.40s') ? 1 - S.lin('18.40s', 20) : 0;
  return (
    <>
      <Strip k={5}>{mo('B U V W ↠β U(VW)', C.text)} and {mo('S S S K K =β S K K K', C.text)}</Strip>
      <RuleMini chips={[{t: 'K P Q ↠ P', at: 0, flash: ['3.52s', '5.84s', '15.44s', '18.40s']}, {t: 'S P Q R ↠\n  P R (Q R)', at: 0, flash: ['2.64s', '4.80s', '13.60s', '14.40s', '17.68s']}]} />
      <div style={{position: 'absolute', left: LX - 60, top: LY + 2, ...txt(32, 700, C.slate)}}>(c)</div>
      {cl.map((t, i) => <Step key={i} x={LX} y={LY + i * LG} at={ca[i]} t={t} s={30} />)}
      <Ans x={LX + 520} y={LY + 4 * LG - 8} at="5.84s" s={30}>U(VW)</Ans>
      {/* apply V, then U */}
      {S.on('7.44s') ? (
        <div style={{position: 'absolute', left: 1220, top: 250, opacity: S.lin('7.44s', 10)}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 80, height: 64, borderRadius: 12, border: `2.5px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(32, 700, C.text, true)}}>W</div>
          {v > 0 ? (
            <>
              <svg width={600} height={120} style={{position: 'absolute', left: 0, top: -40, overflow: 'visible'}}>
                <path d={`M86 40 Q130 ${10} ${86 + 90 * v} 40`} fill="none" stroke={C.teal} strokeWidth={4} />
                <text x={124} y={14} fill={C.teal} fontFamily={MONO} fontSize={28} fontWeight={700} opacity={v}>V</text>
                {u > 0 ? <path d={`M276 40 Q330 10 ${276 + 110 * u} 40`} fill="none" stroke={C.pink} strokeWidth={4} /> : null}
                {u > 0 ? <text x={320} y={14} fill={C.pink} fontFamily={MONO} fontSize={28} fontWeight={700} opacity={u}>U</text> : null}
              </svg>
              <div style={{position: 'absolute', left: 182, top: 0, width: 92, height: 64, borderRadius: 12, border: `2.5px solid ${C.teal}`, opacity: v, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(32, 700, C.text, true)}}>VW</div>
            </>
          ) : null}
          {u > 0 ? <div style={{position: 'absolute', left: 392, top: 0, width: 150, height: 64, borderRadius: 12, border: `2.5px solid ${C.pink}`, opacity: u, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(32, 700, C.text, true)}}>U(VW)</div> : null}
          <Note x={0} y={86} at="10.00s" s={28} c={C.text}>B is composition: apply V, then U</Note>
        </div>
      ) : null}
      {/* the crossword: left side down a column, right side across a row, sharing the last cell */}
      {S.on('dl') ? (
        <div style={{opacity: S.lin('dl', 12)}}>
          <div style={{position: 'absolute', left: LX - 60, top: GY + 2, ...txt(32, 700, C.slate)}}>(d)</div>
          {/* blank grid squares around, for the crossword look */}
          {[[-1, 0], [-2, 0], [-1, 1], [-1, 2]].map(([cx, cy], k) => (
            <div key={k} style={{position: 'absolute', left: GX + cx * CW, top: GY + cy * CH, width: CW, height: CH, boxSizing: 'border-box', border: `2px solid ${rgba(C.slate, 0.25)}`, background: k % 3 === 0 ? '#0c0d10' : 'transparent'}} />
          ))}
          <Cell x={GX} y={GY} t="S S S K K" />
          <div style={{position: 'absolute', left: GX, top: GY - 36, ...txt(24, 700, C.dim)}}>1 down</div>
          <Cell x={GX} y={GY + CH} t="S K (SK) K" at="13.60s" />
          <Cell x={GX} y={GY + 2 * CH} t="K K (SKK)" at="14.40s" />
          <Cell x={GX} y={GY + 3 * CH} t="K" at="15.44s" green={lit} flash={fl} />
          {S.on('dr') ? (
            <>
              <Cell x={GX - 2 * CW} y={GY + 3 * CH} t="S K K K" />
              <div style={{position: 'absolute', left: GX - 2 * CW, top: GY + 3 * CH - 36, ...txt(24, 700, C.dim)}}>2 across</div>
              <Cell x={GX - CW} y={GY + 3 * CH} t="K K (KK)" at="17.68s" />
            </>
          ) : null}
          <Illus x={GX + CW + 30} y={GY + 3 * CH + 18} />
        </div>
      ) : null}
      <Note x={GX + CW + 30} y={GY + 6} at="20.88s" c={C.green} s={32}>{mo('S S S K K =β S K K K', C.green)}</Note>
      <Note x={GX + CW + 30} y={GY + 60} at="20.88s" s={26}>both reach K</Note>
      <Plain>Once you know what S and K do, everything else is bookkeeping.</Plain>
    </>
  );
};
