// Chapter 5, patterns: 8-1 (the comet on its tether), 8-2 (pause: two signals, one flag), 9-1 (the alignment).
import React from 'react';
import {lightLeak} from '@remotion/effects/light-leak';
import {C, FONT, MONO, rgba, useS, In, T, Svg, Ring as Countdown} from '../kit';
import {Fx} from '../fx';
import {Src, Title, Cap} from '../pat';
import {Defs, Base, Ring, Planet, Comet, Flag, notchAngle, orb, Lbl, SPORADIC, SPORADIC_OWN, P_BODY, EPOCH, TASK1, clamp01, mix, bell, smooth} from '../orrery';

/** A comet's long pass across an orrery: from its parking spot out round the back and home again. u 0..1. */
const passPos = (cx: number, cy: number, park: [number, number], u: number): {x: number; y: number; dir: number} => {
  const R = 330, a0 = Math.atan2((park[1] - cy) / 0.36, park[0] - cx);
  const a = a0 - smooth(u) * 2 * Math.PI;
  const rr = mix(Math.hypot(park[0] - cx, (park[1] - cy) / 0.36), R, bell(u));
  const x = cx + rr * Math.cos(a), y = cy + rr * 0.36 * Math.sin(a);
  const a2 = a - 0.05;
  const x2 = cx + rr * Math.cos(a2), y2 = cy + rr * 0.36 * Math.sin(a2);
  return {x, y, dir: Math.atan2(y2 - y, x2 - x)};
};

// ---------------------------------------------------------------- 8-1 · the comet on its tether
const OX = 600, OY = 500;
export const S0502: React.FC = () => {
  const S = useS();
  const FLX = 940, FLY = 760;
  const park: [number, number] = [870, 650];
  const passU = S.on('set') ? clamp01((S.f - S.at('set', 70)) / 150) : 0;
  const raise = S.on('set') ? clamp01(S.lin('set', 14, 40)) * (passU > 0.04 ? 0 : 1) : 0;
  const c = passU > 0 && passU < 1 ? passPos(OX, OY, park, passU) : {x: park[0], y: park[1], dir: Math.PI * 0.85};
  const tA = notchAngle(S.f, 20, 10, 0.45, 0.4);
  const [px, py] = orb(OX, OY, 240, tA);
  const reach = S.on('set') ? clamp01(S.lin('set', 20, 10)) * (1 - S.lin('set', 12, 60)) : 0;
  const second = S.on('two') ? S.ease('two', 30) : 0;
  const cut = S.on('two', 40);
  return (
    <>
      <Title at="comet">The sporadic task</Title>
      <Svg>
        <Defs />
        <Ring cx={OX} cy={OY} r={150} n={8} />
        <Ring cx={OX} cy={OY} r={240} n={10} />
        <circle cx={OX} cy={OY} r={20} fill="url(#sunG)" />
        <Planet cx={OX} cy={OY} r={150} a={notchAngle(S.f, 14, 8, 0.45, 2)} size={18} fill="planetS" />
        <Planet cx={OX} cy={OY} r={240} a={tA} size={22} />
        {/* the other task reaching the flag */}
        {reach > 0.01 ? <line x1={px} y1={py} x2={mix(px, FLX, reach)} y2={mix(py, FLY - 80, reach)} stroke={C.blue} strokeWidth={4} strokeDasharray="10 7" /> : null}
        {/* tether from the parked comet to the flag's foot */}
        {passU === 0 || passU >= 1 ? <line x1={park[0]} y1={park[1]} x2={FLX} y2={FLY - 10} stroke={C.slate} strokeWidth={3} /> : null}
        <Flag x={FLX} y={FLY} up={raise} label="T_SO" />
        <Comet x={c.x} y={c.y} dir={c.dir} s={16} tail={passU > 0 && passU < 1 ? 1 : 0.35} />
        {/* a second comet tries the same flag, and its tether is cut */}
        {second > 0.01 ? (
          <g opacity={1 - S.lin('when', 14)}>
            <Comet x={mix(1060, 1010, second)} y={mix(420, 600, second)} dir={Math.PI * 0.6} s={14} tail={0.4} />
            <line x1={mix(1060, 1010, second)} y1={mix(420, 600, second)} x2={mix(1060, FLX + 8, second)} y2={mix(420, FLY - 20, second)} stroke={cut ? C.red : C.slate} strokeWidth={3} strokeDasharray={cut ? '10 10' : undefined} />
            {cut ? <line x1={955} y1={668} x2={995} y2={700} stroke={C.red} strokeWidth={5} /> : null}
          </g>
        ) : null}
      </Svg>
      <Lbl at="comet" d={30} x={FLX - 140} y={FLY + 44} w={300} c={C.dim} s={22} center>a suspension object: a flag</Lbl>
      <Lbl at="set" d={10} x={140} y={830} c={C.blue} s={24} out="two">another task calls Set_True</Lbl>
      <Lbl at="set" d={110} x={140} y={866} c={C.teal} s={24} out="two">Suspend_Until_True resets the flag as the comet leaves</Lbl>
      <Lbl at="two" d={40} x={140} y={830} c={C.red} s={26} out="when">one waiter per object: a second waiter is rejected</Lbl>
      <Lbl at="when" x={FLX - 140} y={FLY + 80} w={300} c={C.teal} s={24} mono center>T_SO → export only</Lbl>
      <Src x={1120} y={180} w={700} s={18} title="sporadic task · template" lines={SPORADIC} at="comet" d={10}
        hl={[{at: 'comet', a: 4, b: 4, c: C.violet, until: 'set'}, {at: 'set', a: 12, b: 12, c: C.teal, until: 'two'}, {at: 'two', a: 4, b: 4, c: C.violet}]} />
      <Src x={1120} y={680} w={700} s={15} title="comment corrected: Synchronous" lines={SPORADIC_OWN} at="comet" d={20} />
      <Cap at="entry" y={952} s={28} c={C.text}>A task can also wait at a protected object's entry, which can hand it data as it wakes.</Cap>
    </>
  );
};

