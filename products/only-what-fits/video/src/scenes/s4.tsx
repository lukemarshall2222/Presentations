// Scenes for section 4: Three rules
import React from 'react';
import {C, H, Svg, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {Tm, Cap, Badge, DTag, Rail, tagW, Wire, KindCard, Current, Lab, Panel, txt, lerp, useFade, useTrack, tw, chx, ix, CW, Kind, KIND} from '../motifs';

// ---------------------------------------------------------------- F13 The vocabulary
export const F13: React.FC = () => {
  const S = useS();
  const track = useTrack();
  const fade = useFade();
  const cardsIn = S.on('1.8s') ? S.ease('1.8s', 16) : 0;
  const slot = S.on('4.0s') ? Math.min(1, S.lin('4.0s', 10)) : 0;
  // the camera: close on the statement, then pull back twice
  const z = track([[0, 2.1], ['declaration', 1.6], ['context', 1.2], ['judgement', 1.0]], 18);
  const FX = 1180, FY = 760; // focus: the statement
  const s = 40;
  const join = S.on('context') ? S.ease('context', 18) : 0;
  const empty = S.on('20.8s') ? S.ease('20.8s', 16) : 0;
  const blink = (k: string) => S.on(k) && S.f - S.at(k) < 12 ? 1 : 0;
  const tagY = FY - 6;
  const yTagX = 330, zTagX0 = 1380, zTagX1 = yTagX + tagW('y : α → β') + 20;
  const zx = lerp(zTagX0, zTagX1, join);
  const turn = S.on('18.0s') ? S.ease('18.0s', 14) : 0;
  return (
    <>
      <H color={C.slate}>The vocabulary</H>
      {(['var', 'app', 'abs'] as Kind[]).map((k, i) => (
        <div key={k} style={{opacity: cardsIn * (1 - 0.4 * (S.on('statement') ? S.lin('statement', 10) : 0)), position: 'absolute', inset: 0, transform: `translateY(${(1 - cardsIn) * 40}px)`}}>
          <KindCard k={k} x={100 + i * 330} y={240} w={300} h={140} s={0.9} slotGlow={k === 'abs' ? slot : 0} />
        </div>
      ))}
      {cardsIn > 0 ? <Tm t="ΛT = V | (ΛT ΛT) | (λV : T. ΛT)" s={34} x={1100} y={290} o={cardsIn} /> : null}
      <Cap x={1100} y={350} at="4.0s" s={26} c={C.lilac}>a type on every λ</Cap>
      {/* the camera, with four frames */}
      {S.on('statement') ? (
        <div style={{position: 'absolute', left: 0, top: 440, width: 1920, height: 560, overflow: 'hidden', opacity: S.lin('statement', 10)}}>
          <div style={{position: 'absolute', left: 0, top: -440, width: 1920, height: 1080, transformOrigin: `${FX + 60}px ${FY + 20}px`, transform: `scale(${z})`}}>
            {/* the statement */}
            <Tm t={empty > 0.5 ? 'M : σ' : 'yz : β'} s={s} x={FX} y={FY} w={700} key={empty > 0.5 ? 'm' : 'y'} />
            <Panel x={FX - 24} y={FY - 20} w={tw('yz : β', s) + 48} h={s * 1.2 + 40} c={C.paper} />
            <Lab x={FX - 20} y={FY - 56} c={C.paper} s={24}>statement</Lab>
            {/* the declaration, then on the shelf */}
            {S.on('10.0s') || S.on('declaration') ? (
              <div style={{opacity: S.lin('declaration', 10) * (1 - empty)}}>
                <DTag t="z : α" x={zx} y={tagY} glow={blink('14.9s')} />
                {join < 1 ? <>
                  <Panel x={zTagX0 - 20} y={FY - 20} w={tagW('z : α') + 40} h={s * 1.2 + 40} c={C.slate} o={1 - join} />
                  <Cap x={zTagX0 - 16} y={FY + 76} at="10.0s" s={24} c={C.slate} out="context">declaration: a statement about a variable</Cap>
                </> : null}
              </div>
            ) : null}
            {S.on('context') ? (
              <div style={{opacity: S.lin('context', 10)}}>
                <Rail x={yTagX - 10} y={FY + 54} w={zTagX1 + tagW('z : α') - yTagX + 30} />
                <div style={{opacity: 1 - empty, transform: `translateX(${-empty * 300}px)`}}><DTag t="y : α → β" x={yTagX} y={tagY} glow={blink('14.5s')} /></div>
                <Panel x={yTagX - 70} y={FY - 30} w={zTagX1 + tagW('z : α') - yTagX + 110} h={s * 1.2 + 70} c={C.slate} dash />
                <Lab x={yTagX - 66} y={FY - 66} c={C.slate} s={24}>context</Lab>
                <Cap x={yTagX} y={FY + s * 1.2 + 48} at="14.5s" s={26} c={C.slate}>each variable once</Cap>
              </div>
            ) : null}
            {S.on('judgement') ? (
              <div style={{opacity: S.lin('judgement', 10)}}>
                {turn > 0 ? <Tm t="⊢" s={s + 6} x={lerp(FX - 140, FX - 80, turn)} y={FY - 4} o={turn} w={700} /> : null}
                <Panel x={yTagX - 100} y={FY - 110} w={FX + 270 - yTagX + 100} h={s * 1.2 + 236} c={C.text} />
                <Lab x={yTagX - 90} y={FY - 150} c={C.text} s={24}>judgement</Lab>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
      <Cap x={1100} y={950} at="20.8s" s={28} c={C.dim}>the context can even be empty</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F14 Three rules
/** A rule laid out by hand so that any character can be found: premisses (one line), a bar, a conclusion. */
type RuleL = {k: Kind; cx: number; y: number; prem: string[]; concl: string; s: number};
const pX = (r: RuleL, i: number) => {
  const gap = 40;
  const ws = r.prem.map(p => tw(p, r.s));
  const tot = ws.reduce((a, b) => a + b, 0) + gap * (r.prem.length - 1);
  let x = r.cx - tot / 2;
  for (let j = 0; j < i; j++) x += ws[j] + gap;
  return x;
};
export const F14: React.FC = () => {
  const S = useS();
  const fade = useFade();
  // the hatch template
  const tO = 1 - (S.on('var') ? S.lin('var', 10) : 0);
  const up = S.on('0.9s') ? S.lin('0.9s', 10) : 0;
  const lo = S.on('2.6s') ? S.lin('2.6s', 10) : 0;
  const fill = S.on('4.6s') ? S.lin('4.6s', 10) : 0;
  const hold = S.on('5.4s') ? S.lin('5.4s', 8) : 0;
  const hatch = S.on('6.5s') ? Math.sin(Math.min(1, S.lin('6.5s', 24)) * Math.PI) : 0;
  const drop = S.on('6.5s') ? S.ease('6.5s', 18, 4) : 0;
  const s = 25;
  const R: Record<Kind, RuleL> = {
    var: {k: 'var', cx: 360, y: 560, prem: [], concl: 'Γ ⊢ x : σ', s},
    app: {k: 'app', cx: 960, y: 560, prem: ['Γ ⊢ M : σ → τ', 'Γ ⊢ N : σ'], concl: 'Γ ⊢ MN : τ', s},
    abs: {k: 'abs', cx: 1560, y: 560, prem: ['Γ, x : σ ⊢ M : τ'], concl: 'Γ ⊢ λx : σ. M : σ → τ', s},
  };
  const drops: Record<Kind, string> = {var: '10.6s', app: '15.8s', abs: '24.7s'};
  const parts: Record<Kind, {p: string[]; b: string; c: string}> = {
    var: {p: [], b: '10.6s', c: '14.0s'},
    app: {p: ['18.0s', '20.1s'], b: '21.8s', c: '21.8s'},
    abs: {p: ['27.8s'], b: '29.8s', c: '32.8s'},
  };
  const each = S.on('45.0s') ? Math.sin(Math.min(1, S.lin('45.0s', 30)) * Math.PI) : 0;
  const lit = (k: Kind) => (S.on(drops[k]) ? Math.max(0, 1 - S.lin(drops[k], 30)) * 0.6 : 0) + each;
  const ab = R.abs;
  const ax = pX(ab, 0); // premiss left
  const cxL = ab.cx - tw(ab.concl, s) / 2; // conclusion left
  const freeG = S.on('36.8s') ? S.lin('36.8s', 10) : 0;
  const bound = S.on('41.4s') ? S.ease('41.4s', 14) : 0;
  const carry = S.on('42.6s') ? S.lin('42.6s', 10) : 0;
  const varCopy = S.on('14.0s') ? S.ease('14.0s', 18) : 0;
  return (
    <>
      <H color={C.text}>Three rules</H>
      {/* the template: the rule's bar is a hatch */}
      {tO > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: tO}}>
          {[0, 1].map(i => (
            <div key={i} style={{position: 'absolute', left: 620 + i * 360, top: 330, width: 320, height: 90, borderRadius: 14, border: `3px dashed ${rgba(C.dim, up)}`, background: fill > 0 ? rgba(hold > 0 ? C.green : C.dim, 0.18 * fill + 0.1 * hold) : undefined}}>
              {fill > 0 ? <div style={{position: 'absolute', inset: 14, borderRadius: 10, background: rgba(hold > 0 ? C.green : C.dim, 0.35), border: `2px solid ${hold > 0 ? C.green : C.dim}`, opacity: fill}} /> : null}
            </div>
          ))}
          <div style={{position: 'absolute', left: 600, top: 450, width: 360, height: 8, borderRadius: 4, background: C.text, transformOrigin: 'left center', transform: `rotate(${hatch * 50}deg)`}} />
          <div style={{position: 'absolute', left: 960, top: 450, width: 360, height: 8, borderRadius: 4, background: C.text, transformOrigin: 'right center', transform: `rotate(${-hatch * 50}deg)`}} />
          <div style={{position: 'absolute', left: 800, top: 490, width: 320, height: 90, borderRadius: 14, border: `3px dashed ${rgba(C.dim, lo)}`}}>
            {drop > 0 ? <div style={{position: 'absolute', left: 14, right: 14, top: 14 - (1 - drop) * 140, bottom: 14, borderRadius: 10, background: rgba(C.green, 0.35), border: `2px solid ${C.green}`, opacity: drop}} /> : null}
          </div>
          <Cap x={1360} y={360} at="0.9s" s={28} c={C.dim}>premisses</Cap>
          <Cap x={1360} y={515} at="2.6s" s={28} c={C.dim}>conclusion</Cap>
          <Cap x={960} y={760} w={1000} center at="5.4s" s={30} c={C.text}>if everything above holds, conclude what's below</Cap>
          <Illus x={100} y={960} at="6.5s" />
        </div>
      ) : null}
      {/* the three cards drop their rule cards */}
      {(['var', 'app', 'abs'] as Kind[]).map(k => {
        if (!S.on('var')) return null;
        const r = R[k];
        const P = parts[k];
        const dropped = S.on(drops[k]) ? S.ease(drops[k], 16) : 0;
        const col = KIND[k].c;
        const o = (key?: string) => key === undefined ? 1 : S.on(key) ? S.ease(key, 12) : 0;
        const barO = S.on(P.b) ? S.ease(P.b, 12) : 0;
        const cw = tw(r.concl, s);
        return (
          <div key={k} style={{opacity: S.lin('var', 10)}}>
            <KindCard k={k} x={r.cx - 150} y={250} w={300} h={140} s={0.9} glow={lit(k)} />
            {dropped > 0 ? (
              <div style={{position: 'absolute', left: 0, top: (1 - dropped) * -120, opacity: dropped, width: 1920, height: 1080}}>
                <div style={{position: 'absolute', left: r.cx - 280, top: 430, width: 560, height: 300, borderRadius: 16, border: `2.5px solid ${rgba(col, 0.6 + 0.4 * lit(k))}`, background: rgba(col, 0.06 + 0.12 * lit(k)), boxShadow: lit(k) > 0 ? `0 0 ${30 * lit(k)}px ${rgba(col, 0.5 * lit(k))}` : undefined}} />
                <div style={{position: 'absolute', left: r.cx - 262, top: 440, ...txt(26, 700, col, true)}}>{KIND[k].rule}</div>
                {r.prem.map((p, i) => <Tm key={i} t={p} s={s} x={pX(r, i)} y={r.y - 56} o={o(P.p[i])} />)}
                {r.prem.length ? <div style={{position: 'absolute', left: r.cx - 240, top: r.y - 8, width: 480, height: 4, background: col, transformOrigin: 'left', transform: `scaleX(${barO}) rotate(${S.on(P.b) ? Math.sin(Math.min(1, S.lin(P.b, 14)) * Math.PI) * 20 : 0}deg)`}} /> : null}
                <Tm t={r.concl} s={s} x={r.cx - cw / 2} y={r.y + 10 - (1 - o(P.c)) * 30} o={o(P.c)} />
                {k === 'var' ? <Cap x={r.cx} w={500} center y={r.y + 64} at="10.6s" s={24} c={C.dim}>if x : σ is in Γ</Cap> : null}
              </div>
            ) : null}
          </div>
        );
      })}
      {/* (var): a tag on the shelf copies itself down into the conclusion */}
      {S.on('10.6s') ? (
        <div style={{opacity: S.lin('10.6s', 12)}}>
          <Rail x={R.var.cx - 90} y={540} w={200} label="Γ" />
          <DTag t="x : σ" x={R.var.cx - 70} y={485} s={24} />
          {varCopy > 0 && varCopy < 1 ? <DTag t="x : σ" x={R.var.cx - 70} y={485 + varCopy * 90} s={24} o={1 - varCopy} glow={1} /> : null}
        </div>
      ) : null}
      {/* (appl): the plug test, in miniature */}
      {S.on('23.3s') ? (
        <div style={{position: 'absolute', left: R.app.cx - 120, top: 650, display: 'flex', alignItems: 'center', gap: 6, opacity: S.lin('23.3s', 8) * (1 - (S.on('one') ? S.lin('one', 10) : 0))}}>
          <Badge t="σ → τ" sock s={24} glow={Math.max(0, 1 - S.lin('23.3s', 20, 8))} />
          <Badge t="σ" plug s={24} style={{transform: `translateX(${-60 * S.ease('23.3s', 10)}px)`}} />
        </div>
      ) : null}
      {/* (abst): free above the line, bound below */}
      {S.on('36.8s') ? (
        <Svg>
          <circle cx={ax + chx(3, s)} cy={R.abs.y - 56 + 15} r={18} fill="none" stroke={C.paper} strokeWidth={3} opacity={freeG} />
          {bound > 0 ? <Wire x1={cxL + chx(5, s)} y1={R.abs.y + 12} x2={cxL + chx(12, s)} y2={R.abs.y + 12} p={bound} c={C.blue} bend={-30} /> : null}
        </Svg>
      ) : null}
      <Cap x={R.abs.cx - 270} y={750} at="36.8s" s={24} c={C.paper}>x free: Γ says what it is</Cap>
      <Cap x={R.abs.cx - 270} y={790} at="41.4s" s={24} c={C.blue}>x bound: the λ carries its type</Cap>
      {carry > 0 ? <div style={{position: 'absolute', left: cxL + 7 * CW * s - 4, top: R.abs.y + 8, width: 3 * CW * s + 8, height: s * 1.3, borderRadius: 8, boxShadow: `0 0 18px ${rgba(C.lilac, 0.8 * carry)}`, border: `2px solid ${rgba(C.lilac, carry)}`}} /> : null}
      <Cap x={960} w={1400} center y={880} at="45.7s" s={36} c={C.text} wt={700}>one rule for each way of building a term</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F15 (abst) moves a declaration
export const F15: React.FC = () => {
  const S = useS();
  const s = 44, cw = CW * s;
  const PY = 360, CY = 640; // premiss and conclusion rows
  const yW = tagW('y : α → β'), zW = tagW('z : α');
  const yX = 130, zX0 = yX + yW + 24;
  const YZ = 760; // x of yz on both rows
  const zGlow = S.on('3.7s') ? S.lin('3.7s', 8) : 0;
  const wireP = S.on('4.3s') ? S.ease('4.3s', 10) : 0;
  const reach = S.on('6.5s') ? S.ease('6.5s', 16) : 0;
  const bar = S.on('8.6s') ? S.ease('8.6s', 14) : 0;
  // the crane: hook lowers, grips, lifts, travels, sets down
  const lower = S.on('move') ? S.ease('move', 30) : 0;
  const grip = S.on('11.6s');
  const lift = S.on('11.9s') ? S.ease('11.9s', 14) : 0;
  const travel = S.on('12.4s') ? S.ease('12.4s', 18) : 0;
  const setd = S.on('13.1s') ? S.ease('13.1s', 14) : 0;
  const tagX = lerp(zX0, YZ - 8 * cw - 10, travel);
  const tagY = lerp(lerp(PY - 6, 268, lift), CY - 6, setd);
  const hookX = tagX + zW / 2;
  const hookY = grip ? tagY - 10 : lerp(250, PY - 16, lower);
  const became = setd > 0.9;
  const shrink = S.on('14.9s') ? S.ease('14.9s', 14) : 0;
  const arrow = S.on('17.2s') ? S.ease('17.2s', 14) : 0;
  const zi = YZ + chx(1, s);
  return (
    <>
      <H color={C.blue}>(abst) moves a declaration</H>
      {/* the premiss */}
      <Rail x={yX - 10} y={PY + 62} w={zX0 + zW - yX + 30} />
      <DTag t="y : α → β" x={yX} y={PY - 6} />
      {!S.on('11.9s') ? <DTag t="z : α" x={zX0} y={PY - 6} glow={reach} /> : null}
      <Tm t="⊢" s={s} x={YZ - 70} y={PY} w={700} />
      <Tm t="yz" s={s} x={YZ} y={PY} hl={zGlow > 0 ? [[1, 2, C.text]] : []} w={zGlow > 0 ? 800 : 500} />
      <Tm t=":" s={s} x={YZ + 2.6 * cw} y={PY} c={C.lilac} />
      <Badge t="β" s={34} x={YZ + 4 * cw} y={PY + 26} />
      <Svg>
        {wireP > 0 ? <Wire x1={zi} y1={PY + 54} x2={lerp(zi - 20, zX0 + zW / 2, reach)} y2={lerp(PY + 130, PY + 54, reach)} p={wireP} c={C.paper} bend={reach * 80} dot={reach >= 1} o={1 - (S.on('11.9s') ? S.lin('11.9s', 6) : 0)} /> : null}
      </Svg>
      {/* the bar */}
      <div style={{position: 'absolute', left: 100, top: (PY + CY) / 2 + 20, width: 1100 * bar, height: 5, background: C.blue, borderRadius: 3}} />
      <Cap x={1220} y={(PY + CY) / 2} at="8.6s" s={28} c={C.blue} mono wt={700}>(abst)</Cap>
      {/* the conclusion row */}
      {S.on('bar') ? (
        <div style={{opacity: S.lin('bar', 10)}}>
          <Rail x={yX - 10} y={CY + 62} w={lerp(zX0 + zW - yX + 30, yW + 30, shrink)} />
          <DTag t="y : α → β" x={yX} y={CY - 6} />
          <Tm t="⊢" s={s} x={lerp(YZ - 70 - 8 * cw - 40, yX + yW + 40, 0)} y={CY} w={700} o={1} style={{left: yX + yW + 50}} />
          <Tm t="yz" s={s} x={YZ} y={CY} />
          <Tm t=":" s={s} x={YZ + 2.6 * cw} y={CY} c={C.lilac} />
          {arrow < 1 ? <Badge t="β" s={34} x={YZ + 4 * cw + arrow * 4 * cw} y={CY + 26} o={1 - arrow} /> : null}
          {arrow > 0 ? <Badge t="α → β" s={34} x={YZ + 4 * cw} y={CY + 26} o={arrow} /> : null}
        </div>
      ) : null}
      {/* the moving tag, and the crane */}
      {S.on('11.9s') && !became ? <DTag t="z : α" x={tagX} y={tagY} glow={1} /> : null}
      {became ? <Tm t="λz : α." s={s} x={YZ - 8 * cw} y={CY} w={700} o={S.lin('13.1s', 8, 12)} /> : null}
      {became ? <Svg><Wire x1={YZ - 8 * cw + chx(1, s)} y1={CY - 2} x2={YZ + chx(1, s)} y2={CY - 2} p={S.ease('13.1s', 14, 14)} c={C.blue} bend={-50} /></Svg> : null}
      {S.on('move') && !S.on('14.6s') ? (
        <Svg>
          <g opacity={1 - (S.on('13.6s') ? S.lin('13.6s', 10) : 0)}>
            <rect x={100} y={222} width={1100} height={12} rx={4} fill={rgba(C.slate, 0.5)} />
            <rect x={hookX - 40} y={216} width={80} height={24} rx={6} fill={C.slate} />
            <line x1={hookX} y1={240} x2={hookX} y2={hookY - 20} stroke={C.slate} strokeWidth={3} />
            <path d={`M${hookX},${hookY - 20} l0,14 a12,12 0 1,1 -12,12`} fill="none" stroke={C.amber} strokeWidth={5} strokeLinecap="round" />
          </g>
        </Svg>
      ) : null}
      {/* free above, bound below */}
      <Cap x={1300} y={PY + 10} at="18.1s" s={30} c={C.paper} wt={700}>free above the line</Cap>
      <Cap x={1300} y={CY + 10} at="19.7s" s={30} c={C.blue} wt={700}>bound below</Cap>
      {S.on('19.7s') ? <Svg><line x1={zi} y1={PY + 60} x2={zi} y2={CY - 6} stroke={C.dim} strokeWidth={3} strokeDasharray="4 8" opacity={S.lin('19.7s', 10)} /></Svg> : null}
      <Cap x={130} y={CY + 120} at="14.9s" s={28} c={C.dim}>the context shrinks by one; the type grows an arrow</Cap>
      <Illus x={1600} y={960} at="move" />
    </>
  );
};

// ---------------------------------------------------------------- F16 The first derivation
const TREE = {
  l1: {t: 'y : α → β, z : α ⊢ y : α → β', cx: 520, y: 320, r: '(var)'},
  l2: {t: 'y : α → β, z : α ⊢ z : α', cx: 1320, y: 320, r: '(var)'},
  n3: {t: 'y : α → β, z : α ⊢ yz : β', cx: 920, y: 430, r: '(appl)'},
  n4: {t: 'y : α → β ⊢ λz : α. yz : α → β', cx: 920, y: 540, r: '(abst)'},
  n5: {t: '⊢ λy : α → β. λz : α. yz : (α → β) → α → β', cx: 920, y: 650, r: '(abst)'},
};
export const F16: React.FC = () => {
  const S = useS();
  const s = 30;
  const o = (k: string, d = 0) => S.on(k, d) ? S.ease(k, 12, d) : 0;
  const L = (n: {t: string; cx: number}) => n.cx - tw(n.t, s) / 2;
  const goalO = 1 - o('v');
  const ctxLoss = S.on('13.8s') ? S.lin('13.8s', 10) : 0;
  const typeShow = S.on('19.4s') ? 30 + S.lin('19.4s', 56) * 12 + 0.5 : 30;
  const down = S.on('28.5s') ? S.lin('28.5s', 10) * (1 - (S.on('31.4s') ? S.lin('31.4s', 6) : 0)) : 0;
  const upw = S.on('31.4s') ? S.lin('31.4s', 10) : 0;
  const bars = [
    {x1: 220, x2: 1620, y: 395, r: '(appl)', at: '7.6s'},
    {x1: 620, x2: 1220, y: 505, r: '(abst)', at: 'iv'},
    {x1: 520, x2: 1320, y: 615, r: '(abst)', at: 'v'},
  ];
  const paths = [
    `M${TREE.l1.cx},${TREE.l1.y + 40} L${TREE.n3.cx - 40},${TREE.n3.y - 6}`,
    `M${TREE.l2.cx},${TREE.l2.y + 40} L${TREE.n3.cx + 40},${TREE.n3.y - 6}`,
    `M${TREE.n3.cx},${TREE.n3.y + 40} L${TREE.n4.cx},${TREE.n4.y - 6}`,
    `M${TREE.n4.cx},${TREE.n4.y + 40} L${TREE.n5.cx},${TREE.n5.y - 6}`,
  ];
  return (
    <>
      <H color={C.text}>The first derivation</H>
      {/* the faint goal at the foot */}
      <Tm t="λy : α → β. λz : α. yz : ?" s={s} x={TREE.n5.cx - tw('λy : α → β. λz : α. yz : ?', s) / 2 + 2 * CW * s} y={TREE.n5.y} o={0.45 * goalO} />
      <Svg>
        {paths.map((d, i) => <Current key={'d' + i} d={d} c={C.green} o={down} dir={1} />)}
        {paths.map((d, i) => <Current key={'u' + i} d={d} c={C.amber} o={upw} dir={-1} />)}
        {bars.map(b => S.on(b.at) ? <line key={b.y} x1={b.x1} y1={b.y} x2={lerp(b.x1, b.x2, S.ease(b.at, 14))} y2={b.y} stroke={C.text} strokeWidth={3} /> : null)}
      </Svg>
      {bars.map(b => <Cap key={'r' + b.y} x={b.x2 + 16} y={b.y - 18} at={b.at} s={26} c={C.dim} mono>{b.r}</Cap>)}
      {o('i') > 0 ? <Tm t={TREE.l1.t} s={s} x={L(TREE.l1)} y={TREE.l1.y} o={o('i')} hl={S.on('5.0s') ? [[19, 20, C.text]] : []} /> : null}
      <Cap x={L(TREE.l1)} y={TREE.l1.y - 44} at="i" s={24} c={C.dim} mono>(var)</Cap>
      {o('ii') > 0 ? <Tm t={TREE.l2.t} s={s} x={L(TREE.l2)} y={TREE.l2.y} o={o('ii')} hl={S.on('5.6s') ? [[19, 20, C.text]] : []} /> : null}
      <Cap x={L(TREE.l2)} y={TREE.l2.y - 44} at="ii" s={24} c={C.dim} mono>(var)</Cap>
      {S.on('10.1s') ? <Tm t={TREE.n3.t} s={s} x={L(TREE.n3)} y={TREE.n3.y} o={o('10.1s')} /> : null}
      {S.on('iv') ? (
        ctxLoss < 1 ? <Tm t="y : α → β, z : α ⊢ λz : α. yz : α → β" s={s} x={TREE.n4.cx - tw('y : α → β, z : α ⊢ λz : α. yz : α → β', s) / 2} y={TREE.n4.y} o={o('iv') * (1 - ctxLoss)} />
          : <Tm t={TREE.n4.t} s={s} x={L(TREE.n4)} y={TREE.n4.y} />
      ) : null}
      {ctxLoss > 0 && ctxLoss < 1 ? <Tm t={TREE.n4.t} s={s} x={L(TREE.n4)} y={TREE.n4.y} o={ctxLoss} /> : null}
      {S.on('v') ? <Tm t={TREE.n5.t} s={s} x={L(TREE.n5)} y={TREE.n5.y} o={o('v')} show={typeShow} /> : null}
      {S.on('24.8s') ? (
        <div style={{position: 'absolute', left: L(TREE.n5) + tw(TREE.n5.t, s) + 30, top: TREE.n5.y - 6, padding: '6px 16px', borderRadius: 10, border: `3px solid ${C.green}`, background: rgba(C.green, 0.15), ...txt(28, 800, C.green), transform: `rotate(${(1 - S.sp('24.8s', 0, {damping: 8})) * 20}deg)`}}>legal</div>
      ) : null}
      <Cap x={220} y={780} at="28.5s" s={30} c={C.green} wt={700}>downward: from what you have to what follows</Cap>
      <Cap x={220} y={840} at="31.4s" s={30} c={C.amber} wt={700}>upward: from what you want to what you need</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F17 The Three Readings
const COLS = [
  {h: 'Maths', c: C.paper, at: '1.4s', x: 100, use: ['f ∈ A → B,  c ∈ A', '⇒  f(c) ∈ B'], build: ['f(x) ∈ B for any x ∈ A', '⇒  f ∈ A → B'], mode: 'm'},
  {h: 'Logic', c: C.gold, at: 'logic', x: 700, use: ['A ⇒ B,  A', '⇒  B   (modus ponens)'], build: ['assume A … derive B', '⇒  A ⇒ B'], mode: 'g'},
  {h: 'λ→', c: C.lilac, at: 'lam', x: 1300, use: ['(appl)', 'M : σ → τ,  N : σ  ⇒  MN : τ'], build: ['(abst)', 'x : σ ⊢ M : τ  ⇒  λx : σ. M'], mode: 'l'},
];
export const F17: React.FC = () => {
  const S = useS();
  const W = 540, UY = 340, BY = 580, CH = 170;
  const conn = [['4.6s', '5.9s', '7.5s'], ['13.8s', '15.0s', '18.9s']];
  const live = [S.on('9.0s') ? S.lin('9.0s', 10) : 0, S.on('20.2s') ? S.lin('20.2s', 10) : 0];
  const pulse = S.on('12.5s') ? S.lin('12.5s', 24) : -1;
  const fl = S.on('21.8s') ? S.ease('21.8s', 16) : 0;
  const dl = S.on('23.9s') ? S.ease('23.9s', 16) : 0;
  const meet = S.on('24.9s') ? S.ease('24.9s', 18) : 0;
  const MX = 960, MY = 860;
  const copper = '#c98a4b';
  return (
    <>
      <H color={C.gold}>The Three Readings</H>
      {/* busbars behind the rows */}
      {[UY, BY].map((y, r) => S.on(conn[r][0]) ? (
        <div key={y} style={{position: 'absolute', left: 80, top: y + CH / 2 - 8, width: 1760, height: 16, borderRadius: 8, background: live[r] > 0 ? copper : rgba(copper, 0.35), boxShadow: live[r] > 0 ? `0 0 ${24 * live[r]}px ${rgba(copper, 0.7)}` : undefined, opacity: S.lin(conn[r][0], 10)}}>
          {r === 0 && pulse >= 0 && pulse < 1 ? <div style={{position: 'absolute', left: pulse * 1700, top: -10, width: 60, height: 36, borderRadius: 18, background: C.text, boxShadow: `0 0 24px ${C.text}`}} /> : null}
        </div>
      ) : null)}
      {COLS.map((c, i) => {
        if (!S.on(c.at)) return null;
        const o = S.ease(c.at, 14);
        const cell = (rows: string[], y: number, r: number) => {
          const on = S.on(conn[r][i]) ? S.lin(conn[r][i], 8) : 0;
          const glow = live[r];
          return (
            <div style={{position: 'absolute', left: c.x, top: y, width: W, height: CH, boxSizing: 'border-box', borderRadius: 16, padding: '18px 22px', background: `linear-gradient(${rgba(c.c, 0.08 + 0.14 * glow)}, ${rgba(c.c, 0.08 + 0.14 * glow)}), ${C.bg}`,
              border: `3px solid ${rgba(c.c, 0.4 + 0.6 * Math.max(on, glow))}`, boxShadow: glow > 0 ? `0 0 ${24 * glow}px ${rgba(c.c, 0.4)}` : undefined}}>
              {rows.map((t, k) => <div key={k} style={{marginTop: k ? 12 : 0, height: 36}}>
                {c.mode === 'g' ? <Tm t={t} s={26} gold /> : c.mode === 'm' ? <Tm t={t} s={26} c={C.paper} /> : k === 0 ? <span style={txt(26, 700, C.lilac, true)}>{t}</span> : <Tm t={t} s={24} />}
              </div>)}
            </div>
          );
        };
        return (
          <div key={c.h} style={{opacity: o, position: 'absolute', inset: 0, transform: `translateY(${(1 - o) * 40}px)`}}>
            <Lab x={c.x + 4} y={UY - 50} c={c.c} s={28} keep={c.h === 'λ→'}>{c.h}</Lab>
            {cell(c.use, UY, 0)}
            {cell(c.build, BY, 1)}
          </div>
        );
      })}
      <Cap x={960} w={900} center y={UY + CH + 12} at="12.5s" s={28} c={C.text}>from "A to B", and an A: a B</Cap>
      {/* the assumption and the declaration lie on top of each other */}
      {fl > 0 ? (
        <div style={{position: 'absolute', left: lerp(724, MX - 110, meet), top: lerp(BY + 18, MY, fl * (1 - meet) + meet * 1) + (1 - fl) * 0, opacity: fl}}>
          <div style={{padding: '8px 18px', borderRadius: 10, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.15), clipPath: 'polygon(0 0, 100% 0, calc(100% - 14px) 50%, 100% 100%, 0 100%)', paddingRight: 34}}><Tm t="assume A" s={30} gold /></div>
        </div>
      ) : null}
      {dl > 0 ? <DTag t="x : σ" x={lerp(1330, MX - 110, meet)} y={lerp(BY + 70, MY + (1 - meet) * 0, dl)} s={30} o={dl * (1 - 0.35 * meet)} /> : null}
      <Cap x={MX + 160} y={MY + 6} at="24.9s" s={30} c={C.text}>the assumption is the declaration</Cap>
      <Illus x={100} y={960} at="rows" />
    </>
  );
};
void fadeNoop;
function fadeNoop() { return [ix, Badge, Current] as unknown; }
