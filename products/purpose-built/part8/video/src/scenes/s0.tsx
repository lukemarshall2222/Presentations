// Scenes for section 0: Cold open (S0-1, S0-2)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Svg} from '../kit';
import {Illus} from '../fx';
import {Lb, Pill, Tx, Draw, BoardPic, Ball, ScopePanel, BOUNCE, IDEAL, traceD, traceLen, risesX, levelAt, CodeCard, PushBtn, Led, LED_C, lerp, clamp01, mix, bump} from '../motifs';

// S0-1: one tap, nine balls into the trough
export const F01: React.FC = () => {
  const S = useS();
  const blinkOn = S.on('3.76s') && !S.on('9.44s');
  const ledLit = !S.on('3.76s') ? 0 : blinkOn ? (Math.floor((S.f - S.at('3.76s')) / 18) % 2 === 0 ? 1 : 0.05) : 1;
  // the tap, then the slowed replay
  const tap1 = S.on('7.28s') ? bump(S.lin('7.28s', 12)) : 0;
  const tap2 = S.on('14.32s') ? bump(S.lin('14.32s', 34)) : 0;
  const down = Math.max(tap1, tap2);
  // nine balls, one per rising edge, rattling in between "runs" and "nine."
  const r0 = S.at('15.44s'), r9 = S.at('16.08s');
  const step = (r9 - r0) / 8;
  const n = S.f < r0 ? 0 : Math.min(9, Math.floor((S.f - r0) / step) + 1);
  const TX0 = 1060, TX1 = 1640, slot = (i: number) => TX0 + 34 + i * 58;
  const railY = (x: number) => lerp(648, 616, (x - TX0) / (TX1 - TX0));
  const red = S.on('16.08s');
  const glowTap = S.on('17.68s') ? bump(S.lin('17.68s', 30)) : 0;
  const pulse = S.on('19.52s') ? bump(S.lin('19.52s', 30)) : 0;
  const trough = S.ease('10.72s', 16);
  return (
    <>
      <H color={C.copper} at="0.30s">One tap, nine presses</H>
      <Svg>
        <BoardPic x={130} y={290} s={1.3} ledLit={ledLit} down={down} show={[S.ease('0.80s', 14), S.ease('0.80s', 14, 6), S.ease('5.76s', 14)]} />
        {/* tap arrow over the cap */}
        {S.on('7.28s') && !S.on('9.28s') ? (
          <g opacity={clamp01(S.lin('7.28s', 6)) * (1 - S.lin('8.9s', 8))}>
            <path d="M728,500 L728,570" stroke={C.rose} strokeWidth={5} strokeLinecap="round" />
            <path d="M714,556 L728,576 L742,556" fill="none" stroke={C.rose} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
            <Tx x={760} y={520} s={26} c={C.rose} a="start" w={700}>tap</Tx>
          </g>
        ) : null}
        {S.on('14.32s') && !S.on('15.6s') ? (
          <g opacity={S.lin('14.32s', 6) * (1 - S.lin('15.4s', 8))}>
            <path d="M728,500 L728,570" stroke={C.rose} strokeWidth={5} strokeLinecap="round" />
            <path d="M714,556 L728,576 L742,556" fill="none" stroke={C.rose} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
            <Tx x={760} y={520} s={26} c={C.rose} a="start" w={700}>tap (slowed)</Tx>
          </g>
        ) : null}
        {/* the 1-tap tick */}
        {S.on('8.32s') ? (
          <g opacity={S.ease('8.32s', 10)}>
            {glowTap > 0 ? <circle cx={728} cy={830} r={44} fill={rgba(C.rose, 0.3 * glowTap)} /> : null}
            <line x1={728} y1={806} x2={728} y2={854} stroke={C.rose} strokeWidth={8} strokeLinecap="round" />
            <Tx x={728} y={902} s={32} c={C.rose} w={800}>1 tap</Tx>
          </g>
        ) : null}
        {/* the trough */}
        {trough > 0 ? (
          <g opacity={trough}>
            {pulse > 0 ? <rect x={TX0 - 14} y={566} width={TX1 - TX0 + 28} height={118} rx={26} fill={rgba(C.red, 0.18 * pulse)} /> : null}
            <rect x={TX0} y={580} width={TX1 - TX0} height={90} rx={18} fill="#0f1217" stroke={C.slate} strokeWidth={4} />
            <line x1={TX0 + 10} y1={railY(TX0 + 10) + 20} x2={TX1 - 10} y2={railY(TX1 - 10) + 20} stroke={rgba(C.slate, 0.7)} strokeWidth={5} />
            {Array.from({length: n}, (_, i) => {
              const t0 = r0 + i * step;
              const p = clamp01((S.f - t0) / 10);
              const ex = slot(i), sx = TX1 - 30;
              const x = lerp(sx, ex, p * p * (3 - 2 * p));
              return <Ball key={i} x={x} y={railY(x) - 4} r={24} />;
            })}
          </g>
        ) : null}
        {/* the question */}
        {S.on('21.17s') ? <g opacity={S.ease('21.17s', 10)}><Tx x={920} y={860} s={110} c={C.gold} w={800}>?</Tx></g> : null}
      </Svg>
      <CodeCard at="9.44s" x={1060} y={300} w={720} s={30} lines={[{t: '// on every rising edge of the pin:'}, {t: 'presses = presses + 1;'}]} />
      <Illus x={TX0} y={540} t="illustration" at="10.72s" />
      <In at="10.72s" x={TX0} y={700} w={TX1 - TX0}>
        <div style={{textAlign: 'center', fontFamily: MONO, fontSize: 72, fontWeight: 700, color: red ? C.red : C.text}}>presses: {n}</div>
      </In>
    </>
  );
};

