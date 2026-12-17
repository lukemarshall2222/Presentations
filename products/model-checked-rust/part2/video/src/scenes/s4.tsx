// Scenes for section 4: Assume, call, assert (S4-1, S4-2, S4-3)
import React from 'react';
import {C, M, FONT, MONO, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {CodeCard, Stamp} from '../kani';
import {Illus} from '../fx';
import {TrailMap, MapStrip, Pin, Readout, entry, sumRow, verRow, Cap, Acetate, Dots, txt, lerp, clamp01, hatch, mo, trailPt} from '../motifs';

const BND = 0.12; // where the 4096 boundary is drawn on the strip (not to scale)

/** The blue dashed boundary the function draws on the strip, with its label. */
const Boundary: React.FC<{x: number; y: number; w: number; h: number; p: number; label: React.ReactNode; o?: number}> = ({x, y, w, h, p, label, o = 1}) => {
  const bx = x + w * BND;
  return p > 0 ? (
    <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      <div style={{position: 'absolute', left: bx - 2, top: y - 14, width: 0, height: (h + 28) * p, borderLeft: `4px dashed ${C.blue}`}} />
      <div style={{position: 'absolute', left: x + 6, top: y - 14, width: w * BND - 8, height: 0, borderTop: `4px dashed ${C.blue}`, transformOrigin: 'left', transform: `scaleX(${p})`}} />
      <div style={{position: 'absolute', left: x + 6, top: y + h + 14, width: w * BND - 8, height: 0, borderTop: `4px dashed ${C.blue}`, transformOrigin: 'left', transform: `scaleX(${p})`}} />
      <div style={{position: 'absolute', left: bx + 16, top: y - 58, ...txt(28, 700, C.blue), opacity: p}}>{label}</div>
    </div>
  ) : null;
};

// ---------------------------------------------------------------- S4-1 · Say what you expect
export const F09: React.FC = () => {
  const S = useS();
  const SX = 100, SY = 760, SW = 1720, SH = 110;
  const bnd = S.ease('11.80s', 20);
  const flood = S.ease('15.68s', 26);
  const pin = S.on('17.60s') ? S.sp('17.60s') : 0;
  const grey = S.on('20.32s');
  return (
    <>
      <H color={C.blue}>Say what you expect</H>
      <CodeCard x={100} y={240} w={640} s={26} gut lines={[
        {t: 'fn estimate_size(x: u32) -> u32 {', m: 'c'}, {t: '    assert!(x < 4096);', m: 'c', at: '8.80s'}, {t: '    if x < 256 {', m: 'c'}, {t: '    …', c: C.dim}, {t: '}', m: 'c'},
      ]} hl={[{at: '8.80s', a: 2, b: 2, c: C.blue}]} />
      <TrailMap x={800} y={250} w={410} h={340} s={0.8} conds={false} panic={S.on('6.72s') ? <div style={{...txt(24, 700, C.text, true), padding: '3px 10px', borderRadius: 8, border: `2.5px solid ${C.blue}`, background: rgba(C.blue, 0.16), opacity: S.lin('6.72s', 8)}}>return 4</div> : 'x'} panicP={S.on('6.72s') ? 1 : 1} />
      <CodeCard x={1360} y={250} w={480} s={22} gut at="s1" title="the old harness" lines={[
        {t: '#[kani::proof]', m: 'h'}, {t: 'fn check_estimate_size() {', m: 'h'}, {t: '    let x: u32 = kani::any();', m: 'k'}, {t: '    estimate_size(x);', m: 'c'}, {t: '}', m: 'h'},
      ]} />
      <Readout x={100} y={470} w={700} s={22} at="17.60s" rows={[...entry(1, 'estimate_size.assertion.1', false, 'assertion failed: x < 4096'), sumRow(1, 1)]} />
      <MapStrip x={SX} y={SY} w={SW} h={SH} cols={32} rows={2} wash={flood} washA={0.45} />
      <Boundary x={SX} y={SY} w={SW} h={SH} p={bnd} label={S.on('23.20s') ? 'precondition' : 'what this function expects'} />
      {pin > 0 ? <Pin x={SX + SW * 0.66} y={SY + SH / 2} p={pin} outline={grey} flag="x ≥ 4096" /> : null}
      {S.on('27.28s') ? <Svg><Arrow x1={1600} y1={490} x2={1600} y2={676} at="27.28s" color={C.teal} w={5} head={false} dur={6} /><Arrow x1={1600} y1={676} x2={SX + SW * BND * 0.55} y2={SY - 20} at="27.28s" d={6} color={C.teal} w={5} bend={-30} dur={12} /></Svg> : null}
      <Illus x={SX + SW - 190} y={SY + SH + 70} at="11.80s" t="not to scale" />
    </>
  );
};

// ---------------------------------------------------------------- S4-2 · Narrow the cloud
export const F10: React.FC = () => {
  const S = useS();
  const SX = 100, SY = 660, SW = 1000, SH = 100;
  const bx = SX + SW * BND;
  const posts = S.ease('3.44s', 16);
  const notC = S.ease('7.84s', 18);
  const levelP = S.ease('19.36s', 14);
  const box = {x: 1200, y: 250, w: 500, h: 300};
  const [e1x] = trailPt(box, 'ep');
  return (
    <>
      <H color={C.gold}>Narrow the cloud</H>
      <CodeCard x={100} y={240} w={640} s={24} gut lines={[
        {t: '#[cfg(kani)]', m: 'h'}, {t: '#[kani::proof]', m: 'h'}, {t: 'fn verify_success() {', m: 'h'}, {t: '    let x: u32 = kani::any();', m: 'k'},
        {t: '    kani::assume(x < 4096);', m: 'h', at: '3.12s'}, {t: '    let y = estimate_size(x);', m: 'c', at: '15.20s'}, {t: '    assert!(y < 10);', m: 'h', at: '16.32s'}, {t: '}', m: 'h'},
      ]} hl={[{at: '3.12s', a: 5, b: 5, c: C.gold, until: '15.20s'}]} />
      <MapStrip x={SX} y={SY} w={SW} h={SH} cols={24} rows={2} wash={1} washA={0.45} grey={[BND, 1]} greyO={notC} lo="" hi="4,294,967,295" bar />
      {/* the blue boundary, then the cordon on it */}
      <div style={{position: 'absolute', left: bx - 2, top: SY - 14, height: SH + 28, borderLeft: `4px dashed ${C.blue}`}} />
      {posts > 0 ? (
        <>
          {[SX + 6, (SX + bx) / 2, bx].map((px, i) => {
            const q = clamp01(posts * 3 - i);
            return [SY - 30, SY + SH + 4].map((py, j) => <div key={`${i}${j}`} style={{position: 'absolute', left: px - 6, top: py - (1 - q) * 40, width: 12, height: 30, borderRadius: 3, background: C.gold, opacity: q}} />);
          })}
          <div style={{position: 'absolute', left: SX + 6, top: SY - 20, width: (bx - SX - 6) * clamp01(posts * 1.5 - 0.5), height: 8, background: `repeating-linear-gradient(45deg, ${C.gold} 0 10px, #2a2410 10px 20px)`}} />
          <div style={{position: 'absolute', left: SX + 6, top: SY + SH + 12, width: (bx - SX - 6) * clamp01(posts * 1.5 - 0.5), height: 8, background: `repeating-linear-gradient(45deg, ${C.gold} 0 10px, #2a2410 10px 20px)`}} />
          <div style={{position: 'absolute', left: bx - 4, top: SY - 20, width: 8, height: (SH + 40) * clamp01(posts * 1.5 - 0.5), background: `repeating-linear-gradient(45deg, ${C.gold} 0 10px, #2a2410 10px 20px)`}} />
        </>
      ) : null}
      <In at="5.48s" x={SX} y={SY - 74} from="fade"><div style={{...txt(26, 700, C.gold)}}>checks nothing</div></In>
      <In at="7.84s" x={bx + 140} y={SY + 28} from="fade"><div style={{...txt(30, 700, C.text), background: rgba('#0b0c10', 0.75), padding: '2px 12px', borderRadius: 8}}>not considered</div></In>
      <In at="12.16s" x={SX + 4} y={SY + SH + 64} from="fade"><div style={{...txt(26, 700, C.gold, true)}}>0</div></In>
      <In at="13.64s" x={bx - 34} y={SY + SH + 64} from="fade"><div style={{...txt(26, 700, C.gold, true)}}>4095</div></In>
      {/* the trail ends glow, under a level line at 10 */}
      <TrailMap x={box.x} y={box.y} w={box.w} h={box.h} s={0.8} conds={false} panic={<div style={{...txt(22, 700, C.text, true), minWidth: 34, height: 34, borderRadius: 8, border: `2.5px solid ${C.blue}`, background: rgba(C.blue, 0.16 + 0.3 * S.lin('15.20s', 10)), display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: S.on('15.20s') ? `0 0 18px ${C.blue}` : undefined}}>4</div>} glow={S.lin('15.20s', 10)} />
      {levelP > 0 ? (
        <>
          <div style={{position: 'absolute', left: e1x + 66, top: box.y - 20, width: 0, height: (box.h + 40) * levelP, borderLeft: `4px dashed ${C.teal}`}} />
          <div style={{position: 'absolute', left: e1x - 220, top: box.y - 70, ...txt(26, 700, C.teal), opacity: levelP}}>{mo('y < 10')}: every end under the line</div>
        </>
      ) : null}
      {/* the readout */}
      <Readout x={1160} y={600} w={700} s={20} at="s3" rows={[
        ...entry(1, 'estimate_size.assertion.1', true, 'assertion failed: x < 4096'),
        ...entry(2, 'verify_success.assertion.1', true, 'assertion failed: y < 10'),
        {t: '...', c: C.dim}, sumRow(0, 2),
      ]} />
      {S.on('26.16s') ? [0, 1].map(i => <div key={i} style={{position: 'absolute', left: 1160 + 14 + 25 * 12, top: 600 + 44 + (2 + i * 3) * 29 + 25, width: 17 * 12 * S.ease('26.16s', 10), height: 3, background: C.amber}} />) : null}
      <Stamp x={1180} y={905} ok at="22.80s" s={30} rot={0} />
      <Cap at="31.48s" y={880} x={100} w={1000} s={28} c={C.dim} left>the description is the assertion's text, whatever the status</Cap>
      <Illus x={SX + SW - 190} y={SY - 52} at="3.44s" t="not to scale" />
    </>
  );
};

// ---------------------------------------------------------------- S4-3 · The pattern
const MiniMap: React.FC<{w: number; h: number; cord: number; given?: number; dots?: boolean; q?: number}> = ({w, h, cord, given = 0, dots, q = 0}) => (
  <div style={{position: 'relative', width: w, height: h, borderRadius: 8, border: `2px solid ${rgba(C.violet, 0.7)}`, overflow: 'hidden', background: rgba(C.violet, 0.06)}}>
    {dots ? <Dots w={w} h={h} n={26} r={4} seed="pt" /> : <>
      <div style={{position: 'absolute', left: 0, top: 0, width: w * cord, height: h, background: rgba(C.violet, 0.5)}} />
      {given > 0 ? <div style={{position: 'absolute', left: w * cord, top: 0, width: w * (0.45 - cord), height: h, background: `${hatch(C.slate, 0.5, 10)}, ${rgba('#2a2d35', 0.9)}`, opacity: given}} /> : null}
      <div style={{position: 'absolute', left: w * cord - 3, top: 0, width: 6, height: h, background: C.gold}} />
      {q > 0 ? <div style={{position: 'absolute', left: w * cord + 8, top: 0, width: w * (0.45 - cord) - 8, height: h, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(36, 900, C.dim), opacity: q}}>?</div> : null}
    </>}
  </div>
);
export const F11: React.FC = () => {
  const S = useS();
  const lift = S.ease(0, 30);
  const lit = (k: string) => S.lin(k, 10);
  const pull = S.ease('20.40s', 20);
  const cord = lerp(0.45, 0.26, pull);
  const sheets = (x: number, prop: boolean, o: number) => {
    const Y = [270, 470, 670];
    const sp = prop ? 1 : lift;
    const y = (i: number) => lerp(470, Y[i], sp);
    const W = 760, Hh = 170;
    return (
      <div style={{position: 'absolute', left: 0, top: 0, opacity: o, perspective: 1400}}>
        <div style={{transform: `rotateX(${14 * sp}deg)`, transformOrigin: `${x + W / 2}px 560px`}}>
          <Acetate x={x} y={y(0)} w={W} h={Hh} c={C.gold} lit={prop ? S.lin('16.64s', 10) : lit('s1') * (S.on('s2') ? 0.5 : 1) + (S.on('s5') ? 0.5 * S.lin('s5', 10) : 0)}>
            {prop ? <div style={{...txt(28, 700, C.text)}}>random inputs</div> : <>
              <div style={{...txt(24, 600, C.text, true)}}>let x = kani::any();</div>
              <div style={{...txt(24, 600, C.gold, true)}}>kani::assume(x &lt; 4096);</div>
            </>}
            <div style={{position: 'absolute', right: 20, top: 16}}><MiniMap w={prop ? 300 : 300} h={60} cord={prop ? 1 : (S.on('15.28s') ? cord : 0.45)} given={pull} dots={prop && S.on('16.64s')} q={S.lin('27.60s', 10)} /></div>
            <div style={{position: 'absolute', left: 20, bottom: 12, ...txt(26, 600, C.gold), fontStyle: 'italic', opacity: prop ? 1 : S.lin('4.72s', 10)}}>{prop ? 'a sample of inputs' : 'assume what callers promise'}</div>
            {!prop && S.on('20.40s') ? <div style={{position: 'absolute', right: 20, bottom: 12, ...txt(24, 700, C.dim), opacity: S.lin('20.40s', 10, 10)}}>never checked</div> : null}
          </Acetate>
          <Acetate x={x} y={y(1)} w={W} h={Hh} c={C.blue} lit={prop ? 0.4 : lit('7.12s') * (S.on('s3') ? 0.5 : 1)}>
            <div style={{...txt(26, 600, C.text, true)}}>{prop ? 'call the code' : 'let y = estimate_size(x);'}</div>
            {prop ? null : <div style={{position: 'absolute', left: 20, bottom: 12, ...txt(26, 600, C.blue), fontStyle: 'italic', opacity: S.lin('7.12s', 10)}}>call the code</div>}
          </Acetate>
          <Acetate x={x} y={y(2)} w={W} h={Hh} c={C.teal} lit={prop ? 0.4 : lit('8.88s') * (S.on('s4') ? 0.5 : 1)}>
            <div style={{...txt(26, 600, C.text, true)}}>{prop ? 'assert the property' : 'assert!(y < 10);'}</div>
            {prop ? null : <div style={{position: 'absolute', left: 20, bottom: 12, ...txt(26, 600, C.teal), fontStyle: 'italic', opacity: S.lin('8.88s', 10)}}>assert what should come out</div>}
          </Acetate>
        </div>
      </div>
    );
  };
  return (
    <>
      <H color={C.teal}>The pattern</H>
      {sheets(140, false, 1)}
      {S.on('11.84s') ? <div style={{position: 'absolute', left: (1 - S.ease('11.84s', 18)) * 300, top: 0, opacity: S.lin('11.84s', 14)}}>{sheets(1020, true, 1)}</div> : null}
      {S.on('11.84s') ? <>
        <In at="11.84s" x={140} y={222} w={760} from="fade"><div style={{...txt(30, 800, C.teal), textAlign: 'center'}}>Kani harness: every value</div></In>
        <In at="11.84s" x={1020} y={222} w={760} from="fade"><div style={{...txt(30, 800, C.text), textAlign: 'center'}}>property test: a sample</div></In>
      </> : null}
      <Illus x={1660} y={150} at="11.84s" />
      <Cap at="24.40s" y={900} s={36} c={C.gold}>keep only what callers really promise</Cap>
    </>
  );
};
