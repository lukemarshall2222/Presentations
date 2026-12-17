// Chapter 5, sharing: 9-1 (pause: two steps, one gap), 9-2 (the stack itself); chapter 6: 10-1 (the street).
import React from 'react';
import {tint} from '@remotion/effects/tint';
import {pixelDissolve} from '@remotion/effects/pixel-dissolve';
import {C, FONT, MONO, rgba, useS, In, T, Svg, Ring as Countdown} from '../kit';
import {Fx, Illus} from '../fx';
import {Src, Title, Cap} from '../pat';
import {Kiosk, Person, Rail, HeightPost, Ground, Lbl, Chip2, kgeo, mix, clamp01, bell, STACK_SPEC} from '../kiosk';
import {HangSign} from './b';

/** A pile of cards standing on the shelf at (x, shelfY), bottom first. */
const Pile: React.FC<{x: number; shelfY: number; vals: string[]; c?: string; o?: number; hi?: number}> = ({x, shelfY, vals, c = C.teal, o = 1, hi = -1}) => (
  <g opacity={o}>
    {vals.map((v, i) => (
      <g key={i}>
        <rect x={x - 38} y={shelfY - 30 * (i + 1)} width={76} height={27} rx={4} fill={rgba(i === hi ? C.green : c, 0.25)} stroke={i === hi ? C.green : c} strokeWidth={2} />
        <text x={x} y={shelfY - 30 * (i + 1) + 20} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={800} fill={C.text}>{v}</text>
      </g>
    ))}
  </g>
);

// ---------------------------------------------------------------- 9-1 · two steps, one gap
const K = {cx: 1300, by: 860, w: 400, h: 340};
export const S0501: React.FC = () => {
  const S = useS();
  const g = kgeo(K.cx, K.by, K.w, K.h);
  const railX = g.x0 - 190;
  const c0 = S.at('cut');
  const t = S.on('cut') ? S.f - c0 : -1;
  const one = S.on('one');
  // the story in the gap
  let vals = ['4', '9', '2'];
  if (t >= 15) vals = [];
  if (t >= 62) vals = ['3'];
  if (t >= 126) vals = ['3', '7'];
  if (one) vals = S.on('one', 40) ? ['7'] : [];
  const back = t >= 0 ? mix(0, 1, clamp01((t - 20) / 16)) * (1 - clamp01((t - 96) / 20)) : 0;
  const aX = mix(K.cx, railX + 65, back);
  const bIn = t >= 0 ? clamp01((t - 30) / 26) * (1 - clamp01((t - 72) / 24)) : 0;
  const bX = mix(1780, K.cx, bIn);
  const tintA = t >= 0 && !one ? clamp01((t - 18) / 12) : one ? 1 - S.lin('one', 14) : 0;
  const slip = one ? (S.on('one', 20) ? 'ClearAndPush (7)' : 'Clear · Push (7)') : S.on('q') ? (t >= 15 ? (t >= 126 ? undefined : 'Push (7)') : 'Clear · Push (7)') : undefined;
  const FB = {x: g.x0 - 60, y: g.top - 70, w: K.w + 120, h: K.h + 90};
  const kioskSvg = (ox: number, oy: number, w: number, h: number) => (
    <svg viewBox={`${ox} ${oy} ${w} ${h}`} width={w} height={h} style={{position: 'absolute', left: 0, top: 0}}>
      <Kiosk cx={K.cx} by={K.by} w={K.w} h={K.h} clerk />
      <Pile x={g.wx + g.ww - 60} shelfY={g.shelfY} vals={vals} hi={one && S.on('one', 40) ? 0 : -1} />
    </svg>
  );
  return (
    <>
      <Title at="shared">A stack built for sharing</Title>
      <Svg><Ground by={K.by} x1={760} x2={1860} /><Rail x={railX} by={K.by} w={130} /></Svg>
      {tintA > 0.01 ? (
        <Fx x={FB.x} y={FB.y} w={FB.w} h={FB.h} effects={[tint({color: '#ff6b6b', amount: 0.55 * tintA})]}>{kioskSvg(FB.x, FB.y, FB.w, FB.h)}</Fx>
      ) : (
        <div style={{position: 'absolute', left: FB.x, top: FB.y, width: FB.w, height: FB.h}}>{kioskSvg(FB.x, FB.y, FB.w, FB.h)}</div>
      )}
      <Svg>
        {S.on('q') ? <Person x={aX} by={K.by} hold={slip} holdC={one && S.on('one', 20) ? C.green : C.gold} /> : null}
        {bIn > 0.01 ? <Person x={bX} by={K.by} hold={t < 62 ? 'Push (3)' : undefined} holdC={C.gold} /> : null}
      </Svg>
      <Lbl at="shared" d={8} x={100} y={210} w={700} c={C.text} s={28} out="q">a shared stack can't be designed like a private one</Lbl>
      <div style={{opacity: 1 - S.lin('one', 12)}}><Illus x={100} y={300} t="for example" at="q" /></div>
      <Cap at="q" y={350} x={100} w={700} s={30} out="ans">Clear, then Push (7): does the stack now hold exactly one value?</Cap>
      <Countdown x={440} y={640} r={62} />
      <Lbl at="ans" x={100} y={350} w={700} c={C.red} s={30}>Not necessarily.</Lbl>
      <Lbl at="cut" d={26} x={100} y={420} w={700} c={C.text} s={26} out="one">between the two calls the lock is released, and another task cuts in</Lbl>
      <Lbl at="cut" d={130} x={100} y={520} w={700} c={C.red} s={28} out="one">two values, not one</Lbl>
      <Lbl at="one" d={24} x={100} y={420} w={700} c={C.green} s={28}>ClearAndPush: one visit to the window, one locked step</Lbl>
      <Lbl at="one" d={44} x={100} y={500} w={700} c={C.green} s={26} mono>the stack holds exactly 7</Lbl>
      {void FONT}{void T}{void In}{void bell}
    </>
  );
};

