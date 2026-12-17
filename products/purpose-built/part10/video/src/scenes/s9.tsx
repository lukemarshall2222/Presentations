// Scenes for section 9: Restore (S9-1)
import React from 'react';
import {C, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Illus} from '../fx';
import {Lb, Mcu, LoopRing, StackCol, SP, Frame, Isr, CodeCard, Panel, Lamp, Jack, Cord, LeverKey, Chicken, Button, Feeder, lapAng, ringPt, lerp, clamp01, txt, Tx, Draw} from '../motifs';

// S9-1: the hold played backwards (callback S4-3); the switchboard chain replayed at speed (callback S2-1)
export const F29: React.FC = () => {
  const S = useS();
  const part1 = 1 - S.ease('s3', 14);
  const part2 = S.ease('s3', 14, 8);
  // --- part 1: the hold, backwards
  const BX = 120, BY = 300, BW = 460, BH = 440;
  const RX = 350, RY = 470, RR = 110;
  const NOTCH = 20;
  const close = S.ease('3.84s', 12);
  const lampOut = S.on('5.04s');
  const lift = S.ease('6.08s', 18);
  const pcBack = S.ease('7.28s', 14);
  const tilesBack = S.ease('8.32s', 14);
  const gone = S.ease('9.92s', 8);
  const FX = 1410, FY = 580;
  const [nx, ny] = ringPt(RX, RY, RR, NOTCH);
  const spY = lift > 0 ? lerp(810, 590, lift) : 810;
  // --- part 2: the chain, at speed
  const press = S.on('24.16s') ? Math.sin(Math.PI * S.lin('24.16s', 10)) : 0;
  const lamp = S.on('25.44s') && !S.on('33.52s') ? 1 : 0;
  const hold = S.on('26.56s') ? 1 - S.ease('33.52s', 10) : 0;
  const row = S.on('27.44s') && !S.on('33.52s');
  const cord = S.ease('31.28s', 12) * (1 - S.ease('33.52s', 10));
  const flag = S.ease('32.24s', 8);
  const resumeF = S.at('35.08s');
  const ang2 = S.on('35.08s') ? lapAng(S.f, resumeF, 50, [], NOTCH) : NOTCH;
  const BRX = 330, BRY = 840;
  const turn = S.on('37.76s') ? (S.f - S.at('37.76s')) * 9 : 0;
  const peck = S.on('37.76s') ? Math.abs(Math.sin((S.f - S.at('37.76s')) / 4)) : 0;
  return (
    <>
      <H color={C.green} at="0.10s">Restore the context</H>
      {/* part 1 */}
      {part1 > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: part1}}>
          <Svg>
            <g opacity={S.ease('1.36s', 12)}>
              <Mcu x={BX} y={BY} w={BW} h={BH} />
              <LoopRing cx={RX} cy={RY} r={RR} s={0.75} ang={NOTCH} notch={NOTCH} />
              <line x1={nx + 80} y1={ny - 10} x2={nx + 26} y2={ny} stroke={C.gold} strokeWidth={6} strokeLinecap="round" />
              <StackCol x={1400} y={260} w={360} h={700} />
              <SP x={1760} y={spY} label="" />
            </g>
          </Svg>
          <Lb at="1.36s" x={nx + 86} y={ny - 30} s={24} c={C.gold}>PC</Lb>
          <div style={{position: 'absolute', left: 1410, top: 270, opacity: S.ease('1.36s', 12)}}>
            <Frame x={0} y={0} w={340} h={140} title="main()" c={C.blue} rows={['…']} />
            <Frame x={0} y={150} w={340} h={140} title="FeedLoop()" c={C.blue} rows={['…']} />
          </div>
          {/* the tray */}
          <div style={{position: 'absolute', left: BX + 40, top: BY + 320, display: 'flex', gap: 10, opacity: S.ease('1.36s', 12)}}>
            {[0, 1, 2, 3].map(i => <div key={i} style={{width: 60, height: 60, borderRadius: 8, border: `3px solid ${tilesBack > 0.5 ? C.lilac : C.rose}`, background: rgba(tilesBack > 0.5 ? C.lilac : C.rose, tilesBack > 0 && tilesBack < 1 ? 0.1 : 0.4)}} />)}
          </div>
          {/* the handler card, closing */}
          {close < 1 ? <div style={{position: 'absolute', left: 640, top: 340, transformOrigin: 'left center', transform: `scaleX(${1 - close})`, opacity: S.ease('1.36s', 12)}}><Isr x={0} y={0} w={360} h={90} t="handler" s={30} style={{alignItems: 'center'}} /></div> : null}
          {/* the hold frame, coming off */}
          {gone < 1 ? (
            <div style={{position: 'absolute', left: lerp(FX, 1050, lift), top: lerp(FY, 380, lift), width: 340, height: 210, opacity: S.ease('1.36s', 12) * (1 - gone), boxSizing: 'border-box', borderRadius: 12, border: `4px solid ${C.rose}`, background: rgba(C.rose, 0.08), padding: 14}}>
              {pcBack < 1 ? <div style={{width: 120, height: 56, borderRadius: 8, background: C.gold, ...txt(30, 800, C.bg, true), display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `translate(${pcBack * (nx + 60 - lerp(FX, 1050, lift) - 14)}px, ${pcBack * (ny - 28 - lerp(FY, 380, lift) - 14)}px) scale(${1 - 0.5 * pcBack})`, opacity: 1 - pcBack * 0.8}}>PC</div> : <div style={{height: 56}} />}
              <div style={{display: 'flex', gap: 10, marginTop: 14}}>
                {[0, 1, 2, 3].map(i => <div key={i} style={{width: 62, height: 62, borderRadius: 8, border: `3px solid ${C.lilac}`, background: rgba(C.lilac, 0.4), opacity: 1 - tilesBack, transform: `translate(${tilesBack * (BX + 40 + i * 70 - lerp(FX, 1050, lift) - 14 - i * 72)}px, ${tilesBack * (BY + 320 - lerp(FY, 380, lift) - 84)}px)`}} />)}
              </div>
              <svg width={60} height={60} style={{position: 'absolute', right: 8, top: 8, overflow: 'visible'}}><Lamp x={30} y={30} r={16} c={C.gold} lit={lampOut ? 0 : 1} /></svg>
            </div>
          ) : null}
          <Lb at="1.36s" x={1410} y={810} s={28} c={C.gold} out="5.04s">on hold</Lb>
          <In at="12.80s" x={640} y={560} w={640} from="fade"><CodeCard x={0} y={0} w={640} s={32} lines={[{t: 'interrupt void Timer1ISR()', g: C.rose, hl: S.on('13.92s') ? 1 : 0, hc: C.teal}]} /></In>
          {S.on('13.92s') ? <div style={{position: 'absolute', left: 640 + 32 * 1.1, top: 560 + 19, width: 9 * 32 * 0.6, height: 32 * 1.45, ...txt(32, 500, C.teal, true), display: 'flex', alignItems: 'center', background: '#0f1218'}}>interrupt</div> : null}
          <Svg>
            {S.on('15.40s') ? <path d="M630,600 L620,600 L620,540 L1290,540 L1290,600 L1280,600" fill="none" stroke={C.teal} strokeWidth={4} opacity={S.ease('15.40s', 8)} transform="translate(0,-10)" /> : null}
            {S.on('15.92s') ? <path d="M630,640 L620,640 L620,700 L1290,700 L1290,640 L1280,640" fill="none" stroke={C.teal} strokeWidth={4} opacity={S.ease('15.92s', 8)} transform="translate(0,10)" /> : null}
          </Svg>
          <Lb at="15.40s" x={640} y={480} s={26} c={C.teal}>start: special treatment</Lb>
          <Lb at="15.92s" x={640} y={724} s={26} c={C.teal}>return: special treatment</Lb>
          <Lb at="18.96s" x={640} y={800} w={720} s={32} c={C.text} wrap>undo what the processor did on the way in</Lb>
          <Lb at="12.80s" x={1000} y={726} s={24} c={C.dim}>a compiler extension</Lb>
        </div>
      ) : null}
      {/* part 2: the chain replayed */}
      {part2 > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: part2}}>
          <Svg>
            <Chicken x={190} y={330} s={1.1} foot={press} peck={peck} />
            <Button x={290} y={396} dip={press} />
            <Feeder x={430} y={340} s={0.9} turn={turn} grain={turn ? 1 : 0} />
            <path d="M324,407 L560,407" stroke={C.copper} strokeWidth={5} />
            <Panel x={560} y={250} w={760} h={400} />
            <Lamp x={660} y={407} r={30} lit={lamp} />
            <Jack x={760} y={407} />
            <LeverKey x={680} y={580} down={hold} label="hold" />
            <Lamp x={770} y={560} r={16} c={C.gold} lit={hold} />
            <Jack x={1240} y={407} c={C.rose} />
            <Cord x1={760} y1={407} x2={1240} y2={407} p={cord} sag={90} />
            <path d="M1262,407 L1360,407" stroke={C.copper} strokeWidth={5} />
            <Mcu x={120} y={700} w={640} h={280} n={4} />
            <LoopRing cx={BRX} cy={BRY} r={95} s={0.65} ang={ang2} notch={NOTCH} />
          </Svg>
          <div style={{position: 'absolute', left: 900, top: 290, width: 380, boxSizing: 'border-box', borderRadius: 12, border: `3px solid ${C.slate}`, background: '#1b1f27', padding: '8px 14px'}}>
            <div style={{...txt(22, 800, C.slate), letterSpacing: 2, textTransform: 'uppercase'}}>directory</div>
            {['…', S.on('28.40s') ? '20 × 4 = 0x50' : 'entry 20', '…'].map((r, i) => <div key={i} style={{...txt(28, 700, i === 1 && row ? C.bg : C.text, true), background: i === 1 && row ? C.rose : 'transparent', borderRadius: 6, padding: '2px 8px', marginTop: 4}}>{r}</div>)}
          </div>
          <div style={{position: 'absolute', left: 1370, top: 367}}><Isr x={0} y={0} w={440} h={80} t="gFeedChicken = TRUE;" s={26} style={{alignItems: 'center'}} /></div>
          <div style={{position: 'absolute', left: 520, top: 800, width: 200, height: 76, boxSizing: 'border-box', borderRadius: 12, border: `3px solid ${C.lilac}`, background: rgba(C.lilac, 0.08 + 0.75 * flag), ...txt(28, 800, flag > 0.5 ? C.bg : C.dim, true), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{flag > 0.5 ? 'TRUE' : 'FALSE'}</div>
          <div style={{position: 'absolute', left: 520, top: 884, ...txt(24, 700, C.lilac)}}>feed-chicken flag</div>
          {([['25.44s', 'request'], ['26.56s', 'save'], ['27.44s', 'look up'], ['31.28s', 'call'], ['33.52s', 'restore']] as const).map(([k, t], i) => S.on(k) ? (
            <div key={t} style={{position: 'absolute', left: 860 + i * 190, top: 720, opacity: S.ease(k, 6), ...txt(36, 800, C.rose)}}>{t}</div>
          ) : null)}
          {S.on('36.96s') ? <div style={{position: 'absolute', left: 860, top: 800, opacity: S.ease('36.96s', 8), ...txt(32, 700, C.text)}}>the loop resumes, sees the flag, feeds the chicken</div> : null}
        </div>
      ) : null}
    </>
  );
};
