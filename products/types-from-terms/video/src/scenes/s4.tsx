// Scenes for section 4: The rules of λP
import React from 'react';
import {C, H, Svg, Arrow, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {Tx, Cap, Pan, Wire, Shelf, Rule, RuleWall, Dial, ruleGeo, lerp, txt, useFade, CW, tw, clamp01, RULES} from '../motifs';

// ---------------------------------------------------------------- F13: four rules that don't change
const Flip: React.FC<{x: number; y: number; w: number; h: number; k: number; children: React.ReactNode}> = ({x, y, w, h, k, children}) => {
  const front = k >= 0.5;
  const sx = front ? (k - 0.5) * 2 : 1 - k * 2;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `perspective(1200px) scaleX(${Math.max(0.02, sx)})`}}>
      {front ? children : (
        <div style={{position: 'absolute', inset: 0, borderRadius: 20, background: 'repeating-linear-gradient(135deg, #2a2f39 0 14px, #252a33 14px 28px)', border: `2.5px solid ${C.line}`}} />
      )}
    </div>
  );
};

export const F13: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const bar = S.on('1.36s') ? S.ease('1.36s', 14) * (S.on('5.2s') ? 1 - S.ease('5.2s', 10) : 1) : 0;
  const admit = S.on('5.4s') ? S.ease('5.4s', 18) : 0;
  const hang = S.on('7.52s') ? S.ease('7.52s', 16) : 0;
  const flip = (k: string) => S.on(k) ? S.ease(k, 14) : 0;
  const CX = [100, 536, 972, 1408], CY = 420, CWd = 410, CH = 360, s = 28;
  const r = RULES;
  const lit = (k: string) => S.on(k) ? S.lin(k, 10) : 0;
  const dialV = S.on('19.84s') ? S.ease('19.84s', 10) : 0;
  const swap = S.on('28.32s') ? S.ease('28.32s', 20) : 0;
  const card = (i: number, k: keyof typeof RULES, at: string, opts: {concl?: number; lit?: number[]; dial?: number}) => {
    const R = r[k];
    return (
      <Flip key={k} x={CX[i]} y={CY - (1 - hang) * 60} w={CWd} h={CH} k={flip(at)}>
        <Rule x={0} y={0} w={CWd} h={CH} name={R.name} s={s} gap={30} c={C.paper} nameC={C.paper}
          prem={R.prem.map((t, j) => ({t, lit: opts.lit ? opts.lit[j] : 0}))} concl={{t: R.concl, p: opts.concl ?? 1}} side={R.side} sideBelow />
        {opts.dial !== undefined ? <Dial x={CWd / 2} y={CH - 50} v={opts.dial} r={24} /> : null}
      </Flip>
    );
  };
  return (
    <>
      <H color={C.slate}>Four rules that don't change</H>
      <Shelf x={100} y={250} w={1120} s={34} items={[{t: '{d|1} nat : {r|∗}'}, {t: '{d|2} V : nat → {r|∗}', p: admit}, {t: '{d|3} x : V 3', p: S.on('23.36s') ? S.ease('23.36s', 16) : 0}]} />
      <div style={{position: 'absolute', left: 1236, top: 312 - 120 * bar, width: 10, height: 120 * bar, borderRadius: 4, background: C.slate}} />
      {admit < 1 ? (
        <div style={{position: 'absolute', left: lerp(1290, 380, admit), top: lerp(250, 250, admit), opacity: 1 - admit}}>
          <div style={{padding: '4px 14px', borderRadius: 8, border: `2px dashed ${C.slate}`}}><Tx x={0} y={0} t="V : nat → {r|∗}" s={34} c={C.paper} style={{position: 'relative'}} /></div>
        </div>
      ) : null}
      <Cap x={1290} y={324} at="1.36s" out="5.4s" s={26} c={C.dim}>waiting: not yet checked</Cap>
      <Tx x={1290} y={360} t="nat : {r|∗} ⊢ nat → {r|∗} : {r|□}" s={28} c={C.paper} o={fade('4.68s')} />
      {/* four cards */}
      {hang > 0 ? <div style={{position: 'absolute', inset: 0, opacity: hang}}>
        {card(0, 'sort', '8.96s', {concl: fade('11.28s')})}
        {card(1, 'var', '13.76s', {lit: [lit('17.36s')], dial: dialV})}
        {card(2, 'weak', '20.56s', {lit: [0, lit('24.8s')], dial: 0})}
        {card(3, 'conv', '26.16s', {lit: [0, lit('31.36s')], dial: 0})}
      </div> : null}
      <Cap x={CX[1]} y={CY + CH + 14} at="17.36s" s={26} c={C.rose}>its type: a type (∗) …</Cap>
      <Cap x={CX[1]} y={CY + CH + 48} at="19.84s" s={26} c={C.rose}>… or a kind (□)</Cap>
      {/* conversion, for example */}
      {S.on('28.32s') ? <>
        <Tx x={CX[2]} y={CY + CH + 40} t="Γ ⊢ M : " s={34} c={C.paper} o={S.lin('28.32s', 8)} />
        <Tx x={lerp(CX[2] + 8 * CW * 34, CX[2] + 13 * CW * 34, swap)} y={lerp(CY + CH + 40, CY + CH + 110, swap)} t="({b|λn : nat.} {v|V n}) 3" s={34} c={C.paper} o={1 - 0.45 * swap} />
        <Tx x={CX[2] + 8 * CW * 34} y={CY + CH + 40 - (1 - swap) * 40} t="V 3" s={34} c={C.lilac} o={swap} />
        <Tx x={CX[2] + 9 * CW * 34} y={CY + CH + 110} t="{a|=β}" s={34} o={swap} />
        <Illus x={CX[2] + 380} y={CY + CH + 46} t="for example" at="28.32s" />
      </> : null}
    </>
  );
};

