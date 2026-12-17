// Scenes for section 3: More than panics (S3-1, S3-2)
import React from 'react';
import {C, M, FONT, MONO, rgba, useS, In, H, Svg} from '../kit';
import {Term} from '../kani';
import {Illus} from '../fx';
import {TrailMap, trailPt, trailRoute, alongRoute, Readout, entry, sumRow, verRow, txt, lerp, clamp01, hatch} from '../motifs';

const Walker: React.FC<{x: number; y: number; o?: number; s?: number}> = ({x, y, o = 1, s = 1}) => (
  <div style={{position: 'absolute', left: x - 16, top: y - 16, opacity: o, transform: `scale(${s})`}}>
    <div style={{width: 32, height: 32, borderRadius: 16, background: C.text, border: `3px solid ${C.violet}`, boxShadow: `0 0 16px ${rgba(C.violet, 0.8)}`}} />
    <div style={{position: 'absolute', left: -20, top: -40, width: 72, textAlign: 'center', ...txt(24, 800, C.text, true)}}>1023</div>
  </div>
);

// ---------------------------------------------------------------- S3-1 · A null pointer
export const F07: React.FC = () => {
  const S = useS();
  const box = {x: 100, y: 320, w: 700, h: 520};
  const [ex, ey] = trailPt(box, 'ep');
  const swap = S.ease('2.40s', 12);
  const label = 'unsafe { return *(0 as *const u32) };';
  const typed = Math.round(label.length * S.lin('2.40s', 30, 6));
  const gate = S.on('15.52s') ? 1 - S.ease('15.52s', 14) : S.ease('8.16s', 14); // 1 = down across the trail
  const route = trailRoute(box, 'ep');
  const walkT = S.lin('20.88s', 80);
  const [wx, wy] = alongRoute(box, route, walkT);
  // the address ruler past the trail end
  const RX = 840, RY = ey + 48, CWD = 100;
  const open = S.ease('23.84s', 12);
  const step = S.ease('23.84s', 12, 8);
  const drop = S.ease('23.84s', 16, 20);
  const walkerX = S.on('23.84s') ? lerp(wx, RX + CWD / 2, step) : wx;
  const walkerY = S.on('23.84s') ? lerp(wy, RY + 30, step) + drop * 30 : wy;
  return (
    <>
      <H color={C.red}>A null pointer</H>
      <TrailMap x={box.x} y={box.y} w={box.w} h={box.h} panic={S.on('2.40s') ? (
        <div style={{...txt(24, 700, C.text, true), whiteSpace: 'pre', background: rgba('#0b0c10', 0.85), border: `2px solid ${C.red}`, borderRadius: 8, padding: '4px 10px', position: 'relative'}}>
          {label.slice(0, typed) || ' '}
          {S.on('6.08s') ? <div style={{position: 'absolute', left: 10 + 19 * 14.4, top: 34, width: 14.4 * S.ease('6.08s', 8), height: 3, background: C.red}} /> : null}
        </div>
      ) : 'x'} panicP={S.on('2.40s') ? 1 : 1 - swap} />
      {/* the barrier: a striped boom that swings down across the trail */}
      {S.on('8.16s') ? (
        <div style={{position: 'absolute', left: ex - 40, top: ey - 110, width: 14, height: 150, transformOrigin: '7px 10px', transform: `rotate(${-90 + 90 * gate}deg)`, opacity: Math.max(0.0, gate > 0.02 ? 1 : 0)}}>
          <div style={{width: 14, height: 150, borderRadius: 4, background: `repeating-linear-gradient(0deg, ${C.red} 0 18px, #f3efe6 18px 36px)`}} />
        </div>
      ) : null}
      {S.on('8.16s') ? <div style={{position: 'absolute', left: ex - 46, top: ey - 116, width: 26, height: 26, borderRadius: 13, background: C.slate, opacity: gate > 0.02 ? 1 : 0}} /> : null}
      {/* the compiler panel */}
      <Term x={1040} y={720} w={800} s={24} at="8.16s" title="cargo build" rows={[
        {t: 'error: dereferencing a null pointer', c: M.bad, at: '8.16s'},
        {t: '= note: `#[deny(deref_nullptr)]` on by default', c: C.dim, at: '13.92s'},
      ]} />
      {/* the lint switched off for the demo */}
      <In at="s2" x={100} y={232} from="left">
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <span style={{...txt(26, 600, C.dim, true), padding: '4px 12px', border: `2px solid ${C.line}`, borderRadius: 8, background: '#111318'}}>#[allow(deref_nullptr)]</span>
          <span style={{...txt(24, 700, C.amber)}}>for the demo only</span>
        </div>
      </In>
      {/* the address ruler and the pit */}
      {open > 0 ? (
        <div style={{position: 'absolute', left: RX, top: RY, opacity: open, display: 'flex'}}>
          {['0x0', '0x4', '0x8', '0xc'].map((a, i) => (
            <div key={a} style={{width: CWD, height: 60, boxSizing: 'border-box', border: `2px solid ${C.slate}`, marginLeft: i ? -2 : 0, background: i === 0 ? 'radial-gradient(circle, #000 30%, #1b1d22 75%)' : rgba(C.slate, 0.1), display: 'flex', alignItems: 'flex-end', justifyContent: 'center', ...txt(22, 600, i === 0 ? C.red : C.dim, true), paddingBottom: 2}}>{a}</div>
          ))}
          <div style={{position: 'absolute', left: 0, top: 66, ...txt(22, 600, C.dim)}}>addresses</div>
        </div>
      ) : null}
      {S.on('20.88s') ? <Walker x={walkerX} y={walkerY} o={1 - drop} s={1 - 0.7 * drop} /> : null}
      <Illus x={840} y={ey + 160} at="8.16s" />
      <Readout x={1010} y={250} w={860} s={22} at="26.04s" rows={[...entry(2, 'estimate_size.safety_check.2', false, 'null pointer dereference occurred'), {t: '...', c: C.dim}, sumRow(1, 3), verRow(false)]} />
    </>
  );
};

