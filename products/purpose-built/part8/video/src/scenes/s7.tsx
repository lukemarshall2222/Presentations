// Scenes for section 7: Which LED? (S7-1, S7-2)
import React from 'react';
import {vibrance} from '@remotion/effects/vibrance';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Pill, Tx, Draw, BoardPic, Led, Insert, CodeCard, LED_C, lerp, clamp01, mix, bump} from '../motifs';

const COLS = [LED_C.blue, LED_C.red, LED_C.yellow];
const NAMES = ['blue', 'red', 'yellow'];
const PALE = (c: string) => mix(c, '#4a4f5a', 0.72);
const MID = (c: string) => mix(c, '#8a8f9a', 0.42);

// ---------------------------------------------------------------- S7-1: which LED?
export const F21: React.FC = () => {
  const S = useS();
  const BX = 100, BY = 520, BS = 1.05;
  const ledPos = (i: number) => ({x: BX + 360 * BS, y: BY + (70 + i * 70 - 4) * BS});
  const laneX = (i: number) => 220 + i * 170, insY = 380;
  // which lane is lit
  let cur = -1;
  if (S.on('6.32s')) cur = 0;
  if (S.on('7.20s')) cur = 1;
  if (S.on('8.00s')) cur = 2;
  if (S.on('9.28s')) cur = 0;
  const fx0 = S.at('6.32s'), fxEnd = S.at('9.8s');
  const fxOn = cur >= 0 && S.f >= fx0 && S.f < fxEnd;
  const amt = clamp01((S.f - fx0) / 14) * 0.6;
  const keys = ['6.32s', '7.20s', '8.00s', '9.28s'];
  const lastKey = keys.filter(k => S.on(k)).pop();
  const pop = lastKey ? S.ease(lastKey, 8) : 0;
  const lanes = S.ease('4.88s', 14);
  const leds = S.ease('1.52s', 14);
  const cardLit = (i: number) => {
    const k = ['14.08s', '16.08s', '17.60s'][i];
    const next = ['16.08s', '17.60s', 's3'][i];
    return S.on(k) && !S.on(next) ? 1 : 0;
  };
  const meter = S.on('27.20s') ? clamp01((S.f - S.at('27.20s')) / 150) : 0;
  const lookTick = S.on('27.20s') ? Math.floor((S.f - S.at('27.20s')) / 12) % 3 : -1;
  return (
    <>
      <H color={C.blue} at="0.20s">Which LED?</H>
      <Svg>
        <BoardPic x={BX} y={BY} s={BS} leds={COLS.map((c, i) => ({c, lit: !fxOn && cur === i && S.f >= fxEnd ? 1 : 0}))} show={[1, leds, 0]} />
        {lanes > 0 ? (
          <g opacity={lanes}>
            {[0, 1, 2, 3].map(i => <line key={i} x1={135 + i * 170} y1={260} x2={135 + i * 170} y2={450} stroke={rgba(C.slate, 0.6)} strokeWidth={5} strokeLinecap="round" />)}
            {COLS.map((c, i) => <Insert key={i} x={laneX(i)} y={insY} r={40} c={c} pale={PALE(c)} lit={!fxOn && cur === i && S.f >= fxEnd ? 1 : 0} />)}
          </g>
        ) : null}
        {/* the dashed ties from code lines to LEDs */}
        {S.on('11.04s') ? COLS.map((c, i) => <path key={i} d={`M800,${300 + i * 42} C700,${300 + i * 42} 640,${ledPos(i).y} ${ledPos(i).x + 30},${ledPos(i).y}`} fill="none" stroke={rgba(c, 0.5 + 0.5 * cardLit(i))} strokeWidth={cardLit(i) ? 4 : 2} strokeDasharray="8 8" opacity={S.ease('11.04s', 12, 8)} />) : null}
      </Svg>
      {/* the lit lane and LED, on their own layer, brought to full colour */}
      {fxOn ? (
        <Fx x={100} y={240} w={700} h={600} effects={[vibrance({amount: Math.max(-1, Math.min(1, amt))})]}>
          <svg width={700} height={600} viewBox="100 240 700 600" style={{position: 'absolute', left: 0, top: 0}}>
            <g opacity={pop}>
              <Insert x={laneX(cur)} y={insY} r={40} c={MID(COLS[cur])} lit={1} />
              <Led x={ledPos(cur).x} y={ledPos(cur).y} c={MID(COLS[cur])} lit={1} r={18 * BS} />
            </g>
          </svg>
        </Fx>
      ) : null}
      <Illus x={100} y={466} t="illustration" at="4.88s" />
      <CodeCard at="11.04s" x={800} y={250} w={1020} s={25}
        lines={[0, 1, 2].map(i => ({t: `if count button presses == ${i}, toggle ${NAMES[i]} LED`}))} lit={cardLit} focus={S.on('14.08s') && !S.on('s3') ? 1 : 0} />
      {/* s3: three copied modules, or one lookup on every blink */}
      {[0, 1, 2].map(i => (
        <In key={i} at="19.76s" d={i * 5} x={800 + i * 24} y={470 + i * 52} w={420} h={270} from="down">
          <div style={{boxSizing: 'border-box', height: '100%', borderRadius: 16, border: `3px solid ${C.blue}`, background: '#1b2130', padding: '14px 20px'}}>
            <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.text}}>LED module <span style={{color: COLS[i]}}>({NAMES[i]})</span></div>
            {S.on('22.16s') ? [0.8, 0.6, 0.7, 0.5].map((w, k) => <div key={k} style={{height: 14, width: `${w * 100}%`, margin: '12px 0', borderRadius: 7, background: rgba(C.blue, 0.5)}} />) : null}
          </div>
        </In>
      ))}
      <Lb at="22.16s" d={6} x={800} y={880} s={28} c={C.red}>✗ copied code</Lb>
      <In at="24.16s" x={1340} y={480} w={480} h={340} from="down">
        <div style={{boxSizing: 'border-box', height: '100%', borderRadius: 16, border: `3px solid ${C.blue}`, background: '#1b2130', padding: '14px 20px'}}>
          <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.text}}>LED module <span style={{fontFamily: MONO, color: C.teal}}>(colour)</span></div>
          <div style={{marginTop: 14, border: `2px solid ${C.line}`, borderRadius: 10, overflow: 'hidden'}}>
            <div style={{display: 'flex', fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim, background: rgba(C.panel2, 0.9), padding: '4px 12px'}}><span style={{width: 160}}>colour</span><span>pin</span></div>
            {NAMES.map((n, i) => (
              <div key={n} style={{display: 'flex', alignItems: 'center', fontFamily: MONO, fontSize: 24, color: C.text, padding: '4px 12px', background: lookTick === i ? rgba(C.gold, 0.25) : undefined}}>
                <span style={{width: 160, color: COLS[i]}}>{n}</span><span style={{display: 'inline-block', width: 60, height: 20, border: `2px dashed ${C.dim}`, borderRadius: 4}} />
              </div>
            ))}
          </div>
        </div>
      </In>
      <Svg>
        {S.on('27.20s') ? (
          <g opacity={S.ease('27.20s', 8)}>
            <text x={1340} y={870} fill={C.gold} fontFamily={FONT} fontWeight={700} fontSize={26}>cycles</text>
            <rect x={1440} y={850} width={380} height={24} rx={12} fill={rgba(C.gold, 0.1)} stroke={rgba(C.gold, 0.5)} strokeWidth={2} />
            <rect x={1440} y={850} width={380 * meter} height={24} rx={12} fill={C.gold} />
          </g>
        ) : null}
      </Svg>
      <Lb at="27.20s" d={4} x={1340} y={900} s={24} c={C.dim} wt={600} it>a lookup on every blink</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S7-2: choose once: a state variable
