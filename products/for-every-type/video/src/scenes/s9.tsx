// Scenes for section 9: Data out of nothing
import React from 'react';
import {linearProgressiveBlur} from '@remotion/effects/linear-progressive-blur';
import {C, H, rgba, useS} from '../kit';
import {Illus, Fx} from '../fx';
import {Term, Plate, TCard, Tag, Shelf, Cap, L, Mark, tw, chx, ix, lerp, txt, clamp01} from '../motifs';

// ---------------------------------------------------------------- F25: numbers as a type
const Block: React.FC<{x: number; y: number; w?: number; label: string; base?: boolean; o?: number; glow?: number}> = ({x, y, w = 240, label, base, o = 1, glow = 0}) => o > 0 ? (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 52, opacity: o, borderRadius: 10, background: base ? 'linear-gradient(180deg, #4a4f59, #353941)' : rgba(C.teal, 0.12), border: `2.5px solid ${base ? C.paper : C.teal}`, boxShadow: glow ? `0 0 ${20 * glow}px ${C.teal}` : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(28, 700, base ? C.paper : C.teal, true)}}>{label}</div>
) : null;

export const F25: React.FC = () => {
  const S = useS();
  const N = 'Nat ≡ Πα : ∗. (α → α) → α → α';
  const ns = 50, nx = 960 - tw(N, ns) / 2, ny = 250;
  const lab = (k: string) => (S.on(k) ? S.ease(k, 10) : 0);
  const iStep = ix(N, '('), iStart = ix(N, 'α', 3), iAns = ix(N, 'α', 4);
  const run = S.on('run') ? S.ease('run', 18) : 0;
  const none = S.on('none') ? S.ease('none', 14) : 0;
  const cols = [
    {name: 'Zero', k: '11.9s', n: 0, t: 'λα : ∗. λf : α → α. λx : α. x'},
    {name: 'One', k: '17.0s', n: 1, t: 'λα : ∗. λf : α → α. λx : α. fx'},
    {name: 'Two', k: '19.2s', n: 2, t: 'λα : ∗. λf : α → α. λx : α. f(fx)'},
  ];
  const fill = [{k: '22.2s', t: 'nat'}, {k: '22.8s', t: 'suc'}, {k: '24.1s', t: 'zero'}];
  const conc = S.on('24.1s');
  const baseY = 760;
  const bright = S.on('30.0s') ? S.lin('30.0s', 10) : 0;
  return (
    <>
      <H color={C.teal}>Numbers as a type</H>
      {S.on('3.2s') ? (
        <>
          <Plate x={nx - 30} y={ny - 20} w={tw(N, ns) + 60} h={ns * 1.3 + 40} c={C.teal} glow={bright} o={S.lin('3.2s', 10)} />
          <Term x={nx} y={ny} t={N} s={ns} mask={i => clamp01((S.f - S.at('3.2s') - i * 0.8) / 3)} />
        </>
      ) : null}
      {[{a: iStep, b: iStep + 7, t: 'step', k: '5.9s'}, {a: iStart, b: iStart + 1, t: 'start', k: '7.0s'}, {a: iAns, b: iAns + 1, t: 'answer', k: '8.2s'}].map(l => lab(l.k) > 0 ? (
        <L key={l.t} x={(chx(nx, ns, l.a) + chx(nx, ns, l.b - 1)) / 2 - 60} w={120} center y={ny + ns * 1.3 + 26} s={26} c={C.dim} o={lab(l.k) * (1 - none * 0)}>{l.t}</L>
      ) : null)}
      {/* numerals as stacks of step blocks */}
      {cols.map((c, j) => {
        if (!S.on(c.k)) return null;
        const p = S.ease(c.k, 14);
        const isTwo = j === 2;
        const fade = isTwo ? 1 : 1 - run;
        const X = isTwo ? lerp(180 + j * 560, 420, run) : 180 + j * 560;
        return (
          <div key={c.name} style={{position: 'absolute', left: 0, top: 0, opacity: p * fade}}>
            <Block x={X} y={baseY} label={isTwo && conc ? 'zero' : 'start'} base />
            {Array.from({length: c.n}, (_, k) => <Block key={k} x={X} y={baseY - 60 * (k + 1)} label={isTwo && S.on('22.8s') ? 'suc' : 'f'} glow={isTwo && S.on('25.8s') ? Math.sin(Math.PI * S.lin('25.8s', 20, k * 6)) : 0} />)}
            <L x={X} y={baseY - 60 * (c.n + 1) - 6} s={36} c={C.text} wt={800}>{c.name}</L>
            {!(isTwo && run > 0) ? <Term x={X - 20} y={baseY + 70} t={c.t} s={22} /> : null}
          </div>
        );
      })}
      {/* Two's three input places, filled */}
      {run > 0 && none < 1 ? (
        <div style={{opacity: run * (1 - none)}}>
          {['type', 'step', 'start'].map((t, i) => {
            const f = S.on(fill[i].k) ? S.ease(fill[i].k, 12) : 0;
            return (
              <div key={t} style={{position: 'absolute', left: 820 + i * 210, top: 560, width: 180, height: 120}}>
                <div style={{position: 'absolute', left: 0, top: 40, width: 180, height: 70, borderRadius: 12, border: `2.5px dashed ${i === 0 ? C.teal : C.paper}`, background: rgba(i === 0 ? C.teal : C.paper, 0.06)}} />
                <L x={0} y={0} w={180} center s={26} c={C.dim}>{t}</L>
                {f > 0 ? <TCard x={90} y={lerp(-40, 75, f)} t={fill[i].t} s={30} o={f} c={i === 0 ? C.violet : C.paper} /> : null}
              </div>
            );
          })}
          {S.on('25.8s') ? <Term x={820} y={760} t="Two nat suc zero ↠β suc(suc zero)" s={36} o={S.lin('25.8s', 12)} /> : null}
        </div>
      ) : null}
      {/* what the language has */}
      {none > 0 ? (
        <div style={{position: 'absolute', left: 1100, top: 470, width: 700, opacity: none}}>
          <Plate x={0} y={0} w={700} h={280} c={C.line} />
          <L x={30} y={20} s={26} c={C.dim} wt={700}>THE LANGUAGE HAS</L>
          <div style={{position: 'absolute', left: 30, top: 70, display: 'flex', gap: 14, flexWrap: 'wrap', width: 640}}>
            {['variables', 'λ', 'Π', '∗', 'application'].map(t => <div key={t} style={{position: 'relative', height: 40, minWidth: 40, padding: '0 16px', borderRadius: 10, border: `2px solid ${C.line}`, background: C.panel2, display: 'flex', alignItems: 'center', ...txt(28, 600, C.text)}}>{t.length === 1 ? <Term x={27} y={2} t={t} s={28} spans={[{a: 0, b: 1, c: t === 'λ' ? C.blue : C.teal}]} /> : t}</div>)}
          </div>
          {S.on('27.0s') ? <div style={{position: 'absolute', left: 30, top: 160, width: 300, height: 80, borderRadius: 12, border: `3px dashed ${rgba(C.dim, S.lin('27.0s', 10))}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(26, 600, C.dim)}}>numbers?</div> : null}
          <Cap x={360} y={180} at="27.5s" s={28} c={C.dim}>still empty</Cap>
        </div>
      ) : null}
      <Cap x={nx + tw(N, ns) + 50} y={ny + 18} at="30.0s" s={30} c={C.teal} wt={700}>the type is the data type</Cap>
      <Illus x={1620} y={150} at="nums" />
    </>
  );
};

// ---------------------------------------------------------------- F26: successor and addition
export const F26: React.FC = () => {
  const S = useS();
  const SUC = 'Suc ≡ λn : Nat. λβ : ∗. λf : β → β. λx : β. f(n β f x)';
  const ss = 38, sx = 960 - tw(SUC, ss) / 2, sy = 250;
  const iN = ix(SUC, 'n β f x'), iF = ix(SUC, 'f(n');
  const box = S.on('2.9s') ? S.ease('2.9s', 10) : 0;
  const wrap = S.on('5.0s') ? Math.sin(Math.PI * S.lin('5.0s', 24)) : 0;
  const one = S.on('7.0s') ? S.ease('7.0s', 12) : 0;
  const R = 'λβ : ∗. λf : β → β. λx : β. f(fx)';
  const ADD = 'Add ≡ λm, n : Nat. λα : ∗. λf : α → α. λx : α. m α f (n α f x)';
  const as = 32, ax = 960 - tw(ADD, as) / 2, ay = 500;
  const b1 = S.on('11.9s') ? S.ease('11.9s', 12) : 0, b2 = S.on('13.6s') ? S.ease('13.6s', 12) : 0;
  const drop = S.on('three') ? S.ease('three', 12) : 0;
  const open = S.on('16.5s') ? S.ease('16.5s', 10) : 0;
  const BX = 560, BW = 420;
  return (
    <>
      <H color={C.teal}>Successor and addition</H>
      <Term x={sx} y={sy} t={SUC} s={ss} o={S.lin(0, 12)} spans={[{a: iF, b: iF + 2, glow: wrap}, {a: [...SUC].length - 1, b: [...SUC].length, glow: wrap}]} />
      {box > 0 ? <div style={{position: 'absolute', left: chx(sx, ss, iN) - ss * 0.4, top: sy - 6, width: tw('n β f x', ss) + ss * 0.2, height: ss * 1.3 + 12, borderRadius: 10, border: `3px solid ${C.amber}`, opacity: box * (1 - one)}} /> : null}
      <Cap x={chx(sx, ss, iN) - 30} y={sy - 44} at="2.9s" out="add" s={26} c={C.amber}>run n</Cap>
      {one > 0 ? (
        <>
          <div style={{position: 'absolute', left: chx(sx, ss, iN) - 20, top: lerp(sy - 120, sy + 64, one), opacity: one * (1 - S.lin('8.2s', 10)), padding: '4px 14px', borderRadius: 10, background: rgba(C.teal, 0.15), border: `2.5px solid ${C.teal}`, ...txt(26, 700, C.teal)}}>One</div>
          <Term x={sx} y={sy + 120} t={R} s={36} o={S.on('8.2s') ? S.lin('8.2s', 12) : 0} />
          <Term x={sx + tw(R, 36) + 30} y={sy + 120} t="=β" s={36} o={S.on('8.2s') ? S.lin('8.2s', 12) : 0} />
          <L x={sx + tw(R + '=β', 36) + 70} y={sy + 116} s={36} c={C.teal} wt={800} o={S.on('8.2s') ? S.lin('8.2s', 12) : 0}>Two</L>
        </>
      ) : null}
      {S.on('add') ? <Term x={ax} y={ay} t={ADD} s={as} o={S.lin('add', 12)} /> : null}
      {/* run boxes: n from the start, m on top of its result */}
      {b1 > 0 ? (
        <>
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={10} height={10}>
            <line x1={BX - 140} y1={890} x2={BX - 12} y2={890} stroke={C.paper} strokeWidth={4} opacity={b1} />
            <polygon points={`${BX - 4},890 ${BX - 20},882 ${BX - 20},898`} fill={C.paper} opacity={b1} />
          </svg>
          <L x={BX - 180} y={868} s={34} c={C.paper} mono wt={700} o={b1}>x</L>
          <div style={{position: 'absolute', left: BX, top: 850 + (1 - b1) * 30, width: BW, height: 84, opacity: b1 * (1 - open), borderRadius: 14, border: `3px solid ${C.amber}`, background: rgba(C.amber, 0.08), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(30, 700, C.amber)}}>{open > 0.5 ? '' : drop > 0 ? 'Two: f(f ·)' : 'run n'}</div>
        </>
      ) : null}
      {b2 > 0 ? <div style={{position: 'absolute', left: BX, top: 750 - (1 - b2) * 30, width: BW, height: 84, opacity: b2 * (1 - open), borderRadius: 14, border: `3px solid ${C.amber}`, background: rgba(C.amber, 0.08), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(30, 700, C.amber)}}>{open > 0.5 ? '' : drop > 0 ? 'One: f(·)' : 'run m'}</div> : null}
      {b2 > 0 ? <Cap x={BX + BW + 30} y={780} at="13.6s" out="three" s={26} c={C.dim}>starts from n's result</Cap> : null}
      {open > 0 ? (
        <>
          <Term x={BX + 30} y={790} t="f(f(fx))" s={64} o={open} spans={[{a: 0, b: 1, glow: 1 - open}, {a: 2, b: 3, glow: 1 - open}, {a: 4, b: 5, glow: 1 - open}]} />
          {[0, 2, 4].map((i, k) => <L key={k} x={chx(BX + 30, 64, i) - 10} y={880} s={30} c={C.teal} wt={800} o={S.lin('16.5s', 6, k * 3)}>{k + 1}</L>)}
          <Cap x={BX + BW + 30} y={810} at="16.5s" s={30} c={C.teal}>three steps</Cap>
        </>
      ) : null}
      <Illus x={1620} y={150} at="2.9s" />
    </>
  );
};

// ---------------------------------------------------------------- F27: booleans as a type
const Diverter: React.FC<{cx: number; cy: number; ang: number; scale?: number; o?: number; pour?: number; side?: number; c?: string}> = ({cx, cy, ang, scale = 1, o = 1, pour = 0, side = -1, c = C.violet}) => {
  const L0 = 110 * scale, sp = 170 * scale, dy = 170 * scale;
  const tx = cx + side * sp, ty = cy + dy;
  return (
    <g opacity={o}>
      <polygon points={`${cx - 50 * scale},${cy - 90 * scale} ${cx + 50 * scale},${cy - 90 * scale} ${cx + 16 * scale},${cy - 40 * scale} ${cx - 16 * scale},${cy - 40 * scale}`} fill={rgba(C.teal, 0.15)} stroke={C.teal} strokeWidth={3} />
      <line x1={cx} y1={cy - 30 * scale} x2={cx + Math.sin(ang * Math.PI / 180) * L0} y2={cy - 30 * scale + Math.cos(ang * Math.PI / 180) * L0} stroke={C.amber} strokeWidth={8 * scale} strokeLinecap="round" />
      <circle cx={cx} cy={cy - 30 * scale} r={10 * scale} fill={C.amber} />
      {pour > 0 ? <path d={`M${cx},${cy - 40 * scale} L${cx},${cy} Q${cx + side * sp * 0.4},${cy + dy * 0.3} ${tx},${ty - 10}`} fill="none" stroke={c} strokeWidth={10 * scale} strokeLinecap="round" strokeDasharray={`${400 * scale} ${400 * scale}`} strokeDashoffset={400 * scale * (1 - pour)} opacity={0.85} /> : null}
    </g>
  );
};
const Cav: React.FC<{x: number; y: number; w?: number; t?: string; o?: number; glow?: number}> = ({x, y, w = 160, t, o = 1, glow = 0}) => o > 0 ? (
  <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, height: 90, opacity: o, borderRadius: '0 0 18px 18px', background: '#0f1115', border: `3px solid #4a505c`, borderTop: 'none', boxShadow: glow ? `0 0 ${24 * glow}px ${rgba(C.violet, 0.7)}` : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{t ? <Term x={w / 2 - 12} y={18} t={t} s={40} style={{position: 'absolute'}} /> : null}</div>
) : null;

export const F27: React.FC = () => {
  const S = useS();
  const B = 'Bool ≡ Πα : ∗. α → α → α';
  const cx = 560, cy = 460;
  const opts = S.on('4.2s') ? S.ease('4.2s', 12) : 0;
  const flick = S.on('5.7s') ? Math.sin(Math.PI * 2 * S.lin('5.7s', 18)) * 20 : 0;
  // the outer diverter's angle: + points to the left cavity
  let ang = flick;
  let side = -1;
  let pour = 0;
  if (S.on('6.9s')) { ang = 35 * S.ease('6.9s', 10); side = -1; pour = S.ease('6.9s', 16, 6) * (1 - (S.on('8.6s') ? 1 : 0)); }
  if (S.on('8.6s')) { ang = lerp(35, -35, S.ease('8.6s', 10)); side = 1; pour = S.ease('8.6s', 16, 6) * (1 - (S.on('neg') ? S.lin('neg', 8) : 0)); }
  const swap = S.on('10.8s') ? S.ease('10.8s', 18) : 0;
  const and = S.on('and') ? S.ease('and', 14) : 0;
  if (S.on('neg')) { ang = lerp(-35, 0, S.ease('neg', 10)); }
  let innerAng = 0;
  let pIn = 0;
  if (S.on('13.9s')) { ang = 35 * S.ease('13.9s', 10); side = -1; pour = S.ease('13.9s', 16, 4) * (1 - (S.on('15.9s') ? S.lin('15.9s', 6) : 0)); }
  if (S.on('15.1s')) { innerAng = 35 * S.ease('15.1s', 8); pIn = S.ease('15.1s', 12, 4) * (1 - (S.on('15.9s') ? S.lin('15.9s', 6) : 0)); }
  if (S.on('15.9s')) { ang = lerp(35, -35, S.ease('15.9s', 10)); side = 1; pour = S.ease('15.9s', 14, 6); innerAng = 35 * (1 - S.ease('15.9s', 8)); }
  const lists = S.on('lists') ? S.ease('lists', 12) : 0;
  const devO = 1 - 0.6 * lists;
  const lx = cx - 170, rx = cx + 170, cavY = cy + 160;
  const xLeft = lerp(lx, rx, swap), yRight = lerp(rx, lx, swap);
  const terms = [
    {t: 'True  ≡ λα : ∗. λx, y : α. x', k: '6.9s'},
    {t: 'False ≡ λα : ∗. λx, y : α. y', k: '8.6s'},
    {t: 'Neg ≡ λu : Bool. λα : ∗. λx, y : α. u α y x', k: '10.8s'},
    {t: 'And ≡ λu, v : Bool. λβ : ∗. λx, y : β. u β (v β x y) y', k: 'and'},
  ];
  return (
    <>
      <H color={C.teal}>Booleans as a type</H>
      <Term x={cx - tw(B, 44) / 2} y={250} t={B} s={44} o={S.lin(0, 12)} />
      <div style={{opacity: devO}}>
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={10} height={10}>
          <Diverter cx={cx} cy={cy} ang={ang} pour={pour} side={side} />
          {and > 0 ? <Diverter cx={lx} cy={cavY + 70} ang={innerAng} scale={0.55} o={and} pour={pIn} side={-1} /> : null}
        </svg>
        {and < 1 ? (
          <>
            <Cav x={lx} y={cavY} t={opts > 0 && swap < 0.5 ? 'x' : opts > 0 ? 'y' : undefined} o={1 - and} glow={side === -1 && pour > 0.8 && !S.on('neg') ? 1 : 0} />
            <Cav x={rx} y={cavY} t={opts > 0 && swap < 0.5 ? 'y' : opts > 0 ? 'x' : undefined} o={1} glow={side === 1 && pour > 0.8 && !S.on('neg') ? 1 : 0} />
          </>
        ) : (
          <>
            <Cav x={rx} y={cavY} t="y" glow={S.on('15.9s') && pour > 0.8 ? 1 : 0} />
            <Cav x={lx - 94} y={cavY + 140} w={110} t="x" glow={pIn > 0.8 ? 1 : 0} />
            <Cav x={lx + 94} y={cavY + 140} w={110} t="y" />
          </>
        )}
        {swap > 0 && swap < 1 ? <L x={cx - 120} y={cavY + 100} w={240} center s={26} c={C.amber}>swap</L> : null}
        {and > 0 ? <L x={cx - 26} y={cy - 150} s={30} c={C.amber} mono wt={700} o={and}>u</L> : null}
        {and > 0 ? <L x={lx - 60} y={cavY + 10} s={26} c={C.amber} mono wt={700} o={and}>v</L> : null}
        <Cap x={rx + 110} y={cavY + 20} at="15.9s" s={30} c={C.amber}>false</Cap>
        <Illus x={cx - 250} y={cavY + 260} at="4.2s" t="for example" />
      </div>
      {/* the terms */}
      {terms.map((t, i) => S.on(t.k) ? <Term key={i} x={980} y={300 + i * 100} t={t.t} s={26} o={S.lin(t.k, 10) * (1 - 0.6 * lists)} /> : null)}
      {/* lists and trees */}
      {['List', 'Tree'].map((t, i) => {
        const k = i === 0 ? '17.8s' : '18.6s';
        if (!S.on(k)) return null;
        const p = S.ease(k, 12);
        return (
          <div key={t} style={{position: 'absolute', left: 1000 + i * 380, top: 760 + (1 - p) * 30, width: 340, height: 170, opacity: p, borderRadius: 18, border: `3px dashed ${C.teal}`, background: rgba(C.teal, 0.05)}}>
            <L x={0} y={34} w={340} center s={44} c={C.text} wt={800}>{t}</L>
            <L x={0} y={100} w={340} center s={26} c={C.teal}>the same way</L>
          </div>
        );
      })}
    </>
  );
};

// ---------------------------------------------------------------- F28: more power, still safe
export const F28: React.FC = () => {
  const S = useS();
  const Y = 520;
  const chip = (x: number, t: string, o: number, c: string, w?: number, scale = 1) => o > 0 ? (
    <div key={t + x} style={{position: 'absolute', left: x, top: Y + (1 - scale) * 30, height: 64 * scale, width: w, padding: w ? undefined : `0 ${22 * scale}px`, borderRadius: 32 * scale, opacity: o, background: rgba(c, 0.16), border: `2.5px solid ${c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(28 * scale, 700, c), whiteSpace: 'nowrap'}}>{t}</div>
  ) : null;
  const wall = S.on('6.6s') ? S.ease('6.6s', 10) : 0;
  const lift = S.on('l2') ? S.ease('l2', 16) : 0;
  const far = S.on('15.8s') ? S.ease('15.8s', 20) : 0;
  const blurOn = S.on('15.8s') && !S.on('18.6s');
  const blurAmt = (S.on('15.8s') ? S.ease('15.8s', 16) : 0) * (1 - (S.on('17.7s') ? S.ease('17.7s', 26) : 0));
  const end = S.on('17.7s') ? S.ease('17.7s', 10) : 0;
  const readable = [{x: 140, t: 'addition', w: 200}, {x: 370, t: 'multiplication', w: 260}, {x: 800, t: 'exponentiation', w: 270}, {x: 1100, t: "Ackermann's function", w: 330}];
  // chips running into the distance
  const farChips = Array.from({length: 9}, (_, k) => {
    const sc = Math.pow(0.78, k + 1);
    let x = 1460;
    for (let j = 0; j < k; j++) x += 240 * Math.pow(0.78, j + 1) + 18 * Math.pow(0.78, j + 1);
    return {x, sc};
  });
  return (
    <>
      <H color={C.green}>More power, still safe</H>
      <L x={140} y={Y - 80} s={30} c={lift > 0.5 ? C.teal : C.blue} wt={800}>{lift > 0.5 ? 'λ2' : 'simple types'}</L>
      <Cap x={300} y={Y - 76} at="9.2s" s={28} c={C.dim}>every function second-order arithmetic can prove total</Cap>
      <Fx x={100} y={Y - 20} w={1800} h={140} effects={blurOn && blurAmt > 0.02 ? [linearProgressiveBlur({start: [0.72, 0.5], end: [1, 0.5], startBlur: 0, endBlur: 14 * blurAmt})] : []}>
        <div style={{position: 'absolute', left: -100, top: -(Y - 20), width: 1920, height: 1080}}>
          {chip(readable[0].x, readable[0].t, S.on('4.9s') ? S.lin('4.9s', 10) : 0, C.green, readable[0].w)}
          {chip(readable[1].x, readable[1].t, S.on('5.3s') ? S.lin('5.3s', 10) : 0, C.green, readable[1].w)}
          {chip(readable[2].x, readable[2].t, S.on('12.9s') ? S.lin('12.9s', 10) : 0, C.teal, readable[2].w)}
          {chip(readable[3].x, readable[3].t, S.on('14.2s') ? S.lin('14.2s', 10) : 0, C.teal, readable[3].w)}
          {farChips.map((c, k) => chip(c.x, '', far * clamp01(far * 9 - k), C.teal, 240 * c.sc, c.sc))}
        </div>
      </Fx>
      {/* the wall */}
      {wall > 0 ? <div style={{position: 'absolute', left: 680, top: Y - 40 - lift * 260, width: 22, height: 150, borderRadius: 6, opacity: wall * (1 - lift), background: 'repeating-linear-gradient(180deg, #6a7180 0 14px, #4a505c 14px 28px)'}} /> : null}
      <Cap x={140} y={Y + 90} at="6.6s" out="l2" s={28} c={C.dim}>and little else</Cap>
      <Cap x={1460} y={Y + 100} at="15.8s" s={30} c={C.teal} wt={700}>far beyond</Cap>
      {/* every computation ends */}
      {end > 0 ? readable.map((r, i) => <div key={i} style={{position: 'absolute', left: r.x + r.w - 4, top: Y + 4, width: 8, height: 56, borderRadius: 4, background: C.green, opacity: S.lin('17.7s', 8, i * 2)}} />) : null}
      <Cap x={140} y={Y + 160} at="18.9s" s={40} c={C.green} wt={800}>Strong Normalisation</Cap>
      <Cap x={140} y={Y + 220} at="18.9s" s={28} c={C.dim}>(Girard)</Cap>
      <Illus x={1620} y={150} at="15.8s" />
    </>
  );
};

// ---------------------------------------------------------------- F29: falsity
export const F29: React.FC = () => {
  const S = useS();
  const F = '⊥ ≡ Πα : ∗. α';
  const MX = 760, MY = 420, MW = 420, MH = 260;
  const mould = S.on('1.6s') ? S.ease('1.6s', 14) : 0;
  const shapes = S.on('6.0s') ? S.ease('6.0s', 14) : 0;
  const offers = [{t: 'λα : ∗. λx : α. x', k: '12.6s'}, {t: 'Two', k: '12.6s', d: 30}];
  const assume = S.on('19.5s') ? S.ease('19.5s', 16) : 0;
  const cast = S.on('22.2s') ? S.ease('22.2s', 18) : 0;
  const outs = [{t: 'x nat : nat', x: 260, y: 840}, {t: 'x bool : bool', x: 760, y: 900}, {t: 'x β : β', x: 1300, y: 840}];
  return (
    <>
      <H color={C.gold}>Falsity</H>
      {S.on('1.6s') ? <Term x={MX + MW / 2 - tw(F, 56) / 2} y={250} t={F} s={56} o={S.lin('1.6s', 12)} /> : null}
      {/* a mould whose cavity must take every type's shape */}
      <div style={{position: 'absolute', left: MX - 40, top: MY, width: MW + 80, height: MH + 40, opacity: mould, borderRadius: 24, background: 'linear-gradient(180deg, #30343c, #24272e)', border: '3px solid #4a505c'}}>
        <div style={{position: 'absolute', left: 40, top: 30, width: MW, height: MH - 20, borderRadius: 14, background: '#0d0f13', boxShadow: 'inset 0 6px 18px rgba(0,0,0,0.8)'}} />
        {shapes > 0 ? [
          {x: 60, y: 60, w: 120, h: 70, t: 'nat'}, {x: 150, y: 110, w: 150, h: 60, t: 'bool'}, {x: 90, y: 170, w: 300, h: 60, t: 'nat → bool'},
        ].map((sh, i) => (
          <div key={i} style={{position: 'absolute', left: sh.x + 40, top: sh.y, width: sh.w, height: sh.h, borderRadius: 10, border: `2.5px dashed ${C.violet}`, opacity: S.lin('6.0s', 10, i * 4) * (assume > 0.5 ? 0.3 : 1)}}>
            <L x={6} y={-30} s={22} c={C.violet} mono>{sh.t}</L>
          </div>
        )) : null}
        {assume > 0 ? <div style={{position: 'absolute', left: 60, top: 50, width: MW - 40, height: MH - 60, borderRadius: 12, background: rgba(C.gold, 0.22 * assume), border: `3px solid ${rgba(C.gold, assume)}`}} /> : null}
      </div>
      <Cap x={MX + MW + 70} y={MY + 40} at="6.0s" out="logic" s={28} c={C.violet} w={420}>no single shape fits them all</Cap>
      {/* as logic */}
      <Cap x={MX + MW + 70} y={MY - 130} at="7.4s" s={30} c={C.gold} w={500}>as logic: every proposition is true</Cap>
      {S.on('11.3s') ? <L x={MX + MW + 70} y={MY - 70} s={36} c={C.gold} wt={800} o={S.lin('11.3s', 10)}><span style={{fontFamily: 'inherit'}}>⊥</span>  falsity</L> : null}
      {/* closed terms offered, each sliding off */}
      {offers.map((o, i) => {
        if (!S.on(o.k, o.d || 0)) return null;
        const p = S.lin(o.k, 36, o.d || 0);
        const x = p < 0.5 ? lerp(140, MX + 40, p * 2) : MX + 40 - (p - 0.5) * 2 * 40;
        const y = p < 0.5 ? MY + 100 : MY + 100 + (p - 0.5) * 2 * 260;
        return <div key={i} style={{position: 'absolute', left: x - (i === 0 ? 300 : 80), top: y, opacity: p < 0.8 ? 1 : (1 - p) * 5, transform: `rotate(${p > 0.5 ? (p - 0.5) * 40 : 0}deg)`, padding: '6px 14px', borderRadius: 12, background: '#2b2f37', border: `2.5px solid ${C.paper}`}}><Term x={0} y={0} t={o.t} s={30} style={{position: 'relative'}} /></div>;
      })}
      <Cap x={100} y={MY + 40} at="12.6s" out="16.1s" s={24} c={C.dim}>FOR EXAMPLE</Cap>
      <Cap x={MX + MW + 70} y={MY + 120} at="16.1s" s={30} c={C.dim} w={420}>no closed term fills it</Cap>
      <Cap x={MX + MW + 70} y={MY + 170} at="17.9s" s={36} c={C.green} wt={800}>consistent</Cap>
      {/* assume one, and anything follows */}
      {assume > 0 ? (
        <>
          <Shelf x={100} y={300} w={300} h={90} o={assume} />
          <Tag x={lerp(120, 130, assume)} y={lerp(240, 316, assume)} t="x : ⊥" s={34} o={assume} c={C.gold} />
        </>
      ) : null}
      {cast > 0 ? (
        <>
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={10} height={10}>
            {outs.map((o, i) => <line key={i} x1={MX + MW / 2} y1={MY + MH + 30} x2={lerp(MX + MW / 2, o.x + 120, cast)} y2={lerp(MY + MH + 30, o.y - 6, cast)} stroke={C.gold} strokeWidth={4} strokeDasharray="8 8" />)}
          </svg>
          {outs.map((o, i) => <Term key={i} x={o.x} y={o.y} t={o.t} s={36} o={clamp01(cast * 2 - 1)} />)}
        </>
      ) : null}
      <Cap x={1300} y={940} at="24.8s" s={34} c={C.gold} wt={700}>from falsity, anything</Cap>
      <Illus x={1620} y={150} at="1.6s" />
    </>
  );
};
