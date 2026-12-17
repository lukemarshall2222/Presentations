// Chapter 4, from outside: 7-1 (the type name becomes the object), 8-1 (a parcel through the window).
import React from 'react';
import {sphere} from '@remotion/effects/sphere';
import {C, FONT, MONO, rgba, useS, In, T, Svg} from '../kit';
import {Fx, Illus} from '../fx';
import {Src, Title, ly} from '../pat';
import {Kiosk, Person, Rail, Ground, Lbl, Chip2, Cross, Tick, kgeo, mix, clamp01, bell, PT_CALL, ENTRY_TPL, ENTRY_FIX, TASK_LOOP} from '../kiosk';

/** One word that turns into a glass bead and settles as another word (sphere), over frames [t0, t0+dur]:
    the flat word crossfades into the bead, the word swaps at the midpoint, and the bead crossfades back to flat. */
const BeadWord: React.FC<{x: number; y: number; from: string; to: string; t0: number; dur?: number; c?: string; s?: number}> = ({x, y, from, to, t0, dur = 34, c = C.violet, s = 30}) => {
  const S = useS();
  const W = 96, H = 96;
  const u = clamp01((S.f - t0) / dur);
  const word = u < 0.5 ? from : to;
  const col = u >= 0.5 ? C.teal : c;
  const b = bell(u);
  const flat = <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: s, fontWeight: 800, color: col}}>{word}</div>;
  const bead = <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: s, fontWeight: 800, color: col, background: rgba(c, 0.22)}}>{word}</div>;
  return (
    <div style={{position: 'absolute', left: x - W / 2, top: y - H / 2, width: W, height: H, color: C.text}}>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - b}}>{flat}</div>
      {b > 0.01 ? <div style={{position: 'absolute', inset: 0, opacity: b}}><Fx w={W} h={H} effects={[sphere({radius: 46, shading: 0.45})]}>{bead}</Fx></div> : null}
    </div>
  );
};

