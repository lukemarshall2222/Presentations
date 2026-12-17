// Chapter 1, declaring: 2-1 (stock behind a curtain), 2-2 (one design, two kiosks), 3-1 (pause: one entry).
import React from 'react';
import {flannel} from '@remotion/effects/flannel';
import {C, FONT, MONO, rgba, useS, In, T, Svg, Ring as Countdown} from '../kit';
import {Fx, Illus} from '../fx';
import {Src, Title, Cap, ly} from '../pat';
import {Kiosk, Person, Rail, HeightPost, Ground, Lbl, Chip2, kgeo, mix, clamp01, bell,
  STORE, ACCUMULATOR, ACC_SUBTYPES, ACC_OBJ, ACC_OWN} from '../kiosk';

/** A small sign hanging from the top of a window. */
export const HangSign: React.FC<{x: number; y: number; t: string; c?: string; o?: number; w?: number}> = ({x, y, t, c = C.teal, o = 1, w}) => {
  const ww = w ?? t.length * 12 + 22;
  return (
    <g opacity={o}>
      <line x1={x + 8} y1={y - 12} x2={x + 8} y2={y} stroke={c} strokeWidth={1.5} />
      <line x1={x + ww - 8} y1={y - 12} x2={x + ww - 8} y2={y} stroke={c} strokeWidth={1.5} />
      <rect x={x} y={y} width={ww} height={28} rx={5} fill={rgba(c, 0.18)} stroke={c} strokeWidth={2} />
      <text x={x + ww / 2} y={y + 20} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={700} fill={C.text}>{t}</text>
    </g>
  );
};