// ---------------------------------------------------------------- 8-2 · pause: two signals, one flag
const QX = 1400, QY = 440;
export const S0503: React.FC = () => {
  const S = useS();
  const FLX = 1720, FLY = 700;
  const park: [number, number] = [1660, 560];
  // before the answer the comet is frozen mid-pass; after it, it finishes, finds the flag up and runs once more
  const tAns = S.on('ans') ? S.f - S.at('ans') : -1;
  const sig1 = S.on('ans', 30), sig2 = S.on('ans', 60);
  const flagUp = sig1 && tAns < 200 ? 1 : 0;
  let u1 = 0.45, u2 = 0;
  if (tAns >= 0) { u1 = mix(0.45, 1, clamp01((tAns - 80) / 70)); u2 = clamp01((tAns - 170) / 130); }
  const passing = u1 < 1 ? u1 : u2 > 0 && u2 < 1 ? u2 : 0;
  const c = passing > 0 ? passPos(QX, QY, park, passing) : {x: park[0], y: park[1], dir: Math.PI * 0.85};
  const fl = (n: number) => S.on('ans', n) ? bell(S.lin('ans', 20, n)) : 0;
  return (
    <>
      <Title at="code">Two signals, one flag</Title>
      <Src x={100} y={190} w={930} s={24} title="package body P" lines={P_BODY} at="code"
        hl={[{at: 'code', a: 4, b: 4, c: C.blue, until: 'q'}, {at: 'q', a: 11, b: 11, c: C.teal}]} />
      <Svg>
        <Defs />
        <Ring cx={QX} cy={QY} r={150} n={8} />
        <Ring cx={QX} cy={QY} r={230} n={10} />
        <circle cx={QX} cy={QY} r={18} fill="url(#sunG)" />
        <Planet cx={QX} cy={QY} r={150} a={S.on('ans') ? notchAngle(S.f - S.at('ans'), 14, 8, 0.45, 1) : 1} size={18} fill="planetS" />
        {passing === 0 ? <line x1={park[0]} y1={park[1]} x2={FLX} y2={FLY - 10} stroke={C.slate} strokeWidth={3} /> : null}
        <Flag x={FLX} y={FLY} up={flagUp} label="SO" />
        <Comet x={c.x} y={c.y} dir={c.dir} s={16} tail={passing > 0 ? 1 : 0.35} />
        {[30, 60].map((n, i) => fl(n) > 0.01 ? <line key={i} x1={1030} y1={330} x2={FLX - 4} y2={FLY - 60} stroke={i === 0 ? C.blue : C.red} strokeWidth={4} strokeDasharray="10 8" opacity={fl(n)} /> : null)}
      </Svg>
      <Lbl at="code" d={30} x={1260} y={250} c={C.dim} s={22} out="ans">the task is busy: mid-pass</Lbl>
      <Lbl at="code" d={30} x={FLX - 60} y={FLY + 44} c={C.dim} s={22} out="ans">flag down</Lbl>
      <Cap at="q" y={800} x={1000} w={820} out="ans" s={32}>Set_True is called twice while it's busy. How many more runs?</Cap>
      <Countdown x={1130} y={620} r={60} />
      {sig1 ? <Lbl at="ans" d={30} x={1060} y={250} c={C.blue} s={24}>StartTask: the flag goes up</Lbl> : null}
      {sig2 ? <Lbl at="ans" d={60} x={1060} y={286} c={C.red} s={24}>StartTask again: already True</Lbl> : null}
      <In at="ans" d={190} x={1060} y={820} from="pop">
        <div style={{padding: '14px 26px', borderRadius: 14, background: rgba(C.teal, 0.12), border: `2.5px solid ${C.teal}`, fontFamily: MONO, fontSize: 34, fontWeight: 800, color: C.teal}}>2 signals → 1 run</div>
      </In>
      <Lbl at="tally" x={1060} y={920} w={760} c={C.text} s={26}>a flag, not a count: if every signal matters, use something else</Lbl>
      {void FONT}
    </>
  );
};

