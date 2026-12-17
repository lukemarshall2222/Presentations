// Scenes for section 6: Using the timer (S6-1, S6-2)
import React from 'react';
import {C, rgba, useS, In, H, Svg} from '../kit';
import {Illus} from '../fx';
import {Board, Scope, sqEdges, pwm, CodeCard, Lb, Tx, Draw, Pill, Header, Footnote, lerp, clamp01, mix, txt, usePulse} from '../motifs';

const ROWS = [['10 Hz', '20 Hz', '8-bit', '1,000', '200'], ['8.5 Hz', '17 Hz', '8-bit', '997', '236'], ['6.5 Hz', '13 Hz', '16-bit', '5', '61,538']];

// S6-1: the toggle line lifted out of main into the ISR card; a cursor stepping table rows
export const F19: React.FC = () => {
  const S = useS();
  const pulse = usePulse();
  const s3 = S.ease('s3', 16);
  const unfold = S.ease('17.44s', 20);
  const lift = S.ease('6.64s', 12);
  const travel = S.ease('8.44s', S.at('9.88s') - S.at('8.44s'));
  const close = S.ease('12.04s', 14);
  const row = S.on('31.36s') ? 1 : 0;
  const fly = S.ease('37.52s', 22);
  // toggle line position: from main card line 2 to the ISR card line
  const lx = lerp(lerp(130, 150, lift), 1040, travel), ly = lerp(lerp(328, 300, lift), 330, travel);
  const BX = 330, BY = 430;
  const trX0 = 920, trX1 = 1800;
  const per = row ? 104 : 88; // 10 Hz then 8.5 Hz, schematic
  const newRate = S.ease('34.24s', 18);
  return (
    <>
      <H color={C.blue} at="0.10s">Main picks a row</H>
      <Header />
      {/* the main loop and the ISR card */}
      <div style={{position: 'absolute', inset: 0, opacity: 1 - s3}}>
        <Illus x={100} y={212} t="sketch" at="3.48s" />
        <CodeCard at="3.48s" x={100} y={250} w={820} s={27}
          lines={[{t: 'loop forever:'}, {t: travel > 0 || lift > 0 ? '' : '    if enough time has passed: toggle LED'}, ...(close < 1 ? [{t: S.on('13.04s') ? '' : '    if button pressed: halve the delay'}] : []), ...(S.on('13.04s') ? [{t: '    if button pressed: load next timer setting'}] : [])].filter((l, i) => !(close >= 1 && i === 1))}
          lit={S.on('5.32s') && !S.on('6.64s') ? [1] : []} lineO={i => i === 1 && close > 0 && close < 1 ? 1 - close : 1} />
        <CodeCard at="8.44s" x={1000} y={250} w={820} s={27} color={C.rose} title="timer interrupt:"
          lines={[{t: travel >= 1 ? '    toggle LED' : ' ', g: C.rose}]} lit={S.on('9.88s') && !S.on('12.04s') ? [0] : []} />
        {lift > 0 && travel < 1 ? <div style={{position: 'absolute', left: lx, top: ly, ...txt(27, 500, C.text, true), padding: '4px 12px', borderRadius: 8, background: '#3a3220', border: `2px solid ${C.gold}`, whiteSpace: 'pre'}}>toggle LED</div> : null}
      </div>
      {/* the settings: a stack that unfolds into a table */}
      {S.on('0.72s') && unfold <= 0 ? ROWS.map((r, i) => (
        <div key={i} style={{position: 'absolute', left: 1380 + i * 12, top: 600 + i * 14, width: 380, padding: '10px 16px', borderRadius: 12, background: '#2a2540', border: `2px solid ${C.lilac}`, opacity: S.ease('0.72s', 12, i * 4), ...txt(26, 600, C.text, true)}}>{r[3]} × {r[4]}</div>
      )) : null}
      {unfold > 0 ? <div style={{position: 'absolute', left: lerp(1380, 260, unfold), top: lerp(600, 560, unfold), width: lerp(380, 1400, unfold), opacity: unfold}}>
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1.1fr 1.1fr', padding: '0 20px 8px', ...txt(22, 800, C.dim), letterSpacing: 2, textTransform: 'uppercase'}}>
          {['blink', 'interrupt', 'timer', 'prescaler', 'compare'].map(h => <div key={h} style={{color: C.dim}}>{h}</div>)}
        </div>
        {ROWS.map((r, i) => {
          const at = ['18.56s', '21.04s', '25.28s'][i];
          if (!S.on(at)) return null;
          const sel = S.on('s3') && i === row;
          return (
            <div key={i} style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1.1fr 1.1fr', padding: '12px 20px', marginBottom: 10, borderRadius: 12, background: rgba(C.lilac, sel ? 0.28 : 0.1), border: `2px solid ${rgba(sel ? C.gold : C.lilac, sel ? 1 : 0.5)}`, opacity: S.ease(at, 12)}}>
              {r.map((c, j) => <div key={j} style={{...txt(34, 600, j === 2 && i === 2 && S.on('28.32s') ? C.gold : (j >= 3 ? C.lilac : C.text), true)}}>{c}</div>)}
            </div>
          );
        })}
      </div> : null}
      {/* s3: the board, the scope and the two registers */}
      {s3 > 0 ? <div style={{position: 'absolute', inset: 0, opacity: s3}}>
        <Svg>
          <Board x={BX} y={BY} s={0.62} timer={1} timerHi={pulse('39.92s', 22)} btn={pulse('31.36s', 12)} led={S.on('31.36s') ? (Math.floor(S.f / 9) % 2) : (Math.floor(S.f / 8) % 2)} pinLbl={false} />
          <Scope x={trX0 - 20} y={250} w={trX1 - trX0 + 40} h={150} />
          <path d={pwm(trX0, trX1, 290, 360, lerp(88, per, newRate), 0.5, -S.f * 1.5)} fill="none" stroke={C.gold} strokeWidth={4} />
        </Svg>
        <Illus x={100} y={230} />
        <Lb at="34.24s" x={trX1} y={410} s={28} c={C.gold} it align="right" w={500}>no wobble</Lb>
        {[['PRESCALER', '÷ 997', 560], ['COMPARE', '÷ 236', 640]].map(([n, v, x], i) => (
          <div key={i} style={{position: 'absolute', left: 1000 + i * 420, top: 440, display: 'flex', alignItems: 'center', gap: 12}}>
            <span style={txt(24, 700, C.lilac, true)}>{n}</span>
            <span style={{...txt(30, 700, C.text, true), border: `3px solid ${C.lilac}`, borderRadius: 10, padding: '2px 14px', minWidth: 120, textAlign: 'center', display: 'inline-block', background: rgba(C.lilac, 0.1 + 0.3 * (fly > 0.95 ? 1 : 0))}}>{fly > 0.95 ? v : ' '}</span>
          </div>
        ))}
        {fly > 0 && fly < 0.95 ? [['997', 1, 3], ['236', 2, 4]].map(([v, i, j]) => (
          <div key={v as string} style={{position: 'absolute', left: lerp(260 + 20 + ((j as number) === 3 ? 870 : 1150), 1000 + ((i as number) - 1) * 420 + 160, fly), top: lerp(660, 440, fly), ...txt(34, 700, C.gold, true)}}>{v}</div>
        )) : null}
      </div> : null}
      <Footnote />
    </>
  );
};

