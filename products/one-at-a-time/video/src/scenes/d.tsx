// Chapter 3, inside: 6-1 (nobody moves; pause: a function calling a procedure), 6-2 (under the roof).
import React from 'react';
import {snowFall} from '@remotion/effects/snow-fall';
import {invert} from '@remotion/effects/invert';
import {C, FONT, MONO, rgba, useS, In, T, Svg, Ring as Countdown} from '../kit';
import {Fx, Illus} from '../fx';
import {Src, Title, Cap} from '../pat';
import {Kiosk, Person, Rail, HeightPost, Ground, Lbl, Chip2, kgeo, mix, clamp01, bell, PEEK} from '../kiosk';

// ---------------------------------------------------------------- 6-1 · nobody moves
const K = {cx: 1360, by: 840, w: 360, h: 310};
export const S0301: React.FC = () => {
  const S = useS();
  const g = kgeo(K.cx, K.by, K.w, K.h);
  const railX = g.x0 - 170;
  // snow from the "snow" cue until the last chip is placed, then it clears
  const snowIn = S.lin('snow', 20);
  const snowOut = S.lin('chips', 30, 90);
  const snowO = snowIn * (1 - snowOut);
  const tSnow = S.on('snow') ? (S.f - S.at('snow')) / 30 : 0;
  const FB = {x: 880, y: 380, w: 860, h: 500};
  const scene = (
    <Svg>
      <Ground by={K.by} x1={880} x2={1860} />
      <Rail x={railX} by={K.by} w={130} />
      <Kiosk cx={K.cx} by={K.by} w={K.w} h={K.h} stock={[{t: 'Data', v: '7'}]} />
      {/* the clerk holds a small slate clock */}
      <g transform={`translate(${g.wx + 78} ${g.wy + 48})`} opacity={S.lin('locked', 12, 30)}>
        <circle r={17} fill={rgba(C.slate, 0.25)} stroke={C.slate} strokeWidth={2.5} />
        <line x1={0} y1={0} x2={0} y2={-11} stroke={C.text} strokeWidth={2.5} />
        <line x1={0} y1={0} x2={8} y2={4} stroke={C.text} strokeWidth={2.5} />
      </g>
      <Person x={K.cx} by={K.by} />
      <Person x={railX + 65} by={K.by} />
    </Svg>
  );
  return (
    <>
      <Title at="locked">Nothing inside may wait</Title>
      {scene}
      {snowO > 0.01 ? (
        <Fx x={FB.x} y={FB.y} w={FB.w} h={FB.h} style={{opacity: snowO, WebkitMaskImage: 'radial-gradient(ellipse 50% 50% at 50% 50%, black 45%, transparent 100%)', maskImage: 'radial-gradient(ellipse 50% 50% at 50% 50%, black 45%, transparent 100%)'}}
          effects={[snowFall({time: Math.max(0.01, tSnow), flakes: 2600, size: 4.6, speed: 70, wind: 8, color: '#eef3fb', opacity: 0.95, seed: 7} as any)]}>
          <div style={{position: 'absolute', inset: 0, color: C.text}} />
        </Fx>
      ) : null}
      {/* the frozen clock over the queue */}
      {S.on('snow') ? (
        <div style={{position: 'absolute', left: railX - 20, top: K.by - 330, opacity: snowO, color: C.text}}>
          <svg width={120} height={120} viewBox="-60 -60 120 120">
            <circle r={44} fill={rgba(C.slate, 0.15)} stroke={C.slate} strokeWidth={4} />
            <line x1={0} y1={0} x2={0} y2={-30} stroke={C.text} strokeWidth={4} strokeLinecap="round" />
            <line x1={0} y1={0} x2={20} y2={10} stroke={C.text} strokeWidth={4} strokeLinecap="round" />
          </svg>
          <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.slate, textAlign: 'center', width: 140, marginLeft: -10}}>no one moves</div>
        </div>
      ) : null}
      {/* a delay inside the protected action */}
      <In at="snow" x={K.cx - 150} y={g.top - 150} from="pop" out="q">
        <div style={{padding: '10px 18px', borderRadius: 10, background: rgba(C.red, 0.1), border: `2.5px solid ${C.red}`, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>delay until T;</div>
      </In>
      <div style={{opacity: 1 - S.lin('q', 10)}}><Illus x={K.cx + 120} y={g.top - 140} t="for example" at="snow" /></div>
      <Lbl at="locked" d={8} x={100} y={210} w={700} c={C.text} s={28} out="q">inside a protected object, the object is locked: nothing inside may wait</Lbl>
      <In at="chips" x={100} y={360} w={760} from="up" out="q">
        <div style={{display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'flex-start', color: C.text}}>
          <Chip2 c={C.red} icon="x" mono>delay until</Chip2>
          {S.on('chips', 30) ? <Chip2 c={C.red} icon="x">an entry call</Chip2> : null}
          {S.on('chips', 60) ? <Chip2 c={C.red} icon="x" mono>Suspend_Until_True</Chip2> : null}
          {S.on('chips', 90) ? <Chip2 c={C.red} icon="x">a procedure that declares delay or suspends</Chip2> : null}
        </div>
      </In>
      {/* pause: a protected function calling a protected procedure */}
      <Src x={100} y={200} w={760} s={24} title="a protected function's body" lines={PEEK} at="q"
        hl={[{at: 'ans', a: 5, b: 5, c: C.red}]} />
      <Illus x={880} y={208} t="for example" at="q" />
      <Cap at="q" y={520} x={100} w={760} s={30} out="ans">It calls a protected procedure of the same object. Allowed?</Cap>
      <Countdown x={480} y={760} r={62} />
      <In at="ans" d={10} x={100} y={520} w={760} from="up">
        <div style={{display: 'inline-block', padding: '12px 20px', borderRadius: 12, background: rgba(C.red, 0.1), border: `2.5px solid ${C.red}`, color: C.text}}>
          <T s={28} w={700} c={C.red}>protected functions only read: an Ada rule</T>
        </div>
      </In>
      <Lbl at="ans" d={70} x={100} y={620} w={760} c={C.dim} s={24}>proving it harmless wouldn't make it legal Ada</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- 6-2 · under the roof
const BY = 900;
const py = (p: number) => BY - 22 * p;
const KT = {cx: 1060, w: 300, p: 20}, KS = {cx: 1560, w: 260, p: 10};
export const S0302: React.FC = () => {
  const S = useS();
  const hT = BY - (py(KT.p) + 44), hS = BY - (py(KS.p) + 44);
  const gT = kgeo(KT.cx, BY, KT.w, hT), gS = kgeo(KS.cx, BY, KS.w, hS);
  const walk = S.ease('task', 30);
  const reach = S.ease('reach', 26, 6) * (1 - S.ease('reach', 20, 76));
  const inv = S.on('reach', 22) ? bell(S.lin('reach', 18, 22)) : 0;
  const okLine = S.ease('task', 20, 34);
  const street = (
    <Svg>
      {/* priority floors */}
      {[10, 15, 20].map(p => (
        <g key={p} opacity={S.lin('street', 14)}>
          <line x1={720} y1={py(p)} x2={1820} y2={py(p)} stroke={rgba(C.gold, 0.35)} strokeWidth={2} strokeDasharray="10 10" />
          <text x={700} y={py(p) + 8} textAnchor="end" fontFamily={MONO} fontSize={24} fontWeight={800} fill={C.gold}>{p}</text>
        </g>
      ))}
      <Ground by={BY} x1={720} x2={1820} />
      <Kiosk cx={KT.cx} by={BY} w={KT.w} h={hT} stock={[{t: 'Data'}]} name="ceiling 20" />
      <Kiosk cx={KS.cx} by={BY} w={KS.w} h={hS} stock={[{t: 'Data'}]} />
      <HeightPost x={KT.cx + KT.w / 2 + 34} by={BY} top={py(20)} label="20" />
      <HeightPost x={KS.cx + KS.w / 2 + 34} by={BY} top={py(10)} label="10" />
      {/* a task at priority 15 walks to the taller kiosk */}
      {S.on('task') ? (
        <g>
          <Person x={mix(780, KT.cx - KT.w / 2 - 60, walk)} by={BY} />
          <g opacity={S.lin('task', 12)}>
            <rect x={mix(780, KT.cx - KT.w / 2 - 60, walk) - 34} y={BY - 160} width={68} height={30} rx={6} fill={rgba(C.blue, 0.2)} stroke={C.blue} strokeWidth={2} />
            <text x={mix(780, KT.cx - KT.w / 2 - 60, walk)} y={BY - 138} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.text}>15</text>
          </g>
          {okLine > 0.01 ? <line x1={KT.cx - KT.w / 2 - 60} y1={BY - 165} x2={mix(KT.cx - KT.w / 2 - 60, KT.cx - 40, okLine)} y2={mix(BY - 165, gT.wy + 30, okLine)} stroke={C.green} strokeWidth={4} /> : null}
        </g>
      ) : null}
      {/* the clerk under the 20 roof reaches down to the 10 roof */}
      {reach > 0.01 ? (
        <path d={`M${gT.wx + 40},${gT.wy + 40} Q${(KT.cx + KS.cx) / 2},${gT.wy - 40} ${mix(gT.wx + 40, gS.wx + 30, reach)},${mix(gT.wy + 40, gS.wy + 30, reach)}`}
          fill="none" stroke={S.on('reach', 22) ? C.red : C.teal} strokeWidth={5} strokeDasharray="12 8" />
      ) : null}
    </Svg>
  );
  return (
    <>
      <Title at="street">Under the roof</Title>
      {inv > 0.01 ? <Fx x={0} y={0} w={1920} h={1080} effects={[invert({amount: inv})]}>{street}</Fx> : street}
      <Lbl at="street" d={10} x={100} y={210} w={560} c={C.text} s={28} out="rule">a protected object runs at its ceiling: the priority on its roof</Lbl>
      <Lbl at="task" d={34} x={100} y={360} w={560} c={C.green} s={28} out="rule">15 ≤ 20: allowed</Lbl>
      <Lbl at="reach" d={30} x={100} y={440} w={560} c={C.red} s={28} out="rule">ceiling violation: 20 → 10</Lbl>
      <Lbl at="reach" d={50} x={100} y={490} w={560} c={C.dim} s={22} out="rule">the call goes down to a lower roof</Lbl>
      <In at="rule" x={100} y={220} w={600} from="up">
        <div style={{padding: '16px 22px', borderRadius: 14, background: rgba(C.gold, 0.1), border: `2.5px solid ${C.gold}`, color: C.text}}>
          <T s={30} w={800} c={C.gold}>callee's ceiling ≥ caller's priority</T>
          <T s={23} w={500} c={C.text} style={{marginTop: 10}}>for tasks and for protected objects; checked from specifications, because priorities are fixed and stated up front</T>
        </div>
      </In>
      {void clamp01}
    </>
  );
};