// ---------------------------------------------------------------- 9-2 · the stack itself
const K2 = {cx: 1430, by: 880, w: 380, h: 330};
export const S0502: React.FC = () => {
  const S = useS();
  const g = kgeo(K2.cx, K2.by, K2.w, K2.h);
  const railX = g.x0 - 180;
  // pop: wait, someone pushes 5, the waiter takes it
  const p0 = S.at('pop');
  const tp = S.on('pop') ? S.f - p0 : -1;
  const pushed = tp >= 70 && tp < 120;
  const notEmpty = pushed;
  const up = tp >= 0 ? clamp01((tp - 70) / 14) * (1 - clamp01((tp - 118) / 14)) : 0;
  const bIn = tp >= 0 ? clamp01((tp - 30) / 30) * (1 - clamp01((tp - 80) / 20)) : 0;
  const take = tp >= 0 ? clamp01((tp - 90) / 20) : 0;
  const leave = tp >= 0 ? clamp01((tp - 112) / 24) : 0;
  const popPhase = S.on('pop') && !S.on('full');
  // full: a hundred cards, a push of 9 dissolves
  const fullOn = S.on('full') && !S.on('names', 10);
  const dis = S.on('full') ? clamp01((S.f - S.at('full', 50)) / 34) : 0;
  const nameP = S.lin('names', 14);
  const roofP = S.ease('roof', 26);
  const postTop = mix(g.top - 44, K2.by - 26, roofP);
  return (
    <>
      <Title at="code">The stack itself</Title>
      <Src x={100} y={170} w={880} s={18} title="the protected stack: its package specification" lines={STACK_SPEC} at="code"
        hl={[{at: 'code', a: 2, b: 2, c: C.teal, until: 'pop'}, {at: 'pop', a: 12, b: 15, c: C.violet, until: 'full'}, {at: 'names', a: 4, b: 4, c: C.gold, until: S.at('names', 40)}, {at: S.at('names', 40), a: 8, b: 8, c: C.gold, until: S.at('names', 80)}, {at: S.at('names', 80), a: 12, b: 12, c: C.gold, until: S.at('names', 140)}, {at: S.at('names', 140), a: 15, b: 15, c: C.violet, until: 'roof'}, {at: 'roof', a: 2, b: 2, c: C.gold}]} />
      <Svg>
        <Ground by={K2.by} x1={1000} x2={1880} />
        <Rail x={railX} by={K2.by} w={130} />
        <Kiosk cx={K2.cx} by={K2.by} w={K2.w} h={K2.h} name="State" down={popPhase ? 1 - up : 0} sign={popPhase ? (notEmpty ? 'OPEN' : 'CLOSED') : undefined} signC={notEmpty ? C.green : C.red} />
        {/* the package wall with the exported names (for the naming rule) */}
        {nameP > 0.01 ? (
          <g opacity={nameP * (1 - S.lin('roof', 12))}>
            <rect x={g.x0 - 230} y={g.top - 140} width={K2.w + 290} height={K2.h + 150} rx={14} fill="none" stroke={C.slate} strokeWidth={2} strokeDasharray="10 8" />
            <text x={g.x0 - 216} y={g.top - 112} fontFamily={MONO} fontSize={20} fontWeight={700} fill={C.dim}>package Stack</text>
            {['Push', 'ClearAndPush', 'Pop'].map((n, i) => <HangSign key={n} x={g.x0 - 212} y={g.top - 60 + i * 52} t={n} c={C.gold} w={170} />)}
            {['SPush', 'SClearAndPush', 'SPop'].map((n, i) => (
              <g key={n}>
                <HangSign x={K2.cx - 95} y={g.counterY + 20 + i * 44} t={n} c={C.teal} w={190} />
                <line x1={g.x0 - 42} y1={g.top - 46 + i * 52} x2={K2.cx - 97} y2={g.counterY + 34 + i * 44} stroke={C.slate} strokeWidth={2} strokeDasharray="5 5" />
              </g>
            ))}
          </g>
        ) : null}
        {/* the pile behind the window */}
        {popPhase ? <Pile x={g.wx + g.ww - 60} shelfY={g.shelfY} vals={pushed && take < 1 ? ['5'] : []} /> : null}
        {fullOn ? (
          <g>
            <rect x={g.wx + g.ww - 100} y={g.wy + 14} width={80} height={g.shelfY - g.wy - 14} rx={4} fill={rgba(C.teal, 0.25)} stroke={C.teal} strokeWidth={2} />
            {Array.from({length: 9}, (_, i) => <line key={i} x1={g.wx + g.ww - 98} y1={g.wy + 24 + i * 10} x2={g.wx + g.ww - 22} y2={g.wy + 24 + i * 10} stroke={rgba(C.teal, 0.7)} strokeWidth={1.5} />)}
            <text x={g.wx + g.ww - 60} y={g.shelfY - 14} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.text}>100</text>
          </g>
        ) : null}
        {/* pop: the waiter on the rail, the pusher from the right */}
        {popPhase ? (
          <g>
            <Person x={mix(mix(railX + 65, K2.cx, take), railX - 140, leave)} by={K2.by} hold={take > 0.9 && leave < 1 ? '5' : undefined} holdC={C.teal} o={1 - clamp01((tp - 136) / 14)} />
            {bIn > 0.01 ? <Person x={mix(1880, g.x0 + K2.w + 50, bIn)} by={K2.by} c={C.slate} hold={tp < 70 ? '5' : undefined} holdC={C.teal} /> : null}
          </g>
        ) : null}
        {fullOn ? <Person x={g.x0 + K2.w + 60} by={K2.by} c={C.slate} label="pushes 9" /> : null}
        {/* the ceiling drops to 1; a caller at 5 is turned away */}
        <HeightPost x={g.x0 + K2.w + 120} by={K2.by} top={postTop} label={roofP > 0.5 ? '1' : '?'} o={S.on('roof') ? 1 : 0} />
        {S.on('roof', 20) ? (
          <g opacity={S.lin('roof', 12, 20)}>
            <Person x={railX - 60} by={K2.by} />
            <rect x={railX - 94} y={K2.by - 160} width={68} height={30} rx={6} fill={rgba(C.blue, 0.2)} stroke={C.blue} strokeWidth={2} />
            <text x={railX - 60} y={K2.by - 138} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.text}>5</text>
          </g>
        ) : null}
      </Svg>
      {/* the 9 that is dropped */}
      {fullOn && dis < 0.999 ? (
        <div style={{position: 'absolute', left: mix(g.x0 + K2.w + 70, g.wx + g.ww - 30, S.ease('full', 30, 12)), top: mix(K2.by - 92, g.counterY - 46, S.ease('full', 30, 12)), width: 80, height: 40, color: C.text}}>
          {dis > 0.001 ? (
            <Fx w={80} h={40} effects={[pixelDissolve({progress: dis, columns: 16, rows: 8, seed: 3, feather: 0.2})]}>
              <div style={{position: 'absolute', inset: 2, borderRadius: 5, background: rgba(C.gold, 0.3), border: `2px solid ${C.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 22, fontWeight: 800, color: C.text}}>9</div>
            </Fx>
          ) : <div style={{position: 'absolute', inset: 2, borderRadius: 5, background: rgba(C.gold, 0.3), border: `2px solid ${C.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 22, fontWeight: 800, color: C.text}}>9</div>}
        </div>
      ) : null}
      <Lbl at="pop" d={10} x={K2.cx - 200} y={K2.by + 34} w={400} c={notEmpty ? C.green : C.red} s={22} mono center out="full">NotEmpty = {notEmpty ? 'True' : 'False'}</Lbl>
      <Lbl at="pop" d={30} x={100} y={660} w={880} c={C.violet} s={24} out="full">Pop is an entry: an empty stack makes the caller wait</Lbl>
      <Lbl at="full" d={60} x={100} y={660} w={880} c={C.red} s={24} out="names">a push onto a full stack is ignored: the value is lost</Lbl>
      <Lbl at="names" d={20} x={100} y={660} w={880} c={C.gold} s={24} out="roof">exported names can't match the protected ones: no overloading</Lbl>
      <Lbl at="roof" d={30} x={railX - 190} y={K2.by + 30} c={C.red} s={22}>above the ceiling</Lbl>
      <Lbl at="roof" d={10} x={100} y={660} w={880} c={C.gold} s={24}>ceiling 1: only callers at priority 1 or below</Lbl>
      {void FONT}{void T}{void In}{void Chip2}{void bell}{void Illus}
    </>
  );
};

