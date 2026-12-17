// Scenes for section 5: The view (S5-1, S5-2)
import React from 'react';
import {linearProgressivePixelate} from '@remotion/effects/linear-progressive-pixelate';
import {C, FONT, MONO, rgba, useS, In, H, Chip} from '../kit';
import {CodeCard, Mark} from '../creusot';
import {Fx, Illus} from '../fx';
import {Hall, HG, doorCX, stdRooms, stdCards, Strip, ProverBox, Cap, txt, lerp, clamp01, VALS, PAPER} from '../motifs';

export const F13: React.FC = () => {
  const S = useS();
  const RYV = 490;
  const FXx = 560, FXy = 570, FXw = 860, FXh = 440;
  const pos = {x: 40, y: 10, k: 0.62}; // inside the Fx layer
  const pix = S.ease('26.56s', 90);
  const fxOn = S.on('26.56s');
  const win = S.ease('17.20s', 12);
  const cards = stdCards({tether: 1, win, winT: undefined});
  // the values: from each card's window, up above the rack, then into the strip
  const SX = 1330, SY = 300, CELL = 90;
  const lift = S.ease('17.20s', 30);
  const settle = (i: number) => S.ease(['21.60s', '22.36s', '22.96s'][i], 16);
  return (
    <>
      <H color={C.violet}>The view: just the values</H>
      <CodeCard x={60} y={210} w={1130} s={22} gut at="s1" lines={[
        {t: 'impl<T> View for List<T> {', m: 'k'},
        {t: '    type ViewTy = Seq<T>;', m: 'k'},
        {t: '', m: ''},
        {t: '    #[logic]', m: 'k'},
        {t: '    fn view(self) -> Self::ViewTy {', m: 'k'},
        {t: '        pearlite! {', m: 'k'},
        {t: '            (*self.seq).map(|ptr_perm: Perm<*const Link<T>>| ptr_perm.val().value)', m: 'k'},
        {t: '        }', m: 'k'},
        {t: '    }', m: 'k'},
        {t: '}', m: 'k'},
      ]} hl={[{at: '11.60s', a: 2, b: 2, c: C.violet, until: '14.80s'}, {at: '14.80s', a: 7, b: 7, c: C.violet, until: 's2'}]} />
      {/* the corridor and the rack, pixelated from "contract" on */}
      <Fx x={FXx} y={FXy} w={FXw} h={FXh} effects={fxOn ? [linearProgressivePixelate({start: [0, 0.5], end: [1, 0.5], startBlockSize: Math.max(1, 1 + 23 * pix), endBlockSize: Math.max(1, 1 + 59 * pix)})] : []}>
        <div style={{position: 'absolute', inset: 0, background: C.bg}} />
        <Hall pos={pos} ry={RYV} rooms={stdRooms()} rack={1} cards={cards} />
      </Fx>
      {!S.on('26.56s') ? <Illus x={FXx + FXw - 200} y={FXy - 40} t="illustration" /> : null}
      {/* the values lifting out through the windows */}
      {S.on('17.20s') ? VALS.map((v, i) => {
        const wx = FXx + pos.x + (doorCX(i) - HG.CW / 2 + 32) * pos.k, wy = FXy + pos.y + (RYV + HG.CH - 32) * pos.k;
        const hx = FXx + pos.x + doorCX(i) * pos.k - 22, hy = FXy + pos.y + (HG.FY + 14) * pos.k;
        const p = settle(i);
        const x = lerp(lerp(wx - 30, hx, lift), SX + i * (CELL - 3), p), y = lerp(lerp(wy - 30, hy, lift), SY, p);
        const sz = lerp(44, CELL, p);
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, width: sz, height: sz, borderRadius: 10, background: p > 0.5 ? rgba(C.violet, 0.18) : PAPER, border: `3px solid ${p > 0.5 ? C.violet : PAPER}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: S.lin('17.20s', 8), boxSizing: 'border-box', zIndex: 2}}>
            <span style={{...txt(lerp(28, 40, p), 700, p > 0.5 ? C.text : '#23262d', true)}}>{v}</span>
          </div>
        );
      }) : null}
      {S.on('21.60s') ? <div style={{position: 'absolute', left: SX - 6, top: SY - 6, width: 3 * CELL - 6 + 12, height: CELL + 12, borderRadius: 14, border: `3px solid ${rgba(C.violet, 0.6)}`, opacity: S.lin('21.60s', 10)}} /> : null}
      {S.on('23.76s') ? <div style={{position: 'absolute', left: SX, top: SY - 56, opacity: S.lin('23.76s', 10), ...txt(38, 700, C.violet, true)}}>self@</div> : null}
      {S.on('23.76s') ? <div style={{position: 'absolute', left: SX, top: SY + CELL + 20, width: 400, opacity: S.lin('23.76s', 10, 8), ...txt(28, 600, C.dim), fontStyle: 'italic', whiteSpace: 'normal'}}>what every contract talks about</div> : null}
      {S.on('29.76s') ? <div style={{position: 'absolute', left: SX, top: SY + CELL + 110, opacity: S.lin('29.76s', 10), ...txt(28, 700, C.text)}}>never about memory</div> : null}
    </>
  );
};

export const F14: React.FC = () => {
  const S = useS();
  const PX = 1300, PY = 300, PW = 540, PH = 420;
  const feed = S.ease('6.40s', 22);
  const lines = [
    {t: <><span style={{fontFamily: MONO, color: C.teal}}>seq</span> is empty</>, at: '8.00s'},
    {t: <><span style={{fontFamily: MONO, color: C.blue}}>first</span> and <span style={{fontFamily: MONO, color: C.blue}}>last</span> are null</>, at: '10.48s'},
    {t: <>the map over <span style={{fontFamily: MONO, color: C.violet}}>[ ]</span> is <span style={{fontFamily: MONO, color: C.violet}}>[ ]</span></>, at: '13.68s'},
  ];
  const chip = S.ease('12.64s', 18);
  return (
    <>
      <H color={C.violet}>The first method: new</H>
      <CodeCard x={60} y={320} w={1110} s={22} gut lines={[
        {t: '#[ensures(result@ == Seq::empty())]', m: 'k'},
        {t: 'pub fn new() -> List<T> {', m: 'c'},
        {t: '    List { first: std::ptr::null(), last: std::ptr::null(), seq: Seq::new() }', m: 'c'},
        {t: '}', m: 'c'},
      ]} marks={[{at: '4.08s', line: 1, a: 10, b: 17, c: C.violet}, {at: '4.80s', line: 1, a: 21, b: 33, c: C.violet}]} hl={[{at: '4.08s', a: 1, b: 1, c: C.violet, until: 's1'}]} />
      {S.on('4.80s') ? <div style={{position: 'absolute', left: 60, top: 520, opacity: S.lin('4.80s', 10), ...txt(30, 600, C.text)}}>the view of the result is the empty sequence</div> : null}
      {S.on('18.08s') ? <Mark x={8} y={325} s={44} kind="ok" at="18.08s" /> : null}
      {S.on('18.08s') ? <div style={{position: 'absolute', left: 60, top: 600, opacity: S.lin('18.08s', 10), ...txt(34, 700, C.green)}}>first verified method</div> : null}
      {/* the prover, its window and the goal slip */}
      <ProverBox x={PX} y={PY} w={PW} h={PH} op={S.lin(0, 12)} glow={S.lin('18.08s', 10) * 0.7}>
        <div style={{position: 'absolute', left: 30, top: 70, width: PW - 60, height: PH - 110, borderRadius: 12, background: '#0b0c10', border: `2px solid ${C.slate}`, overflow: 'hidden'}}>
          {S.on('6.40s') ? (
            <div style={{position: 'absolute', left: lerp(-PW, 18, feed), top: 18, width: PW - 96, borderRadius: 8, background: PAPER, padding: '12px 16px'}}>
              <div style={{...txt(24, 800, '#6b5f45'), letterSpacing: 2, textTransform: 'uppercase', marginBottom: 6}}>goals</div>
              {lines.map((l, i) => (
                <div key={i} style={{display: 'flex', alignItems: 'center', gap: 12, padding: '6px 0'}}>
                  <div style={{width: 32, height: 32, flex: 'none', borderRadius: 16, border: `3px solid ${S.on(l.at) ? C.green : '#9a9384'}`, background: S.on(l.at) ? C.green : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(22, 900, C.bg)}}>{S.on(l.at) ? '✓' : ''}</div>
                  <div style={{...txt(26, 600, '#23262d')}}>{l.t}</div>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </ProverBox>
      {S.on('12.64s') ? <div style={{position: 'absolute', left: PX + 60, top: PY + PH + 20 + 40 * (1 - chip), opacity: chip}}><Chip color={C.violet} size={30}>invariant, case 1</Chip></div> : null}
      {S.on('6.40s') ? <Illus x={PX} y={PY - 48} t="illustration" at="6.40s" /> : null}
    </>
  );
};
