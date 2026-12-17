// Chapter 2, the clock: 3-1 (a stream from outside) and 3-2 (filled once, corked; pause: Milliseconds (50)).
import React from 'react';
import {lines} from '@remotion/effects/lines';
import {C, FONT, MONO, rgba, useS, In, T, Ring} from '../kit';
import {Fx} from '../fx';
import {Src, Title, Note} from '../pat';
import {Shelf, Jar, Plate, Slip, LabelCard, R, BRASS, REAL_TIME, EPOCH, mix, clamp01} from '../jars';

// ---------------------------------------------------------------- 3-1 · a stream from outside
const CX = 360, SY = 840, CW = 220, CH = 320;
export const S0201: React.FC = () => {
  const S = useS();
  const sOn = S.lin('stream', 16);
  const flow = S.on('tap', 20) ? S.at('tap', 20) - S.at('stream') : S.f - S.at('stream');   // the stream flows while it's talked about
  const neckTop = SY - CH;
  const tap = S.ease('tap', 18);
  return (
    <>
      <Title at="jar">The clock</Title>
      <Shelf x={120} y={SY} w={660} o={S.lin('jar', 12)} />
      <In at="jar" x={0} y={0} from="fade">
        <Jar x={CX} y={SY} w={CW} h={CH} tint="#a9b6c9" fill={0.5} cork={false}
          label={<><div style={{fontSize: 22}}>ClockTime</div><div style={{fontSize: 17, color: '#8a5800'}}>protected in</div></>} />
        <Plate x={CX} y={SY + 34} t="own protected in" c={R.prot} s={17} />
      </In>
      {/* the stream: thin lines flowing in from beyond the left edge, into the neck (lines) */}
      {sOn > 0.01 ? (
        <div style={{position: 'absolute', left: 0, top: neckTop - 120, opacity: sOn, color: C.text}}>
          <Fx x={0} y={0} w={CX + 30} h={140} effects={[lines({colors: ['#dbe7ff', '#7e93bd', rgba('#7e93bd', 0.3)], direction: 'vertical', thickness: 5, gap: 9, offset: flow * 3, maskToSourceAlpha: true})]}>
            <svg width={CX + 30} height={140} style={{position: 'absolute', left: 0, top: 0}}>
              <path d={`M0 40 L${CX - 70} 40 C ${CX - 20} 40, ${CX} 60, ${CX} 140`} fill="none" stroke="#ffffff" strokeWidth={26} />
            </svg>
          </Fx>
          <div style={{position: 'absolute', left: 20, top: -2, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: R.clock, whiteSpace: 'nowrap'}}>clock times, from outside the program →</div>
        </div>
      ) : null}
      {/* the tap: Clock, whose only global is the stream */}
      {S.on('tap') ? (
        <div style={{position: 'absolute', left: CX + CW / 2 - 6, top: SY - 120, opacity: tap, color: C.text}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 56, height: 22, borderRadius: 6, background: `linear-gradient(180deg, ${BRASS}, #8f6c2c)`, border: '2px solid #5e471c'}} />
          <div style={{position: 'absolute', left: 40, top: 20, width: 16, height: 26, borderRadius: '0 0 6px 6px', background: '#8f6c2c', border: '2px solid #5e471c'}} />
          <div style={{position: 'absolute', left: 22, top: -22, width: 26, height: 10, borderRadius: 4, background: '#5e471c'}} />
          <div style={{position: 'absolute', left: 70, top: -10, fontFamily: MONO, fontSize: 26, fontWeight: 800, color: C.text, whiteSpace: 'nowrap'}}>Clock</div>
          <Slip x={70} y={34} t="--# global ClockTime;" c="#5b3fa6" s={20} rot={-3} />
        </div>
      ) : null}
      {/* the listing */}
      <Src x={900} y={180} w={920} s={22} title="Ada.Real_Time (excerpt)" lines={REAL_TIME} at="jar" d={8}
        hl={[{at: 'stream', a: 2, b: 2, c: C.violet, until: 'tap'}, {at: 'tap', a: 7, b: 8, c: C.violet, until: 'nodur'}, {at: 'nodur', a: 10, b: 12, c: C.slate}]} />
      {/* no Duration */}
      {S.on('nodur') ? (
        <>
          <Slip x={940} y={760} t="To_Duration" c={C.red} s={26} rot={-2} o={S.lin('nodur', 10)} style={{textDecoration: 'line-through'}} />
          <Slip x={1180} y={760} t="To_Time_Span" c={C.red} s={26} rot={2} o={S.lin('nodur', 10, 6)} style={{textDecoration: 'line-through'}} />
        </>
      ) : null}
      <In at="nodur" d={16} x={940} y={840} w={880} from="up"><T s={28} w={700} c={C.text}>no relative delays: every wait is <span style={{color: R.prio}}>until an absolute time</span></T></In>
    </>
  );
};