// ---------------------------------------------------------------- 10-1 · the street
const RECAP: [string, string][] = [
  ['declare', 'in a package spec, priority first, data private and initialised where declared'],
  ['one object', 'a fixed package-level variable, announced protected with its type and priority'],
  ['one entry', 'its barrier a Boolean element; suspendable on the object, suspends on the caller'],
  ['inside', 'a second annotation over the elements; functions only read; no waiting of any kind'],
  ['heights', 'callers at or below the ceiling'],
  ['design', 'one locked step per meaning, like ClearAndPush'],
];
const ST = [{cx: 1180, p: 1, w: 220}, {cx: 1450, p: 10, w: 230}, {cx: 1730, p: 20, w: 240}];
export const S0601: React.FC = () => {
  const S = useS();
  const BY = 860;
  const dimAll = S.lin('title', 20);
  const tp = S.on('recap') ? S.f - S.at('recap', 200) : -1;
  const up = tp >= 0 ? clamp01((tp - 0) / 16) * (1 - clamp01((tp - 90) / 16)) : 0;
  const take = tp >= 0 ? clamp01((tp - 30) / 20) : 0;
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: 1 - 0.7 * dimAll, color: C.text}}>
        <div style={{position: 'absolute', left: 100, top: 140, width: 900}}>
          {RECAP.map(([k, v], i) => (
            <In key={k} at="recap" d={i * 150} x={0} y={i * 104} w={900} from="left">
              <div style={{display: 'flex', gap: 20, alignItems: 'baseline'}}>
                <div style={{width: 170, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.teal, flexShrink: 0}}>{k}</div>
                <div style={{fontFamily: FONT, fontSize: 25, fontWeight: 500, color: C.text, lineHeight: 1.3}}>{v}</div>
              </div>
            </In>
          ))}
        </div>
        <Svg>
          <Ground by={BY} x1={1020} x2={1880} />
          {ST.map((k, i) => {
            const h = 170 + k.p * 11;
            const g = kgeo(k.cx, BY, k.w, h);
            const mid = i === 1;
            return (
              <g key={i} opacity={S.lin('recap', 16, 20 + i * 14)}>
                <Kiosk cx={k.cx} by={BY} w={k.w} h={h} stock={[{t: 'Data'}]} down={mid ? 1 - up : 0} curtain={0} />
                <text x={k.cx} y={g.top - 56} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.gold}>{k.p}</text>
              </g>
            );
          })}
          {S.on('recap', 60) ? (
            <g opacity={S.lin('recap', 16, 60)}>
              <Person x={1180 - 30} by={BY} s={0.8} />
              <Person x={mix(1450 - 30, 1450, take)} by={BY} s={0.8} hold={take > 0.9 ? 'D' : undefined} holdC={C.gold} />
              <Person x={1730 - 30} by={BY} s={0.8} />
            </g>
          ) : null}
        </Svg>
        <Lbl at="line" x={100} y={800} w={880} c={C.text} s={30}>A protected object is a kiosk with one window: one customer at a time, one place to wait, and a clerk who never stops to wait.</Lbl>
      </div>
      <In at="title" x={460} y={380} w={1000} from="up">
        <div style={{padding: '26px 44px', borderRadius: 24, background: rgba(C.bg, 0.92), border: `3px solid ${rgba(C.teal, 0.85)}`, color: C.text, textAlign: 'center'}}>
          <T s={100} w={800} lh={1.02} center>One at a Time</T>
          <T s={34} w={600} c={C.dim} center style={{marginTop: 12}}>Protected objects in RavenSPARK</T>
        </div>
      </In>
      {void Rail}{void HeightPost}{void Chip2}{void Cap}{void Title}{void Countdown}{void Src}{void tint}{void pixelDissolve}{void Fx}{void Illus}
    </>
  );
};
