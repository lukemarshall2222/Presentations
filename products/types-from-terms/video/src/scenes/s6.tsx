// Scenes for section 6: Propositions as types
import React from 'react';
import {irisWipe} from '@remotion/effects/iris-wipe';
import {C, H, Svg, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {Tx, Cap, Pan, Bag, Lamp, PropCard, Dict, DRow, lerp, txt, useFade, CW, clamp01} from '../motifs';

export const DICT4: DRow[] = [
  {l: 'S is a set', r: 'S : {r|∗}'},
  {l: 'a ∈ S', r: 'a : S'},
  {l: 'A is a proposition', r: 'A : {r|∗}'},
  {l: 'p proves A', r: 'p : A'},
];
export const DICT5: DRow = {l: 'P is a predicate on S', r: 'P : S → {r|∗}'};

// ---------------------------------------------------------------- F22: sets and propositions are both types
const TypeCard: React.FC<{x: number; y: number; t: string; o: number; children?: React.ReactNode}> = ({x, y, t, o, children}) => o > 0 ? (
  <div style={{position: 'absolute', left: x, top: y, width: 460, height: 260, opacity: o}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 20, background: `linear-gradient(180deg, ${rgba(C.lilac, 0.2)}, ${rgba(C.lilac, 0.07)})`, border: `3px solid ${C.lilac}`}} />
    <Tx x={24} y={16} t={t} s={44} c={C.lilac} w={700} />
    {children}
  </div>
) : null;

export const F22: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const terms = S.on('4.16s') ? S.lin('4.16s', 12) : 0;
  const out = S.on('14s') ? S.ease('14s', 20) : 0;
  const settle = S.on('24.28s') ? Math.sin(Math.PI * S.lin('24.28s', 20)) : 0;
  return (
    <>
      <H color={C.lilac}>Sets and propositions are both types</H>
      <TypeCard x={120} y={260} t="nat : {r|∗}" o={fade('2s')}>
        {[0, 1, 2, 3].map(i => (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: 60 + i * 95, top: 150, width: 26, height: 26, borderRadius: '50%', background: C.paper, opacity: 1 - terms}} />
            <Tx x={73 + i * 95} y={134} t={String(i)} s={44} c={C.paper} w={700} center o={terms} />
          </React.Fragment>
        ))}
        <div style={{position: 'absolute', left: 420, top: 140, opacity: terms, ...txt(40, 700, C.dim)}}>…</div>
      </TypeCard>
      <Cap x={120} y={530} at="2s" s={28} c={C.dim}>a set, coded as a type</Cap>
      <Tx x={640} y={330} t="3 : {v|nat}" s={52} c={C.paper} o={fade('7.76s')} />
      <TypeCard x={120} y={600} t="A : {r|∗}" o={fade('9.76s')}>
        {[0, 1, 2].map(i => <Bag key={i} x={60 + i * 120} y={100} w={84} o={(S.on('12.88s', i * 4) ? S.lin('12.88s', 8, i * 4) : 0) * (i === 0 ? 1 - out : 1)} />)}
      </TypeCard>
      <Cap x={120} y={870} at="12.88s" s={28} c={C.dim}>a proposition: its terms are its proofs</Cap>
      {out > 0 ? <Bag x={lerp(180, 660, out)} y={lerp(700, 610, out)} w={110} s={28} tagMono tag={S.on('16.32s') ? <span>exhibit p: <span style={{fontFamily: 'inherit'}}>proves A</span></span> : 'p'} /> : null}
      <Tx x={680} y={800} t="p : A" s={52} c={C.paper} o={fade('14s', undefined, 14)} />
      <Cap x={680} y={880} at="19.12s" s={40} c={C.amber} wt={700}>a proof object</Cap>
      {/* the Dictionary opens */}
      <Dict x={1120} y={260} w={720} lw={0.52} s={28} o={fade('dict')}
        rows={DICT4.map((r, i) => ({...r, p: S.on(i < 2 ? '21.84s' : '22.4s', (i % 2) * 6) ? S.ease(i < 2 ? '21.84s' : '22.4s', 12, (i % 2) * 6) : 0}))} />
      {settle > 0 ? <div style={{position: 'absolute', left: 1120 + 720 * 0.52 + 10, top: 260, width: 720 * 0.48 - 10, height: 62 + 4 * 58, borderRadius: 12, border: `3px solid ${rgba(C.lilac, settle)}`}} /> : null}
      <Cap x={1120} y={600} at="24.28s" s={28} c={C.dim}>sets and propositions on one side, types on the other</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F23: inhabited means true