// ---------------------------------------------------------------- 2-1 · stock behind a curtain
const K1 = {cx: 1420, by: 880, w: 380, h: 330};
export const S0101: React.FC = () => {
  const S = useS();
  const g = kgeo(K1.cx, K1.by, K1.w, K1.h);
  const roofTop = g.top - 44;
  const post = S.ease('prio', 26);
  const ops = S.lin('ops', 12);
  const slide = S.ease('data', 24);
  const cur = S.ease('curtain', 34);
  const PX = 100, PY = 190, PS = 24;
  const thisY = PY + ly(PS, 5) + PS * 0.75;
  const thisP = S.ease('this', 24);
  const cw = Math.round((g.ww - 70) * cur);
  return (
    <>
      <Title at="code">Declaring a protected type</Title>
      <Src x={PX} y={PY} w={760} s={PS} title="a protected type" lines={STORE} at="code"
        hl={[{at: 'prio', a: 3, b: 3, c: C.gold, until: 'ops'}, {at: 'ops', a: 5, b: 10, c: C.teal, until: 'data'}, {at: 'data', a: 13, b: 13, c: C.green, until: 'this'}, {at: 'this', a: 6, b: 10, c: C.violet, until: 'rules'}]} />
      <Svg>
        <Ground by={K1.by} x1={1060} x2={1840} />
        <Kiosk cx={K1.cx} by={K1.by} w={K1.w} h={K1.h} draw={S.ease('code', 30, 6)} clerk
          stock={S.on('data') ? [{t: 'TheStoredData', v: '0', c: C.green, o: clamp01(slide * 1.5)}] : []} />
        <g transform={`translate(${(1 - slide) * 160} 0)`} />
        <HeightPost x={g.x0 + K1.w + 70} by={K1.by} top={roofTop} label="10" grow={post} o={S.lin('prio', 6)} />
        {post > 0.95 ? <line x1={g.x0 + K1.w + 22} y1={roofTop} x2={g.x0 + K1.w + 66} y2={roofTop} stroke={C.gold} strokeWidth={2} strokeDasharray="5 5" /> : null}
        <HangSign x={g.wx + 20} y={g.top + 4} t="Get" o={ops} />
        <HangSign x={g.wx + 86} y={g.top + 4} t="Put" o={ops} />
        {/* "this object": a dotted lilac line from the annotation to the kiosk */}
        {thisP > 0.01 ? (
          <g opacity={1 - S.lin('rules', 10, 20)}>
            <path d={`M${PX + 600},${thisY} C${PX + 860},${thisY - 60} ${g.x0 - 120},${g.top - 60} ${g.x0 - 8},${g.top + 30}`} fill="none" stroke={C.violet} strokeWidth={3} strokeDasharray="4 8"
              pathLength={1} strokeDashoffset={0} opacity={thisP} />
          </g>
        ) : null}
      </Svg>
      {/* the curtain: a cloth with a flannel weave drawn across the stock */}
      {cw > 2 ? (
        <Fx x={g.wx + 64} y={g.wy + 4} w={cw} h={g.wh - 10} effects={[flannel({amount: 0.85, size: 40, softness: 0.3, baseColor: '#2f6e66', stripeColor: '#123430'})]}>
          <div style={{position: 'absolute', inset: 0, background: '#2f6e66', color: C.text}} />
        </Fx>
      ) : null}
      {cw > 2 ? <div style={{position: 'absolute', left: g.wx + 58, top: g.wy - 2, width: g.ww - 60, height: 6, borderRadius: 3, background: C.slate, color: C.text}} /> : null}
      <Lbl at="data" d={8} x={g.x0 - 10} y={g.top - 120} c={C.green} s={22} out="curtain">initialised here: := 0</Lbl>
      <Lbl at="curtain" d={16} x={g.x0 - 30} y={g.top - 120} c={C.teal} s={22}>private: only the body sees this</Lbl>
      <Lbl at="this" d={14} x={PX + 790} y={thisY - 70} c={C.violet} s={24} out="rules">this object</Lbl>
      <In at="rules" x={PX} y={780} w={1700} from="up">
        <div style={{display: 'flex', gap: 14, flexWrap: 'wrap', color: C.text}}>
          <Chip2 c={C.teal}>in a package spec</Chip2>
          <Chip2 c={C.gold}>priority first</Chip2>
          <Chip2 c={C.green}>data initialised at declaration</Chip2>
          <Chip2 c={C.teal}>at least one operation</Chip2>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- 2-2 · one design, two kiosks
const KA = {cx: 1250, by: 880, w: 280, h: 250};
const KB = {cx: 1620, by: 880, w: 280, h: 360};
export const S0102: React.FC = () => {
  const S = useS();
  const ga = kgeo(KA.cx, KA.by, KA.w, KA.h), gb = kgeo(KB.cx, KB.by, KB.w, KB.h);
  const pop = S.sp('sub', 6, {damping: 12, stiffness: 120});
  const bDim = S.lin('obj', 16);
  const ownP = S.ease('own', 20);
  const prioLine = S.ease('own', 24, 60);
  return (
    <>
      <Title at="code">Subtypes and objects</Title>
      <Src x={100} y={180} w={820} s={17} title="a protected type with discriminants (end-of-line comments omitted)" lines={ACCUMULATOR} at="code" out="sub"
        hl={[{at: 'code', a: 1, b: 2, c: C.gold}]} />
      <Src x={100} y={190} w={820} s={20} title="its subtypes" lines={ACC_SUBTYPES} at="sub" />
      <Src x={100} y={340} w={820} s={20} title="the object" lines={ACC_OBJ} at="obj" />
      <Src x={100} y={440} w={820} s={20} title="its package's own annotation" lines={ACC_OWN} at="own" />
      {S.on('own') ? (
        <>
          {/* the type, not the subtype */}
          <Lbl at="own" d={20} x={420} y={530} c={C.red} s={22} mono><span style={{textDecoration: 'line-through'}}>SmallLowAccumulator</span></Lbl>
          <Lbl at="own" d={30} x={690} y={530} c={C.green} s={22}>the type, not the subtype</Lbl>
          <Lbl at="own" d={44} x={100} y={530} c={C.teal} s={22}>marked protected</Lbl>
        </>
      ) : null}
      <Svg>
        <Ground by={KA.by} x1={1060} x2={1840} />
        {S.on('sub') ? (
          <g transform={`translate(0 ${(1 - pop) * 60})`} opacity={clamp01(pop * 1.5)}>
            <Kiosk cx={KA.cx} by={KA.by} w={KA.w} h={KA.h} stock={[{t: 'Data', v: '0'}]} name={S.on('obj') ? 'TheAccumulator' : undefined} />
            <HeightPost x={KA.cx - KA.w / 2 - 50} by={KA.by} top={ga.top - 44} label="10" />
            <g opacity={1 - 0.75 * bDim}>
              <Kiosk cx={KB.cx} by={KB.by} w={KB.w} h={KB.h} stock={[{t: 'Data', v: '100'}]} />
              <HeightPost x={KB.cx + KB.w / 2 + 40} by={KB.by} top={gb.top - 44} label="20" />
            </g>
          </g>
        ) : null}
        {/* priority => 10 lines up with the roof mark */}
        {prioLine > 0.01 ? <line x1={870} y1={470} x2={mix(870, KA.cx - KA.w / 2 - 50, prioLine)} y2={mix(470, ga.top - 44, prioLine)} stroke={C.gold} strokeWidth={3} strokeDasharray="8 7" /> : null}
      </Svg>
      <Lbl at="sub" d={20} x={KA.cx - 140} y={KA.by + 20} w={280} c={C.dim} s={20} center>SmallLowAccumulator</Lbl>
      <Lbl at="sub" d={24} x={KB.cx - 140} y={KB.by + 20} w={280} c={C.dim} s={20} center out="obj">LargeHighAccumulator</Lbl>
      <Lbl at="sub" d={30} x={1180} y={200} c={C.dim} s={22} out="own">one design, two kiosks</Lbl>
      <In at="twice" x={100} y={640} w={820} from="up">
        <T s={26} w={700} c={C.gold}>the priority, stated twice</T>
        <T s={24} w={500} c={C.text} style={{marginTop: 6}}>so the ceiling check works from specifications alone: the package body is never opened</T>
      </In>
      <In at="fixed" x={100} y={800} w={820} from="up">
        <div style={{display: 'flex', alignItems: 'center', gap: 16, color: C.text}}>
          <svg width={110} height={80} viewBox="0 0 110 80">
            <rect x={6} y={6} width={98} height={68} rx={8} fill="none" stroke={C.red} strokeWidth={2.5} strokeDasharray="7 6" />
            <path d="M30,34 L80,34 L74,22 L36,22 Z" fill={rgba(C.teal, 0.45)} stroke={C.teal} strokeWidth={2} />
            <rect x={36} y={34} width={38} height={30} fill={rgba(C.teal, 0.12)} stroke={C.teal} strokeWidth={2} />
            <line x1={14} y1={70} x2={96} y2={10} stroke={C.red} strokeWidth={4} />
          </svg>
          <Chip2 c={C.red}>not inside a record, not a parameter, not a function result</Chip2>
        </div>
      </In>
      <Illus x={100} y={760} t="for example" at="fixed" d={10} />
    </>
  );
};

// ---------------------------------------------------------------- 3-1 · pause: one entry
const K3 = {cx: 1180, by: 860, w: 340, h: 300};
export const S0103: React.FC = () => {
  const S = useS();
  const g = kgeo(K3.cx, K3.by, K3.w, K3.h);
  const arm = S.ease('strangers', 30, 20);
  const stopX = mix(g.wx + 50, 1440, arm);
  const clashF = S.on('clash') ? bell(S.lin('clash', 40, 10)) : 0;
  const renamed = S.on('clash', 50);
  const qOn = S.on('q');
  const second = qOn ? 1 - S.lin('ans', 16) : 0;
  const step = S.ease('ans', 24, 10);
  const turn = S.ease('ans', 26, 40);
  const sweep = S.on('bound') ? clamp01(S.lin('bound', 40, 6)) : 0;
  return (
    <>
      <Title at="strangers">One entry, no strangers</Title>
      <Svg>
        <Ground by={K3.by} x1={760} x2={1860} />
        {/* the package wall around it (for the name clash) */}
        {S.on('clash') ? (
          <g opacity={S.lin('clash', 12) * (1 - S.lin('q', 12))}>
            <rect x={g.x0 - 140} y={g.top - 120} width={K3.w + 260} height={K3.h + 120} rx={14} fill="none" stroke={C.slate} strokeWidth={2} strokeDasharray="10 8" />
            <text x={g.x0 - 126} y={g.top - 92} fontFamily={MONO} fontSize={20} fontWeight={700} fill={C.dim}>package P</text>
            <HangSign x={g.x0 - 110} y={g.top + 40} t="Get" c={clashF > 0.05 ? C.red : C.slate} />
          </g>
        ) : null}
        <Kiosk cx={K3.cx} by={K3.by} w={K3.w} h={K3.h} stock={[{t: 'Data', v: '7'}]} />
        <HangSign x={g.wx + 12} y={g.wy + 14} t={renamed ? 'SGet' : 'Get'} c={clashF > 0.05 ? C.red : C.teal} o={S.on('clash') ? 1 : 0} />
        {/* an unprotected variable outside, and the clerk's arm that may not reach it */}
        <g opacity={1 - S.lin('q', 12)}>
          <rect x={1470} y={600} width={210} height={90} rx={8} fill={rgba(C.slate, 0.15)} stroke={C.slate} strokeWidth={2.5} />
          <text x={1575} y={638} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={700} fill={C.text}>Count : Integer</text>
          <text x={1575} y={668} textAnchor="middle" fontFamily={FONT} fontSize={18} fontWeight={700} fill={C.dim}>unprotected</text>
          {arm > 0.01 ? <line x1={g.wx + 50} y1={g.wy + 60} x2={stopX} y2={645} stroke={C.teal} strokeWidth={4} strokeDasharray="10 7" /> : null}
          {S.on('strangers', 50) ? <line x1={1448} y1={600} x2={1448} y2={690} stroke={C.red} strokeWidth={5} /> : null}
        </g>
        {/* the queue rail; and in the pause a dashed second window */}
        {qOn ? (
          <g>
            <Rail x={g.x0 - 190} by={K3.by} w={130} o={S.lin('q', 12)} />
            <g opacity={second * S.lin('q', 12)}>
              <rect x={1450} y={g.wy} width={160} height={g.wh} fill="none" stroke={C.red} strokeWidth={3} strokeDasharray="10 8" />
              <Rail x={1460} by={K3.by} w={130} o={0.6} />
              <text x={1530} y={g.wy + g.wh / 2 + 18} textAnchor="middle" fontFamily={FONT} fontSize={56} fontWeight={800} fill={C.red}>?</text>
            </g>
          </g>
        ) : null}
        {S.on('ans') ? (
          <g>
            <Person x={mix(g.x0 - 300, g.x0 - 125, step)} by={K3.by} />
            <Person x={mix(760, g.x0 - 250, turn) - (S.on('ans', 66) ? S.ease('ans', 20, 66) * 60 : 0)} by={K3.by} o={1 - S.lin('ans', 20, 90)} />
            {S.on('ans', 66) ? <line x1={g.x0 - 205} y1={K3.by - 120} x2={g.x0 - 205} y2={K3.by - 10} stroke={C.red} strokeWidth={6} opacity={1 - S.lin('ans', 20, 100)} /> : null}
          </g>
        ) : null}
        {/* one bounded sweep */}
        {S.on('bound') ? (
          <g transform={`translate(${g.x0 - 125} ${K3.by - 220})`}>
            <circle r={34} fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={3} />
            <path d={`M0,0 L0,-30 A30,30 0 ${sweep > 0.5 ? 1 : 0},1 ${30 * Math.sin(sweep * 2 * Math.PI * 0.8)},${-30 * Math.cos(sweep * 2 * Math.PI * 0.8)} Z`} fill={rgba(C.slate, 0.45)} />
            <line x1={0} y1={0} x2={30 * Math.sin(sweep * 2 * Math.PI * 0.8)} y2={-30 * Math.cos(sweep * 2 * Math.PI * 0.8)} stroke={C.text} strokeWidth={3} />
          </g>
        ) : null}
      </Svg>
      <div style={{opacity: 1 - S.lin('q', 12)}}><Illus x={1470} y={706} t="for example" at="strangers" d={10} /></div>
      {S.on('q') ? null : null}
      <Lbl at="strangers" d={10} x={100} y={210} w={700} c={C.text} s={26} out="q">no unprotected variables: shared data goes inside, a task's private data stays with the task</Lbl>
      <Lbl at="exception" x={100} y={330} w={700} c={C.dim} s={22} out="q">one exception: a variable the object claims as its own</Lbl>
      <Lbl at="clash" d={10} x={100} y={420} w={700} c={C.text} s={26} out="q">no overloading: an operation's name can't clash with one visible in the package</Lbl>
      <Lbl at="clash" d={56} x={100} y={520} c={C.dim} s={20} out="q">SGet: for example</Lbl>
      <Cap at="q" y={230} x={100} w={760} s={32} out="ans">At most one entry, an operation a caller can wait on. Why not two?</Cap>
      <Countdown x={480} y={560} r={64} />
      <Lbl at="ans" d={60} x={g.x0 - 330} y={K3.by + 26} c={C.red} s={22}>one waiter</Lbl>
      <Lbl at="ans" x={100} y={230} w={760} c={C.text} s={28}>one entry, at most one waiter: the run-time never chooses between queues</Lbl>
      <Lbl at="bound" d={10} x={100} y={360} w={760} c={C.slate} s={26}>every wait can be bounded before the program runs</Lbl>
    </>
  );
};
