// Scenes for section 0: Cold open (S0-1 Must you hand it back?, S0-2 Title and road map)
import React from 'react';
import {colorKey} from '@remotion/effects/color-key';
import {C, FONT, Chip, Svg, Arrow, useS, rgba} from '../kit';
import {RustCard, rustGeom} from '../rustkit';
import {Fx, Illus} from '../fx';
import {Lab, Mark, MS, lerp, Rail, Dock} from '../motifs';

// ---------------------------------------------------------------- S0-1 Must you hand it back?
/** The String chip, all in blues (a gradient from the key colour #6aa9ff to pale blue, text and fill alike), so
    colorKey melts it from its left edge to its right as the similarity rises. */
const StrChip: React.FC<{s?: number}> = ({s = 26}) => (
  <span style={{display: 'inline-block', padding: `${s * 0.28}px ${s * 0.7}px`, borderRadius: 999, lineHeight: 1.15, whiteSpace: 'nowrap',
    background: 'linear-gradient(90deg, rgba(106,169,255,0.24), rgba(196,221,255,0.24))'}}>
    <span style={{fontFamily: MS, fontSize: s, fontWeight: 700, color: 'transparent', background: 'linear-gradient(90deg, #6aa9ff, #c4ddff)', WebkitBackgroundClip: 'text', backgroundClip: 'text'}}>String</span>
  </span>
);
const TUPLE = `fn calculate_length(s: String) -> (String, usize) {
    let length = s.len();
    (s, length)
}`;
const BORROWED = `fn calculate_length(s: &String) -> usize {
    s.len()
}`;
export const F01: React.FC = () => {
  const S = useS();
  const TX = 820, TY = 330, s = 30;
  const tg = rustGeom(TX, TY, s);
  const BY = 610, CY = 830;
  const bg = rustGeom(TX, BY, s), cg = rustGeom(TX, CY, s);
  const dimT = 1 - 0.67 * S.lin('24s', 14);
  // the main stub
  const MX = 100, MY = 340, MW = 300, MH = 200;
  const AY1 = 390, AY2 = 500; // call arrow, return arrow
  // the String going in
  const goIn = S.ease('5.96s', 34, 6);
  const inX = lerp(MX + MW + 20, TX - 70, goIn);
  const inO = S.on('5.96s') ? 1 - S.lin('5.96s', 10, 44) : 0;
  // the return trip: both chips ride out to the middle of the arrow and wait there
  const back = S.ease('9.52s', 36, 6);
  const ride = S.ease('26.08s', 44);
  const key = S.on('26.08s') && !S.on('27.6s');
  const sim = Math.min(1, Math.max(0, 0.3 * S.lin('26.08s', 34)));
  // layer for the return trip (colorKey acts on it only): x 400..820, y 440..560
  const LX = MX + MW, LY = AY2 - 60, LW = TX - LX, LH = 120;
  // String rides just above the line, usize just below, so usize can ride on alone without crossing it
  const strX = lerp(LW - 150, LW / 2 - 70, back);
  const usX = lerp(LW - 130, LW / 2 - 60, back);
  const usX2 = lerp(usX, 24, ride);
  return (
    <>
      {S.on('12.32s') ? <Lab x={100} y={150} s={46} wt={600} c={C.dim} o={S.ease('12.32s', 14)} style={{fontStyle: 'italic'}}>must you hand it back every time?</Lab> : null}
      {/* main stub */}
      {S.on('5.96s') ? (
        <div style={{position: 'absolute', left: MX, top: MY, width: MW, height: MH, boxSizing: 'border-box', borderRadius: 18, border: `3px solid ${rgba(C.blue, 0.6)}`, background: C.panel, opacity: S.ease('5.96s', 10)}}>
          <Lab x={24} y={18} s={30} mono c={C.text}><span style={{color: C.violet}}>fn</span> <span style={{color: C.blue}}>main</span></Lab>
          {S.on('26.76s') ? <div style={{position: 'absolute', left: 24, top: 100, opacity: S.ease('26.76s', 12), transform: `scale(${0.8 + 0.2 * S.sp('26.76s')})`, transformOrigin: 'left center'}}><StrChip s={28} /></div> : null}
        </div>
      ) : null}
      {S.on('26.76s') ? <Lab x={MX} y={MY + MH + 20} s={30} c={C.blue} o={S.ease('26.76s', 12, 6)}>main keeps its String</Lab> : null}
      {/* the call */}
      <div style={{opacity: dimT}}>
        <Svg><Arrow x1={MX + MW + 6} y1={AY1} x2={TX - 12} y2={AY1} at="5.96s" color={C.violet} w={5} dur={16} /></Svg>
        {inO > 0 ? <div style={{position: 'absolute', left: inX, top: AY1 - 54, opacity: inO}}><StrChip /></div> : null}
      </div>
      {/* the return trip: the arrow, then the chips on their own layer (colorKey acts on that layer only) */}
      {S.on('9.52s') ? <div style={{opacity: S.on('26.08s') ? 1 : dimT}}><Svg><Arrow x1={TX - 12} y1={AY2} x2={MX + MW + 8} y2={AY2} at="9.52s" color={C.slate} w={5} dur={16} /></Svg></div> : null}
      {S.on('9.52s') ? (
        <Fx x={LX} y={LY} w={LW} h={LH} effects={key ? [colorKey({keyColor: '#6aa9ff', similarity: sim, smoothness: 0.04, spillSuppression: 0})] : []} style={{opacity: S.on('26.08s') ? 1 : dimT}}>
          {!S.on('27.6s') && back > 0 ? <div style={{position: 'absolute', left: strX, top: 60 - 50, opacity: Math.min(1, back * 3)}}><StrChip /></div> : null}
          {back > 0 ? <div style={{position: 'absolute', left: usX2, top: 60 + 6, opacity: Math.min(1, back * 3)}}><Chip color={C.gold} mono size={26}>usize</Chip></div> : null}
        </Fx>
      ) : null}
      {S.on('28.88s') ? <Lab x={LX + 30} y={AY2 + 64} w={LW - 40} s={30} c={C.gold} o={S.ease('28.88s', 12)}>just the length: nothing handed back</Lab> : null}
      {/* the tuple version */}
      <div style={{opacity: dimT}}>
        <RustCard x={TX} y={TY} s={s} at="0.64s" code={TUPLE} />
        <Mark g={tg} line={0} a={34} b={49} at="11.48s" c={C.red} />
        <Mark g={tg} line={2} a={4} b={15} at="11.48s" c={C.red} />
      </div>
      {/* the borrowed version */}
      <RustCard x={TX} y={BY} s={s} at="16.48s" code={BORROWED} border={C.green} />
      <Mark g={bg} line={0} a={23} b={24} at="19.28s" c={C.violet} fill={0.3} />
      <RustCard x={TX} y={CY} s={s} at="20.96s" code={'let len = calculate_length(&s1);'} border={C.green} />
      <Mark g={cg} line={0} a={27} b={28} at="20.96s" c={C.violet} fill={0.3} />
    </>
  );
};

