// Scenes for section 1: Contracts, in one frame (S1-1)
import React from 'react';
import {tint} from '@remotion/effects/tint';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Fx, Illus} from '../fx';
import {Panel, ColBox, cg, txt, lerp, clamp01, mix} from '../motifs';

export const F03: React.FC = () => {
  const S = useS();
  const X = 100, Y = 250, s = 30;
  const g = cg(X, Y, s);
  const lift = S.on('5.12s') ? Math.sin(Math.PI * clamp01(S.lin('5.12s', 18))) * -10 : 0;
  const atLit = S.on('18.56s') ? S.lin('18.56s', 10) : 0;
  // the value token: through the @ and out lilac (tint, 22.80–29.60 s)
  const demoO = S.on('s2') ? 1 - S.lin('s2', 12) : 1;
  const move = S.on('22.80s') ? S.ease('22.80s', 40) : 0;
  const tx = lerp(240, 1220, move); // token left edge
  const TW = 260;
  const crossed = tx + TW / 2 > 900;
  const amt = clamp01((tx + TW / 2 - 820) / 260);
  const handoff = S.on('28.60s') ? S.lin('28.60s', 30) : 0; // the effect hands over to plain lilac by "exact." (29.60 s)
  const fxOn = S.on('22.80s') && !S.on('29.60s');
  const tokC = mix(C.blue, C.violet, handoff);
  const ceilOut = S.on('25.76s') ? S.lin('25.76s', 18) : 0;
  // the band of allowed inputs
  const BX = 200, BY = 800, step = 100, NT = 15;
  const ok = S.on('34.40s') ? S.ease('34.40s', 12) : 0;
  const bare = S.on('36.08s') ? S.lin('36.08s', 10) : 0;
  return (
    <>
      <H color={C.violet} at="0.20s">Contracts, in one frame</H>
      {S.on('3.12s') ? (
        <div style={{opacity: S.lin('3.12s', 12)}}>
          <Panel x={X} y={Y} w={780} s={s} lines={[
            {t: 'use creusot_std::prelude::*;', m: 'c'}, {t: ''},
            {t: '#[requires(x@ < i64::MAX@)]', m: 'k', dy: lift}, {t: '#[ensures(result@ == x@ + 1)]', m: 'k', dy: lift},
            {t: 'pub fn add_one(x: i64) -> i64 {', m: 'c'}, {t: '    x + 1', m: 'c'}, {t: '}', m: 'c'},
          ]} />
          {S.on('6.32s') ? <ColBox g={g} line={3} a={0} b={27} c={C.violet} kind="under" o={S.lin('6.32s', 10)} /> : null}
          {S.on('10.88s') ? <ColBox g={g} line={4} a={0} b={29} c={C.violet} kind="under" o={S.lin('10.88s', 10)} /> : null}
          {S.on('15.44s') ? <ColBox g={g} line={4} a={10} b={16} c={C.violet} kind="ring" o={S.lin('15.44s', 10)} /> : null}
          {S.on('15.44s') ? <ColBox g={g} line={5} a={23} b={29} c={C.violet} kind="ring" o={S.lin('15.44s', 10, 8)} /> : null}
          {[[3, 12], [3, 24], [4, 16], [4, 22]].map(([l, c], i) => <ColBox key={i} g={g} line={l} a={c} b={c + 1} c={C.gold} pad={2} o={atLit} />)}
        </div>
      ) : null}
      <Svg>
        <Arrow x1={g.col(15) + 6} y1={g.line(5) - 2} x2={g.col(25)} y2={g.line(5) + 6} at="15.44s" d={4} color={C.violet} w={3} bend={-22} dur={12} />
      </Svg>
      <In at="6.32s" x={930} y={g.line(3) - 26} w={900} from="left">
        <div style={{...txt(30, 600, C.text)}}><span style={{color: C.violet, fontWeight: 800}}>precondition:</span> what every caller must promise</div>
      </In>
      <In at="10.88s" x={930} y={g.line(4) + 22} w={900} from="left">
        <div style={{...txt(30, 600, C.text)}}><span style={{color: C.violet, fontWeight: 800}}>postcondition:</span> what the function promises back</div>
      </In>
      {/* the token, its ceiling, and the @ */}
      {S.on('21.44s') && demoO > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: demoO * S.lin('21.44s', 12)}}>
          <Svg>
            <line x1={160} y1={740} x2={880} y2={740} stroke={C.gold} strokeWidth={6} strokeLinecap="round" />
            <line x1={880} y1={740} x2={1640} y2={740} stroke={C.gold} strokeWidth={6} strokeLinecap="round" opacity={1 - ceilOut} />
            <text x={160} y={722} fill={C.gold} fontFamily={MONO} fontSize={30} fontWeight={700}>i64::MAX</text>
          </Svg>
          <Fx x={160} y={770} w={1560} h={130} effects={fxOn ? [tint({color: '#b39dff', amount: clamp01(amt * (1 - handoff))})] : []}>
            <div style={{position: 'absolute', left: tx - 160, top: 20, width: TW, height: 90, borderRadius: 20, background: rgba(tokC, 0.2), border: `4px solid ${tokC}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(36, 700, tokC, true)}}>
              {crossed ? 'x@ : Int' : 'x: i64'}
            </div>
          </Fx>
          {S.on('22.80s') ? <div style={{position: 'absolute', left: 840, top: 700, ...txt(220, 700, C.violet, true), lineHeight: 1, opacity: 0.9 * S.lin('22.80s', 10), WebkitTextStroke: `3px ${C.violet}`, color: 'transparent'}}>@</div> : null}
          <div style={{position: 'absolute', left: 240, top: 922, ...txt(30, 700, C.blue)}}>machine integer</div>
          {S.on('22.80s') ? <div style={{position: 'absolute', left: 1220, top: 922, ...txt(30, 700, C.violet), opacity: S.lin('22.80s', 12, 10)}}>mathematical integer</div> : null}
          {S.on('25.76s') ? <div style={{position: 'absolute', left: 1220, top: 680, ...txt(28, 600, C.violet), fontStyle: 'italic', opacity: ceilOut}}>no ceiling</div> : null}
        </div>
      ) : null}
      {/* the inputs the precondition allows */}
      {S.on('31.96s') ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('31.96s', 12)}}>
          <div style={{position: 'absolute', left: BX, top: BY - 96, ...txt(30, 700, C.violet)}}>inputs the precondition allows</div>
          <Svg>
            <rect x={BX} y={BY - 22} width={step * (NT - 1)} height={44} rx={22} fill={rgba(C.violet, 0.4)} stroke={C.violet} strokeWidth={3} />
            {Array.from({length: NT + 1}, (_, k) => (
              <line key={k} x1={BX + k * step} y1={BY + 28} x2={BX + k * step} y2={BY + 48} stroke={k === NT ? C.gold : C.dim} strokeWidth={4} />
            ))}
            <text x={BX} y={BY + 84} fill={C.dim} fontFamily={MONO} fontSize={26} textAnchor="middle">i64::MIN</text>
            <text x={BX + NT * step} y={BY + 84} fill={C.gold} fontFamily={MONO} fontSize={28} fontWeight={700} textAnchor="middle">i64::MAX</text>
            {ok > 0 ? Array.from({length: NT}, (_, k) => (
              <path key={k} d={`M${BX + k * step - 10},${BY - 2} l7,8 l14,-16`} fill="none" stroke={C.green} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" opacity={ok} />
            )) : null}
            {bare > 0 ? <circle cx={BX + NT * step} cy={BY} r={26} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="6 6" opacity={bare} /> : null}
          </Svg>
        </div>
      ) : null}
      {S.on('21.44s') ? <Illus x={1600} y={940} at="21.44s" /> : null}
    </>
  );
};
