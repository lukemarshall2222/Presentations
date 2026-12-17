// Scenes for section 0: Cold open (S0-1, S0-2)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, Svg} from '../kit';
import {Illus} from '../fx';
import {Editor, Cap, Course, COURSES, typed, lerp, clamp01, txt, Mono} from '../motifs';

// ---------------------------------------------------------------- S0-1 · One line, one value (a long method card torn away)
export const F01: React.FC = () => {
  const S = useS();
  const line = typed(S, '#eval', '1.76s') + typed(S, ' 1 + 2', '3.52s');
  const glow = S.on('23.28s') ? S.ease('23.28s', 14) : 0;
  const three = (
    <span style={{color: C.gold, fontWeight: 700, textShadow: glow > 0 ? `0 0 ${26 * glow}px ${rgba(C.gold, 0.9)}` : undefined, display: 'inline-block', transform: `scale(${1 + 0.18 * Math.sin(Math.PI * Math.min(1, glow))})`}}>3</span>
  );
  // the method card: pinned at 16.12, x flickers 0 1 2, torn and dropped at 19.44
  const tear = S.on('19.44s') ? S.ease('19.44s', 26) : 0;
  const fall = S.on('19.44s') ? clamp01((S.f - S.at('19.44s', 6)) / 24) : 0;
  const xv = S.on('17.92s') ? Math.min(2, Math.floor((S.f - S.at('17.92s')) / 12)) : 0;
  const stripO = S.on('22.72s') ? 1 - S.lin('22.72s', 10) : 1;
  const MX = 100, MY = 330, MW = 500;
  const jag = Array.from({length: 13}, (_, i) => `${(i / 12) * 100}% ${i % 2 ? 0 : 14}px`).join(', ');
  return (
    <>
      <Editor x={660} y={330} w={520} s={64} at="0.80s" lines={[line || ' ']}
        info={{w: 340, at: '5.48s', reps: [{line: 1, at: '7.52s', t: three}]}} />
      <Cap at="12.40s" x={660} y={630} s={50} plain out="22.72s">Write an expression.</Cap>
      <Cap at="14.32s" x={660} y={700} s={50} plain c={C.gold} out="22.72s">Lean tells you its value.</Cap>
      {S.on('16.12s') ? (
        <>
          {/* the torn strip left on the pin */}
          <div style={{position: 'absolute', left: MX, top: MY, width: MW, height: 40, opacity: (S.on('19.44s') ? 1 : 0) * stripO, background: '#2a2e37', border: `2px solid ${rgba(C.slate, 0.6)}`, borderBottom: 'none', clipPath: `polygon(0 0, 100% 0, ${jag.split(', ').reverse().join(', ')})`}} />
          <In at="16.12s" x={MX} y={MY} w={MW} from="down">
            <div style={{transform: `translateY(${fall * fall * 760}px) rotate(${fall * 14}deg)`, transformOrigin: '20% 0', opacity: 1 - clamp01(fall * 1.4 - 0.3)}}>
              <div style={{boxSizing: 'border-box', width: MW, background: '#2a2e37', border: `2px solid ${rgba(C.slate, 0.6)}`, borderRadius: 6, padding: '50px 30px 30px', clipPath: tear > 0 ? `polygon(${jag}, 100% 100%, 0 100%)` : undefined}}>
                <div style={{...txt(24, 700, C.slate), letterSpacing: 2, textTransform: 'uppercase', marginBottom: 16}}>method</div>
                {['1. set x to 0', '2. add 1 to x', '3. print x'].map((l, i) => <div key={i} style={{...txt(32, 500, C.slate, true), marginBottom: 10}}>{l}</div>)}
                <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 18}}>
                  <div style={{...txt(28, 600, C.slate)}}>x</div>
                  <div style={{width: 70, height: 56, border: `2.5px solid ${C.slate}`, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(34, 700, C.slate, true)}}>{xv}</div>
                  {S.on('17.92s') ? <div style={{...txt(24, 600, C.slate), fontStyle: 'italic'}}>changing</div> : null}
                </div>
              </div>
            </div>
          </In>
          <div style={{position: 'absolute', left: MX + MW / 2 - 12, top: MY - 10, width: 24, height: 24, borderRadius: 12, background: C.red, opacity: stripO, boxShadow: '0 3px 8px rgba(0,0,0,0.5)'}} />
          {!S.on('22.72s') ? <Illus x={MX} y={MY - 50} t="sketch" at="16.12s" /> : null}
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0-2 · Title and road map (a menu card, its courses written in)
export const F02: React.FC = () => {
  const S = useS();
  const lift = S.on('s1') ? S.ease('s1', 24) : 0;
  const tIn = S.sp('0.32s');
  const sIn = S.on('2.16s') ? S.ease('2.16s', 14) : 0;
  const ty = lerp(390, 190, lift), ts = lerp(124, 76, lift);
  const sy = lerp(550, 290, lift), ss = lerp(46, 32, lift);
  const rule = S.on('s1') ? S.ease('s1', 22, 10) : 0;
  const dimRest = S.on('26.48s') ? S.lin('26.48s', 14) : 0;
  const CX = 460, CW = 1000;
  return (
    <>
      {/* the tall card */}
      {lift > 0 ? (
        <div style={{position: 'absolute', left: CX, top: 140, width: CW, height: 860, boxSizing: 'border-box', border: `2px solid ${rgba(C.text, 0.5 * lift)}`, borderRadius: 10, background: rgba('#20232a', 0.85 * lift), boxShadow: `0 20px 60px rgba(0,0,0,${0.45 * lift})`}}>
          <div style={{position: 'absolute', inset: 10, border: `1px solid ${rgba(C.text, 0.18 * lift)}`, borderRadius: 6}} />
        </div>
      ) : null}
      <div style={{position: 'absolute', left: 0, width: 1920, top: ty, textAlign: 'center', fontFamily: FONT, fontSize: ts, fontWeight: 800, color: C.text, opacity: Math.min(1, tIn * 1.5), transform: `translateY(${(1 - tIn) * 30}px)`, lineHeight: 1.1}}>Everything Evaluates</div>
      <div style={{position: 'absolute', left: 0, width: 1920, top: sy, textAlign: 'center', fontFamily: FONT, fontSize: ss, fontWeight: 500, color: C.dim, opacity: sIn}}>Expressions, types and functions in Lean</div>
      <Svg>
        {rule > 0 ? <>
          <line x1={960 - 380 * rule} x2={960 + 380 * rule} y1={348} y2={348} stroke={C.text} strokeWidth={2.5} opacity={0.7} />
          <line x1={960 - 380 * rule} x2={960 + 380 * rule} y1={357} y2={357} stroke={C.text} strokeWidth={1.5} opacity={0.5} />
        </> : null}
      </Svg>
      <Course x={560} y={400} i={0} at="3.92s" lit={1}>
        {S.on('7.84s') ? <span style={{...txt(30, 500, C.dim, true), marginLeft: 26, opacity: S.ease('7.84s', 12)}}>2 × 4 ⇒ 8</span> : null}
      </Course>
      <Course x={560} y={540} i={1} at="11.36s" lit={1 - dimRest}>
        <span style={{...txt(32, 700, C.teal, true), marginLeft: 26}}>: Nat</span>
      </Course>
      <Course x={560} y={680} i={2} at="15.84s" lit={1 - dimRest} />
      <Cap at="21.68s" x={650} y={752} s={32} c={C.blue} dim="26.48s">one argument each</Cap>
      <Course x={560} y={840} i={3} at="24.00s" lit={1 - dimRest} />
      {S.on('26.48s') ? <div style={{position: 'absolute', left: 506, top: 428, width: 26, height: 26, borderRadius: 13, background: C.gold, boxShadow: `0 0 18px ${rgba(C.gold, 0.7)}`, transform: `scale(${S.sp('26.48s')})`}} /> : null}
      {lift > 0 ? <Illus x={CX + CW - 220} y={950} at="s1" /> : null}
    </>
  );
};
void COURSES; void MONO; void Mono;
