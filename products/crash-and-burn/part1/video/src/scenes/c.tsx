// Part 1: "Past the end".
import React from 'react';
import {whiteNoise} from '@remotion/effects/white-noise';
import {contrast} from '@remotion/effects/contrast';
import {C, FONT, MONO, H, Svg, Arrow, Ring, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, termGeom} from '../rustkit';
import {Fx, Lab, Illus, Question, useGapDim, useAfterGap} from '../motifs';
import {R, monoStack} from '../palette';
import {Hull, DeckRow} from '../ship';
import {BACKTRACE, INDEX} from '../values';

const INDEX_SRC = `fn main() {\n    let v = vec![1, 2, 3];\n\n    v[99];\n}`;

// ------------------------------------------------------------------ S0301 What C would do
export const S0301: React.FC = () => {
  const S = useS();
  const SX = 140, SY = 720, CW = 130, CH = 110;
  const EX = SX + 3 * CW, EW = 1780 - EX;
  const ext = S.ease('c', 22);
  const keyP = S.ease('attack', 40);
  const lift = S.ease('attack', 18, 40);
  const wall = S.ease('stop', 16);
  const clear = S.ease('stop', 18, 10);
  // the index: out into the noise on "attacker", then back against the bulkhead on "Rust stops"
  const kx = EX + 40 + 760 * keyP - (760 * keyP + 40 + 30) * clear;
  return (<>
    <H at="code" color={C.red}>Past the end</H>
    <RustCard x={1100} y={270} s={32} at="code" title="src/main.rs" code={INDEX_SRC} hl={[{line: 3, at: 'code', d: 20, color: C.gold}]} />
    {/* three cells */}
    {[1, 2, 3].map((v, k) => (
      <div key={k} style={{position: 'absolute', left: SX + k * CW, top: SY, width: CW, height: CH, boxSizing: 'border-box', border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: monoStack(MONO), fontSize: 46, fontWeight: 700, color: C.gold, opacity: S.ease('code', 12, k * 3)}}>{v}</div>
    ))}
    {[0, 1, 2].map(k => <Lab key={k} x={SX + k * CW} y={SY + CH + 8} w={CW} center s={22} c={C.dim} mono o={S.ease('code', 12)}>{`v[${k}]`}</Lab>)}
    <Lab x={SX} y={SY - 60} s={28} c={C.teal} o={S.ease('code', 12)}>vec![1, 2, 3]: three elements</Lab>
    {/* in C: the strip runs on, into whatever bytes are there */}
    {S.on('c') && clear < 1 ? (
      <div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - clear}}>
        <Fx x={EX} y={SY} w={EW * ext} h={CH} effects={[whiteNoise({amount: 1, seed: S.f % 997})]}>
          <div style={{width: '100%', height: '100%', background: '#808080'}} />
        </Fx>
        <div style={{position: 'absolute', left: EX, top: SY, width: EW * ext, height: CH, border: `3px dashed ${rgba(C.slate, 0.8)}`, boxSizing: 'border-box'}} />
        <Lab x={EX + 20} y={SY - 60} s={28} c={C.slate} o={S.ease('c', 12, 10)}>in C: whatever is in memory there</Lab>
      </div>
    ) : null}
    {/* the key (an attacker's index) and a lifted fragment */}
    {S.on('attack') ? <div style={{position: 'absolute', left: kx, top: SY + CH + 16, opacity: S.ease('attack', 10)}}>
      <svg width={120} height={60} style={{overflow: 'visible'}}>
        <circle cx={22} cy={30} r={18} fill="none" stroke={C.gold} strokeWidth={7} />
        <path d="M40 30 H112 M92 30 V46 M106 30 V42" stroke={C.gold} strokeWidth={7} strokeLinecap="round" />
      </svg>
      <div style={{fontFamily: monoStack(MONO), fontSize: 26, fontWeight: 700, color: C.gold}}>index</div>
    </div> : null}
    {S.on('attack', 40) && clear < 1 ? <div style={{position: 'absolute', left: EX + 760 + 20, top: SY + 10 - 150 * lift, width: 90, height: 90, overflow: 'hidden', borderRadius: 8, border: `3px solid ${C.gold}`, opacity: lift * (1 - clear)}}>
      <Fx x={0} y={0} w={90} h={90} effects={[whiteNoise({amount: 1, seed: 7})]}><div style={{width: '100%', height: '100%', background: '#808080'}} /></Fx>
    </div> : null}
    {S.on('attack', 40) ? <Lab x={EX + 900} y={SY - 160 * lift + 20} s={26} c={C.gold} o={lift * (1 - clear)}>data it shouldn't see</Lab> : null}
    {S.on('attack') ? <Illus x={1600} y={SY + CH + 30} o={0.75 * (1 - clear)} /> : null}
    {/* the watertight bulkhead at the vector's end */}
    {S.on('stop') ? <div style={{position: 'absolute', left: EX + 2, top: SY - 140 + 140 * wall - 20, width: 34, height: CH + 60, borderRadius: 4, background: 'linear-gradient(90deg, #6b7280, #a7adb8 45%, #59606d)', border: '2px solid #c9ced8', boxShadow: '6px 0 18px rgba(0,0,0,0.5)', opacity: Math.min(1, wall * 2)}}>
      {[0, 1, 2, 3].map(k => <div key={k} style={{position: 'absolute', left: 12, top: 14 + k * 38, width: 9, height: 9, borderRadius: 5, background: '#3a404d'}} />)}
    </div> : null}
    {S.on('stop') ? <Lab x={EX + 60} y={SY + 20} s={36} c={C.green} o={S.ease('stop', 12, 18)}>Rust stops here</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0302 Index out of bounds
const INDEX_OUT = [{t: '… build output trimmed', c: C.dim}, ...INDEX];
export const S0302: React.FC = () => {
  const S = useS();
  const TX = 140, TY = 470, ts = 28;
  const tg = termGeom(TX, TY, ts);
  const CX = 160, CY = 300, CW = 90;
  const note = S.ease('note', 10);
  return (<>
    <H at="run" color={C.red}>Index out of bounds</H>
    <TerminalCard x={TX} y={TY} s={ts} at="run" lines={INDEX_OUT} stagger={4} />
    {S.on('note') ? <div style={{position: 'absolute', left: TX + 12, top: tg.lineTop(4), width: 78 * tg.cw + 40, height: tg.lh, borderRadius: 6, background: rgba(C.gold, 0.18 * note), borderLeft: `5px solid ${rgba(C.gold, note)}`}} /> : null}
    {/* three cells, and an index far past them */}
    {[1, 2, 3].map((v, k) => S.on('len') ? (
      <div key={k} style={{position: 'absolute', left: CX + k * CW, top: CY, width: CW, height: CW, boxSizing: 'border-box', border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: monoStack(MONO), fontSize: 36, fontWeight: 700, color: C.gold, opacity: S.ease('len', 10, k * 4), transform: `scale(${0.7 + 0.3 * S.ease('len', 10, k * 4)})`}}>{v}</div>
    ) : null)}
    {S.on('len') ? <Lab x={CX} y={CY + CW + 6} s={24} c={C.teal} o={S.ease('len', 10, 8)}>len 3</Lab> : null}
    <Svg>
      <Arrow x1={CX + 3 * CW + 20} y1={CY + CW / 2} x2={1990} y2={CY + CW / 2} at="idx" color={C.red} w={6} dur={30} />
    </Svg>
    {S.on('idx') ? <Lab x={1500} y={CY - 10} s={40} c={C.red} mono o={S.ease('idx', 10, 16)}>99 →</Lab> : null}
    {S.on('idx') ? <Lab x={CX + 3 * CW + 40} y={CY + CW / 2 + 16} s={24} c={C.dim} o={S.ease('idx', 10, 20)}>…96 more places past the end, off the edge</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0303 Read from the top (pause)
export const S0303: React.FC = () => {
  const S = useS();
  const dim = useGapDim(0.0);
  const after = useAfterGap();
  const HX = 110, HY = 330, rowH = 78, HW = 1020;
  // the reading marker walks down from deck 0 after the ring, arriving at deck 6 on {six}
  const walk = interpolate(S.f, [S.at('walk'), S.at('six')], [0, 6], CL);
  const deck = Math.floor(walk + 1e-6);
  const raise = S.ease('six', 18);
  const rows: DeckRow[] = BACKTRACE.map((b, k) => ({label: b.fn, sub: b.at ? `at ${b.at}` : undefined, color: k === 6 ? '#2a3a2f' : '#1d2128', tone: 1}));
  const showMarker = S.on('walk');
  const yd = (k: number) => HY + k * rowH;
  return (<>
    <H at="cmd" color={C.red}>Read from the top</H>
    {/* the command */}
    {S.on('cmd') ? <div style={{position: 'absolute', left: 1240, top: 140, opacity: S.ease('cmd', 12) * (0.25 + 0.75 * dim)}}>
      <div style={{fontFamily: monoStack(MONO), fontSize: 30, color: R.termText, background: R.term, border: `2px solid ${rgba(C.slate, 0.35)}`, borderRadius: 12, padding: '12px 22px', whiteSpace: 'pre'}}><span style={{color: C.green}}>$ </span>RUST_BACKTRACE=1 cargo run</div>
    </div> : null}
    {/* the deck plan: one deck per frame; contrast lifts frame 6 and flattens the rest */}
    {S.on('plan') ? <div style={{position: 'absolute', left: 0, top: 0, opacity: S.ease('plan', 14)}}>
      <Fx x={HX - 20} y={HY - 50} w={HW + 140} h={8 * rowH + 110} effects={[contrast({amount: 1 - 0.72 * raise})]}>
        <Hull x={20} y={50} w={HW} rowH={rowH} rows={rows} s={22} />
      </Fx>
      {raise > 0 ? <Fx x={HX + 14} y={yd(6) + 4} w={HW - 10} h={rowH - 8} effects={[contrast({amount: 1 + 0.9 * raise})]}>
        <Hull x={-14} y={-6 * rowH - 4} w={HW} rowH={rowH} rows={rows.map((r, k) => k === 6 ? {...r, color: '#3c5a44'} : r)} s={22} />
      </Fx> : null}
      {/* the /rustc paths differ per toolchain */}
      <Lab x={HX + HW - 260} y={HY - 44} s={20} c={C.dim} o={0.85}>/rustc/… paths · yours will differ</Lab>
    </div> : null}
    {/* reading direction */}
    {S.on('plan') ? <div style={{position: 'absolute', left: HX - 70, top: HY, opacity: S.ease('plan', 14, 20) * (showMarker ? 0 : 1)}}>
      <svg width={50} height={8 * rowH}><path d={`M25 10 V${8 * rowH - 30}`} stroke={C.gold} strokeWidth={5} strokeDasharray="10 10" /><polygon points={`25,${8 * rowH - 6} 12,${8 * rowH - 32} 38,${8 * rowH - 32}`} fill={C.gold} /></svg>
    </div> : null}
    {showMarker ? <div style={{position: 'absolute', left: HX - 66, top: yd(deck) + rowH / 2 - 22, opacity: S.ease('walk', 8)}}>
      <svg width={48} height={44}><polygon points="4,4 44,22 4,40" fill={C.gold} /></svg>
    </div> : null}
    {S.on('six') ? <Lab x={HX + HW + 110} y={yd(6) + 10} s={30} c={C.green} o={S.ease('six', 12, 10)}>← yours</Lab> : null}
    {S.on('rest') ? <>
      <Lab x={HX + HW + 110} y={yd(2) + 10} s={26} c={C.dim} o={S.ease('rest', 12)} w={560}>0–5: library code yours called</Lab>
      <Lab x={HX + HW + 110} y={yd(7) + 10} s={26} c={C.dim} o={S.ease('rest', 12, 10)} w={560}>7: what called main</Lab>
    </> : null}
    <Question at="q" x={1240} y={300} w={560}>Eight frames. Which one is yours?</Question>
    <Ring x={1520} y={640} />
    {void after}
  </>);
};
