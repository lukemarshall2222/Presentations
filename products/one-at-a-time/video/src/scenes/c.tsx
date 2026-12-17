// Chapter 2, entries: 4-1 (the shutter), 5-1 (two views of the stock).
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, T, Svg} from '../kit';
import {Src, Title, ly} from '../pat';
import {Kiosk, Person, Rail, Ground, Lbl, kgeo, mix, clamp01, bell, WAIT_DECL, WAIT_BODY, WAIT_OWN, INCBY_SPEC, INCBY_BODY} from '../kiosk';

// ---------------------------------------------------------------- 4-1 · the shutter
const K = {cx: 1430, by: 840, w: 380, h: 320};
export const S0201: React.FC = () => {
  const S = useS();
  const g = kgeo(K.cx, K.by, K.w, K.h);
  // shutter: down until Release, up, then down again after the take
  const up = S.ease('release', 26, 14) * (1 - S.ease('take', 24, 50));
  const open = S.on('release', 30) && !S.on('take', 56);
  const walkIn = S.ease('wait', 34);
  const toWin = S.ease('take', 24);
  const leave = S.ease('take', 30, 80);
  const railX = g.x0 - 190;
  const px = S.on('take') ? mix(mix(railX + 65, K.cx, toWin), railX + 65, leave) : mix(1000, railX + 65, walkIn);
  const pull = S.on('release') ? bell(S.lin('release', 30)) : 0;
  const guard = open ? 'True' : 'False';
  const holdCard = S.on('take', 26) && !S.on('take', 120) ? 'State' : undefined;
  return (
    <>
      <Title at="code">Entries and barriers</Title>
      <Src x={100} y={180} w={830} s={19} title="a protected type with an entry (comments shortened)" lines={WAIT_DECL} at="code" out="release"
        hl={[{at: 'code', a: 5, b: 7, c: C.teal, until: 'barrier'}, {at: 'barrier', a: 14, b: 14, c: C.gold}]} />
      <Src x={100} y={180} w={830} s={19} title="its body: the entry and Release (comments shortened)" lines={WAIT_BODY} at="release"
        hl={[{at: 'release', a: 11, b: 16, c: C.teal, until: 'take'}, {at: 'take', a: 1, b: 9, c: C.green, until: 'susp'}, {at: S.at('take', 50), a: 8, b: 8, c: C.green}]} />
      <Svg>
        <Ground by={K.by} x1={940} x2={1860} />
        <Rail x={railX} by={K.by} w={130} />
        <Kiosk cx={K.cx} by={K.by} w={K.w} h={K.h} down={1 - up} sign={open ? 'OPEN' : 'CLOSED'} signC={open ? C.green : C.red}
          stock={[{t: 'State', v: '42', o: S.on('take', 26) ? 0 : 1}, {t: 'TheGuard', v: guard, c: open ? C.green : C.red}]} />
        {/* the cord, pulled by another caller */}
        {S.on('release') ? (
          <g opacity={1 - S.lin('take', 14, 40)}>
            <line x1={g.wx + g.ww + 6} y1={g.wy + 6} x2={g.wx + g.ww + 6} y2={g.wy + g.wh + 40 + 14 * pull} stroke={C.slate} strokeWidth={3} />
            <circle cx={g.wx + g.ww + 6} cy={g.wy + g.wh + 46 + 14 * pull} r={7} fill={C.slate} />
            <Person x={g.x0 + K.w + 70} by={K.by} c={C.slate} label="calls Release" />
          </g>
        ) : null}
        {S.on('wait') ? <Person x={px} by={K.by} hold={holdCard} holdC={C.teal} /> : null}
      </Svg>
      <Lbl at="barrier" d={10} x={K.cx - 220} y={K.by + 34} w={440} c={open ? C.green : C.red} s={22} mono center out="susp">TheGuard = {guard}</Lbl>
      <Lbl at="wait" d={20} x={railX - 100} y={K.by - 200} w={330} c={C.blue} s={22} center out="release">waiting on GetDataWhenReady</Lbl>
      <Lbl at="barrier" d={16} x={1000} y={200} w={820} c={C.gold} s={24} out="wait">the barrier: one Boolean element, no expressions</Lbl>
      <Lbl at="take" d={60} x={1000} y={200} w={820} c={C.green} s={24} out="susp">closed again: each value is read once</Lbl>
      <Src x={1000} y={900} w={820} s={20} title="its object's own annotation" lines={WAIT_OWN} at="susp" />
      {S.on('susp') ? (
        <>
          <In at="susp" d={24} x={520} y={720} from="pop">
            <div style={{padding: '6px 14px', borderRadius: 8, background: rgba(C.violet, 0.14), border: `2px solid ${C.violet}`, fontFamily: MONO, fontSize: 20, fontWeight: 700, color: C.violet, whiteSpace: 'nowrap'}}>--# declare suspends =&gt; WaitFor</div>
          </In>
          <Lbl at="susp" d={44} x={1000} y={200} w={820} c={C.teal} s={24}>suspendable on the object, suspends on the caller: checked against each other</Lbl>
        </>
      ) : null}
      {S.on('susp', 34) ? (
        <>
        <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <path d={`M920,742 C990,742 ${railX + 10},${K.by - 120} ${railX + 44},${K.by - 100}`} fill="none" stroke={C.violet} strokeWidth={2.5} strokeDasharray="6 7" opacity={S.lin('susp', 16, 34)} />
          <path d={`M910,760 C1000,860 1000,940 1000,955`} fill="none" stroke={C.teal} strokeWidth={2.5} strokeDasharray="6 7" opacity={S.lin('susp', 16, 44)} />
        </svg>
        </>
      ) : null}
      {void FONT}{void T}{void ly}{void clamp01}
    </>
  );
};