const MAIN4 = ['main loop:', '  if time to read button,', '    read button', '  if button changed and button is no longer pressed,', '    set button changed to false', '    change LED variable', '  if time to toggle the LED,', '    toggle LED', 'repeat'];
export const F22: React.FC = () => {
  const S = useS();
  const lit = (i: number) => {
    if (S.on('8.40s') && !S.on('14.00s')) return i === 7 ? 1 : 0;
    if (S.on('3.12s') && !S.on('8.40s')) return i >= 3 && i <= 5 ? 1 : 0;
    return 0;
  };
  const gone = S.on('21.4s') ? S.ease('21.4s', 12) : 0;
  const CY = 250, LH = 26 * 1.45;
  const lineY = (i: number) => CY + 13 + LH * (i + 0.5);
  const meterV = S.on('17.52s') ? lerp(0.85, 0.06, S.ease('17.52s', 18)) : 0.85;
  const tableUp = S.on('17.52s') ? S.ease('17.52s', 18) : 0;
  // s3: the long scroll
  const scroll = S.on('22.24s') ? S.ease('22.24s', Math.max(10, S.at('23.28s') - S.at('22.24s') + 10)) : 0;
  const N = 34, GAP = 46, VIEW0 = 340, VIEW1 = 960;
  const total = N * GAP + 80;
  const pan = scroll * (total - (VIEW1 - VIEW0));
  const thread = S.on('26.48s') ? S.ease('26.48s', 20) : 0;
  return (
    <>
      <H color={C.lilac} at="0.20s">Choose once: a state variable</H>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - gone}}>
        <CodeCard at="1.28s" x={80} y={CY} w={980} s={26} lines={MAIN4.map(t => ({t}))} lit={lit} focus={S.on('3.12s') && !S.on('14.00s') ? 1 : 0} />
        <In at="4.32s" x={1200} y={300} w={420} h={110} from="pop">
          <div style={{boxSizing: 'border-box', height: '100%', borderRadius: 16, border: `3px solid ${C.lilac}`, background: rgba(C.lilac, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text}}>{S.on('6.48s') ? <>current LED: <span style={{color: LED_C.red, marginLeft: 12}}>red</span></> : ''}</div>
        </In>
        <Lb at="14.40s" x={1200} y={420} s={28} c={C.lilac} it>state variable</Lb>
        <Svg>
          {S.on('11.04s') ? <Arrow x1={720} y1={lineY(5)} x2={1196} y2={370} at="11.04s" color={C.lilac} w={4} bend={-30} /> : null}
          {S.on('12.96s') ? <Arrow x1={1240} y1={414} x2={460} y2={lineY(7)} at="12.96s" color={C.lilac} w={4} bend={-60} /> : null}
          {/* RAM strip */}
          {S.on('16.00s') ? (
            <g opacity={S.ease('16.00s', 10)}>
              <text x={1200} y={560} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={26}>RAM</text>
              {Array.from({length: 10}, (_, i) => <rect key={i} x={1200 + i * 60} y={576} width={52} height={52} rx={6} fill={i < 6 ? rgba(C.slate, 0.25) : i === 6 ? rgba(C.lilac, 0.7 * S.ease('16.00s', 10, 6)) : 'transparent'} stroke={i === 6 ? C.lilac : C.line} strokeWidth={2} />)}
            </g>
          ) : null}
          {/* the lookup table and its cycles meter, from S7-1 */}
          <g opacity={S.ease('14.00s', 10)}>
            <g transform={`translate(0,${-tableUp * 60})`} opacity={1 - tableUp}>
              <rect x={1200} y={700} width={260} height={110} rx={10} fill="#1b2130" stroke={C.line} strokeWidth={2} />
              {['blue', 'red', 'yellow'].map((n, i) => <text key={n} x={1220} y={735 + i * 30} fill={COLS[i]} fontFamily={MONO} fontSize={22}>{n}</text>)}
              <text x={1330} y={690} fill={C.dim} fontFamily={FONT} fontWeight={600} fontSize={22} textAnchor="middle">lookup</text>
            </g>
            <text x={1200} y={870} fill={C.gold} fontFamily={FONT} fontWeight={700} fontSize={26}>cycles</text>
            <rect x={1300} y={850} width={420} height={24} rx={12} fill={rgba(C.gold, 0.1)} stroke={rgba(C.gold, 0.5)} strokeWidth={2} />
            <rect x={1300} y={850} width={Math.max(10, 420 * meterV)} height={24} rx={12} fill={C.gold} />
          </g>
        </Svg>
        <Lb at="18.40s" x={1500} y={740} s={26} c={C.blue} wt={600}>toggle: one call</Lb>
      </div>
      {/* s3: far apart, tied by a thread */}
      {S.on('21.4s') ? (
        <>
          <In at="21.4s" x={300} y={250} w={900} h={70} from="fade">
            <div style={{boxSizing: 'border-box', height: '100%', borderRadius: 12, border: `3px solid ${C.lilac}`, background: '#1b2130', display: 'flex', alignItems: 'center', padding: '0 24px', fontFamily: MONO, fontSize: 30, color: C.text}}>    change LED variable</div>
          </In>
          <div style={{position: 'absolute', left: 300, top: VIEW0, width: 900, height: VIEW1 - VIEW0, overflow: 'hidden', opacity: S.ease('21.4s', 10)}}>
            <div style={{position: 'absolute', left: 0, top: -pan, width: 900}}>
              {Array.from({length: N}, (_, i) => <div key={i} style={{position: 'absolute', left: 40 + (i % 3) * 30, top: i * GAP + 10, width: 300 + ((i * 137) % 400), height: 18, borderRadius: 9, background: rgba(C.dim, 0.25)}} />)}
              <div style={{position: 'absolute', left: 0, top: N * GAP + 10, width: 900, height: 60, boxSizing: 'border-box', borderRadius: 12, border: `3px solid ${C.lilac}`, background: '#1b2130', display: 'flex', alignItems: 'center', padding: '0 24px', fontFamily: MONO, fontSize: 30, color: C.text}}>    toggle LED</div>
            </div>
          </div>
        </>
      ) : null}
      <Svg>
        {thread > 0 ? <path d={`M1200,285 C1300,285 1300,${VIEW1 - 40} 1200,${VIEW1 - 40}`} fill="none" stroke={rgba(C.lilac, 0.8)} strokeWidth={2.5} strokeDasharray="1600 1600" strokeDashoffset={1600 * (1 - thread)} /> : null}
      </Svg>
      <Lb at="21.4s" d={4} x={300} y={210} s={24} c={C.dim} wt={600} it>sets it</Lb>
      <Lb at="23.28s" x={300} y={VIEW1 + 8} s={24} c={C.dim} wt={600} it>uses it, far below</Lb>
      {S.on('27.76s') ? (
        <>
          <In at="27.76s" x={1250} y={262}><Pill c={C.green} s={22} mono>// sets current LED; read by the toggle</Pill></In>
          <In at="27.76s" d={3} x={1250} y={VIEW1 - 64}><Pill c={C.green} s={22} mono>// reads current LED; set on release</Pill></In>
        </>
      ) : null}
      <Illus x={1250} y={318} t="for example" at="27.76s" />
    </>
  );
};
