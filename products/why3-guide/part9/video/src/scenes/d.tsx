// Chapters 3 and 4: goal and context, backwards.
import React from 'react';
import {zoomBlur} from '@remotion/effects/zoom-blur';
import {C, FONT, MONO, In, H, Svg, Ring, Chip, rgba, useS} from '../kit';
import {
  W, Code, Fx, Illus, Lbl, CodeLine, Sheet, sheetH, lineTop, colX, LH, BranchG, Knot, Field, FAM, lerp, clamp01, typed, type P2,
} from './_shared';
import {GOALS_OK, GOALS_BAD, OK_BAD, QUANT} from '../model';

const at = (line: string, s: string, from = 0) => { const i = line.indexOf(s, from); if (i < 0) throw new Error(`no ${s} in ${line}`); return i; };

// ---------------------------------------------------------------- S0301 intros and intros_n (gangplank)
const DECK: P2 = [1290, 800], QUAY: P2 = [1520, 430];
const Walker: React.FC<{x: number; y: number; name: string; flip?: number; bob?: number; o?: number}> = ({x, y, name, flip = 0, bob = 0, o = 1}) => (
  <g transform={`translate(${x},${y - 4 * Math.abs(Math.sin(bob))})`} opacity={o}>
    <line x1={0} y1={-34} x2={0} y2={-12} stroke={C.text} strokeWidth={6} strokeLinecap="round" />
    <line x1={0} y1={-12} x2={-9 + 6 * Math.sin(bob)} y2={0} stroke={C.text} strokeWidth={5} strokeLinecap="round" />
    <line x1={0} y1={-12} x2={9 - 6 * Math.sin(bob)} y2={0} stroke={C.text} strokeWidth={5} strokeLinecap="round" />
    <circle cx={0} cy={-46} r={11} fill={C.text} />
    <g transform={`translate(0,-88) scale(${Math.max(0.05, Math.abs(Math.cos(Math.PI * flip)))},1)`}>
      <rect x={-27} y={-23} width={54} height={46} rx={8} fill="#f2ead6" stroke={C.blue} strokeWidth={4} />
      <text x={0} y={11} textAnchor="middle" fontFamily={MONO} fontSize={32} fontWeight={700} fill="#20263c">{name}</text>
    </g>
    <line x1={0} y1={-65} x2={0} y2={-57} stroke={C.slate} strokeWidth={4} />
  </g>
);
export const S0301: React.FC = () => {
  const S = useS();
  const n2 = S.on('n2');
  const key = n2 ? 'n2' : 'nm';
  const walk = [0, 1].map(i => S.ease(key, 44, 8 + i * 16));
  const back = n2 ? S.lin('n2', 8) : 1;
  const land = walk[1] > 0.96;
  const a = S.on('nm') && walk[0] > 0.96, b = S.on('nm') && land;
  const nms = n2 ? ['x', 'y'] : ['n', 'm'];
  const rest = a && b ? `goal G : forall z:int. p ${nms[0]} ${nms[1]} z` : 'goal G : forall x:int, y:int, z:int. p x y z';
  const lines = ['predicate p int int int', {t: `constant ${nms[0]} : int`, o: a ? 1 : 0}, {t: `constant ${nms[1]} : int`, o: b ? 1 : 0}, rest];
  return (
    <>
      <H color={FAM.ctx}>intros and intros_n</H>
      <Sheet x={100} y={310} w={860} s={28} name="task" tag="copied from the source" lines={lines} />
      <Svg>
        {/* the quay: the context */}
        <path d={`M1400,430 L1830,430 L1830,560 L1440,560 Z`} fill="#39415f" stroke={C.slate} strokeWidth={3} />
        {Array.from({length: 5}, (_, i) => <line key={i} x1={1480 + i * 76} y1={430} x2={1480 + i * 76} y2={560} stroke={rgba(C.slate, 0.35)} strokeWidth={2} />)}
        {/* water */}
        <rect x={1010} y={870} width={820} height={110} fill={rgba(C.blue, 0.22)} />
        {[0, 1, 2].map(i => <path key={i} d={Array.from({length: 42}, (_, k) => `${k ? 'L' : 'M'}${1010 + k * 20},${882 + i * 32 + 5 * Math.sin(k * 0.8 + i + S.f / 22)}`).join(' ')} fill="none" stroke={rgba(C.blue, 0.6)} strokeWidth={3} />)}
        {/* the ship: the goal */}
        <path d="M1030,800 L1480,800 L1420,900 L1100,900 Z" fill="#7a5436" stroke="#b98a5c" strokeWidth={4} strokeLinejoin="round" />
        <line x1={1080} y1={800} x2={1080} y2={600} stroke="#b98a5c" strokeWidth={8} strokeLinecap="round" />
        <path d="M1088,612 L1190,690 L1088,740 Z" fill={rgba(C.text, 0.85)} />
        {/* the gangplank */}
        <line x1={DECK[0] + 30} y1={DECK[1]} x2={QUAY[0] - 110} y2={QUAY[1]} stroke="#c79a5e" strokeWidth={14} strokeLinecap="round" />
        <Walker x={1180} y={800} name="z" />
        {[0, 1].map(i => {
          const w = S.on(key) ? walk[i] : 0;
          const sx = 1300 - i * 62 + (i ? 0 : 14), ex = QUAY[0] + 160 - i * 110;
          // deck, up the plank, along the quay
          const p = w < 0.12 ? [lerp(sx, DECK[0] + 30, w / 0.12), DECK[1]] : w < 0.8 ? [lerp(DECK[0] + 30, QUAY[0] - 110, (w - 0.12) / 0.68), lerp(DECK[1], QUAY[1], (w - 0.12) / 0.68)] : [lerp(QUAY[0] - 110, ex, (w - 0.8) / 0.2), QUAY[1]];
          const fl = n2 ? 0 : S.on('nm') ? S.ease('nm', 14, 52 + i * 16) : 0;
          const nm = !n2 && fl > 0.5 ? ['n', 'm'][i] : ['x', 'y'][i];
          return <Walker key={i} x={p[0]} y={p[1]} name={nm} flip={fl} bob={w > 0 && w < 1 ? w * 34 : 0} o={back} />;
        })}
        <text x={1640} y={510} textAnchor="middle" fontFamily={FONT} fontSize={32} fontWeight={800} fill={C.text}>context</text>
        <text x={1260} y={862} textAnchor="middle" fontFamily={FONT} fontSize={32} fontWeight={800} fill={C.text}>goal</text>
      </Svg>
      {S.on('nm') && !n2 ? <In at="nm" x={100} y={560}><Chip mono color={FAM.ctx} size={34}>intros n, m</Chip></In> : null}
      {n2 ? <In at="n2" x={100} y={560}><Chip mono color={FAM.ctx} size={34}>intros_n 2</Chip></In> : null}
      <Lbl at="nm" d={70} out="n2" x={100} y={650} s={28} c={C.dim}>named as you ask</Lbl>
      <Lbl at="n2" d={70} x={100} y={650} s={28} c={C.dim}>stops after the 2nd variable or premise; names kept</Lbl>
      <Illus x={1600} y={260} />
    </>
  );
};