// S6-2: a pin row with only some sockets; each of four steps done on the board
const STEPS = ['take the toggle out of main', 'write the handler', 'connect the pin', 'configure and start'];
export const F20: React.FC = () => {
  const S = useS();
  const pulse = usePulse();
  const done = ['4.48s', '6.72s', '20.32s', '26.48s'];
  const boxAt = ['2.80s', '5.20s', '8.40s', '23.12s'];
  const pinsBig = S.ease('8.40s', 18);
  const PX0 = 760, PW = 104, PY = 800;
  const cap = [2, 6];
  const LEDPIN = 4;
  const any = S.on('11.20s') && !S.on('13.84s');
  const climb = S.on('26.48s') ? Math.floor((S.f - S.at('26.48s')) / 3) : 0;
  const strike = S.ease('2.80s', 14);
  return (
    <>
      <H color={C.blue} at="0.10s">Four steps</H>
      <Header />
      {/* the check column */}
      {STEPS.map((t, i) => (
        <In key={i} at="1.44s" d={i * 4} x={100} y={260 + i * 130} w={560}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18, opacity: S.on(boxAt[i]) ? 1 : 0.6}}>
            <div style={{width: 52, height: 52, borderRadius: 10, border: `3px solid ${S.on(done[i]) ? C.green : C.slate}`, background: S.on(done[i]) ? rgba(C.green, 0.2) : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(36, 800, C.green)}}>{S.on(done[i]) ? '✓' : ''}</div>
            <div style={{...txt(32, 700, S.on(boxAt[i]) ? C.text : C.dim), whiteSpace: 'normal', width: 460}}>{S.on(boxAt[i]) ? t : `step ${i + 1}`}</div>
          </div>
        </In>
      ))}
      {/* main card and ISR card */}
      <Illus x={720} y={212} t="sketch" at="1.44s" />
      <CodeCard at="1.44s" x={720} y={250} w={580} s={22}
        lines={[{t: 'loop forever:'}, ...(S.on('4.48s') ? [] : [{t: '  if enough time has passed: toggle LED'}]), {t: '  if button pressed: …'}]}
        lineC={i => (i === 1 && !S.on('4.48s') ? mix(C.text, C.red, strike) : undefined)}>
        {strike > 0 && !S.on('4.48s') ? <div style={{position: 'absolute', left: 30, right: 20, top: 52, height: 3, background: C.red, transform: `scaleX(${strike})`, transformOrigin: 'left'}} /> : null}
      </CodeCard>
      <CodeCard at="5.20s" x={1340} y={250} w={480} s={24} color={C.rose} title="timer interrupt:" lines={[{t: S.on('6.72s') ? '  toggle LED' : ' ', g: C.rose}]} />
      {/* registers */}
      {S.on('23.12s') ? <div style={{position: 'absolute', left: 760, top: 420, opacity: S.ease('23.12s', 12), display: 'grid', gridTemplateColumns: 'auto auto', gap: '12px 16px', alignItems: 'center'}}>
        {[['PRESCALER', S.on('24.40s') ? '÷ 1,000' : ''], ['COMPARE', S.on('25.36s') ? '÷ 200' : ''], ['CONTROL', S.on('26.48s') ? 'start ■' : 'start □'], ['COUNTER', String(climb % 200)]].map(([n, v]) => (
          <React.Fragment key={n}>
            <span style={txt(26, 700, C.lilac, true)}>{n}</span>
            <span style={{...txt(28, 700, C.text, true), border: `2px solid ${C.lilac}`, borderRadius: 8, padding: '2px 14px', minWidth: 150, display: 'inline-block', background: rgba(C.lilac, v ? 0.2 : 0.05)}}>{v || ' '}</span>
          </React.Fragment>
        ))}
      </div> : null}
      {/* the pin row */}
      <Svg>
        {pinsBig > 0 ? <g opacity={pinsBig}>
          <rect x={PX0 - 40} y={PY - 120} width={10 * PW + 80} height={100} rx={18} fill="#252a34" stroke={C.slate} strokeWidth={4} />
          <Tx x={PX0 - 20} y={PY - 60} s={24} c={C.slate}>chip</Tx>
          {Array.from({length: 10}, (_, i) => {
            const x = PX0 + i * PW + PW / 2;
            const sock = S.on('15.20s') && cap.includes(i);
            const lit = any ? 1 : 0;
            const ledp = i === LEDPIN && S.on('18.40s');
            return (
              <g key={i}>
                <rect x={x - 18} y={PY - 20} width={36} height={60} rx={4} fill={lit ? C.gold : C.copper} opacity={lit ? 1 : 0.85} />
                {sock ? <circle cx={x} cy={PY + 62} r={14} fill="none" stroke={C.gold} strokeWidth={4} /> : null}
                {ledp ? <rect x={x - 26} y={PY - 28} width={52} height={76} rx={6} fill="none" stroke={C.red} strokeWidth={3} strokeDasharray="6 5" /> : null}
              </g>
            );
          })}
        </g> : null}
        {S.on('20.32s') ? <Draw d={`M1580,${300 + 40} L1580,640 L${PX0 + LEDPIN * PW + PW / 2},640 L${PX0 + LEDPIN * PW + PW / 2},${PY - 28}`} p={S.ease('20.32s', 18)} c={C.rose} w={5} /> : null}
      </Svg>
      <Lb at="15.20s" x={PX0 + 2 * PW + PW / 2} y={PY + 84} s={24} c={C.gold} align="center" w={300}>timer-capable</Lb>
      <Lb at="15.20s" x={PX0 + 6 * PW + PW / 2} y={PY + 84} s={24} c={C.gold} align="center" w={300}>timer-capable</Lb>
      <In at="16.44s" x={PX0 + 7 * PW + 20} y={PY + 24} w={360}><Pill c={C.slate} s={26}>special settings</Pill></In>
      <Lb at="18.40s" x={PX0 + LEDPIN * PW + PW / 2} y={PY + 84} s={24} c={C.red} align="center" w={300}>LED pin: no socket</Lb>
      <Illus x={PX0 + 10 * PW - 140} y={PY - 160} at="8.40s" />
      <Footnote />
    </>
  );
};