// ---------------------------------------------------------------- S3-2 · One the compiler can't see
export const F08: React.FC = () => {
  const S = useS();
  const box = {x: 100, y: 260, w: 600, h: 400};
  const route = trailRoute(box, 'ep');
  const [wx, wy] = alongRoute(box, route, S.lin('16.32s', 60));
  const label = 'return 1 << x;';
  const typed = Math.round(label.length * S.lin('4.24s', 16));
  // the register, its left edge the border of the map
  const RX = 520, RY = 800, CWD = 40, N = 32;
  const shiftT = S.on('20.52s') ? S.f - S.at('20.52s') : -1;
  // cell by cell, then faster: position in cells from the lowest (rightmost) cell
  const pos = shiftT < 0 ? 0 : shiftT < 40 ? shiftT / 8 : 5 + Math.pow((shiftT - 40) / 30, 1.6) * 30;
  const bitX = RX + (N - 1 - pos) * (CWD - 2);
  const places = Math.min(1023, Math.round(pos <= 31 ? pos : 31 + Math.pow(Math.max(0, pos - 31), 1.9) * 6));
  const gone = bitX < 60;
  const warn = S.ease('8.56s', 14, 20);
  return (
    <>
      <H color={C.red}>One the compiler can't see</H>
      <TrailMap x={box.x} y={box.y} w={box.w} h={box.h} s={0.9} panic={
        <div style={{...txt(26, 700, C.text, true), whiteSpace: 'pre', background: rgba('#0b0c10', 0.85), border: `2px solid ${C.blue}`, borderRadius: 8, padding: '4px 10px'}}>{S.on('4.24s') ? label.slice(0, typed) : '…'}</div>
      } />
      {/* the compiler panel returns empty, then prints 0 warnings and slides aside */}
      <div style={{position: 'absolute', left: warn * 120, top: 0, width: 1920, height: 1080, opacity: 1 - warn}}>
        <Term x={1040} y={560} w={600} s={26} at="s1" title="cargo build" rows={[{t: '0 warnings', c: M.ok, at: '8.56s'}]} />
      </div>
      <Readout x={1000} y={250} w={870} s={22} at="10.64s" rows={[...entry(1, 'estimate_size.assertion.1', false, 'attempt to shift left with overflow'), {t: '...', c: C.dim}, sumRow(1, 1), verRow(false)]} />
      {S.on('16.32s') ? <Walker x={wx} y={wy} o={1 - S.lin('19.16s', 10)} /> : null}
      {/* the register */}
      {S.on('19.16s') ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('19.16s', 10)}}>
          <div style={{position: 'absolute', left: 60, top: RY - 70, width: RX - 70, height: 200, background: `${hatch(C.slate, 0.12, 18)}`, borderRadius: 12}} />
          <div style={{position: 'absolute', left: RX - 8, top: RY - 80, width: 6, height: 220, background: C.violet, borderRadius: 3}} />
          <div style={{position: 'absolute', left: RX, top: RY - 46, ...txt(26, 700, C.text, true)}}>u32 · 32 bits</div>
          <div style={{position: 'absolute', left: RX - 6, top: RY - 112, ...txt(22, 600, C.violet)}}>edge of the map</div>
          <div style={{position: 'absolute', left: RX, top: RY, display: 'flex'}}>
            {Array.from({length: N}, (_, i) => <div key={i} style={{width: CWD, height: 56, boxSizing: 'border-box', border: `2px solid ${rgba(C.violet, 0.6)}`, marginLeft: i ? -2 : 0, background: rgba(C.violet, 0.08), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(24, 600, rgba(C.text, 0.45), true)}}>0</div>)}
          </div>
          {!gone ? <div style={{position: 'absolute', left: bitX, top: RY, width: CWD - 2, height: 56, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 6, background: bitX < RX ? 'transparent' : rgba(C.gold, 0.4), ...txt(30, 800, C.gold, true)}}>1</div> : null}
          {shiftT >= 0 ? <div style={{position: 'absolute', left: 70, top: RY + 80, ...txt(30, 700, C.text)}}><span style={{fontFamily: MONO, color: C.gold}}>{places}</span> places</div> : null}
        </div>
      ) : null}
      <In at="25.40s" x={RX + 330} y={RY - 124} from="left"><div style={{...txt(28, 700, C.amber), padding: '4px 14px', borderRadius: 8, border: `2px solid ${C.amber}`, background: rgba(C.amber, 0.1)}}>debug builds: panic</div></In>
      <In at="27.60s" x={RX + 10} y={RY + 80} from="left"><div style={{...txt(28, 700, C.teal), padding: '4px 14px', borderRadius: 8, border: `2px solid ${C.teal}`, background: rgba(C.teal, 0.1)}}>Kani: every input that reaches it</div></In>
      <Illus x={RX + 1060} y={RY - 46} at="19.16s" />
    </>
  );
};
