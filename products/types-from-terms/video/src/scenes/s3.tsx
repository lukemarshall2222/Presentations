// Scenes for section 3: Π: the output type depends on the input
import React from 'react';
import {lensBlur} from '@remotion/effects/lens-blur';
import {C, H, Svg, Arrow, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {Tx, Cap, Pan, Wire, Shelf, lerp, txt, useFade, CW, tw, clamp01} from '../motifs';

// ---------------------------------------------------------------- F10: an arrow can't say it
export const F10: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const LX = 160, LY = 660, LS = 60, cw = CW * LS;
  const name = S.on('22.4s') ? S.ease('22.4s', 18) : 0;
  const sh = 4 * cw * name;
  const slotX = LX + 16 * cw + sh, slotW = 1.6 * cw;
  const in3 = S.on('15.84s') ? S.ease('15.84s', 8) : 0;
  const red5 = S.on('15.84s', 6) ? 1 : 0;
  const out3 = S.on('15.84s', 16) ? S.ease('15.84s', 6, 16) : 0;
  const inN = S.on('15.84s', 20) ? S.ease('15.84s', 8, 20) : 0;
  const wireP = S.on('15.84s', 26) ? S.ease('15.84s', 14, 26) : 0;
  const loose = S.on('15.84s', 40) ? 1 : 0;
  const hard = S.on('18.08s') ? S.lin('18.08s', 8) : 0;
  const ex = (y: number, t: string, ty: string, k: string, kt: string, red: number) => (
    <>
      <Tx x={420} y={y} t={t} s={40} c={red ? C.red : C.paper} o={fade(k)} />
      <Tx x={420 + (tw(t, 40)) + 20} y={y} t={ty} s={40} c={red ? C.red : C.lilac} o={fade(kt)} />
    </>
  );
  // the wire from the slot's n: loose (looking for a binder), then caught on the name n
  const nx = slotX + slotW / 2, ny = LY - 4;
  const catchX = LX + 8.5 * cw;
  return (
    <>
      <H color={C.coral}>An arrow can't say it</H>
      <Shelf x={100} y={250} w={960} s={34} items={[{t: 'zeros : …', p: S.ease(4, 14)}]} />
      {S.on('2.64s') ? (
        <div style={{position: 'absolute', left: 100, top: 370, width: 270, height: 170, opacity: S.lin('2.64s', 12)}}>
          <Pan x={0} y={0} w={270} h={170} c={rgba(C.paper, 0.6)} fill={rgba(C.paper, 0.08)} />
          <Tx x={135} y={30} t="zeros" s={48} c={C.paper} w={700} center />
          <div style={{position: 'absolute', left: 0, right: 0, top: 104, textAlign: 'center', ...txt(26, 600, C.dim)}}>returns n zeros</div>
        </div>
      ) : null}
      {S.on('5.84s') ? ex(390, 'zeros 3 ↦ ⟨0, 0, 0⟩', ': V 3', '5.84s', '7.6s', 0) : null}
      {S.on('8.72s') ? ex(460, 'zeros 5 ↦ ⟨0, 0, 0, 0, 0⟩', ': V 5', '8.72s', '10.4s', red5 && !S.on('15.84s', 20) ? 1 : 0) : null}
      {/* the arrow type with an empty output slot */}
      {S.on('12.96s') ? <>
        <Tx x={LX} y={LY} t="zeros : " s={LS} c={C.paper} o={S.lin('12.96s', 10)} />
        {name > 0 ? <Tx x={LX + 8 * cw} y={LY} t="{c|n :}" s={LS} o={name} /> : null}
        <Tx x={LX + 8 * cw + sh} y={LY} t="{v|nat → V}" s={LS} o={S.lin('12.96s', 10)} />
        <div style={{position: 'absolute', left: slotX, top: LY - 6, width: slotW, height: LS * 1.3 + 12, borderRadius: 10, boxSizing: 'border-box', border: `${3 + 2 * hard}px ${hard > 0 ? 'solid' : 'dashed'} ${C.amber}`, background: rgba(C.amber, 0.1)}} />
        {in3 > 0 && out3 < 1 ? <Tx x={slotX + slotW / 2} y={LY + (1 - in3) * 70 - out3 * 70} t="3" s={LS} c={C.lilac} center o={in3 * (1 - out3)} /> : null}
        {inN > 0 ? <Tx x={slotX + slotW / 2} y={LY + (1 - inN) * 70} t="n" s={LS} c={C.coral} center o={inN} /> : null}
      </> : null}
      <Svg>
        {wireP > 0 && name <= 0 ? (
          <path d={`M${nx},${ny} C${nx - 60},${ny - 120} ${LX + 9 * cw},${ny - 125} ${LX + 7 * cw},${ny - 80} S${LX + 6 * cw},${ny - 30} ${LX + 6.4 * cw},${ny - 10}`}
            fill="none" stroke={loose ? C.red : C.coral} strokeWidth={4} strokeDasharray="900 900" strokeDashoffset={900 * (1 - wireP)} strokeLinecap="round" />
        ) : null}
        {name > 0 ? <Wire x1={nx} y1={ny} x2={catchX + 4 * cw * 0 + 0} y2={ny} h={110} p={name} /> : null}
      </Svg>
      <Cap x={LX + 18.6 * cw} y={LY + 14} at="15.84s" d={40} out="22.4s" s={32} c={C.red} wt={700}>n is not bound here</Cap>
      <Cap x={LX} y={LY + 110} at="18.08s" s={34} c={C.amber} wt={700}>an arrow's output type is fixed</Cap>
      <Cap x={LX} y={LY + 160} at="19.28s" s={34} c={C.text}>it can't mention the input</Cap>
      {S.on('23.12s') ? (
        <div style={{position: 'absolute', left: 1240, top: 560 + Math.sin(S.f / 9) * 0 - (1 - S.ease('23.12s', 14)) * 30, opacity: S.lin('23.12s', 10)}}>
          <div style={{...txt(150, 800, C.amber), lineHeight: 1}}>?</div>
          <div style={{...txt(34, 700, C.amber)}}>what type is this?</div>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- F11: the Π-type
/** The arrow → grows up into Π: the shaft becomes the left leg, the head's two strokes the bar and right leg. */
const GrowArrow: React.FC<{x: number; y: number; k: number; o?: number}> = ({x, y, k, o = 1}) => {
  const L = (a: number[], b: number[]) => a.map((v, i) => lerp(v, b[i], k));
  // [x1, y1, x2, y2] per stroke, around (0,0) in a 240 × 240 box
  const shaft = L([-110, 0, 110, 0], [-70, -90, -70, 110]);
  const up = L([50, -55, 110, 0], [-110, -90, 110, -90]);
  const dn = L([110, 0, 50, 55], [70, -90, 70, 110]);
  const col = k > 0.5 ? C.coral : C.lilac;
  return (
    <svg style={{position: 'absolute', left: x - 160, top: y - 160, overflow: 'visible', opacity: o}} width={320} height={320}>
      <g transform="translate(160,160)" stroke={col} strokeWidth={22} strokeLinecap="round" fill="none">
        {[shaft, up, dn].map((s, i) => <line key={i} x1={s[0]} y1={s[1]} x2={s[2]} y2={s[3]} />)}
      </g>
    </svg>
  );
};

export const F11: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const LX = 160, LY = 270, LS = 64, cw = CW * LS;
  const big = S.on('1.36s') ? S.ease('1.36s', 12) : 0;
  const land = S.on('2.72s') ? S.ease('2.72s', 20) : 0;
  // Πn : nat. nat  →  nat → nat
  const QX = 160, QY = 470, QS = 56, qc = CW * QS;
  const sweep = S.on('13.12s') ? S.lin('13.12s', 36) : 0;
  const sweepP = sweep < 0.6 ? sweep / 0.6 : 1 - (sweep - 0.6) / 0.4;
  const fold = S.on('14.92s') ? S.ease('14.92s', 18) : 0;
  const close = S.on('17.68s') ? S.ease('17.68s', 14) : 0;
  const grow = S.on('25.04s') ? S.ease('25.04s', 22) : 0;
  const prod = S.on('product') ? 1 : 0;
  const sameO = 1 - (prod ? S.lin('product', 12) : 0);
  const up = prod ? S.ease('product', 14) * 130 : 0;
  const PY = 660;
  return (
    <>
      <H color={C.coral}>The Π-type</H>
      {big > 0 && land < 1 ? <Tx x={lerp(960, LX + 8.5 * cw, land)} y={lerp(380, LY, land) - lerp(80, 0, land)} t="Π" s={lerp(220, LS, land)} c={C.coral} w={700} center o={big} /> : null}
      <Tx x={LX} y={LY} t="zeros : " s={LS} c={C.paper} o={land} />
      <Tx x={LX + 8 * cw} y={LY} t="{c|Πn : nat.} {v|V n}" s={LS} o={land >= 1 ? 1 : 0} />
      <Cap x={LX} y={LY + 100} at="7.52s" s={38} c={C.dim} it>for every n in nat, a V n</Cap>
      <Svg>
        <Wire x1={LX + 9.5 * cw} y1={LY + 6} x2={LX + 20.5 * cw} y2={LY + 6} h={60} p={S.on('11.44s') ? S.ease('11.44s', 16) : 0} />
      </Svg>
      {/* when the output does not mention the input */}
      {S.on('same') ? (
        <div style={{position: 'absolute', inset: 0, opacity: sameO}}>
          <Tx x={QX} y={QY} t="{c|Πn :}" s={QS} o={S.lin('same', 10) * (1 - fold)} style={{transform: `scaleX(${1 - fold})`, transformOrigin: 'right'}} />
          <Tx x={lerp(QX + 5 * qc, QX, close)} y={QY} t="{v|nat}" s={QS} o={S.lin('same', 10)} />
          <Tx x={QX + 8 * qc} y={QY} t="{c|.}" s={QS} o={S.lin('same', 10) * (1 - fold)} />
          <Tx x={QX + 4 * qc} y={QY} t="{v|→}" s={QS} o={close} />
          <Tx x={lerp(QX + 10 * qc, QX + 6 * qc, close)} y={QY} t="{v|nat}" s={QS} o={S.lin('same', 10)} />
          <Svg>
            {sweep > 0 && sweep < 1 ? <Wire x1={QX + 1.5 * qc} y1={QY + 4} x2={QX + 11.5 * qc} y2={QY + 4} h={50} p={sweepP} dash /> : null}
          </Svg>
          <Cap x={QX + 14 * qc} y={QY + 8} at="13.12s" out="14.92s" s={32} c={C.dim}>no n in the body</Cap>
          <Cap x={QX + 14 * qc} y={QY + 8} at="17.68s" s={32} c={C.dim}>Π is just the arrow</Cap>
        </div>
      ) : null}
      {/* the shorthand, and the arrow growing up */}
      {S.on('short') ? <div style={{position: 'absolute', left: 0, top: -up, width: 1920, height: 1080}}>
        <Pan x={140} y={600} w={1160} h={130} c={rgba(C.lilac, 0.5)} o={S.lin('short', 12)} />
        <Tx x={180} y={630} t="{v|A → B}" s={44} o={S.lin('short', 12)} />
        <div style={{position: 'absolute', left: 180 + 5 * CW * 44 + 30, top: 636, opacity: S.lin('short', 12), ...txt(36, 600, C.dim)}}>is short for</div>
        <Tx x={600} y={630} t="{c|Πx : A.} {v|B}" s={44} o={S.lin('short', 12)} />
        <div style={{position: 'absolute', left: 600 + 10 * CW * 44 + 30, top: 636, opacity: S.lin('short', 12), ...txt(32, 600, C.dim)}}>(x not in B)</div>
        <GrowArrow x={1560} y={640} k={grow} o={S.lin('short', 12)} />
        <Cap x={1400} y={790} at="23.72s" s={34} c={C.coral} wt={700} w={420} center>Π is the arrow, grown up</Cap>
      </div> : null}
      {/* dependent product */}
      <Cap x={160} y={PY} at="27.68s" s={40} c={C.coral} wt={700}>a dependent product</Cap>
      {S.on('29.84s') ? <>
        <Pan x={160} y={PY + 64} w={130} h={150} c={rgba(C.lilac, 0.6)} fill={rgba(C.lilac, 0.08)} o={S.lin('29.84s', 10)} />
        <Tx x={225} y={PY + 76} t="a₁" s={44} c={C.paper} center o={S.lin('29.84s', 10)} />
        <Tx x={225} y={PY + 140} t="a₂" s={44} c={C.paper} center o={S.lin('29.84s', 10, 4)} />
        <div style={{position: 'absolute', left: 160, top: PY + 222, opacity: S.lin('29.84s', 10), ...txt(26, 600, C.dim)}}>input type A</div>
        <Illus x={560} y={PY + 12} t="for example" at="29.84s" />
      </> : null}
      <Tx x={620} y={PY + 110} t="{c|B[x := a₁]} {v|×} {c|B[x := a₂]}" s={44} o={fade('32.12s')} />
      <Svg>
        <Wire x1={262} y1={PY + 106} x2={620 + 4.5 * CW * 44} y2={PY + 110} h={30} p={S.on('33.52s') ? S.ease('33.52s', 12) : 0} />
        <Wire x1={262} y1={PY + 170} x2={620 + 16.5 * CW * 44} y2={PY + 170} h={-40} p={S.on('33.52s', 4) ? S.ease('33.52s', 12, 4) : 0} />
      </Svg>
    </>
  );
};

// ---------------------------------------------------------------- F12: kinds that depend on terms
const FLOORS = [
  {n: '1', t: 'terms', y: 860, w: 900},
  {n: '2', t: 'types', y: 690, w: 790},
  {n: '3', t: 'kinds', y: 520, w: 680},
  {n: '4', t: '□', y: 350, w: 570},
];
const TCX = 1070, FH = 120;

export const F12: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const unfold = S.on('3.16s') ? S.ease('3.16s', 16) : 0;
  // rack focus position: 0 (nothing in focus) → 1 … 4, then all sharp
  const at = (k: string) => S.at(k);
  const f = S.f;
  const pos = f < at('17.72s') ? 0 : f < at('18.48s') ? 1 : f < at('19s') ? lerp(1, 2, 1) : f < at('19.92s') ? 3 : 4;
  const posS = (() => {
    const steps: [string, number][] = [['17.72s', 1], ['18.48s', 2], ['19s', 3], ['19.92s', 4]];
    let v = 0;
    for (const [k, n] of steps) if (S.on(k)) v = lerp(n - 1, n, S.ease(k, 8));
    return v;
  })();
  void pos;
  const sharpAll = S.on('20.3s') ? S.ease('20.3s', 20) : 0;
  const fxOn = S.on('tower') && !S.on('21.1s');
  const R = 16;
  const radius = (i: number) => R * Math.min(1, Math.abs(posS - (i + 1))) * (1 - sharpAll);
  const towerO = S.on('tower') ? S.lin('tower', 14) : 0;
  // ∗ → ∗ tries a Π's input
  const tryIn = S.on('35.52s') ? S.ease('35.52s', 14) : 0;
  const drop = S.on('36.52s') ? S.ease('36.52s', 22) : 0;
  const SX = 1560;
  return (
    <>
      <H color={C.rose}>Kinds that depend on terms</H>
      {/* the type of a family, unfolded; □ */}
      <Tx x={110} y={360} t="nat → {r|∗}" s={44} c={C.lilac} o={1 - unfold} />
      <Tx x={110} y={360} t="{c|Πn : nat.} {r|∗}" s={44} o={unfold} />
      <Tx x={110} y={270} t="{r|□}" s={56} o={fade('9.04s')} />
      <Cap x={180} y={280} at="9.84s" s={28} c={C.rose}>the type of all kinds</Cap>
      <Tx x={110} y={450} t="{r|∗ : □}" s={44} o={fade('11.68s')} />
      <Tx x={110} y={520} t="{v|nat →} {r|∗ : □}" s={44} o={fade('14.16s')} />
      {/* the four floors, in perspective, with a rack focus */}
      {towerO > 0 ? FLOORS.map((fl, i) => {
        const w = fl.w + 60, x = TCX - w / 2;
        const r = radius(i);
        return (
          <Fx key={i} x={x} y={fl.y - 15} w={w} h={FH + 30} style={{opacity: towerO}} effects={fxOn && r > 0.3 ? [lensBlur({radius: r, samples: 64, irisShape: 'circle'})] : []}>
            <div style={{position: 'absolute', left: 30, top: 15, width: fl.w, height: FH, clipPath: 'polygon(7% 0, 93% 0, 100% 100%, 0 100%)', background: `linear-gradient(180deg, ${rgba(C.rose, 0.10 + 0.03 * i)}, ${rgba(C.slate, 0.16)})`}} />
            <div style={{position: 'absolute', left: 30, top: 15 + FH - 8, width: fl.w, height: 8, background: rgba(C.rose, 0.5)}} />
            <div style={{position: 'absolute', left: 30 + fl.w * 0.09, top: 15 + 30, ...txt(30, 800, C.dim)}}>{fl.n} <span style={{color: i === 3 ? C.rose : C.text}}>{fl.t}</span></div>
          </Fx>
        );
      }) : null}
      {/* what lives on each floor */}
      <Tx x={TCX - 120} y={FLOORS[0].y + 40} t="⟨4, 1, 7⟩" s={36} c={C.paper} o={fade('21.2s')} />
      <Tx x={TCX - 120 + 4.5 * CW * 36} y={FLOORS[1].y + 40} t="V 3" s={36} c={C.lilac} o={fade('23.52s')} center />
      <Tx x={TCX + 170} y={FLOORS[1].y + 40} t="V" s={36} c={C.lilac} o={fade('26s')} center />
      <Tx x={TCX + 170} y={FLOORS[2].y + 40} t="nat → {r|∗}" s={36} c={C.lilac} o={fade('28.84s')} center />
      <Tx x={TCX + 170} y={FLOORS[3].y + 40} t="□" s={40} c={C.rose} o={fade('28.84s', undefined, 14)} center />
      <Svg>
        <Arrow x1={TCX - 120 + 4.5 * CW * 36} y1={FLOORS[0].y + 34} x2={TCX - 120 + 4.5 * CW * 36} y2={FLOORS[1].y + 92} at="23.52s" color={C.lilac} w={4} />
        <Arrow x1={TCX + 170} y1={FLOORS[1].y + 34} x2={TCX + 170} y2={FLOORS[2].y + 92} at="28.84s" color={C.rose} w={4} />
        <Arrow x1={TCX + 170} y1={FLOORS[2].y + 34} x2={TCX + 170} y2={FLOORS[3].y + 92} at="28.84s" d={14} color={C.rose} w={4} />
      </Svg>
      {S.on('23.52s') ? <div style={{position: 'absolute', left: TCX - 120 + 4.5 * CW * 36 + 14, top: FLOORS[1].y + 104, opacity: S.lin('23.52s', 10, 8), ...txt(30, 800, C.lilac, true)}}>:</div> : null}
      {/* ∗ → ∗ */}
      <Tx x={SX} y={300} t="{r|∗ → ∗}" s={48} o={fade('33.12s')} />
      {S.on('35.52s') ? <>
        <Tx x={SX} y={420} t="{c|Π_ :}" s={44} o={S.lin('35.52s', 10)} />
        <div style={{position: 'absolute', left: SX + 4 * CW * 44, top: 416, width: 64, height: 64, borderRadius: 10, border: `3px dashed ${C.amber}`, opacity: S.lin('35.52s', 10)}} />
        <Tx x={SX + 4 * CW * 44 + 74} y={420} t="{c|.} {r|∗}" s={44} o={S.lin('35.52s', 10)} />
        <Cap x={SX - 20} y={500} at="35.52s" s={26} c={C.amber}>needs A with A : ∗,</Cap>
        <Cap x={SX - 20} y={534} at="35.52s" s={26} c={C.amber}>a type on floor 2</Cap>
        {tryIn > 0 ? <Tx x={lerp(SX + 1 * CW * 48, SX + 4 * CW * 44 + 32, tryIn)} y={lerp(300, 420, tryIn) + drop * 380} t="∗" s={44} c={C.rose} w={700} center o={1 - drop} /> : null}
        <Cap x={SX - 20} y={600} at="37.68s" s={26} c={C.rose}>∗ lives on floor 3:</Cap>
        <Cap x={SX - 20} y={634} at="37.68s" s={26} c={C.rose}>it drops out</Cap>
      </> : null}
      {S.on('41.36s') ? <div style={{position: 'absolute', left: TCX + 280, top: FLOORS[2].y + 28, opacity: S.lin('41.36s', 8), ...txt(48, 800, C.green)}}>✓</div> : null}
      {S.on('44.72s') ? <div style={{position: 'absolute', left: SX + 180, top: 288, opacity: S.lin('44.72s', 8), ...txt(56, 800, C.red)}}>✗</div> : null}
      <Cap x={110} y={640} at="41.36s" s={30} c={C.green}>families of types over values: yes</Cap>
      <Cap x={110} y={690} at="44.72s" s={30} c={C.red}>types into types: no</Cap>
    </>
  );
};