// ---------------------------------------------------------------- S0302 introduce_premises (fireflies)
const FF = {x: 310, y: 320, w: 1300, s: 34};
const FG = 'goal G : forall x:int. 0 < x -> p x';
const Fly: React.FC<{p: number; a: P2; b: P2; t: string}> = ({p, a, b, t}) => {
  if (p <= 0 || p >= 1) return null;
  const x = lerp(a[0], b[0], p) + 60 * Math.sin(p * 7) * (1 - p), y = lerp(a[1], b[1], p) - 10 * Math.sin(p * 11);
  return <div style={{position: 'absolute', left: x - 90, top: y - 70, width: 180, height: 140, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.text,
    background: `radial-gradient(circle, ${rgba('#ffe58a', 0.75)} 0%, ${rgba('#ffd34d', 0.28)} 38%, transparent 70%)`}}>
    <span style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, color: '#fff7d6', whiteSpace: 'nowrap', textShadow: '0 0 12px #6b4d00'}}>{t}</span></div>;
};
export const S0302: React.FC = () => {
  const S = useS();
  const p1 = S.on('const') ? clamp01((S.f - S.at('const')) / 44) : 0, p2 = S.on('hyp') ? clamp01((S.f - S.at('hyp')) / 44) : 0;
  const gY = lineTop(FF.y, FF.s, 3) + 22;
  const g = p2 > 0 ? 'goal G : p x' : p1 > 0 ? 'goal G : 0 < x -> p x' : FG;
  const bare = S.lin('bare', 14);
  return (
    <>
      <H color={FAM.ctx}>introduce_premises</H>
      <Illus x={1590} y={150} />
      <Sheet x={FF.x} y={FF.y} w={FF.w} s={FF.s} name="task" lines={['predicate p int', {t: 'constant x : int', o: clamp01((p1 - 0.9) * 10)}, {t: 'axiom H : 0 < x', o: clamp01((p2 - 0.9) * 10)}, {t: g, o: 0.75 + 0.25 * Math.max(bare, S.on('const') ? 0 : 1)}]}>
        <div style={{position: 'absolute', left: 22 + 9 * FF.s * 0.6 - 10, top: 14 + 3 * LH(FF.s) - 2, width: 3 * FF.s * 0.6 + 20, height: LH(FF.s) + 4, borderRadius: 10, border: `3px solid ${FAM.ctx}`, boxShadow: `0 0 24px ${rgba(FAM.ctx, 0.7)}`, opacity: bare, boxSizing: 'border-box'}} />
      </Sheet>
      <Fly p={p1} a={[colX(FF.x, FF.s, at(FG, 'x:int')) + 50, gY]} b={[colX(FF.x, FF.s, 10), lineTop(FF.y, FF.s, 1) + 22]} t="x" />
      <Fly p={p2} a={[colX(FF.x, FF.s, 11), gY]} b={[colX(FF.x, FF.s, 12), lineTop(FF.y, FF.s, 2) + 22]} t="0 < x" />
      <Lbl at="const" d={40} x={FF.x + FF.w - 30} y={lineTop(FF.y, FF.s, 1) + 6} s={28} c={FAM.ctx} right>for all ⇒ constant</Lbl>
      <Lbl at="hyp" d={40} x={FF.x + FF.w - 30} y={lineTop(FF.y, FF.s, 2) + 6} s={28} c={FAM.ctx} right>left of the arrow ⇒ hypothesis</Lbl>
      <Lbl at="bare" d={6} x={FF.x + FF.w - 30} y={lineTop(FF.y, FF.s, 3) + 6} s={28} c={C.text} right>the bare conclusion</Lbl>
      <In at={0} d={8} x={760} y={660} w={400} from="fade"><div style={{textAlign: 'center'}}><Chip mono color={FAM.ctx} size={32}>introduce_premises</Chip></div></In>
    </>
  );
};