// S0-2: the pin under a scope; the contacts bouncing in a magnifier; the title
export const F02: React.FC = () => {
  const S = useS();
  const PX = 700, PY = 270, PW = 1120, PH = 380;
  const TX0 = PX + 40, TW = PW - 80, YH = PY + 90, YL = PY + 270;
  const away = S.ease('25.20s', 22);
  const zoom = S.ease('2.32s', 40);
  // compressed tap (the ideal dip) stretching from a sliver to the full panel
  const k = lerp(0.1, 1, zoom);
  const cx = TX0 + TW * 0.41;
  const zt = IDEAL.map(t => 0.41 + (t - 0.41) * k);
  const ghost = S.on('4.72s');
  const realP = S.lin('7.20s', 48);
  const L = traceLen(TW, YH, YL, BOUNCE);
  // playhead replay
  const ph = S.on('9.44s') ? S.lin('9.44s', 40) : -1;
  const lvl = ph >= 0 && ph < 1 ? levelAt(ph, BOUNCE) : 1;
  const rx = risesX(TX0, TW, BOUNCE);
  const glint = S.on('10.96s') ? bump(S.lin('10.96s', 24)) : 0;
  const tickOut = S.lin('24.16s', 14);
  const ticks = rx.map((x, i) => {
    const key = i < 5 ? '12.32s' : '13.68s';
    const j = i < 5 ? i : i - 5;
    const o = S.on(key, j * 4) ? S.ease(key, 10, j * 4) : 0;
    return {x, i, o: o * (1 - tickOut), dy: (1 - (S.on(key, j * 4) ? S.sp(key, j * 4) : 0)) * -40};
  });
  // the contact inset
  const IX = 930, IY = 850, IR = 150;
  const inset = S.ease('8.88s', 16);
  const bladeDown = lvl === 0 ? 1 : 0;
  const titleP = S.sp('25.20s', 6);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - away, transform: `translateY(${-away * 160}px)`}}>
        <H color={C.gold} at="0.24s">The pin, zoomed in</H>
        <Svg>
          <BoardPic x={70} y={330} s={0.8} ledLit={0} />
          {/* probe line from IO2_2 to the scope */}
          <Draw d={`M${70 + 250 * 0.8},${330 + 290 * 0.8} L${70 + 250 * 0.8},680 C640,680 620,470 ${PX},470`} p={S.ease('0.24s', 18)} c={C.copper} w={4} />
          <ScopePanel x={PX} y={PY} w={PW} h={PH} o={S.ease('0.24s', 14)} />
          {/* time axis ticks that spread on the zoom */}
          {S.on('2.32s') && !S.on('4.72s', 10) ? (
            <g opacity={(1 - S.lin('4.72s', 10)) * 0.9}>
              <Draw d={traceD(TX0, TW, YH, YL, zt)} p={1} c={rgba(C.gold, 0.7)} w={4} />
              {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map(j => <line key={j} x1={cx + j * 120 * k} y1={PY + PH - 34} x2={cx + j * 120 * k} y2={PY + PH - 18} stroke={rgba(C.gold, 0.6)} strokeWidth={3} />)}
            </g>
          ) : null}
          {ghost ? <Draw d={traceD(TX0, TW, YH, YL, IDEAL)} p={S.lin('4.72s', 20)} c={rgba(C.text, 0.4)} w={3} dash="10 10" /> : null}
          {S.on('7.20s') ? <Draw d={traceD(TX0, TW, YH, YL, BOUNCE)} p={realP} len={L} c={C.gold} w={5} /> : null}
          {S.on('24.16s') ? (
            <g opacity={S.ease('24.16s', 14)}>
              <path d={`M${TX0 + TW * 0.14},${YL + 30} L${TX0 + TW * 0.14},${YL + 44} L${TX0 + TW * 0.77},${YL + 44} L${TX0 + TW * 0.77},${YL + 30}`} fill="none" stroke={C.text} strokeWidth={4} />
            </g>
          ) : null}
          {ph >= 0 && ph < 1 ? <line x1={TX0 + ph * TW} y1={PY + 50} x2={TX0 + ph * TW} y2={PY + PH - 14} stroke={C.text} strokeWidth={3} opacity={0.8} /> : null}
          {glint > 0 ? rx.map((x, i) => <circle key={i} cx={x} cy={(YH + YL) / 2} r={16 + 10 * glint} fill="none" stroke={C.gold} strokeWidth={4} opacity={glint} />) : null}
          {ticks.map(t => t.o > 0 ? (
            <g key={t.i} opacity={t.o} transform={`translate(0,${t.dy})`}>
              <line x1={t.x} y1={YH - 34} x2={t.x} y2={YH - 8} stroke={C.rose} strokeWidth={5} strokeLinecap="round" />
              <Tx x={t.x} y={YH - 44} s={24} c={C.rose} w={800} mono>{t.i + 1}</Tx>
            </g>
          ) : null)}
          {/* the contacts in a magnifier */}
          {inset > 0 ? (
            <g opacity={inset}>
              <circle cx={IX} cy={IY} r={IR * (0.6 + 0.4 * inset)} fill="#0f1217" stroke={C.slate} strokeWidth={5} />
              <line x1={IX + IR * 0.66} y1={IY - IR * 0.66} x2={IX + IR * 0.9} y2={IY - IR * 0.9} stroke={C.slate} strokeWidth={4} opacity={0.6} />
              {/* fixed contact */}
              <rect x={IX - 90} y={IY + 40} width={180} height={16} rx={6} fill={C.copper} />
              <circle cx={IX + 40} cy={IY + 36} r={10} fill={C.copper} />
              {/* springy blade, hinged at left */}
              <g transform={`rotate(${bladeDown ? 0 : -16} ${IX - 90} ${IY - 30})`}>
                <path d={`M${IX - 100},${IY - 34} L${IX + 50},${IY + 18}`} stroke={C.copper} strokeWidth={10} strokeLinecap="round" />
                <circle cx={IX + 40} cy={IY + 15} r={10} fill={C.copper} />
              </g>
              <circle cx={IX - 100} cy={IY - 34} r={10} fill={C.slate} />
              {bladeDown ? <circle cx={IX + 40} cy={IY + 26} r={20} fill={rgba(C.gold, 0.35)} /> : null}
            </g>
          ) : null}
        </Svg>
        <Illus x={IX - 80} y={IY + IR + 14} t="illustration" at="8.88s" />
        <Lb at="15.68s" x={PX + PW - 300} y={PY + PH + 24} s={36} c={C.rose} mono>9 rising edges</Lb>
        <In at="17.12s" x={PX + PW - 300} y={PY + PH + 84}><Pill c={C.rose} s={30} mono>1 press</Pill></In>
        <Lb at="19.84s" x={1150} y={870} s={40} c={C.text} wt={800}>Every mechanical button bounces.</Lb>
        <Lb at="24.16s" x={TX0 + TW * 0.14} y={YL + 52} w={TW * 0.63} s={28} c={C.text} center it>what the person meant: one press</Lb>
      </div>
      {/* the title */}
      {S.on('25.20s', 6) ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center', opacity: Math.min(1, titleP * 1.5), transform: `scale(${0.9 + 0.1 * titleP})`}}>
          <div style={{fontFamily: FONT, fontSize: 132, fontWeight: 800, color: C.text, letterSpacing: -1}}>Every Button Bounces</div>
        </div>
      ) : null}
      <Svg>
        {S.on('26.40s') ? <g opacity={S.ease('26.40s', 14)}><PushBtn x={660} y={680} s={1.3} /></g> : null}
        {S.on('28.64s') ? (
          <g opacity={S.ease('28.64s', 14)}>
            <Led x={1160} y={650} c={LED_C.blue} lit={0} r={30} />
            <Led x={1280} y={650} c={LED_C.red} lit={S.on('30.16s') ? S.ease('30.16s', 8) : 0} r={30} />
            <Led x={1400} y={650} c={LED_C.yellow} lit={0} r={30} />
          </g>
        ) : null}
      </Svg>
    </>
  );
};