// ---------------------------------------------------------------- shared: a rule card drawn piece by piece
const Card: React.FC<{x: number; y: number; w: number; h: number; name: string; o?: number; c?: string; badge?: number}> = ({x, y, w, h, name, o = 1, c = C.coral, badge = 1}) => o > 0 ? (
  <>
    <Pan x={x} y={y} w={w} h={h} c={rgba(c, 0.6)} o={o} />
    <div style={{position: 'absolute', left: x + 24, top: y + 16, opacity: o, ...txt(32, 800, c, true)}}>{name}</div>
    {badge > 0 ? <div style={{position: 'absolute', left: x + w - 70, top: y + 14, width: 50, height: 50, borderRadius: 12, opacity: o * badge, background: rgba(C.coral, 0.2), border: `2.5px solid ${C.coral}`, ...txt(34, 800, C.coral, true), lineHeight: '46px', textAlign: 'center'}}>Π</div> : null}
  </>
) : null;

// ---------------------------------------------------------------- F14: (form), rewritten for Π
export const F14: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const X = 160, Y = 250, W = 1300, s = 48, cw = CW * s;
  const sv = S.on('33.44s') ? '□' : S.on('28.72s') ? '∗' : 's';
  const p1 = 'Γ ⊢ A : {r|∗}', p2 = `Γ, x : A ⊢ B : {r|${sv}}`, cc = `Γ ⊢ {c|Π}x : A. B : {r|${sv}}`;
  const g0 = ruleGeo(X, Y, W, [{t: p1}, {t: p2}], {t: cc}, s, 150);
  const DY = 70;
  const g = {...g0, prem: g0.prem.map(q => ({...q, y: q.y + DY})), line: {...g0.line, y: g0.line.y + DY}, concl: {...g0.concl, y: g0.concl.y + DY}};
  const lift = S.on('15.6s') ? S.ease('15.6s', 14) : 0;
  const ledge = S.on('17.84s') ? S.ease('17.84s', 14) : 0;
  const seal = S.on('21.6s') ? S.ease('21.6s', 12) : 0;
  const dialOn = S.on('dial') ? S.lin('dial', 12) : 0;
  const dv = S.on('33.44s') ? S.ease('33.44s', 10) : 0;
  const lineP = S.on('11.6s') ? S.ease('11.6s', 14) : 0;
  const dialX = g.prem[1].x + 15.5 * cw, dialY = g.prem[1].y - 46;
  return (
    <>
      <H color={C.coral}>(form), rewritten for Π</H>
      <Card x={X} y={Y} w={W} h={340} name="(form)" o={fade('4.24s')} />
      <Tx x={g.prem[0].x} y={g.prem[0].y} t={p1} s={s} c={C.paper} o={fade('6.84s')} />
      <div style={{position: 'absolute', left: 0, top: 0, transform: `translate(${g.prem[1].x}px, ${g.prem[1].y}px) scale(${1 + 0.08 * lift}) translate(${-g.prem[1].x}px, ${-g.prem[1].y}px)`}}>
        <Tx x={g.prem[1].x} y={g.prem[1].y} t={p2} s={s} c={C.paper} o={fade('8.16s')} glow={lift > 0 ? rgba(C.coral, 0.5 * lift) : undefined} />
        {ledge > 0 ? <>
          <div style={{position: 'absolute', left: g.prem[1].x - 6, top: g.prem[1].y + s * 1.3, width: 8 * cw * ledge + 12, height: 6, borderRadius: 3, background: C.slate}} />
          <div style={{position: 'absolute', left: g.prem[1].x + 3 * cw - 6, top: g.prem[1].y - 4, width: 5 * cw + 12, height: s * 1.3 + 8, borderRadius: 8, border: `2.5px solid ${rgba(C.slate, ledge)}`, background: rgba(C.slate, 0.12 * ledge)}} />
        </> : null}
      </div>
      <div style={{position: 'absolute', left: g.line.x1, top: g.line.y, width: (g.line.x2 - g.line.x1) * lineP, height: 3, background: C.paper}} />
      <Tx x={g.concl.x} y={g.concl.y} t={cc} s={s} c={C.paper} o={fade('11.6s')} />
      <Svg>
        <Wire x1={g.prem[1].x + 3.5 * cw} y1={g.prem[1].y + 8} x2={g.prem[1].x + 11.5 * cw} y2={g.prem[1].y + 8} h={50} p={S.on('19.36s') ? S.ease('19.36s', 14) : 0} />
        {dialOn > 0 ? <path d={`M${dialX + 34},${dialY} C${dialX + 200},${dialY + 20} ${g.concl.x + 16.5 * cw + 200},${g.concl.y + 120} ${g.concl.x + 16.5 * cw},${g.concl.y + s * 1.25}`} fill="none" stroke={rgba(C.rose, 0.8 * dialOn)} strokeWidth={2.5} strokeDasharray="6 6" /> : null}
      </Svg>
      {/* premiss 1 pinned at ∗ */}
      <Dial x={g.prem[0].x + 8.5 * cw} y={g.prem[0].y - 46} r={22} v={0} o={fade('6.84s') * 0.9} grey={seal} />
      {seal > 0 ? <div style={{position: 'absolute', left: g.prem[0].x + 8.5 * cw - 34, top: g.prem[0].y + s * 0.65 - 34, width: 68, height: 68, borderRadius: '50%', border: `4px solid ${C.rose}`, background: rgba(C.rose, 0.18), opacity: seal, transform: `scale(${1.6 - 0.6 * seal})`, boxShadow: `0 0 18px ${rgba(C.rose, 0.6)}`}} /> : null}
      <Cap x={X} y={Y + 360} at="21.6s" s={34} c={C.rose} wt={700}>premiss 1 pinned at ∗:</Cap>
      <Cap x={X + 400} y={Y + 360} at="24.56s" s={34} c={C.text}>x is always a value</Cap>
      {/* the dial on premiss 2 drives both s positions */}
      <Dial x={dialX} y={dialY} r={30} v={dv} o={dialOn} />
      {S.on('28.72s') ? <>
        <Tx x={X + 500} y={Y + 450} t="{c|Πn : nat.} {v|nat} : {r|∗}" s={40} o={S.lin('28.72s', 10)} />
        <Cap x={X + 500 + 18.5 * CW * 40} y={Y + 456} at="28.72s" s={32} c={C.dim}>a function type</Cap>
      </> : null}
      {S.on('33.44s') ? <>
        <Tx x={X + 500} y={Y + 530} t="{c|Πn : nat.} {r|∗} : {r|□}" s={40} o={S.lin('33.44s', 10)} />
        <Cap x={X + 500 + 18.5 * CW * 40} y={Y + 536} at="33.44s" s={32} c={C.dim}>the kind of a family</Cap>
      </> : null}
    </>
  );
};