// ---------------------------------------------------------------- S0303 revert (cocoon)
const RV = {x: 310, y: 330, w: 1300, s: 34};
export const S0303: React.FC = () => {
  const S = useS();
  const silk = S.ease('take', 26);
  const pull = S.ease('quant', 34);
  const wrap = S.ease('quant', 40, 16);
  const hard = S.ease('becomes', 18);
  const gy = lineTop(RV.y, RV.s, 3), lh = LH(RV.s);
  const cx = colX(RV.x, RV.s, 11), cy = gy + lh / 2;
  const src = [0, 2].map(i => [colX(RV.x, RV.s, i ? 13 : 12), lineTop(RV.y, RV.s, i) + lh / 2 + pull * (3 - i) * lh] as P2);
  const done = hard > 0.5;
  return (
    <>
      <H color={FAM.ctx}>revert</H>
      {!done ? (
        <Sheet x={RV.x} y={RV.y} w={RV.w} s={RV.s} name="task" tag="copied from the source" lines={[
          {t: 'constant x : int', dy: pull * 3 * lh, o: 1 - clamp01((pull - 0.5) * 2)}, {t: 'constant y : int', dy: lh * S.ease('becomes', 10)}, {t: 'axiom h : x = y', dy: pull * lh, o: 1 - clamp01((pull - 0.5) * 2)}, {t: 'goal G : true', o: 1}]} />
      ) : (
        <Sheet x={RV.x} y={RV.y + 2 * lh} w={RV.w} s={RV.s} name="task" tag="copied from the source" lines={['constant y : int', 'goal G : forall x:int. x = y -> true']} />
      )}
      <Svg>
        {silk > 0 && !done ? src.map((s, i) => [0, 1, 2, 3].map(k => {
          const ex = lerp(cx, s[0] - 120 + k * 70, silk), ey = lerp(cy, s[1], silk);
          return <path key={`${i}${k}`} d={`M${cx - 24 + k * 16},${cy} Q${(cx + ex) / 2 + 190 + k * 22},${(cy + ey) / 2} ${ex},${ey}`} fill="none" stroke="#eef2ff" strokeWidth={2} opacity={0.75 * (1 - wrap)} />;
        })) : null}
        {wrap > 0 ? <g opacity={1 - clamp01((hard - 0.5) * 2)}>
          <ellipse cx={cx} cy={cy} rx={lerp(30, 68, wrap)} ry={lerp(10, 36, wrap)} fill={rgba('#e9ecfa', 0.5 * wrap + 0.35 * hard)} stroke="#ffffff" strokeWidth={3} />
          {Array.from({length: 11}, (_, k) => {
            const u = (k + 1) / 12, X = cx - 68 + 136 * u, ry = 36 * Math.sqrt(1 - (2 * u - 1) ** 2);
            return <path key={k} d={`M${X - 5},${cy - ry} Q${X + 9},${cy} ${X - 2},${cy + ry}`} fill="none" stroke="#ffffff" strokeWidth={2} opacity={0.85 * clamp01(wrap * 12 - k)} />;
          })}
        </g> : null}
        {done ? <rect x={colX(RV.x, RV.s, 9) - 12} y={gy - 4} width={27 * RV.s * 0.6 + 24} height={lh + 8} rx={26} fill="none" stroke="#ffffff" strokeWidth={3} opacity={0.75} /> : null}
      </Svg>
      <In at={0} d={8} x={760} y={690} w={400} from="fade"><div style={{textAlign: 'center'}}><Chip mono color={FAM.ctx} size={34}>revert x</Chip></div></In>
      <Lbl at="take" d={20} out="becomes" x={960} y={780} s={30} c={C.dim} center>x, and every hypothesis that mentions it</Lbl>
      <Lbl at="becomes" d={18} x={960} y={780} s={30} c={C.text} center>both now sit in the goal, quantified</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0401 apply (zoomBlur)
const AP = {x: 260, y: 400, w: 1400, s: 32};
const APL = ['predicate is_even int', 'predicate is_zero int', 'axiom zero_is_even: forall x: int. is_zero x -> is_even x', 'goal G: is_even 0'];
const Rule: React.FC<{y: number; at?: string; a: string; bs: string[]; s?: number}> = ({y, at: k, a, bs, s = 34}) => (
  <In at={k ?? 0} d={k ? 0 : 6} x={100} y={y} w={1720}>
    <div style={{textAlign: 'center', fontFamily: MONO, fontSize: s, fontWeight: 500, color: C.text, whiteSpace: 'nowrap'}}>
      <span style={{background: rgba(C.panel2, 0.9), border: `2px solid ${C.line}`, borderRadius: 14, padding: '10px 26px'}}>{a}</span>
      <span style={{color: C.dim, fontFamily: FONT, padding: '0 22px'}}>⇒</span>
      {bs.map((b, i) => <React.Fragment key={i}>{i ? <span style={{color: C.dim, fontFamily: FONT, padding: '0 16px'}}>and</span> : null}
        <span style={{background: rgba(C.panel2, 0.9), border: `2px solid ${C.line}`, borderRadius: 14, padding: '10px 26px'}}>{b}</span></React.Fragment>)}
    </div>
  </In>
);
export {Rule};
export const S0401: React.FC = () => {
  const S = useS();
  const FXB = {x: 200, y: 350, w: 1520, h: 320};
  const t = S.f - S.at('match');
  const inn = S.on('match') ? clamp01(t / 26) : 0, e = inn * inn * (3 - 2 * inn);
  const out = S.ease('becomes', 22);
  const z = 1 + 0.75 * e * (1 - out);
  const gx = colX(AP.x, AP.s, 12), gy = lineTop(AP.y, AP.s, 3) + 22;
  const cc = at(APL[2], 'is_even x', 30), zc = at(APL[2], 'is_zero x');
  const kx = colX(AP.x, AP.s, cc + 4), ky = lineTop(AP.y, AP.s, 2) + 22;
  const fx = lerp(gx, kx, e) - FXB.x, fy = lerp(gy, ky, e) - FXB.y;
  const blurP = S.on('match') ? Math.sin(Math.PI * clamp01(t / 30)) : 0, blurQ = S.on('becomes') ? Math.sin(Math.PI * clamp01((S.f - S.at('becomes')) / 20)) * 0.5 : 0;
  const amt = 70 * Math.max(blurP, blurQ);
  const lock = S.on('match') && t > 28 ? clamp01((t - 28) / 10) : 0;
  const done = out > 0.6;
  const boxS = (c: number, n: number, l: number, col: string, o: number) => <div style={{position: 'absolute', left: 22 + c * AP.s * 0.6 - 6, top: 14 + l * LH(AP.s) - 1, width: n * AP.s * 0.6 + 12, height: LH(AP.s) + 2, boxSizing: 'border-box', borderRadius: 8, border: `3px solid ${col}`, background: rgba(col, 0.16), opacity: o}} />;
  return (
    <>
      <H color={FAM.back}>apply</H>
      <Rule y={256} at="rule" a="Γ, h : f1 → f2 ⊢ G : f2" bs={['Γ, h : f1 → f2 ⊢ G : f1']} />
      <Fx x={FXB.x} y={FXB.y} w={FXB.w} h={FXB.h} effects={amt > 0.5 ? [zoomBlur({amount: amt, center: [fx / FXB.w, fy / FXB.h], samples: 28})] : []} style={{overflow: 'hidden'}}>
        <div style={{position: 'absolute', inset: 0, transform: `scale(${z})`, transformOrigin: `${fx}px ${fy}px`, color: C.text}}>
          <Sheet x={AP.x - FXB.x} y={AP.y - FXB.y} w={AP.w} s={AP.s} name="task" tag="copied from the source" lines={[...APL.slice(0, 3), done ? 'goal G: is_zero 0' : APL[3]]}>
            {boxS(cc, 9, 2, FAM.back, lock)}
            {boxS(8, 9, 3, FAM.back, Math.max(lock, 0))}
            {boxS(zc, 9, 2, C.gold, out)}
          </Sheet>
        </div>
      </Fx>
      <Svg>
        {out > 0 ? [0, 1, 2, 3].map(k => <path key={k} d={`M${colX(AP.x, AP.s, zc) + k * 34},${ky + 22} L${lerp(colX(AP.x, AP.s, zc) + k * 34, gx - 40 + k * 26, out)},${lerp(ky + 22, gy - 18, out)}`} stroke={C.gold} strokeWidth={3} opacity={0.55 * (1 - S.lin('becomes', 20, 30))} strokeLinecap="round" />) : null}
      </Svg>
      <Lbl at="match" d={34} x={960} y={710} s={40} c={FAM.back} mono center>x := 0</Lbl>
      <Lbl at="becomes" d={26} x={960} y={780} s={32} c={C.text} center>the premise is the new goal</Lbl>
      <In at={0} d={10} x={660} y={860} w={600} from="fade"><div style={{textAlign: 'center'}}><Chip mono color={FAM.back} size={32}>apply zero_is_even</Chip></div></In>
    </>
  );
};

// ---------------------------------------------------------------- S0402 apply … with (slide rule)
const HYP = 'forall x y z. x = y -> y = z -> x = z';
const CHW = 20.4; // 34 px mono
const FIX = 1250; // where the goal a = b starts on the fixed scale
export const S0402: React.FC = () => {
  const S = useS();
  const s0 = 130, s1 = FIX - 32 * CHW;
  const sx = lerp(s0, s1, S.ease('slide', 40, 4));
  const hair = S.ease('slide', 14, 46);
  const yOn = S.on('y') && !S.on('with', 30);
  const puls = 0.5 + 0.5 * Math.sin((S.f - (S.on('y') ? S.at('y') : 0)) / 5);
  const et = S.ease('with', 12, 28);
  const FY = 600, X = (c: number) => sx + (c + 0.5) * CHW;
  const XF = (c: number) => s1 + (c + 0.5) * CHW;
  const kid = S.lin('kids', 10);
  return (
    <>
      <H color={FAM.back}>apply … with</H>
      <Field x={160} y={250} w={620} text="apply transitivity" at="fail" label="typed command" s={28} caret={!S.on('with')} />
      {S.on('with') ? <div style={{position: 'absolute', left: 160 + 52 + 18 * 16.8, top: 297, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.gold, whiteSpace: 'pre'}}>{typed(S, 'with', ' with c', 18)}</div> : null}
      <In at="fail" d={26} out="with" x={820} y={262} w={1000}>
        <Code lang="plain" size={26} title="Messages" code={'apply: Unable to infer arguments (try using "with") for: y'} style={{borderColor: rgba(W.invalid, 0.7)}} />
      </In>
      {/* the slide, carrying the hypothesis */}
      {Array.from({length: 1}, () => (
        <div key="sl" style={{position: 'absolute', left: sx - 70, top: FY - 96, width: 900, height: 84, borderRadius: 8, background: '#f0e9d6', border: '3px solid #b9ad8f', boxSizing: 'border-box', color: '#1d2440', boxShadow: '0 10px 24px rgba(0,0,0,0.4)'}}>
          <svg width={894} height={78} style={{position: 'absolute', left: 0, top: 0}}>{Array.from({length: 88}, (_, i) => <line key={i} x1={10 + i * 10.2} y1={78} x2={10 + i * 10.2} y2={i % 5 ? 70 : 64} stroke="#8f8365" strokeWidth={2} />)}</svg>
          <div style={{position: 'absolute', left: 67, top: 10, fontFamily: MONO, fontSize: 34, fontWeight: 700, color: '#1d2440', whiteSpace: 'pre'}}>{HYP}</div>
        </div>
      ))}
      {yOn ? [9, 18, 23].map(c => <div key={c} style={{position: 'absolute', left: X(c) - 17, top: FY - 88, width: 34, height: 50, boxSizing: 'border-box', borderRadius: 8, border: `4px solid #d98a00`, background: rgba('#e0a84a', 0.25 + 0.4 * puls)}} />) : null}
      {/* the fixed scale, carrying the goal */}
      <div style={{position: 'absolute', left: 110, top: FY, width: 1700, height: 92, borderRadius: 8, background: '#dfe5f2', border: '3px solid #9aa6c4', boxSizing: 'border-box', color: '#1d2440', boxShadow: '0 14px 30px rgba(0,0,0,0.45)'}}>
        <svg width={1694} height={86} style={{position: 'absolute', left: 0, top: 0}}>{Array.from({length: 166}, (_, i) => <line key={i} x1={10 + i * 10.2} y1={0} x2={10 + i * 10.2} y2={i % 5 ? 8 : 14} stroke="#6f7ba0" strokeWidth={2} />)}</svg>
      </div>
      <div style={{position: 'absolute', left: FIX, top: FY + 26, fontFamily: MONO, fontSize: 34, fontWeight: 700, color: '#1d2440', whiteSpace: 'pre'}}>a = b</div>
      {et > 0 ? <>
        {([[14, 'a', 0], [18, 'c', 1], [23, 'c', 1], [27, 'b', 0]] as [number, string, number][]).map(([c, t, big]) => <div key={c} style={{position: 'absolute', left: XF(c) - 20, top: FY + 24, width: 40, textAlign: 'center', fontFamily: MONO, fontSize: 34, fontWeight: 700, color: big ? '#b06a00' : '#5b6688', opacity: et}}>{t}</div>)}
        {[16, 25].map(c => <div key={c} style={{position: 'absolute', left: XF(c) - 20, top: FY + 24, width: 40, textAlign: 'center', fontFamily: MONO, fontSize: 34, fontWeight: 700, color: '#5b6688', opacity: et}}>=</div>)}
      </> : null}
      <Svg>
        {hair > 0 ? [32, 36].map(c => <line key={c} x1={XF(c)} y1={FY - 40} x2={XF(c)} y2={lerp(FY - 40, FY + 28, hair)} stroke={C.red} strokeWidth={4} />) : null}
        {et > 0 ? [18, 23].map(c => <line key={c} x1={XF(c)} y1={FY - 40} x2={XF(c)} y2={lerp(FY - 40, FY + 28, et)} stroke="#d98a00" strokeWidth={4} />) : null}
        {kid > 0 ? [[16, 520], [25, 1200]].map(([c, kx], i) => <path key={i} d={`M${XF(c)},${FY + 92} C${XF(c)},${FY + 140} ${kx},${FY + 130} ${kx},${FY + 190}`} fill="none" stroke={BK} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={`${S.ease('kids', 16)} 1`} />) : null}
      </Svg>
      <Lbl at="slide" d={50} x={FIX + 120} y={FY + 108} s={30} c={FAM.back} mono>x := a, z := b</Lbl>
      <Lbl at="y" d={6} out="with" x={XF(14)} y={FY + 108} s={30} c={W.unknown} center>nothing opposite y</Lbl>
      {['goal G1 : a = c', 'goal G1 : c = b'].map((l, i) => <Sheet key={i} x={i ? 980 : 300} y={FY + 190} w={440} s={28} lines={[l]} chip={{name: 'G1', st: 'proved', from: 'pending', at: S.at('kids') + 34}} o={kid} />)}
      <Illus x={1590} y={150} />
    </>
  );
};
const BK = '#7d6b57';

// ---------------------------------------------------------------- S0403 Your turn: two missing values
export const S0403: React.FC = () => (
  <>
    <H color={C.gold}>Your turn: two missing values</H>
    <In at={0} d={6} x={230} y={280} w={1460}>
      <Code size={34} tag="copied from the source" code={'axiom t : forall x y z k:int. k = k -> x = y -> y = z -> x = z'} />
    </In>
    <In at={0} d={10} x={230} y={430} w={1460}><Code size={34} code={'goal G1 : a = b'} /></In>
    <In at={0} d={14} x={560} y={564} w={800}><div style={{textAlign: 'center'}}><Chip mono color={FAM.back} size={44}>apply t with c,0</Chip></div></In>
    <Ring x={960} y={800} />
  </>
);

// ---------------------------------------------------------------- S0404 Values fill in order (muffin tin)
const Cup: React.FC<{x: number; y: number; name: string; val?: string; drop?: number; col: string; ghost?: boolean}> = ({x, y, name, val, drop = 0, col, ghost}) => (
  <g>
    <circle cx={x} cy={y} r={66} fill={ghost ? 'none' : '#4d5673'} stroke={ghost ? C.dim : '#aab4d4'} strokeWidth={ghost ? 3 : 5} strokeDasharray={ghost ? '10 8' : undefined} />
    <circle cx={x} cy={y + 4} r={52} fill={ghost ? 'none' : '#2a314b'} />
    {val && drop > 0 ? <g opacity={clamp01(drop * 3)} transform={`translate(0,${-110 * (1 - drop)})`}><circle cx={x} cy={y} r={40} fill={col} /><text x={x} y={y + 13} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={40} fill={C.bg}>{val}</text></g> : null}
    <text x={x} y={y + 128} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={36} fill={ghost ? C.dim : C.text}>{name}</text>
  </g>
);
export const S0404: React.FC = () => {
  const S = useS();
  const val: Record<string, string> = {x: 'a', y: 'c', z: 'b', k: '0'}, bad: Record<string, string> = {x: 'a', y: '0', z: 'b', k: 'c'};
  const d: Record<string, number> = {x: S.ease('fix', 14, 4), z: S.ease('fix', 14, 12), y: S.ease('c', 14), k: S.ease('c', 14, 34)};
  const oth = S.lin('other', 12);
  const gd: Record<string, number> = {x: oth, z: oth, k: S.ease('other', 14, 12), y: S.ease('other', 14, 28)};
  return (
    <>
      <H color={FAM.back}>Values fill in order</H>
      <Illus x={1590} y={150} />
      <Lbl x={110} y={236} s={32} c={FAM.back} mono>apply t with c,0</Lbl>
      <Svg>
        <rect x={110} y={296} width={760} height={172} rx={28} fill="#6a7494" stroke="#aab4d4" strokeWidth={4} />
        {QUANT.map((q, i) => <Cup key={q} x={215 + i * 183} y={382} name={q} val={val[q]} drop={d[q]} col={q === 'x' || q === 'z' ? C.violet : C.gold} />)}
        {oth > 0 ? <g opacity={oth}>
          <rect x={1050} y={296} width={760} height={172} rx={28} fill="none" stroke={C.dim} strokeWidth={4} strokeDasharray="14 10" />
          {QUANT.map((q, i) => <Cup key={q} x={1155 + i * 183} y={382} name={q} val={bad[q]} drop={gd[q]} col={q === 'x' || q === 'z' ? rgba(C.violet, 0.6) : rgba(C.gold, 0.7)} ghost />)}
        </g> : null}
      </Svg>
      <Lbl at="other" x={1050} y={236} s={32} c={C.dim}>the other way round</Lbl>
      {GOALS_OK.map((g, i) => <Sheet key={i} x={230} y={570 + i * 106} w={520} s={30} lines={[`goal G1 : ${g}`]} chip={{name: 'G1', st: 'proved', from: 'pending', at: S.at('goals') + 24 + i * 24}} o={S.lin('goals', 10, i * 6)} />)}
      {GOALS_BAD.map((g, i) => <Sheet key={i} x={1170} y={570 + i * 106} w={520} s={30} lines={[`goal G1 : ${g}`]} chip={{name: 'G1', st: OK_BAD[i] ? 'proved' : 'invalid', from: 'pending', at: S.at('other') + 60 + i * 12}} o={S.lin('other', 10, 40 + i * 6)} />)}
    </>
  );
};

// ---------------------------------------------------------------- S0405 exists (top hat)
const EG = 'goal G : exists x:int. x = 0', EF = 'goal G : 0 = 0', ES = 56, EQ = ES * 0.6;
export const S0405: React.FC = () => {
  const S = useS();
  const x0 = 960 - EG.length * EQ / 2, y = 560;
  const hat = S.ease('hat', 18);
  const draw = S.ease('hat', 24, 24);
  const fly = S.ease('puts', 22, 2);
  const gone = S.lin('puts', 12, 24);
  const end = S.ease('puts', 16, 40);
  const hx = x0 + 15 * EQ, bx = x0 + at(EG, 'x = 0') * EQ + EQ / 2;
  const cx = lerp(hx, bx, fly), cy = lerp(lerp(440, 290, draw), y + 38, fly) - 60 * Math.sin(Math.PI * fly);
  return (
    <>
      <H color={FAM.back}>exists</H>
      <Illus x={1590} y={150} t="illustration" />
      <div style={{position: 'absolute', left: x0 - 50, top: y - 34, width: EG.length * EQ + 100, height: 148, borderRadius: 14, background: 'linear-gradient(180deg, #1a2346, #141b38)', border: '2px solid #3a4778', color: C.text}} />
      {end < 1 ? <>
        <CodeLine t="goal G :" s={ES} x={x0} y={y} o={1 - end} />
        <CodeLine t="exists x:int." s={ES} x={x0 + 9 * EQ} y={y} o={1 - hat} />
        <CodeLine t="x = 0" s={ES} x={x0 + 23 * EQ} y={y} o={1 - end} />
      </> : null}
      <CodeLine t={EF} s={ES} x={960 - EF.length * EQ / 2} y={y} o={end} />
      {hat > 0 && gone < 1 ? <Svg>
        <g opacity={hat * (1 - gone)} transform={`translate(0,${40 * gone})`}>
          <rect x={hx - 92} y={y - 152} width={184} height={160} rx={10} fill="#0d0f1b" stroke="#59628a" strokeWidth={4} />
          <rect x={hx - 92} y={y - 40} width={184} height={28} fill={FAM.back} />
          <ellipse cx={hx} cy={y - 152} rx={92} ry={17} fill="#05060d" stroke="#59628a" strokeWidth={4} />
          <rect x={hx - 150} y={y - 4} width={300} height={24} rx={12} fill="#0d0f1b" stroke="#59628a" strokeWidth={4} />
        </g>
      </Svg> : null}
      {draw > 0 && end < 0.5 ? <>
        <div style={{position: 'absolute', left: cx - lerp(52, 20, fly), top: cy - lerp(66, 36, fly), width: lerp(104, 40, fly), height: lerp(132, 72, fly), borderRadius: 10, background: '#ffffff', border: `4px solid ${FAM.back}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: MONO, fontSize: lerp(72, 52, fly), fontWeight: 700, color: '#1d2440', opacity: clamp01(draw * 3), clipPath: fly > 0 ? undefined : `inset(0 0 ${clamp01((cy + 66 - (y - 152)) / 132) * 100}% 0)`}}>0</div>
        {fly < 0.3 ? <Svg><g opacity={clamp01(draw * 3) * (1 - fly * 3)}>
          <path d={`M${hx + 46},${cy - 40} q46,-10 70,-70 l70,20 q-30,110 -110,120 q-40,0 -30,-70 z`} fill="#f4f6ff" stroke="#b7c0dd" strokeWidth={3} strokeLinejoin="round" />
          <rect x={hx + 104} y={cy - 150} width={100} height={42} rx={8} fill="#20284a" stroke="#59628a" strokeWidth={3} transform={`rotate(16 ${hx + 150} ${cy - 130})`} />
        </g></Svg> : null}
      </> : null}
      <Lbl at="hat" d={30} x={960} y={740} s={32} c={FAM.back} center>the witness: 0</Lbl>
      <In at={0} d={10} x={760} y={830} w={400} from="fade"><div style={{textAlign: 'center'}}><Chip mono color={FAM.back} size={34}>exists 0</Chip></div></In>
    </>
  );
};

// ---------------------------------------------------------------- S0406 left and right (chopsticks)
const Morsel: React.FC<{x: number; y: number; t: string; o?: number; dark?: number; lit?: number; rot?: number}> = ({x, y, t, o = 1, dark = 0, lit = 0, rot = 0}) => (
  <div style={{position: 'absolute', left: x - 88, top: y - 46, width: 176, height: 92, boxSizing: 'border-box', borderRadius: 44, opacity: o, transform: `rotate(${rot}deg)`, display: 'flex', alignItems: 'center', justifyContent: 'center',
    background: dark > 0.5 ? '#2b2f42' : '#f6f2e6', border: `5px solid ${lit > 0.5 ? W.proved : dark > 0.5 ? W.invalid : '#29402f'}`, fontFamily: MONO, fontSize: 36, fontWeight: 700, color: dark > 0.5 ? C.dim : '#1d2440'}}>{t}</div>
);
const PLATE = [480, 1440];
export const S0406: React.FC = () => {
  const S = useS();
  const L = [S.ease('left', 18, 12), S.ease('right', 18, 12)], grab = [S.ease('left', 14), S.ease('right', 14)];
  const care = S.lin('care', 12, 20);
  return (
    <>
      <H color={FAM.back}>left and right</H>
      <Sheet x={620} y={270} w={680} s={30} name="task" tag="copied from the source" lines={['constant x : int', 'goal G : x = 0 \\/ x = 1']}>
        <div style={{position: 'absolute', left: 22 + 9 * 18 - 8, top: 14 + LH(30), width: 14 * 18 + 16, height: LH(30), boxSizing: 'border-box', borderRadius: 8, border: `3px solid ${W.proved}`, opacity: care}} />
      </Sheet>
      <Svg>
        {PLATE.map((px, i) => <g key={i}><ellipse cx={px} cy={690} rx={320} ry={74} fill="#28335e" stroke="#8fa0d8" strokeWidth={5} /><ellipse cx={px} cy={684} rx={236} ry={46} fill="none" stroke={rgba('#8fa0d8', 0.5)} strokeWidth={3} /></g>)}
      </Svg>
      {PLATE.map((px, i) => {
        const keep = i === 0 ? -1 : 1; // which side the chopsticks take
        const ky = 650 - 110 * L[i];
        return <React.Fragment key={i}>
          <Morsel x={px - keep * (105 + 330 * L[i])} y={650 + 90 * L[i] * L[i]} rot={-keep * 60 * L[i]} t={i === 0 ? 'x = 1' : 'x = 0'} o={1 - clamp01((L[i] - 0.45) * 2)} />
          <Svg>
            {grab[i] > 0 ? [-1, 1].map(s => {
              const tx = px + keep * 105 + s * lerp(150, 84, grab[i]), ty = ky + 4;
              return <line key={s} x1={tx} y1={ty + 10} x2={px + keep * 105 + keep * 190 + s * 40} y2={ty - 210} stroke="#c8503f" strokeWidth={13} strokeLinecap="round" opacity={grab[i]} />;
            }) : null}
          </Svg>
          <Morsel x={px + keep * 105} y={ky} t={i === 0 ? 'x = 0' : 'x = 1'} dark={i === 0 ? care : 0} lit={i === 1 ? care : 0} />
        </React.Fragment>;
      })}
      <Lbl at="left" d={22} x={PLATE[0]} y={800} s={32} center><span style={{fontFamily: MONO, color: FAM.back}}>left</span> keeps x = 0</Lbl>
      <Lbl at="right" d={22} x={PLATE[1]} y={800} s={32} center><span style={{fontFamily: MONO, color: FAM.back}}>right</span> keeps x = 1</Lbl>
      {S.on('care') ? <>
        <Svg><g opacity={S.lin('care', 10)}>
          <circle cx={960} cy={650} r={84} fill="#121a34" stroke={C.gold} strokeWidth={6} />
          {[0, 1, 2].map(k => { const a = (-150 + k * 60) * Math.PI / 180; return <text key={k} x={960 + 108 * Math.cos(a)} y={650 + 112 * Math.sin(a) + 8} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={700} fill={k === 1 ? C.gold : C.dim}>{k}</text>; })}
          <line x1={960} y1={650} x2={960} y2={lerp(650, 588, S.ease('care', 14))} stroke={C.gold} strokeWidth={8} strokeLinecap="round" />
          <text x={960} y={698} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={700} fill={C.text}>x = 1</text>
        </g></Svg>
        <Lbl at="care" x={960} y={752} s={24} c={C.dim} center>illustration</Lbl>
        <Lbl at="care" d={26} x={PLATE[0]} y={848} s={28} c={W.invalid} center>false when x is 1</Lbl>
        <Lbl at="care" d={26} x={PLATE[1]} y={848} s={28} c={W.proved} center>true when x is 1</Lbl>
        <Lbl at="care" d={26} x={1330} y={322} s={28} c={W.proved}>true when x is 1</Lbl>
        <Lbl at="care" d={70} x={960} y={930} s={30} center>the side you keep must be provable on its own</Lbl>
      </> : null}
    </>
  );
};
