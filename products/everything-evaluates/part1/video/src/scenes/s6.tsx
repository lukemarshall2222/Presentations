// Scenes for section 6: Outro (S6-1, S6-2)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Svg} from '../kit';
import {Illus} from '../fx';
import {Editor, Course, TTag, txt, Tick, Jar, Pan, INK, mix, lerp} from '../motifs';

// ---------------------------------------------------------------- S6-1 · In short (the menu card returns, each course served with its dish)
export const F31: React.FC = () => {
  const S = useS();
  const keys = ['3.32s', '12.24s', '20.40s', '22.48s'];
  const lit = keys.map(k => (S.on(k) ? S.ease(k, 14) : 0));
  const red = S.on('8.08s') ? S.ease('8.08s', S.at('10.16s') - S.at('8.08s')) : 0;
  const hand = S.on('20.40s') ? S.ease('20.40s', 22, 8) : 0;
  const clear = S.on('26.44s') ? S.ease('26.44s', 18) : 0;
  const CX = 160, CW = 860, RY = [380, 530, 680, 830];
  const DX = 1140;
  return (
    <>
      <H color={C.gold}>In short</H>
      <In at="0.80s" x={CX} y={240} w={CW} h={760} from="up">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', border: `2px solid ${rgba(C.text, 0.5)}`, borderRadius: 10, background: rgba('#20232a', 0.85), position: 'relative'}}>
          <div style={{position: 'absolute', inset: 10, border: `1px solid ${rgba(C.text, 0.18)}`, borderRadius: 6}} />
          <div style={{textAlign: 'center', marginTop: 26, ...txt(54, 800, C.text)}}>Everything Evaluates</div>
          <div style={{margin: '18px 80px 0', height: 2.5, background: rgba(C.text, 0.6)}} />
          <div style={{margin: '6px 80px 0', height: 1.5, background: rgba(C.text, 0.4)}} />
        </div>
      </In>
      {RY.map((y, i) => <Course key={i} x={CX + 70} y={y} i={i} at="0.80s" d={0} lit={lit[i]} s={46} />)}
      {/* 1 · a small pan reducing 2 × 4 to 8 */}
      {S.on('3.32s') ? (
        <In at="3.32s" x={0} y={0} from="fade">
          <Svg><Pan x={DX} y={RY[0] + 60} w={260} h={40} /></Svg>
          <div style={{position: 'absolute', left: DX + 40, top: RY[0] - 8, width: 200, textAlign: 'center', ...txt(40, 700, C.text, true)}}>
            <span style={{opacity: 1 - red}}>{red < 1 ? <><span style={{color: C.gold}}>2</span> × <span style={{color: C.gold}}>4</span></> : null}</span>
          </div>
          {red > 0 ? <div style={{position: 'absolute', left: DX + 40, top: RY[0] - 8, width: 200, textAlign: 'center', ...txt(48, 800, C.gold, true), opacity: red}}>8</div> : null}
        </In>
      ) : null}
      {/* 2 · a small jar tagged : Nat, checked before it runs */}
      {S.on('12.24s') ? (
        <>
          <In at="12.24s" x={0} y={0} from="fade"><Svg><Jar x={DX + 60} y={RY[1] - 30} w={110} h={130} /></Svg></In>
          <TTag x={DX + 70} y={RY[1] + 40} at="12.24s" s={24} rot={0} />
          <Tick x={DX + 200} y={RY[1] + 10} at="15.72s" s={44} />
        </>
      ) : null}
      {/* 3 · a card handing back a smaller card */}
      {S.on('20.40s') ? (
        <In at="20.40s" x={DX} y={RY[2] - 20} w={640} h={140} from="fade">
          <div style={{position: 'absolute', left: 0, top: 0, width: 260, height: 130, borderRadius: 8, border: `2px solid ${rgba(INK, 0.6)}`, background: '#20232a', padding: '8px 12px', boxSizing: 'border-box'}}>
            <div style={txt(26, 700, C.blue, true)}>maximum</div>
            <div style={{...txt(24, 600, C.teal, true), marginTop: 34}}>Nat → Nat → Nat</div>
          </div>
          <div style={{position: 'absolute', left: lerp(40, 300, hand), top: 14, width: 200, height: 110, borderRadius: 8, border: `2px solid ${rgba(INK, 0.6)}`, background: '#252932', padding: '8px 12px', boxSizing: 'border-box', opacity: hand}}>
            <div style={txt(26, 700, C.blue, true)}>maximum 3</div>
            <div style={{...txt(24, 600, C.teal, true), marginTop: 22}}>Nat → Nat</div>
          </div>
        </In>
      ) : null}
      {/* 4 · a jar tagged Nat under a glass label */}
      {S.on('22.48s') ? (
        <>
          <In at="22.48s" x={0} y={0} from="fade"><Svg><Jar x={DX + 60} y={RY[3] - 30} w={110} h={130} /></Svg></In>
          <TTag x={DX + 74} y={RY[3] + 40} t="Nat" at="22.48s" s={24} rot={0} />
          <div style={{position: 'absolute', left: DX + 66, top: RY[3] + 22, width: 98, height: 70, borderRadius: 8, border: `2px solid ${rgba('#ffffff', 0.6 * (1 - 0.7 * clear))}`, background: `rgba(255,255,255,${0.22 * (1 - clear) + 0.02})`, opacity: S.lin('22.48s', 10)}}>
            <div style={{position: 'absolute', left: 6, top: 0, ...txt(22, 800, rgba('#ffffff', 0.85 - 0.4 * clear), true)}}>N</div>
          </div>
        </>
      ) : null}
      {S.on('3.32s') ? <Illus x={DX + 420} y={RY[0] - 20} at="3.32s" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S6-2 · Title card (the first line, once more)
export const F32: React.FC = () => {
  const S = useS();
  const br = S.on('0.72s') ? S.ease('0.72s', 16) : 0;
  const g = S.on('2.56s') ? Math.sin(Math.PI * S.lin('2.56s', 24)) : 0;
  const three = <span style={{color: C.gold, fontWeight: 700, textShadow: g > 0 ? `0 0 ${28 * g}px ${rgba(C.gold, 0.95)}` : undefined}}>3</span>;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, opacity: 0.35 + 0.25 * br}}>
        <Editor x={660} y={560} w={520} s={64} at="0.00s" lines={['#eval 1 + 2']} info={{w: 340, at: '0.00s', reps: [{line: 1, at: '0.00s', t: three}]}} />
      </div>
      <In at="s1" x={0} y={300} w={1920} from="up">
        <div style={{textAlign: 'center', ...txt(124, 800, C.text)}}>Everything Evaluates</div>
      </In>
    </>
  );
};
void FONT; void MONO; void mix;