// ---------------------------------------------------------------- 7-1 · the type name becomes the object
const K = {cx: 1430, by: 820, w: 320, h: 290};
export const S0401: React.FC = () => {
  const S = useS();
  const g = kgeo(K.cx, K.by, K.w, K.h);
  const walk = S.ease('call', 30, 10);
  const two = S.sp('two', 0, {damping: 12, stiffness: 120});
  const AY = 660; // the annotation copy, under the code
  const t1 = S.at('sub', 24), t2 = S.at('sub', 58);
  return (
    <>
      <Title at="call">Calling from outside</Title>
      <Src x={100} y={190} w={640} s={24} title="calling a protected operation" lines={PT_CALL} at="call"
        hl={[{at: 'call', a: 9, b: 9, c: C.blue, until: 'sub'}, {at: 'sub', a: 4, b: 5, c: C.violet, until: 'expr'}]} />
      <Svg>
        <Ground by={K.by} x1={1100} x2={1880} />
        {/* the blueprint behind the kiosk: the type */}
        <g opacity={S.lin('call', 14)}>
          <rect x={g.x0 - 50} y={g.top - 120} width={K.w + 20} height={K.h + 40} rx={10} fill={rgba(C.teal, 0.04)} stroke={rgba(C.teal, 0.55)} strokeWidth={2} strokeDasharray="8 8" />
          <text x={g.x0 - 36} y={g.top - 92} fontFamily={MONO} fontSize={22} fontWeight={700} fill={rgba(C.teal, 0.8)}>PT</text>
        </g>
        <Kiosk cx={K.cx} by={K.by} w={K.w} h={K.h} name="PO" stock={[{t: 'Data'}]} />
        <Person x={mix(1160, K.cx, walk)} by={K.by} o={S.lin('call', 10)} />
        {S.on('two') ? (
          <g opacity={clamp01(two * 1.5)} transform={`translate(0 ${(1 - two) * 40})`}>
            <Kiosk cx={1760} by={K.by} w={200} h={230} name="PO2" stock={[{t: 'Data'}]} />
          </g>
        ) : null}
        {/* each call to its own kiosk */}
        {S.on('two', 20) ? (
          <g stroke={C.violet} strokeWidth={3} fill="none" strokeDasharray="6 7" opacity={S.lin('two', 12, 20) * (1 - S.lin('expr', 10))}>
            <path d={`M 560,${AY} C 900,${AY - 60} 1200,520 ${K.cx - 40},${g.top + 10}`} />
            <path d={`M 560,${AY + 60} C 1000,${AY + 80} 1500,640 1730,${K.by - 230 + 20}`} />
          </g>
        ) : null}
      </Svg>
      {/* the annotation, read at the call */}
      <In at="sub" x={100} y={AY - 34} from="fade" out="expr">
        <div style={{display: 'flex', alignItems: 'center', gap: 0, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.violet, whiteSpace: 'nowrap', height: 70}}>
          <span>--# derives&nbsp;</span><span style={{display: 'inline-block', width: 60}} /><span>&nbsp;from&nbsp;</span><span style={{display: 'inline-block', width: 60}} /><span>;</span>
        </div>
      </In>
      {S.on('sub') ? (
        <div style={{opacity: 1 - S.lin('expr', 8), color: C.text}}>
          <BeadWord x={100 + 30 * 0.6 * 12 + 30} y={AY} from="PT" to="PO" t0={t1} />
          <BeadWord x={100 + 30 * 0.6 * 12 + 60 + 30 * 0.6 * 6 + 30} y={AY} from="PT" to="PO" t0={t2} />
        </div>
      ) : null}
      <Lbl at="sub" d={92} x={100} y={AY + 46} c={C.teal} s={22} out="two">this object</Lbl>
      <In at="two" d={20} x={100} y={AY + 46} from="fade" out="expr">
        <div style={{fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.violet}}>PO2.Modify;  →  --# derives PO2 from PO2;</div>
      </In>
      <Illus x={1660} y={K.by + 30} t="for example" at="two" d={10} />
      {/* never inside an expression */}
      <In at="expr" x={100} y={640} w={820} from="up">
        <div style={{display: 'flex', flexDirection: 'column', gap: 14, color: C.text}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <div style={{padding: '8px 16px', borderRadius: 10, background: '#111318', border: `2px solid ${C.red}`, fontFamily: MONO, fontSize: 26, color: C.text}}>if Store.Get &lt; Store.Get then</div>
            <Cross size={44} />
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <div style={{padding: '8px 16px', borderRadius: 10, background: '#111318', border: `2px solid ${C.green}`, fontFamily: MONO, fontSize: 26, color: C.text}}>V := Store.Get;</div>
            <Tick size={44} />
          </div>
        </div>
      </In>
      <Illus x={560} y={600} t="for example" at="expr" />
      <Lbl at="expr" d={30} x={100} y={820} w={820} c={C.dim} s={22}>a shared value can change between two reads</Lbl>
      <In at="rename" x={100} y={900} from="up"><Chip2 c={C.slate}>no renaming: part of the prefix is an object</Chip2></In>
      {void FONT}{void T}{void ly}{void Rail}
    </>
  );
};

// ---------------------------------------------------------------- 8-1 · a parcel through the window
const K8 = {cx: 960, by: 860, w: 320, h: 300};
const TX = 1250, TY = 150, TS = 16;
export const S0402: React.FC = () => {
  const S = useS();
  const g = kgeo(K8.cx, K8.by, K8.w, K8.h);
  const railX = g.x0 - 180;
  const up = S.ease('signal', 22, 40) * (1 - S.ease('take', 22, 60));
  const open = S.on('signal', 50) && !S.on('take', 66);
  const sigWalk = S.ease('signal', 30);
  const parcel = S.ease('signal', 24, 24);
  const got = S.on('take', 26);
  const toWin = S.ease('take', 24);
  const loop = S.on('take', 60) ? clamp01((S.f - S.at('take', 60)) / 70) : 0;
  const px = S.on('take') ? (loop > 0 ? mix(K8.cx, railX + 65, clamp01(loop * 1.6)) - 220 * bell(loop) : mix(railX + 65, K8.cx, toWin)) : railX + 65;
  const strikeY = (i: number) => TY + ly(TS, i) + TS * 0.75;
  const cw = TS * 0.6;
  return (
    <>
      <Title at="code">Waiting at an entry</Title>
      <Src x={100} y={190} w={560} s={22} title="the waiting task's body (Q.Data, corrected)" lines={TASK_LOOP} at="code"
        hl={[{at: 'code', a: 5, b: 5, c: C.blue, until: 'fix'}, {at: 'fix', a: 2, b: 2, c: C.green}]} />
      <Src x={TX} y={TY} w={640} s={TS} title="release by entry: the protected object" lines={ENTRY_TPL} at="code" d={10}
        hl={[{at: 'signal', a: 7, b: 9, c: C.teal, until: 'take'}, {at: 'take', a: 11, b: 13, c: C.teal, until: 'fix'}, {at: 'fix', a: 11, b: 13, c: C.red}]} />
      {S.on('fix', 14) ? (
        <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          {[{i: 11, n: 23}, {i: 12, n: 28}].map(({i, n}) => (
            <line key={i} x1={TX + TS * 1.15 + 6 * cw} y1={strikeY(i)} x2={mix(TX + TS * 1.15 + 6 * cw, TX + TS * 1.15 + n * cw, S.ease('fix', 14, 14))} y2={strikeY(i)} stroke={C.red} strokeWidth={3} />
          ))}
        </svg>
      ) : null}
      <Src x={TX} y={700} w={640} s={20} title="the entry's annotation, corrected" lines={ENTRY_FIX} at="fix" d={30} />
      <Lbl at="fix" d={50} x={TX} y={800} w={640} c={C.green} s={22}>closing the barrier writes the object</Lbl>
      <Svg>
        <Ground by={K8.by} x1={560} x2={1230} />
        <Rail x={railX} by={K8.by} w={130} />
        <Kiosk cx={K8.cx} by={K8.by} w={K8.w} h={K8.h} name="PO" down={1 - up} sign={open ? 'OPEN' : 'CLOSED'} signC={open ? C.green : C.red}
          stock={parcel > 0.98 && !got ? [{t: 'TheData', v: 'D', c: C.gold}] : []} />
        {/* the signaller hands a parcel through a side slot */}
        {S.on('signal') ? (
          <g opacity={1 - S.lin('take', 16, 30)}>
            <Person x={mix(1230, g.x0 + K8.w + 50, sigWalk)} by={K8.by} c={C.slate} label="calls Signal" />
            {parcel < 0.98 ? (
              <g transform={`translate(${mix(g.x0 + K8.w + 70, g.wx + g.ww - 60, parcel)} ${mix(K8.by - 70, g.shelfY - 30, parcel)})`}>
                <rect x={-24} y={-18} width={48} height={36} rx={5} fill={rgba(C.gold, 0.25)} stroke={C.gold} strokeWidth={2.5} />
                <text x={0} y={7} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.text}>D</text>
              </g>
            ) : null}
          </g>
        ) : null}
        <Person x={px} by={K8.by} hold={got ? 'D' : undefined} holdC={C.gold} />
      </Svg>
      <Lbl at="code" d={30} x={railX - 120} y={K8.by + 34} w={380} c={C.blue} s={22} center out="signal">loops on Q.PO.Wait</Lbl>
      <Lbl at="signal" d={50} x={100} y={620} c={C.green} s={24} out="take">the barrier opens</Lbl>
      <Lbl at="take" d={20} x={100} y={620} c={C.teal} s={24} out="fix">takes D; the barrier closes behind it</Lbl>
      <In at="fix" d={40} x={100} y={530} from="pop">
        <div style={{display: 'inline-block', padding: '4px 12px', borderRadius: 8, border: `2px solid ${C.green}`, fontFamily: FONT, fontSize: 20, fontWeight: 800, letterSpacing: 2, color: C.green, textTransform: 'uppercase'}}>corrected: Q, not P</div>
      </In>
    </>
  );
};
