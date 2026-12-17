// Scenes for section 1: What to carry in (S1-1)
import React from 'react';
import {C, M, FONT, MONO, rgba, useS, In, H, Chip} from '../kit';
import {CodeCard, CBMC, Stamp} from '../kani';
import {Illus} from '../fx';
import {KeyRow, SymFlag, SymHatch, SymCBMC, SymPins, Pin, gridBg, hatch, txt, lerp, clamp01} from '../motifs';

export const F03: React.FC = () => {
  const S = useS();
  const act = S.on('s4') ? 3 : S.on('s3') ? 2 : S.on('s2') ? 1 : S.on('s1') ? 0 : -1;
  const keyO = (i: number, k: string) => S.on(k) ? S.lin(k, 10) * (act === i ? 1 : 0.55) : 0;
  // the empty map sheet, lower right
  const MX = 800, MY = 640, MW = 1020, MH = 290;
  const dot = S.on('24.64s') ? S.sp('24.64s') : 0;
  const spread = S.ease('26.48s', 22);
  const harnessOut = S.lin('s3', 12);
  const fold = S.ease('32.72s', 16);
  const slide = S.ease('33.44s', 16);
  return (
    <>
      <H color={C.teal}>What to carry in</H>
      <Illus x={1600} y={150} />
      {/* the legend */}
      <In at={0} x={100} y={250} w={640} h={740} from="left">
        <div style={{position: 'absolute', inset: 0, borderRadius: 18, border: `2.5px solid ${rgba(C.text, 0.35)}`, background: rgba('#0b0c10', 0.5)}} />
        <div style={{position: 'absolute', left: 26, top: 16, ...txt(28, 800, C.dim), letterSpacing: 3, textTransform: 'uppercase'}}>Key</div>
        <div style={{position: 'absolute', left: 20, right: 20, top: 66, height: 2, background: rgba(C.text, 0.2)}} />
        <KeyRow y={100} x={14} w={610} sym={<SymFlag />} t="a proof harness" sub="a test-like function, no arguments" o={keyO(0, 's1')} lit={act === 0 ? 1 : 0} />
        <KeyRow y={260} x={14} w={610} sym={<SymHatch />} t={<span style={{fontFamily: MONO, color: C.violet, fontSize: 30}}>kani::any()</span>} sub="every value of its type, at once" o={keyO(1, 's2')} lit={act === 1 ? 1 : 0} />
        <KeyRow y={420} x={14} w={610} sym={<SymCBMC />} t="the checker" sub="one logical question for a solver" o={keyO(2, 's3')} lit={act === 2 ? 1 : 0} />
        <KeyRow y={580} x={14} w={610} sym={<SymPins />} t="the answer" sub="successful: none breaks · failed: one does" o={keyO(3, 's4')} lit={act === 3 ? 1 : 0} />
      </In>
      {/* key 1: the harness and its commands */}
      <div style={{opacity: 1 - harnessOut}}>
        <CodeCard x={800} y={250} w={600} s={26} gut at="s1" lines={[
          {t: '#[cfg(kani)]', m: '', c: C.dim, at: '10.72s'},
          {t: '#[kani::proof]', m: 'h'}, {t: 'fn check_estimate_size() {', m: 'h'}, {t: '    let x: u32 = kani::any();', m: 'k'}, {t: '    estimate_size(x);', m: 'c'}, {t: '}', m: 'h'},
        ]} hl={[{at: '9.36s', a: 2, b: 2, c: C.teal, until: '10.72s'}]} />
        <In at="10.72s" x={1430} y={262} w={380} from="left"><div style={{...txt(28, 600, C.dim), whiteSpace: 'normal'}}>← left out of normal builds</div></In>
        <In at="14.64s" x={800} y={560} from="down"><Chip mono color={C.teal} size={28}>cargo kani</Chip></In>
        <In at="18.48s" x={1040} y={560} from="down"><Chip mono color={C.teal} size={28}>kani file.rs</Chip></In>
        <In at="21.04s" x={1300} y={560} from="down"><Chip mono color={C.teal} size={28}>--harness name</Chip></In>
      </div>
      {/* key 3: the question goes to the solver */}
      {S.on('s3') ? (
        <>
          <div style={{position: 'absolute', left: lerp(800, 840, fold) + slide * 420, top: 260, width: lerp(300, 520, fold), opacity: S.lin('s3', 12) * (1 - fold)}}>
            <div style={{display: 'flex', gap: 16}}>
              <div style={{padding: '14px 18px', borderRadius: 12, border: `2.5px solid ${C.teal}`, background: rgba(C.teal, 0.12), ...txt(26, 700, C.teal, true)}}>harness</div>
              <div style={{padding: '14px 18px', borderRadius: 12, border: `2.5px solid ${C.blue}`, background: rgba(C.blue, 0.12), ...txt(26, 700, C.blue, true)}}>estimate_size</div>
            </div>
          </div>
          {S.on('32.72s') ? (
            <div style={{position: 'absolute', left: 820 + slide * 120, top: 270, width: 560, opacity: fold}}>
              <div style={{padding: '18px 24px', borderRadius: 16, background: '#f3efe6', border: `3px solid ${C.slate}`, ...txt(32, 700, '#23262d'), whiteSpace: 'normal'}}>
                is there any input that breaks a check<span style={{color: S.on('35.84s') ? C.red : '#23262d', fontWeight: 900, fontSize: 40}}>?</span>
              </div>
            </div>
          ) : null}
          <CBMC x={1530} y={240} s={1.1} at="s3" sat={<span style={{color: S.on('33.44s') ? C.bg : C.dim}}>SAT</span>} />
          {S.on('33.44s') ? <div style={{position: 'absolute', left: 1530 + 286 * 0.22, top: 240 + 15 + 220 * 0.36, width: 286 * 0.56, height: 220 * 0.34, borderRadius: 11, background: C.amber, opacity: 0.9 * S.lin('33.44s', 8), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(29, 800, C.bg, true)}}>SAT</div> : null}
        </>
      ) : null}
      {/* the empty map sheet: one dot, then every value; then the answer */}
      <In at={0} d={8} x={MX} y={MY} w={MW} h={MH} from="fade">
        <div style={{position: 'absolute', inset: 0, borderRadius: 12, border: `2.5px solid ${rgba(C.violet, 0.6)}`, background: rgba(C.violet, 0.04), ...gridBg(MW / 20, MH / 6, rgba(C.violet, 0.18)), overflow: 'hidden'}}>
          {spread > 0 ? <div style={{position: 'absolute', left: MW * 0.3 - 1200 * spread, top: MH * 0.5 - 1200 * spread, width: 2400 * spread, height: 2400 * spread, borderRadius: '50%', background: `${hatch(C.violet, 0.75, 12)}, ${rgba(C.violet, 0.22)}`}} /> : null}
        </div>
        {dot > 0 && spread < 1 ? <div style={{position: 'absolute', left: MW * 0.3 - 12, top: MH * 0.5 - 12, width: 24, height: 24, borderRadius: 12, background: C.violet, transform: `scale(${dot})`, opacity: 1 - spread}} /> : null}
        {S.on('26.48s') ? <div style={{position: 'absolute', right: 20, top: 16, ...txt(28, 700, C.text), background: rgba('#0b0c10', 0.8), padding: '4px 12px', borderRadius: 8, opacity: S.lin('26.48s', 14, 10)}}>every value of its type</div> : null}
        {S.on('42.16s') ? <Pin x={MW * 0.62} y={MH * 0.62} p={S.sp('42.16s')} /> : null}
      </In>
      {S.on('38.40s') ? <Stamp x={MX} y={MY + MH + 22} ok={!S.on('42.16s')} at={S.on('42.16s') ? '42.16s' : '38.40s'} s={30} rot={0} /> : null}
    </>
  );
};