// ---------------------------------------------------------------- S0-2 Title and road map
const STOPS: {at: string; c: string; t: React.ReactNode}[] = [
  {at: '6s', c: C.violet, t: <>references and borrowing</>},
  {at: '11.44s', c: C.blue, t: <>read-only by default</>},
  {at: '13.84s', c: C.gold, t: <span style={{fontFamily: MS}}><span style={{color: C.violet}}>&amp;</span>mut</span>},
  {at: '19.28s', c: C.green, t: <>many readers, or one writer</>},
  {at: '24.48s', c: C.red, t: <>never dangling</>},
];
export const F02: React.FC = () => {
  const S = useS();
  const up = S.ease('1.44s', 24);
  const ampX = lerp(960, 330, up), ampY = lerp(480, 300, up), ampS = lerp(320, 190, up);
  const st = S.ease('5.04s', 24);
  const RY = 800;
  const DX = [360, 660, 960, 1260, 1560];
  return (
    <>
      {S.on('0.32s') ? (
        <div style={{position: 'absolute', left: ampX - ampS * 0.3, top: ampY - ampS * 0.62, fontFamily: MS, fontSize: ampS, fontWeight: 700, color: C.violet, lineHeight: 1.2, opacity: S.ease('0.32s', 10), textShadow: `0 0 40px ${rgba(C.violet, 0.35)}`}}>&amp;</div>
      ) : null}
      {S.on('3.76s') ? (
        <div style={{position: 'absolute', left: 520, top: 228, opacity: S.ease('3.76s', 14), transform: `translateX(${(1 - S.sp('3.76s')) * 40}px)`}}>
          <div style={{fontFamily: FONT, fontSize: 110, fontWeight: 800, color: C.text, lineHeight: 1}}>Borrow, Don't Take</div>
          <div style={{height: 8, width: 300 + 560 * S.ease('3.76s', 30), background: C.violet, borderRadius: 4, marginTop: 22}} />
        </div>
      ) : null}
      {st > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: Math.min(1, st * 1.5), transform: `translateY(${(1 - st) * 80}px)`}}>
          <Illus x={200} y={520} />
          <Svg>
            <Rail x0={200} x1={1720} y={RY} />
            {DX.map((x, i) => {
              const lit = S.on(STOPS[i].at);
              return <Dock key={i} x={x} y={RY} lamp={lit ? STOPS[i].c : null} lampP={S.ease(STOPS[i].at, 10)} k={1.6} />;
            })}
          </Svg>
          {DX.map((x, i) => S.on(STOPS[i].at) ? (
            <div key={i} style={{position: 'absolute', left: x - 140, top: RY + 30, width: 280, textAlign: 'center', opacity: S.ease(STOPS[i].at, 12), transform: `translateY(${(1 - S.sp(STOPS[i].at)) * 16}px)`}}>
              <div style={{fontFamily: MS, fontSize: 30, fontWeight: 700, color: STOPS[i].c}}>{i + 1}</div>
              <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text, lineHeight: 1.2}}>{STOPS[i].t}</div>
            </div>
          ) : null)}
        </div>
      ) : null}
    </>
  );
};