// ---------------------------------------------------------------- F15: (appl): the argument goes into the type
const KEYC = ['#ffbf5e', '#ff8f70', '#6aa9ff', '#b39dff', '#ff86b4'];
export const F15: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const X = 120, Y = 250, W = 1240, s = 44, cw = CW * s;
  const p1 = 'Γ ⊢ M : {c|Π}x : A. B', p2 = 'Γ ⊢ N : A';
  const cc = S.on('11.72s') ? 'Γ ⊢ M N : {c|B[x := N]}' : 'Γ ⊢ M N : B[x := N]';
  const g = ruleGeo(X, Y, W, [{t: p1}, {t: p2}], {t: cc}, s, 130);
  const i1 = 'zeros : {c|Πn : nat.} {v|V n}', i2 = '3 : {v|nat}';
  const I1X = g.prem[0].x, I1Y = 600, I2X = g.prem[1].x + 4 * cw, I2Y = 600;
  const pairs: [K2, K2, string][] = [
    [[0, 4, 1], [1, 0, 5], '16.08s'], [[0, 9, 1], [1, 9, 1], '16.08s'], [[0, 13, 1], [1, 13, 3], '16.08s'], [[0, 16, 1], [1, 18, 3], '16.08s'], [[2, 4, 1], [3, 0, 1], '17.44s'],
  ];
  const base: [number, number][] = [[g.prem[0].x, g.prem[0].y], [I1X, I1Y], [g.prem[1].x, g.prem[1].y], [I2X, I2Y]];
  const und = (w: K2, c: string, p: number, k: number) => <div key={k} style={{position: 'absolute', left: base[w[0]][0] + w[1] * cw, top: base[w[0]][1] + s * 1.28, width: w[2] * cw * p, height: 6, borderRadius: 3, background: c}} />;
  const keyNames = [['M', 'zeros'], ['x', 'n'], ['A', 'nat'], ['B', 'V n'], ['N', '3']];
  const CY = 790, CX = 520;
  const flow = S.on('20.56s') ? S.ease('20.56s', 30) : 0;
  return (
    <>
      <H color={C.amber}>(appl): the argument goes into the type</H>
      <Card x={X} y={Y} w={W} h={260} name="(appl)" c={C.amber} o={fade(0)} />
      <Tx x={g.prem[0].x} y={g.prem[0].y} t={p1} s={s} c={C.paper} o={fade('2.16s')} />
      <Tx x={g.prem[1].x} y={g.prem[1].y} t={p2} s={s} c={C.paper} o={fade('6s')} />
      <div style={{position: 'absolute', left: g.line.x1, top: g.line.y, width: (g.line.x2 - g.line.x1) * (S.on('8s') ? S.ease('8s', 12) : 0), height: 3, background: C.paper}} />
      <Tx x={g.concl.x} y={g.concl.y} t={cc} s={s} c={C.paper} o={fade('8s')} />
      <Cap x={X} y={Y + 280} at="13.12s" s={30} c={C.dim}>the argument goes into the output type</Cap>
      {/* instance */}
      <Tx x={I1X} y={I1Y} t={i1} s={s} c={C.paper} o={fade('inst')} />
      <Tx x={I2X} y={I2Y} t={i2} s={s} c={C.paper} o={fade('inst')} />
      {pairs.map(([a, b, k], i) => {
        const d = k === '16.08s' ? i * 6 : 0;
        if (!S.on(k, d)) return null;
        const p = S.ease(k, 8, d);
        return <React.Fragment key={i}>{und(a, KEYC[i], p, 0)}{und(b, KEYC[i], p, 1)}</React.Fragment>;
      })}
      {/* the key */}
      {S.on('16.08s') ? <Pan x={1420} y={250} w={400} h={360} c={C.line} o={S.lin('16.08s', 10)} /> : null}
      {keyNames.map(([a, b], i) => {
        const k = i === 4 ? '17.44s' : '16.08s', d = i === 4 ? 0 : i * 6;
        if (!S.on(k, d)) return null;
        return (
          <div key={i} style={{position: 'absolute', left: 1450, top: 270 + i * 66, opacity: S.lin(k, 8, d), display: 'flex', alignItems: 'center', gap: 18}}>
            <div style={{width: 34, height: 10, borderRadius: 5, background: KEYC[i]}} />
            <div style={{width: 300, height: 50, position: 'relative'}}><Tx x={0} y={0} t={`${a}  ↔  ${b}`} s={36} c={C.paper} /></div>
          </div>
        );
      })}
      {/* the conclusion of the instance */}
      {S.on('18.88s') ? <>
        <Tx x={CX} y={CY} t="zeros 3 : {v|V}" s={s} c={C.paper} o={S.lin('18.88s', 10)} />
        <div style={{position: 'absolute', left: CX + 12 * cw - 6, top: CY - 6, width: cw + 12, height: s * 1.3 + 12, borderRadius: 8, border: `3px ${S.on('22.24s') ? 'solid' : 'dashed'} ${C.amber}`, opacity: S.lin('18.88s', 10) * (S.on('22.24s') ? 1 - S.lin('22.24s', 10) : 1)}} />
        {S.on('22.24s') ? <Tx x={CX + 12 * cw} y={CY} t="3" s={s} c={C.lilac} o={S.lin('22.24s', 8)} /> : null}
      </> : null}
      <Svg>
        <Wire x1={I2X + 0.5 * cw} y1={I2Y + s * 1.4} x2={CX + 12.5 * cw} y2={CY - 4} h={-20} p={S.on('20.56s') ? Math.min(1, flow * 2) : 0} tok="3" tp={flow > 0.3 && !S.on('22.24s') ? (flow - 0.3) / 0.7 : 0} ts={30} />
      </Svg>
    </>
  );
};
type K2 = [number, number, number];

