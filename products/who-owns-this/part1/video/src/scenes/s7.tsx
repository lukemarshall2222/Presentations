// Scenes for section 7: Outro
import React from 'react';
import {C, FONT, MONO, useS, rgba, interpolate, CL, Chip} from '../kit';
import {monoStack} from '../palette';
import {Lab, useFade, Illus, Heap, HELLO, KeyRing, Brace, Tick, Mo} from '../motifs';

// ------------------------------------------------------------------ F24 One owner
export const F24: React.FC = () => {
  const S = useS();
  const F = useFade();
  const cardO = F('0.72s');
  const PY = 606, PH = 384, PW = 540, PX = [100, 690, 1280];
  const swing = S.on('13.84s') ? S.ease('13.84s', 24, 8) : 0;
  const scanP = S.on('27.44s') ? S.lin('27.44s', 18) : 0;
  const scanOff = S.on('27.44s', 18) ? S.f - S.at('27.44s', 18) : -1;
  const scanO = scanP > 0 ? (scanOff < 0 ? 0.6 : scanOff < 10 ? (Math.floor(scanOff / 2) % 2 ? 0.1 : 0.6) : 0) : 0;
  const panel = (i: number, at: string, c: string, chip: React.ReactNode, cap: React.ReactNode, pic: React.ReactNode) => {
    const o = F(at);
    return o > 0 ? <div style={{position: 'absolute', left: PX[i], top: PY, width: PW, height: PH, opacity: o, transform: `translateY(${(1 - o) * 30}px)`, borderRadius: 20, background: rgba(c, 0.06), border: `2px solid ${rgba(c, 0.45)}`}}>
      <div style={{position: 'absolute', left: 28, top: 22}}><Chip color={c} size={32} mono={i > 0}>{chip}</Chip></div>
      <div style={{position: 'absolute', left: 0, top: 90, width: PW, height: 160}}>{pic}</div>
      <div style={{position: 'absolute', left: 28, right: 28, bottom: 22, fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text, lineHeight: 1.25}}>{cap}</div>
    </div> : null;
  };
  const nameBox = (t: string, x: number, live: boolean) => <div style={{position: 'absolute', left: x, top: 6, width: 120, height: 60, borderRadius: 10, border: `3px solid ${live ? C.gold : C.slate}`, background: rgba(live ? C.gold : C.slate, 0.12),
    display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: monoStack(MONO), fontSize: 32, fontWeight: 700, color: live ? C.gold : C.slate}}>{t}</div>;
  return (<>
    {cardO > 0 ? <div style={{position: 'absolute', left: 100, top: 150, width: 820, height: 410, opacity: cardO, borderRadius: 22, padding: '34px 44px', boxSizing: 'border-box', background: rgba(C.green, 0.08), border: `2.5px solid ${rgba(C.green, 0.7)}`, borderTop: `6px solid ${C.green}`}}>
      {[['3.2s', 'one owner'], ['6.56s', 'dropped when it goes out of scope'], ['9.04s', 'freed once, at a place you can see']].map(([k, t], i) => (
        <div key={k} style={{opacity: F(k), fontFamily: FONT, fontSize: i === 0 ? 58 : 40, fontWeight: 800, color: i === 0 ? C.green : C.text, marginBottom: 22, lineHeight: 1.15}}>{t}</div>))}
    </div> : null}
    <Brace x={830} y={420} s={110} c={C.gold} o={F('11.04s')} glow={F('11.04s')} />
    {panel(0, '13.84s', C.violet, 'move', 'assign or pass: the old name is done', <>
      {nameBox('s1', 120, swing < 0.5)}{nameBox('s2', 320, swing >= 0.5)}
      <KeyRing x={180 + 200 * swing} y={68} o={1} rot={Math.sin(swing * Math.PI) * 24} s={0.8} />
    </>)}
    {panel(1, '17.36s', C.gold, 'clone', 'a real copy, on purpose', <>
      <Heap x={150} y={14} chars={HELLO} cell={44} gap={6} fs={24} />
      <Heap x={150} y={80} chars={HELLO} cell={44} gap={6} fs={24} />
    </>)}
    {panel(2, '22.12s', C.teal, 'Copy', 'stack-only values are copied', <>
      <div style={{position: 'absolute', left: 28, top: 10, width: PW - 56, height: 130, borderRadius: 14, border: `2.5px dashed ${rgba(C.green, 0.7)}`, background: rgba(C.green, 0.06)}}>
        <div style={{position: 'absolute', left: 18, top: 10, fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.green}}>carried by hand: copied</div>
        <div style={{position: 'absolute', left: 18, top: 60, display: 'flex', gap: 12}}>{['i32', 'bool', 'char', 'f64'].map(t => <Chip key={t} color={C.green} size={26} mono>{t}</Chip>)}</div>
      </div>
    </>)}
    {S.on('13.84s') ? <Illus x={PX[0]} y={PY + PH + 12} at="13.84s" /> : null}
    {/* title and verdict */}
    {S.on('24.16s') ? <div style={{position: 'absolute', left: 1000, top: 170, width: 820, opacity: S.ease('24.16s', 14), transform: `translateY(${(1 - S.sp('24.16s')) * 30}px)`,
      fontFamily: FONT, fontSize: 74, fontWeight: 800, color: C.text, lineHeight: 1.05}}>One Owner at a Time</div> : null}
    <Lab x={1000} y={380} s={40} c={C.green} wt={800} o={F('26.44s')}>✓ checked when compiling</Lab>
    {scanP > 0 ? <div style={{position: 'absolute', left: 1000 + 30, top: 450, width: 6, height: 70, borderRadius: 3, background: C.slate, opacity: scanO}} /> : null}
    <Lab x={1060} y={462} s={36} c={C.dim} wt={700} o={F('27.44s')}>nothing extra at run time</Lab>
  </>);
};
void MONO; void interpolate; void CL; void Tick; void Mo;
