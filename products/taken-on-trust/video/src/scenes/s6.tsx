// Scenes for section 6: Outro (S6-1)
import React from 'react';
import {C, useS, H} from '../kit';
import {Illus} from '../fx';
import {txt, lerp, At, Leaf, Page, Cover, InkStamp, BorderLine, Lane, Barrier, Tick} from '../motifs';

// ---------------------------------------------------------------- S6-1 · What a tick means
const HABITS = [
  {k: '9.36s', t: 'keep it small', x: 34, y: 60, rot: -7},
  {k: '10.88s', t: 'list it: the lint', x: 250, y: 90, rot: 5},
  {k: '11.68s', t: 'test it', x: 60, y: 250, rot: 4},
  {k: '12.88s', t: 'read it twice', x: 250, y: 270, rot: -5},
];
export const F16: React.FC = () => {
  const S = useS();
  const tick = S.ease('0.80s', 20);
  const open = S.ease('4.32s', 22) * (1 - S.ease('13.92s', 22));
  const PW = 500, PH = 450, SX = 960, PY = 470;
  const shift = -(PW / 2) * (1 - open) - 200 * S.ease('13.92s', 22);
  const tickSmall = S.ease('13.92s', 22);
  return (
    <>
      <H color={C.green}>What a tick means</H>
      {/* the tick and its asterisk */}
      <At x={lerp(850, 300, tickSmall)} y={lerp(230, 250, tickSmall)} tr={`scale(${lerp(1, 0.6, tickSmall)})`} origin="left top">
        <Tick x={0} y={0} s={200} p={tick} />
        {S.on('2.60s') ? <div style={{position: 'absolute', left: 196, top: -20, ...txt(110, 800, C.orange), opacity: S.lin('2.60s', 8), transform: `scale(${0.6 + 0.4 * S.sp('2.60s')})`}}>*</div> : null}
      </At>
      {/* s2 callback: the border, one orange arm raised */}
      {S.on('16.40s') ? (
        <At x={0} y={0} o={S.lin('16.40s', 10)}>
          <BorderLine x={1560} y0={300} y1={1000} />
          {[380, 520, 660, 800, 940].map((y, i) => (
            <React.Fragment key={i}>
              <Lane x0={1260} x1={1840} y={y} h={80} />
              <Barrier x={1560} y={y} h={80} kind={i === 2 ? 'orange' : 'shut'} open={i === 2 ? 1 : 0} />
            </React.Fragment>
          ))}
          <Illus x={1660} y={300} />
        </At>
      ) : null}
      {/* the passport: conditions of entry, then the habits stamped */}
      {S.on('4.32s') ? (
        <At x={shift} y={0} o={S.lin('4.32s', 8)}>
          <div style={{position: 'absolute', left: SX - PW, top: PY, width: PW, height: PH, opacity: open > 0.02 ? 1 : 0}}>
            <Page side="l" />
          </div>
          <div style={{position: 'absolute', left: SX, top: PY, width: PW, height: PH}}>
            <Page>
              <div style={{position: 'absolute', left: 36, top: 30, ...txt(22, 800, '#8a7d64'), letterSpacing: 4, textTransform: 'uppercase'}}>endorsements</div>
              {HABITS.map((h, i) => <InkStamp key={i} x={h.x} y={h.y + 40} p={S.sp(h.k, 0, {damping: 12, stiffness: 200})} t={h.t} rot={h.rot} s={30} w={200} c={i % 2 ? '#2a3550' : '#b0613a'} />)}
            </Page>
          </div>
          <Leaf x={SX} y={PY} w={PW} h={PH} p={open} z={30}
            front={<Cover>
              <div style={{...txt(26, 700, C.gold), letterSpacing: 4}}>PASSPORT</div>
              {S.on('13.92s') ? <div style={{...txt(58, 800, C.text), textAlign: 'center', lineHeight: 1.05, whiteSpace: 'normal', opacity: S.lin('13.92s', 10, 10)}}>Taken on Trust</div> : null}
              {S.on('13.92s') ? <div style={{...txt(26, 600, C.orange), opacity: S.lin('13.92s', 10, 14)}}>but only where you chose</div> : null}
            </Cover>}
            back={<Page side="l">
              <div style={{position: 'absolute', left: 36, top: 30, ...txt(22, 800, '#8a7d64'), letterSpacing: 4, textTransform: 'uppercase'}}>conditions of entry</div>
              {S.on('4.56s') ? <div style={{position: 'absolute', left: 36, right: 36, top: 100, ...txt(40, 800, '#b0613a'), whiteSpace: 'normal', lineHeight: 1.15, opacity: S.lin('4.56s', 10)}}>* valid if everything trusted is right,</div> : null}
              {S.on('6.72s') ? <div style={{position: 'absolute', left: 36, right: 36, top: 270, ...txt(40, 800, '#2f8a5a'), whiteSpace: 'normal', lineHeight: 1.15, opacity: S.lin('6.72s', 10)}}>then the rest is right.</div> : null}
            </Page>} />
        </At>
      ) : null}
      <Illus x={100} y={960} at="4.32s" />
    </>
  );
};