// ---------------------------------------------------------------- F16: (abst), and the Rule Wall
export const F16: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const X = 160, Y = 250, W = 1240, s = 40, cw = CW * s;
  const p1 = 'Γ, x : A ⊢ M : B', p2 = 'Γ ⊢ {c|Π}x : A. B : s', cc = 'Γ ⊢ {b|λx : A.} M : {c|Π}x : A. B';
  const g = ruleGeo(X, Y, W, [{t: p1}, {t: p2}], {t: cc}, s, 160);
  const ok = S.on('12.48s') ? S.ease('12.48s', 14) : 0;
  const wall = S.on('wall') ? S.ease('wall', 16) : 0;
  const ph1 = 1 - wall;
  const cx0 = g.concl.x - 24, cx1 = g.concl.x + tw(cc, s) + 24, ry = g.concl.y;
  const gateX = (cx0 + cx1) / 2 - 50;
  return (
    <>
      <H color={C.blue}>(abst), and the Rule Wall</H>
      {ph1 > 0 ? <div style={{position: 'absolute', inset: 0, opacity: ph1}}>
        <Card x={X} y={Y} w={W} h={300} name="(abst)" c={C.blue} />
        <Tx x={g.prem[0].x} y={g.prem[0].y} t={p1} s={s} c={C.paper} o={fade('3.04s')} />
        <Tx x={g.prem[1].x} y={g.prem[1].y} t={p2} s={s} c={C.paper} o={fade('11.28s')} glow={ok > 0 ? rgba(C.green, 0.8 * ok) : undefined} />
        <div style={{position: 'absolute', left: g.line.x1, top: g.line.y, width: (g.line.x2 - g.line.x1) * (S.on('6.8s') ? S.ease('6.8s', 12) : 0), height: 3, background: C.paper}} />
        <Tx x={g.concl.x} y={g.concl.y} t={cc} s={s} c={C.paper} o={fade('6.8s') * (0.45 + 0.55 * ok)} />
        {/* the bar of the court: a low railing with a gate */}
        {S.on('6.8s') ? (
          <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('6.8s', 12)}}>
            <div style={{position: 'absolute', left: cx0, top: ry + s * 1.3 + 2, width: gateX - cx0, height: 6, borderRadius: 3, background: rgba(C.parch, 0.85)}} />
            <div style={{position: 'absolute', left: gateX + 100, top: ry + s * 1.3 + 2, width: cx1 - gateX - 100, height: 6, borderRadius: 3, background: rgba(C.parch, 0.85)}} />
            {[cx0, gateX, gateX + 100, cx1].map((x, i) => <div key={i} style={{position: 'absolute', left: x - 4, top: ry + s * 1.3 - 26, width: 8, height: 40, borderRadius: 3, background: C.parch}} />)}
            <div style={{position: 'absolute', left: gateX + 4, top: ry + s * 1.3 + 2, width: 92, height: 6, background: C.amber, borderRadius: 3, transformOrigin: 'left center', transform: `perspective(400px) rotateY(${-78 * ok}deg)`}} />
          </div>
        ) : null}
        <Cap x={g.prem[1].x} y={g.prem[1].y - 50} at="11.28s" s={26} c={C.amber}>provided the Π-type is well formed</Cap>
        <Cap x={cx1 + 20} y={ry + 6} at="12.48s" s={28} c={C.green} wt={700}>admitted</Cap>
        {/* instance */}
        <Tx x={X + 40} y={640} t="{b|λn : nat.} zeros n" s={44} c={C.paper} o={fade('14.64s')} />
        <Tx x={X + 40 + 17 * CW * 44} y={640} t=" : {c|Πn : nat.} {v|V n}" s={44} o={fade('17.52s')} />
        <Svg>
          <Wire x1={X + 40 + 22.5 * CW * 44} y1={646} x2={X + 40 + 32.5 * CW * 44} y2={646} h={50} p={S.on('17.52s') ? S.ease('17.52s', 14, 8) : 0} />
        </Svg>
        <Illus x={X + 40} y={730} t="for example" at="14.64s" />
      </div> : null}
      {/* the Rule Wall */}
      <RuleWall x={100} y={270} o={wall} badge={S.on('23.52s') ? 0.35 + 0.65 * S.ease('23.52s', 12) : 0.35} glow={S.on('27.76s') ? lerp(1, 0.55, S.ease('29.6s', 16)) * S.lin('27.76s', 10) : 0} />
      {S.on('22.16s') ? <div style={{position: 'absolute', left: 100, top: 790, opacity: S.lin('22.16s', 10), ...txt(60, 800, C.text)}}>7 <span style={{fontSize: 36, color: C.dim}}>rules</span></div> : null}
      {S.on('23.52s') ? <div style={{position: 'absolute', left: 340, top: 790, opacity: S.lin('23.52s', 10), ...txt(60, 800, C.coral)}}>3 <span style={{fontSize: 36, color: C.dim}}>changed</span></div> : null}
      <Cap x={760} y={806} at="27.76s" s={38} c={C.coral} wt={700}>the output may depend on the input</Cap>
    </>
  );
};