// ---------------------------------------------------------------- 5-1 · two views of the stock
const VX = 1000, VY = 210, VW = 820, VH = 560;
export const S0202: React.FC = () => {
  const S = useS();
  const turn = S.ease('inside', 30);
  const count = S.ease('count', 22);
  const data = S.ease('data', 22);
  const plain = S.lin('plain', 16);
  const bxC = {x: VX + 70, y: VY + 230, w: 300, h: 130}, bxD = {x: VX + 440, y: VY + 230, w: 320, h: 130};
  const boxStroke = (c: string) => (plain > 0 ? `rgb(${Math.round(mix(94, 154, plain))},${Math.round(mix(196, 163, plain))},${Math.round(mix(182, 181, plain))})` : c);
  return (
    <>
      <Title at="outside">The body, and its second annotation</Title>
      <Src x={100} y={200} w={820} s={22} title="as callers see it" lines={INCBY_SPEC} at="outside" hl={[{at: 'outside', a: 2, b: 3, c: C.violet, until: 'inside'}]} />
      <Src x={100} y={400} w={820} s={22} title="its body" lines={INCBY_BODY} at="inside"
        hl={[{at: 'count', a: 3, b: 3, c: C.violet, until: 'data'}, {at: 'data', a: 4, b: 4, c: C.violet, until: 'views'}, {at: 'plain', a: 7, b: 8, c: C.green}]} />
      {/* the view: customer's side (kiosk front) slides away; the clerk's side slides in */}
      <div style={{position: 'absolute', left: VX, top: VY, width: VW, height: VH, overflow: 'hidden', color: C.text}}>
        <div style={{position: 'absolute', left: -VW * turn, top: 0, width: VW, height: VH, opacity: 1 - turn}}>
          <svg viewBox={`${VX} ${VY} ${VW} ${VH}`} width={VW} height={VH}>
            <Kiosk cx={VX + VW / 2} by={VY + VH - 40} w={420} h={400} stock={[{t: 'Accumulator', v: '', c: C.teal}]} />
            <line x1={VX + 40} y1={VY + VH - 40} x2={VX + VW - 40} y2={VY + VH - 40} stroke="#3a404d" strokeWidth={3} />
            <text x={VX + VW / 2} y={VY + 40} textAnchor="middle" fontFamily={FONT} fontSize={24} fontWeight={700} fill={C.dim}>the customer's side: one closed box</text>
          </svg>
        </div>
        {turn > 0.01 ? (
          <div style={{position: 'absolute', left: VW * (1 - turn), top: 0, width: VW, height: VH}}>
            <svg viewBox={`${VX} ${VY} ${VW} ${VH}`} width={VW} height={VH}>
              <rect x={VX + 10} y={VY + 10} width={VW - 20} height={VH - 20} rx={16} fill={rgba(C.teal, 0.06)} stroke={rgba(C.teal, 0.5)} strokeWidth={2} />
              <text x={VX + VW / 2} y={VY + 50} textAnchor="middle" fontFamily={FONT} fontSize={24} fontWeight={700} fill={C.dim}>the clerk's side: the elements</text>
              <line x1={VX + 40} y1={bxC.y + bxC.h + 10} x2={VX + VW - 40} y2={bxC.y + bxC.h + 10} stroke={rgba(C.teal, 0.6)} strokeWidth={4} />
              {[{b: bxC, t: 'CallCount'}, {b: bxD, t: 'TheStoredData'}].map(({b, t}, i) => (
                <g key={i}>
                  <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={10} fill={rgba(plain > 0.5 ? C.slate : C.teal, 0.14)} stroke={boxStroke(C.teal)} strokeWidth={3} />
                  <text x={b.x + b.w / 2} y={b.y + b.h / 2 + 9} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={700} fill={C.text}>{t}</text>
                </g>
              ))}
              {/* CallCount from itself */}
              {count > 0.01 ? <path d={`M${bxC.x + 90},${bxC.y} C${bxC.x + 60},${bxC.y - 110} ${bxC.x + 240},${bxC.y - 110} ${bxC.x + 210},${bxC.y - 6}`} fill="none" stroke={C.violet} strokeWidth={4} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - count} /> : null}
              {count > 0.95 ? <path d={`M${bxC.x + 210},${bxC.y - 6} l-12,-12 M${bxC.x + 210},${bxC.y - 6} l10,-14`} stroke={C.violet} strokeWidth={4} strokeLinecap="round" /> : null}
              {/* TheStoredData from itself and X */}
              {data > 0.01 ? (
                <g>
                  <path d={`M${bxD.x + 90},${bxD.y} C${bxD.x + 60},${bxD.y - 110} ${bxD.x + 240},${bxD.y - 110} ${bxD.x + 210},${bxD.y - 6}`} fill="none" stroke={C.violet} strokeWidth={4} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - data} />
                  <rect x={bxD.x + 90} y={bxD.y + bxD.h + 90} width={80} height={56} rx={8} fill={rgba(C.gold, 0.2)} stroke={C.gold} strokeWidth={2.5} opacity={clamp01(data * 2)} />
                  <text x={bxD.x + 130} y={bxD.y + bxD.h + 128} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={800} fill={C.text} opacity={clamp01(data * 2)}>X</text>
                  <line x1={bxD.x + 130} y1={bxD.y + bxD.h + 88} x2={bxD.x + 130} y2={mix(bxD.y + bxD.h + 88, bxD.y + bxD.h + 8, data)} stroke={C.violet} strokeWidth={4} />
                </g>
              ) : null}
            </svg>
          </div>
        ) : null}
      </div>
      {/* the bracket: one view for callers, a precise one inside */}
      <In at="views" x={60} y={210} from="fade">
        <div style={{width: 24, height: 470, borderLeft: `4px solid ${C.violet}`, borderTop: `4px solid ${C.violet}`, borderBottom: `4px solid ${C.violet}`, borderRadius: '10px 0 0 10px', color: C.text}} />
      </In>
      <Lbl at="views" d={10} x={100} y={860} w={820} c={C.violet} s={26}>one view for callers, a precise one inside, and the checker holds the two together</Lbl>
      <Lbl at="plain" d={12} x={VX + 40} y={VY + VH + 30} w={VW - 80} c={C.slate} s={24} center>inside the body: plain variables, as in sequential SPARK</Lbl>
    </>
  );
};