// ---------------------------------------------------------------- 3-2 · filled once, corked
const SY2 = 690;
const TJ = [1060, 1320, 1580];
export const S0202: React.FC = () => {
  const S = useS();
  const pour = S.lin('epoch', 26, 24);
  const corked = S.on('epoch', 54);
  const ans = S.ease('ans', 26);
  const EX = 470, EW = 150, EH = 200;
  return (
    <>
      <Title at="epoch">Filled once, corked</Title>
      <Src x={100} y={180} w={1180} s={22} title="package Epoch" lines={EPOCH} at="epoch" d={4} hl={[{at: 'epoch', a: 3, b: 3, c: C.gold}]} />
      <Shelf x={100} y={SY2} w={1720} o={S.lin('epoch', 12)} />
      <In at="epoch" x={0} y={0} from="fade">
        <Jar x={230} y={SY2} w={150} h={200} tint="#a9b6c9" fill={0.5} label={<div style={{fontSize: 16}}>ClockTime</div>} />
        {/* the tap opening once */}
        <div style={{position: 'absolute', left: 300, top: SY2 - 80, width: 50, height: 18, borderRadius: 5, background: BRASS, border: '2px solid #5e471c'}} />
        {pour > 0 && pour < 1 ? <div style={{position: 'absolute', left: 340, top: SY2 - 64, width: 120, height: 60, borderTop: `6px solid ${rgba('#cfd8e6', 0.8)}`, borderRadius: '50% 50% 0 0', transform: 'rotate(8deg)'}} /> : null}
        <Jar x={EX} y={SY2} w={EW} h={EH} tint="#a9b6c9" fill={0.08 + 0.42 * pour} cork={corked}
          label={<><div style={{fontSize: 17}}>Epoch</div><div style={{fontSize: 13, color: '#8a5800'}}>constant</div></>} />
      </In>
      {/* three task jars, each released at its own offset from the corked start */}
      {TJ.map((x, i) => (
        <React.Fragment key={i}>
          <Jar x={x} y={SY2} w={120} h={170} o={S.lin('epoch', 12, 10 + i * 5)} label={<div style={{fontSize: 15}}>{`Task${i + 1}`}</div>} />
          <Plate x={x} y={SY2 + 34} t="task" c={R.task} s={16} o={S.lin('epoch', 12, 10 + i * 5)} />
        </React.Fragment>
      ))}
      {S.on('threads') ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          {TJ.map((x, i) => {
            const p = S.ease('threads', 22, i * 8);
            const x0 = EX, y0 = SY2 - EH - 6, x1 = x, y1 = SY2 - 176;
            const cx = (x0 + x1) / 2, cy = Math.min(y0, y1) - 70 - i * 30;
            return <path key={i} d={`M${x0} ${y0} Q ${cx} ${cy} ${x1} ${y1}`} fill="none" stroke={rgba(C.gold, 0.85)} strokeWidth={3} strokeDasharray="1400" strokeDashoffset={1400 * (1 - p)} />;
          })}
        </svg>
      ) : null}
      {TJ.map((x, i) => (
        <In key={i} at="threads" d={16 + i * 8} x={x - 44} y={SY2 + 66} from="fade"><div style={{fontFamily: MONO, fontSize: 22, fontWeight: 800, color: C.gold, whiteSpace: 'nowrap'}}>{`+${(i + 1) * 10} ms`}</div></In>
      ))}
      {/* the pause beat: the elaboration tray */}
      <In at="q" x={120} y={820} from="up">
        <div style={{position: 'relative', width: 700, height: 200, color: C.text}}>
          <div style={{position: 'absolute', left: 0, top: 130, width: 700, height: 30, borderRadius: 8, background: `linear-gradient(180deg, #8a6440, #4d331f)`, border: '2px solid #2e1f12'}} />
          <div style={{position: 'absolute', left: 16, top: 166, fontFamily: FONT, fontSize: 20, fontWeight: 800, color: C.dim, letterSpacing: 1.5, textTransform: 'uppercase'}}>elaboration code</div>
          {[0, 1, 2].map(i => (
            <div key={i} style={{position: 'absolute', left: 40 + i * 64, top: 70 - i * 0, width: 54, height: 60, borderRadius: '10px 10px 4px 4px', background: `linear-gradient(90deg, #8f6c2c, ${BRASS}, #8f6c2c)`, border: '2px solid #5e471c'}} />
          ))}
          <div style={{position: 'absolute', left: 30, top: 28, fontFamily: MONO, fontSize: 22, fontWeight: 800, color: C.gold, whiteSpace: 'nowrap'}}>Milliseconds (50)</div>
          <div style={{position: 'absolute', left: 420, top: 0, width: 240, height: 130, transform: `translateY(${-60 * ans}px) translateX(${40 * ans}px) rotate(${8 * ans}deg)`, opacity: 1 - 0.55 * ans}}>
            <Jar x={120} y={130} w={110} h={130} fill={0.6} label={<div style={{fontSize: 13}}>your function</div>} ring={ans > 0.3 ? C.red : undefined} />
          </div>
          {ans > 0.3 ? <div style={{position: 'absolute', left: 300, top: 90, opacity: clamp01((ans - 0.3) * 3), fontFamily: FONT, fontSize: 20, fontWeight: 800, color: C.green, whiteSpace: 'nowrap'}}>stays</div> : null}
        </div>
      </In>
      <In at="q" d={10} x={900} y={790} w={700} from="up" out="ans">
        <T s={30} w={700}>SPARK forbids calling your own functions here. <span style={{color: C.gold}}>Milliseconds (50)</span> is allowed. Why?</T>
      </In>
      <Ring x={1700} y={880} />
      <In at="ans" d={10} x={900} y={800} w={900} from="up">
        <div style={{color: C.text}}>
          <T s={28} w={700} c={C.green}>predefined + static argument</T>
          <T s={26} w={500} c={C.text} style={{marginTop: 8}}>= the same result, whatever order packages are elaborated in</T>
          <T s={20} w={500} c={C.dim} style={{marginTop: 10}}>Clock itself: only for a library-level constant</T>
        </div>
      </In>
      <Note x={1310} y={200} at="epoch" d={20}>Clock: a library-level constant only</Note>
    </>
  );
};
void LabelCard; void mix;
