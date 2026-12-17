// Scenes for section 12: Outro
import React from 'react';
import {C, H, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {Term, Plate, Slot, Rule, Grid, L, tw, lerp, txt} from '../motifs';
import {RULES, WX, WW} from './s5';

// ---------------------------------------------------------------- F35: for every type
export const F35: React.FC = () => {
  const S = useS();
  // the mould card returns
  const MX = 960, MY = 380, ms = 52;
  const full = 'λα : ∗. λx : α. x';
  const tx0 = MX - tw(full, ms) / 2;
  const mIn = S.on('2.8s') ? S.ease('2.8s', 16) : 0;
  const recap = S.on('recap') ? S.ease('recap', 18) : 0;
  const mOut = S.on('recap') ? S.lin('recap', 12) : 0;
  const fan = S.on('3.9s') ? S.ease('3.9s', 18) : 0;
  const casts = ['λx : nat. x', 'λx : bool. x', 'λx : nat → bool. x'];
  // the rule wall
  const rs = 24, Y1 = 300, Y2 = 490;
  const cells = S.on('cells') ? S.ease('cells', 18) : 0;
  const wallO = recap * (1 - cells);
  const pi = S.on('6.2s') ? S.ease('6.2s', 12) : 0;
  const lit2 = S.on('8.5s') ? S.ease('8.5s', 12) : 0;
  const litF = S.on('10.2s') ? S.ease('10.2s', 12) : 0;
  const goods = ['unique types', 'types preserved by computing', 'computations end'];
  const gW = [250, 440, 310];
  const gx0 = 960 - (gW.reduce((a, b) => a + b, 0) + 2 * 30) / 2;
  const data = [{t: 'Nat', ty: 'Πα : ∗. (α → α) → α → α'}, {t: 'Bool', ty: 'Πα : ∗. α → α → α'}];
  const dW = data.map(d => 130 + tw(d.ty, 24) + 40);
  const dx0 = 960 - (dW[0] + dW[1] + 40) / 2;
  // the grid
  const GX = 460, GY = 290, GW = 1000, GH = 600;
  const bright = S.on('20.2s') ? S.ease('20.2s', 14) : 0;
  const faint = S.on('23.2s') ? S.ease('23.2s', 16) : 0;
  const title = S.on('title') ? S.ease('title', 16) : 0;
  const lab = (t: string) => <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 24px', opacity: faint, ...txt(28, 700, rgba(C.violet, 0.85))}}>{t}</div>;
  const lab2 = (t: string, c: string) => <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(32, 800, c)}}>{t}</div>;
  return (
    <>
      <H color={C.teal}>For every type</H>
      {/* the polymorphic identity, and its castings */}
      {mIn > 0 && mOut < 1 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: mIn * (1 - mOut)}}>
          <Plate x={tx0 - 40} y={MY - 30} w={tw(full, ms) + 80} h={ms * 1.3 + 60} c={C.teal} glow={0.3} />
          <Slot x={MX} y={MY - 30} R={30} glow={fan > 0 && fan < 1 ? Math.sin(Math.PI * fan) : 0} />
          <Term x={tx0} y={MY} t={full} s={ms} />
          {fan > 0 ? casts.map((c, i) => {
            const w = tw(c, 32) + 44;
            const cx = lerp(MX, 400 + i * 560, fan);
            return (
              <div key={c} style={{position: 'absolute', left: cx - w / 2, top: lerp(MY + 40, 620, fan), width: w, height: 70, opacity: Math.min(1, fan * 3), borderRadius: 14, background: 'linear-gradient(180deg, #3a3f49, #2b2f37)', border: `2.5px solid ${C.teal}`, boxSizing: 'border-box'}}>
                <Term x={20} y={12} t={c} s={32} />
              </div>
            );
          }) : null}
          <Illus x={1620} y={150} />
        </div>
      ) : null}
      {/* the rule wall */}
      {wallO > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: wallO, transform: `translateY(${(1 - recap) * 60}px)`}}>
          {pi > 0 ? <div style={{position: 'absolute', left: 930, top: 212, width: 60, height: 60, borderRadius: 14, background: rgba(C.teal, 0.25), border: `2.5px solid ${C.teal}`, boxShadow: `0 0 ${24 * pi}px ${C.teal}`, opacity: pi, transform: `scale(${0.6 + 0.4 * pi})`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(38, 700, C.teal, true)}}>Π</div> : null}
          {[RULES.var, RULES.appl, RULES.abst].map((r, i) => <Rule key={r.name} x={WX[i]} y={Y1} w={WW} {...r} s={rs} o={0.45} />)}
          <Rule x={WX[0]} y={Y2} w={WW} {...RULES.form} s={rs} o={0.45 + 0.55 * litF} glow={litF * 0.6} />
          <Rule x={WX[1]} y={Y2} w={WW} {...RULES.appl2} s={rs} o={0.45 + 0.55 * lit2} glow={lit2 * 0.6} />
          <Rule x={WX[2]} y={Y2} w={WW} {...RULES.abst2} s={rs} o={0.45 + 0.55 * lit2} glow={lit2 * 0.6} />
          {goods.map((g, i) => {
            if (!S.on('12.7s', i * 4)) return null;
            const x = gx0 + gW.slice(0, i).reduce((a, b) => a + b, 0) + i * 30;
            return <div key={g} style={{position: 'absolute', left: x, top: 700, width: gW[i], height: 56, opacity: S.lin('12.7s', 10, i * 4), borderRadius: 28, background: rgba(C.green, 0.16), border: `2.5px solid ${C.green}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(26, 700, C.green)}}>{g}</div>;
          })}
          {data.map((d, i) => {
            if (!S.on('15.5s', i * 4)) return null;
            const x = dx0 + (i ? dW[0] + 40 : 0);
            return (
              <div key={d.t} style={{position: 'absolute', left: x, top: 790 + (1 - S.ease('15.5s', 14, i * 4)) * 20, width: dW[i], height: 76, opacity: S.lin('15.5s', 10, i * 4), borderRadius: 14, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2.5px solid ${C.teal}`, boxSizing: 'border-box'}}>
                <div style={{position: 'absolute', left: 22, top: 16, ...txt(34, 800, C.text)}}>{d.t}</div>
                <Term x={130} y={22} t={d.ty} s={24} />
              </div>
            );
          })}
        </div>
      ) : null}
      {/* the Dependency Grid */}
      {cells > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: cells * (1 - 0.75 * title), transform: `scale(${lerp(0.9, 1, cells)})`, transformOrigin: '960px 590px'}}>
          <Grid x={GX} y={GY} w={GW} h={GH} s={28}
            cells={[{c: C.blue, p: 0.55 + 0.45 * bright, t: lab2('simple types', C.blue)}, {c: C.teal, p: 0.55 + 0.45 * bright, t: lab2('λ2', C.teal)}, {glow: faint * 0.6, t: faint > 0 ? lab('types depending on terms') : undefined}, {glow: faint * 0.6, t: faint > 0 ? lab('types depending on types') : undefined}]} />
        </div>
      ) : null}
      {/* the title card */}
      {title > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: title, transform: `translateY(${(1 - title) * 24}px)`}}>
          <Plate x={360} y={380} w={1200} h={300} c={C.teal} glow={0.5} />
          <L x={360} y={420} w={1200} center s={84} c={C.text} wt={800}>For Every Type</L>
          <L x={460} y={548} w={1000} center s={32} c={C.dim} wt={600}>The second-order typed lambda calculus: functions that take types as inputs</L>
        </div>
      ) : null}
    </>
  );
};