export const F23: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const CX1 = 220, CX2 = 1080, CY = 290, W = 620, Hh = 380;
  const lamp = S.on('7.52s') ? S.lin('7.52s', 6) : 0;
  const wipeK = S.on('7.52s') ? S.ease('7.52s', 45) : 0;
  const wiping = S.on('7.52s') && wipeK < 1;
  const bagIn = S.on('4.88s') ? S.ease('4.88s', 18) : 0;
  const sweep = S.on('10s') ? S.lin('10s', 30) : 0;
  const uv: [number, number] = [(W - 52) / W, 52 / Hh];
  const grey = (
    <PropCard x={0} y={0} w={W} h={Hh} t="P 3" s={96} grey={1} lr={30} />
  );
  return (
    <>
      <H color={C.green}>Inhabited means true</H>
      {/* P 3, in full colour underneath; the grey veil is opened by an iris from the lamp */}
      <PropCard x={CX1} y={CY} w={W} h={Hh} t="P 3" s={96} lit={lamp} lr={30} />
      {!S.on('7.52s') ? <div style={{position: 'absolute', left: CX1, top: CY}}>{grey}</div> : null}
      {wiping ? (
        <Fx x={CX1} y={CY} w={W} h={Hh} effects={[irisWipe({center: uv, points: 64, outerRadius: 10 + 800 * wipeK, feather: 40})]}>{grey}</Fx>
      ) : null}
      {bagIn > 0 ? <Bag x={lerp(CX1 + W + 60, CX1 + W / 2 - 45, bagIn)} y={lerp(CY + 40, CY + Hh - 104, bagIn)} w={90} s={26} tag={S.on('23.36s') ? 'its proof' : 'proof'} /> : null}
      {/* P 4 stays dark */}
      <PropCard x={CX2} y={CY} w={W} h={Hh} t="P 4" s={96} grey={1} lr={30} no={S.on('13.12s') ? S.ease('13.12s', 10) : 0} />
      {sweep > 0 && sweep < 1 ? <div style={{position: 'absolute', left: CX2 + 24 + (W - 120) * sweep, top: CY + Hh - 82, width: 70, height: 62, background: `linear-gradient(90deg, transparent, ${rgba(C.paper, 0.18)}, transparent)`}} /> : null}
      <Cap x={CX2} y={CY + Hh + 20} at="10s" out="16.4s" s={30} c={C.dim}>no term of this type can exist</Cap>
      <Cap x={CX1} y={CY + Hh + 20} at="16.4s" s={40} c={C.green} wt={700}>true: inhabited</Cap>
      <Cap x={CX2} y={CY + Hh + 20} at="17.76s" s={40} c={C.red} wt={700}>false: no inhabitant</Cap>
      <Cap x={960} y={850} at="rule" s={38} c={C.text} center w={1500}>a proposition is true when it is inhabited, and false when it is not</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F24: predicates
export const F24: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const EX = (i: number) => 200 + i * 160;
  const lit = [1, 2, 4];
  const lampOn = S.on('12.4s') ? S.lin('12.4s', 8) : 0;
  const holds = S.on('13.36s') ? S.lin('13.36s', 12) : 0;
  const cordY = (x: number) => 400 + 30 * Math.sin(((x - 140) / 920) * Math.PI);
  return (
    <>
      <H color={C.lilac}>Predicates</H>
      <Tx x={120} y={240} t="P : S → {r|∗}" s={48} c={C.lilac} o={fade('0.16s')} />
      {/* the set S */}
      {S.on('1s') ? <>
        <div style={{position: 'absolute', left: 130, top: 750, width: 940, height: 120, borderRadius: 60, border: `2.5px solid ${rgba(C.lilac, 0.6)}`, background: rgba(C.lilac, 0.06), opacity: S.lin('1s', 12)}} />
        <div style={{position: 'absolute', left: 1086, top: 790, opacity: S.lin('1s', 12), ...txt(36, 800, C.lilac, true)}}>S</div>
        {[0, 1, 2, 3, 4, 5].map(i => {
          const h = lit.includes(i) ? holds : 0;
          return <div key={i} style={{position: 'absolute', left: EX(i) - 36, top: 774, width: 72, height: 72, borderRadius: '50%', border: `2.5px solid ${h > 0 ? rgba(C.green, 0.5 + 0.5 * h) : rgba(C.paper, 0.6)}`, background: h > 0 ? rgba(C.green, 0.15 * h) : 'transparent', opacity: S.lin('1s', 10, i * 2)}}>
            <Tx x={36} y={14} t={`a${'₁₂₃₄₅₆'[i]}`} s={30} c={C.paper} center />
          </div>;
        })}
        <Illus x={130} y={888} t="for example" at="1s" />
      </> : null}
      {/* the string of lamps */}
      {S.on('4.36s') ? <>
        <Svg>
          <path d={`M140,${cordY(140)} ${Array.from({length: 47}, (_, k) => { const x = 140 + k * 20; return `L${x},${cordY(x)}`; }).join(' ')}`} fill="none" stroke="#6b7180" strokeWidth={4} opacity={S.lin('4.36s', 10)} />
          {holds > 0 ? <>
            <path d={`M${EX(1) - 50},${cordY(EX(1) - 50)} ${Array.from({length: 13}, (_, k) => { const x = EX(1) - 50 + k * (260 / 12); return `L${x},${cordY(x)}`; }).join(' ')}`} fill="none" stroke={C.green} strokeWidth={6} opacity={holds} />
            <path d={`M${EX(4) - 50},${cordY(EX(4) - 50)} ${Array.from({length: 6}, (_, k) => { const x = EX(4) - 50 + k * 20; return `L${x},${cordY(x)}`; }).join(' ')}`} fill="none" stroke={C.green} strokeWidth={6} opacity={holds} />
          </> : null}
          {[0, 1, 2, 3, 4, 5].map(i => <line key={i} x1={EX(i)} y1={cordY(EX(i))} x2={EX(i)} y2={450} stroke="#6b7180" strokeWidth={2} opacity={S.lin('4.36s', 8, i * 2)} />)}
        </Svg>
        {[0, 1, 2, 3, 4, 5].map(i => (
          <React.Fragment key={i}>
            <Lamp x={EX(i)} y={472} r={22} lit={lit.includes(i) ? lampOn : 0} o={S.lin('4.36s', 8, i * 2)} />
            <Tx x={EX(i)} y={510} t={`P a${'₁₂₃₄₅₆'[i]}`} s={26} c={C.lilac} center o={S.lin('4.36s', 8, i * 2)} />
          </React.Fragment>
        ))}
      </> : null}
      {lit.map((i, k) => S.on('10.56s', k * 4) ? <Bag key={i} x={EX(i) - 30} y={lerp(300, 570, S.ease('10.56s', 14, k * 4))} w={60} o={S.lin('10.56s', 6, k * 4)} /> : null)}
      <Cap x={130} y={960} at="13.36s" s={30} c={C.green} wt={700}>where P holds: the lit stretch</Cap>
      <Cap x={700} y={250} at="each" s={30} c={C.dim}>for each a in S, P a is a statement</Cap>
      <Dict x={1160} y={330} w={680} lw={0.56} s={26} o={fade('row')}
        rows={[...DICT4, {...DICT5, p: S.on('14.68s') ? S.ease('14.68s', 12) : 0, lit: S.on('14.68s') ? 1 - S.lin('15.6s', 16) * 0.5 : 0}]} />
    </>
  );
};