// ---------------------------------------------------------------- 9-1 · the alignment
const EX = 1430, EY = 380;
const ER = [{r: 110, step: 7 * 2.4, size: 16, fill: 'planetB'}, {r: 185, step: 19 * 2.4, size: 20, fill: 'planetG'}, {r: 260, step: 23 * 2.4, size: 22, fill: 'planetS'}];
export const S0504: React.FC = () => {
  const S = useS();
  const leak = S.on('flash') ? clamp01(S.lin('flash', 46)) : 0;
  const A0 = -Math.PI / 2 + 0.0001;   // the alignment spoke: straight back
  const sharp = S.ease('periods', 30);
  const FXB = {x: 1100, y: 160, w: 680, h: 520};
  const orrery = (
    <Svg>
      <Defs />
      <Base cx={EX} cy={EY} w={460} engr={[]} rim={S.on('flash', 20) ? 'StartTime' : undefined} rimO={S.lin('flash', 16, 20)} />
      {ER.map((R, i) => <Ring key={i} cx={EX} cy={EY} r={R.r} n={12} o={0.7 + 0.3 * sharp} w={2 + 2 * sharp} />)}
      <line x1={EX} y1={EY} x2={EX} y2={EY - 300 * 0.36} stroke={C.gold} strokeWidth={3} strokeDasharray="6 6" opacity={0.8 * (1 - S.lin('release', 20, 60))} />
      {ER.map((R, i) => {
        const rel = S.on('release') ? S.f - S.at('release', i * 18) : -1;
        const a = rel > 0 ? notchAngle(rel, S.on('periods') ? R.step : 20, 12, 0.35, A0) : A0;
        return <Planet key={i} cx={EX} cy={EY} r={R.r} a={a} size={R.size} fill={R.fill} />;
      })}
    </Svg>
  );
  return (
    <>
      <Title at="code">Starting together</Title>
      <Src x={100} y={180} w={900} s={20} title="package Epoch" lines={EPOCH} at="code"
        hl={[{at: 'flash', a: 3, b: 3, c: C.gold, until: 'release'}, {at: 'release', a: 5, b: 6, c: C.blue}, {at: S.at('release', 18), a: 7, b: 8, c: C.blue}, {at: S.at('release', 36), a: 9, b: 10, c: C.blue, until: 'periods'}, {at: 'periods', a: 12, b: 17, c: C.gold, until: 'body'}]} />
      {leak > 0.001 && leak < 0.999 ? (
        <>
          {orrery}
          <Fx x={FXB.x} y={FXB.y} w={FXB.w} h={FXB.h} style={{opacity: 0.8 * Math.sin(Math.PI * leak), WebkitMaskImage: 'radial-gradient(ellipse 50% 50% at 50% 45%, black 35%, transparent 80%)', maskImage: 'radial-gradient(ellipse 50% 50% at 50% 45%, black 35%, transparent 80%)'}} effects={[lightLeak({seed: 5, hueShift: 10, progress: leak})]}>
            <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 50% at 50% 40%, rgba(255,230,170,0.9), rgba(255,230,170,0) 75%)'}} />
          </Fx>
        </>
      ) : orrery}
      <Lbl at="flash" d={10} x={EX - 330} y={720} w={660} c={C.gold} s={24} center out="body">read the clock once, into a constant</Lbl>
      <In at="rules" x={100} y={800} from="up" out="body">
        <div style={{display: 'flex', gap: 16, color: C.text}}>
          <div style={{padding: '10px 16px', borderRadius: 12, background: rgba(C.gold, 0.1), border: `2px solid ${rgba(C.gold, 0.7)}`, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.gold}}>Clock: only into a constant</div>
          <div style={{padding: '10px 16px', borderRadius: 12, background: rgba(C.gold, 0.1), border: `2px solid ${rgba(C.gold, 0.7)}`, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.gold}}>Milliseconds: only with fixed arguments</div>
        </div>
      </In>
      <Lbl at="release" d={4} x={EX - 330} y={760} w={660} c={C.blue} s={24} center out="periods">released at +10, +20, +30 ms</Lbl>
      <Lbl at="periods" x={EX - 330} y={760} w={660} c={C.gold} s={24} center out="body">then every 7, 19 and 23 ms</Lbl>
      <Src x={1100} y={720} w={720} s={17} title="task body Task1 · end name corrected" lines={TASK1} at="body" />
    </>
  );
};
void T; void MONO;
