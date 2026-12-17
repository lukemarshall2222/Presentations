// Scenes for section 7: Loop bounds (S7-1, S7-2, S7-3).
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, T, H, Svg, Chip, Ring} from '../kit';
import {CodeCard, Term, Stamp, Mark} from '../kani';
import {Illus} from '../fx';
import {Tx, Cap, Print, Roller, Odo, lerp, clamp01, ly, lx, mo} from '../motifs';

const R = 66; // roller radius
const PW = 300, PG = 16; // one printed lap, and the gap between laps
const STRIP_Y = 470, STRIP_H = 96;

// ---------------------------------------------------------------- S7-1 · Unwinding a loop
export const F19: React.FC = () => {
  const S = useS();
  const x0 = 200;
  // s1: the roller crosses the strip, printing laps 1–3
  const roll1 = S.ease('6.2s', 60);
  const rx1 = lerp(x0, x0 + 3 * (PW + PG), roll1);
  // s2: it starts again; the strip scrolls left under it until the end-stop drops (s3)
  const t0 = S.at('24.2s'), t1 = S.at('39.6s', 8);
  const scroll = S.on('24.2s') ? (Math.min(S.f, t1) - t0) * 11 : 0;
  const rx = rx1;
  const turn = (rx - x0 + scroll) / (2 * Math.PI * R);
  const printed = Math.floor((rx - x0 + scroll) / (PW + PG) + 0.02);
  const oldGone = 1 - S.lin('24.2s', 10);
  const nPrint = Math.max(0, printed);
  const firstVis = Math.max(0, Math.floor(scroll / (PW + PG)) - 1);
  return (
    <>
      <H color={C.teal} at={0}>Unwinding a loop</H>
      {/* the paper strip */}
      <In at="3.2s" x={0} y={0} from="fade">
        <div style={{position: 'absolute', left: 140, top: STRIP_Y, width: 1720, height: STRIP_H, background: '#e9e4d8', borderRadius: 6, border: `2px solid ${C.slate}`, overflow: 'hidden'}}>
          {Array.from({length: Math.min(nPrint, 60) - firstVis}, (_, k) => {
            const i = k + firstVis;
            const x = x0 - 140 + i * (PW + PG) - scroll;
            return <Print key={i} x={x} y={8} w={PW} h={STRIP_H - 16} t="{ body }" sub={`lap ${i + 1}`} />;
          })}
          {S.on('18.2s') ? <Print x={x0 - 140 + 3 * (PW + PG)} y={8} w={PW} h={STRIP_H - 16} t="lap 4?" dash o={oldGone * S.lin('18.2s', 10)} /> : null}
        </div>
      </In>
      <Roller x={rx + 30} y={STRIP_Y - R + 4} r={R} turn={turn} label="body" />
      <Tx at="3.2s" out="24.2s" x={140} y={STRIP_Y + STRIP_H + 14} s={28} c={C.text} wt={700}>{mo('for … { body }')}: a roller with the body carved round it</Tx>
      <Illus at="3.2s" x={1680} y={250} />
      {/* the flag at the end of the print */}
      {S.on('9.2s') && oldGone > 0 ? (() => {
        const fx = x0 + 3 * (PW + PG) - 6;
        const bad = S.on('16.8s');
        const c = bad ? C.red : C.gold;
        return (
          <div style={{position: 'absolute', left: fx, top: STRIP_Y - 262 - (1 - S.ease('9.2s', 12)) * 30, opacity: oldGone}}>
            <div style={{position: 'absolute', left: 0, top: 0, width: 5, height: 272, background: c}} />
            <div style={{position: 'absolute', left: 5, top: 0, padding: '6px 14px', background: rgba(c, 0.2), border: `3px solid ${c}`, borderRadius: '0 10px 10px 0', fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>
              {S.on('14.8s') ? 'unwinding assertion' : 'more laps needed?'}
            </div>
            {bad ? <div style={{position: 'absolute', left: 300, top: -6}}><Mark x={0} y={0} s={50} kind="bad" at="16.8s" /></div> : null}
          </div>
        );
      })() : null}
      <Tx at="18.2s" out="24.2s" x={x0 + 3 * (PW + PG)} y={STRIP_Y + STRIP_H + 14} s={28} c={C.red} wt={700}>the proof is incomplete: verification fails</Tx>
      {/* no limit: Kani looks for the number of laps itself */}
      <CodeCard x={100} y={620} w={600} s={22} gut at="s2" lines={[
        {t: 'fn sum_to(n: u32) -> u64 {', m: 'c'}, {t: '    let mut s: u64 = 0;', m: 'c'}, {t: '    for i in 0..n {', m: 'c'}, {t: '        s += i as u64;', m: 'c'}, {t: '    }', m: 'c'}, {t: '    s', m: 'c'}, {t: '}', m: 'c'},
        {t: '#[kani::proof]', m: 'h'}, {t: 'fn check_sum_to() {', m: 'h'}, {t: '    let n: u32 = kani::any();', m: 'k'}, {t: '    sum_to(n);', m: 'h'}, {t: '}', m: 'h'},
      ]} />
      <Term x={760} y={640} w={1080} s={22} at="32.8s" rows={[
        {t: 'Unwinding loop … iteration 1 file 34_unbounded_loop.rs line 3 …'}, {t: 'Unwinding loop … iteration 2 file 34_unbounded_loop.rs line 3 …'}, {t: '…', c: C.dim},
        {t: 'Unwinding loop … iteration 5676 file 34_unbounded_loop.rs line 3 …', at: '33.9s', c: C.text},
      ]} />
      <Tx at="36.4s" x={780} y={850} s={28} c={C.dim} wt={600}>no verdict; stopped by hand</Tx>
      <Tx at="24.2s" out="37.52s" x={140} y={STRIP_Y + STRIP_H + 14} s={28} c={C.dim} wt={600}>no limit: Kani keeps unwinding</Tx>
      {/* the limit */}
      <In at="38.1s" x={780} y={920} from="left">
        <div style={{display: 'inline-flex', alignItems: 'center', padding: '8px 18px', borderRadius: 12, border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.12), fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.teal}}>
          #[kani::unwind(<span style={{color: C.gold}}>N</span>)]
        </div>
      </In>
      {S.on('39.6s') ? <div style={{position: 'absolute', left: rx + 30 + R + 4, top: STRIP_Y - 60 - (1 - S.ease('39.6s', 10)) * 80, width: 24, height: STRIP_H + 80, borderRadius: 5, background: C.gold, boxShadow: `0 0 16px ${rgba(C.gold, 0.6)}`, opacity: S.lin('39.6s', 6)}} /> : null}
      <Tx at="39.6s" d={6} x={1210} y={926} s={28} c={C.gold} wt={700}>unwind every loop up to N times</Tx>
    </>
  );
};

// ---------------------------------------------------------------- S7-2 · Pause: three elements, unwind 3
const MY_SUM = ['fn my_sum(vec: &Vec<u32>) -> u32 {', '    let mut sum = 0;', '    for elem in vec {', '        sum += elem;', '    }', '    sum', '}'];
const MY_H = (n: string) => ['#[kani::proof]', `#[kani::unwind(${n})]`, 'fn my_harness() {', '    let vec = vec![1, 2, 3];', '    let sum = my_sum(&vec);', '    assert!(sum == 6);', '}'];
export const F20: React.FC = () => {
  const S = useS();
  const HX = 880, HY = 330; // the loop's head, with its tally counter
  const marks = [0, 1, 2, 3].map(i => ({x: 1060 + i * 150}));
  const arrive = (i: number) => (i < 3 ? S.ease('28.6s', 14, i * 10) : S.ease('31.1s', 14));
  const count = [0, 1, 2].filter(i => S.on('28.6s', i * 10 + 12)).length;
  const cap = S.ease('33.1s', 12);
  const sumIn = S.on('s2');
  return (
    <>
      <H color={C.teal} at={0}>Three elements, unwind 3</H>
      <CodeCard x={100} y={240} w={620} s={24} gut at="1.0s" lines={MY_SUM.map(t => ({t, m: 'c'} as any))} hl={[{at: '22.1s', a: 3, b: 3, c: C.gold}]} />
      <CodeCard x={100} y={540} w={620} s={24} gut at="2.6s" lines={MY_H('3').map((t, i) => ({t, m: 'h'} as any))} hl={[{at: '8.4s', a: 2, b: 2, c: C.gold, until: 's2'}]} />
      {/* the three elements, which become the arrivals */}
      {[0, 1, 2].map(i => {
        const k = ['3.7s', '4.3s', '4.8s'][i];
        if (!S.on(k)) return null;
        const a = arrive(i);
        const x = lerp(marks[i].x, 1180, a), y = lerp(260, 470, a);
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: 70, height: 64, borderRadius: 10, background: rgba(C.blue, 0.25), border: `3px solid ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 32, fontWeight: 800, color: C.text, opacity: S.lin(k, 8) * (a > 0.98 && i < count - 1 ? 0 : 1)}}>{i + 1}</div>;
      })}
      <Tx at="3.7s" out="22.1s" x={1060} y={340} s={26} c={C.dim}>{mo('vec![1, 2, 3]')}</Tx>
      <In at="12.6s" out="s2" x={780} y={880} w={900}>
        <div style={{display: 'inline-block', border: `3px solid ${C.amber}`, borderRadius: 14, background: rgba(C.amber, 0.1), padding: '12px 22px', fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.amber}}>Three elements, unwind 3. What does Kani say?</div>
      </In>
      <Ring x={1760} y={160} />
      {/* the answer */}
      <Term x={760} y={560} w={1090} s={22} at="18.1s" rows={[
        {t: 'Check 202: my_sum.unwind.0'}, {t: '         - Status: FAILURE', c: C.red}, {t: '         - Description: "unwinding assertion loop 0"'}, {t: '…', c: C.dim},
        {t: 'SUMMARY:'}, {t: ' ** 1 of 202 failed', c: C.red}, {t: 'Failed Checks: unwinding assertion loop 0', c: C.red}, {t: ' File: "18_unwind_3.rs", line 3, in my_sum'},
        {t: 'VERIFICATION:- FAILED', c: C.red}, {t: '[Kani] tip: Consider increasing the unwinding value or disabling …', c: rgba(C.dim, 0.8)},
      ]} />
      {/* the undetermined count, lit amber on "undetermined" */}
      {sumIn ? <div style={{position: 'absolute', left: 760 + 2 + 15.4 + 20 * 13.2, top: 560 + 36 + 11 + 5 * 31.9, fontFamily: MONO, fontSize: 22, whiteSpace: 'pre', color: S.on('40.8s') ? C.amber : C.red, background: S.on('40.8s') ? rgba(C.amber, 0.15) : undefined, borderRadius: 4, opacity: S.lin('18.1s', 8)}}>(201 undetermined)</div> : null}
      {S.on('40.8s') ? <div style={{position: 'absolute', left: 760 + 2 + 15.4 + 38 * 13.2 + 10, top: 560 + 37 + 5 * 31.9 + 4}}><Mark x={0} y={0} s={40} kind="q" at="40.8s" /></div> : null}
      {/* the tally counter at the loop's head */}
      {S.on('22.1s') ? (
        <div style={{position: 'absolute', left: HX, top: HY, opacity: S.lin('22.1s', 10)}}>
          <div style={{width: 130, height: 130, borderRadius: 65, background: 'linear-gradient(180deg, #8a93a5, #5a6272)', border: `4px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <div style={{width: 80, height: 50, borderRadius: 6, background: '#0b0c10', border: `2px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 36, fontWeight: 800, color: C.text}}>{count}</div>
          </div>
          {cap > 0 ? <div style={{position: 'absolute', left: 10, top: -26 - (1 - cap) * 30, width: 110, height: 34, borderRadius: 8, background: C.gold, opacity: cap, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 800, color: C.bg}}>cap 3</div> : null}
        </div>
      ) : null}
      <Svg>{S.on('22.1s') ? <line x1={722} y1={ly(240, 24, 2) + 17} x2={HX} y2={HY + 65} stroke={C.gold} strokeWidth={3} strokeDasharray="8 6" opacity={S.lin('22.1s', 10)} /> : null}</Svg>
      <Tx at="22.1s" d={4} x={HX - 20} y={HY + 150} s={24} c={C.dim} wt={600}>counts arrivals at the top</Tx>
      <Illus at="22.1s" x={1700} y={300} />
      {/* four arrival marks: three go round, one finds nothing and exits */}
      {S.on('27.4s') ? marks.map((m, i) => (
        <div key={i} style={{position: 'absolute', left: m.x + 20, top: 400, opacity: S.lin('27.4s', 8, i * 3) * (i === 3 && cap > 0 ? 1 - 0.7 * cap : 1)}}>
          <div style={{fontFamily: FONT, fontSize: 36, fontWeight: 800, color: i === 3 ? C.dim : C.blue}}>↓</div>
          <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, marginLeft: -6}}>{i + 1}</div>
        </div>
      )) : null}
      {S.on('31.1s') ? <div style={{position: 'absolute', left: marks[3].x - 10, top: 480, padding: '6px 12px', borderRadius: 10, border: `3px dashed ${C.slate}`, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, opacity: S.lin('31.1s', 10) * (1 - 0.6 * cap)}}>empty ⇒ exit</div> : null}
      <Tx at="33.1s" d={8} x={1240} y={300} s={26} c={C.gold} wt={700}>Kani never sees arrival 4</Tx>
    </>
  );
};

// ---------------------------------------------------------------- S7-3 · Unwind 4
export const F21: React.FC = () => {
  const S = useS();
  const s = 24, HX = 100, HY = 240;
  const RX0 = 160, RY0 = 640, LW = 260, LG = 14;
  const roll = S.ease('3.5s', 24);
  const lift1 = S.ease('10.5s', 18), lift2 = S.ease('12.4s', 14), join = S.ease('12.7s', 14);
  const stopX = RX0 + lerp(3, 3.55, S.ease('0.5s', 14)) * (LW + LG) - 6;
  const lines = MY_H(' ').map((t, i) => ({t, m: 'h', dim: i === 1 ? '13.6s' : undefined} as any));
  return (
    <>
      <H color={C.teal} at={0}>Unwind 4</H>
      <CodeCard x={HX} y={HY} w={620} s={s} gut lines={lines} hl={[{at: '19.6s', a: 4, b: 4, c: C.blue}]} />
      <Odo at="0.5s" x={lx(HX, s, 15) - 2} y={ly(HY, s, 1)} s={s} h={s * 1.45} from="3" to="4" />
      {/* the printed road, callback to the roller's strip */}
      <div style={{position: 'absolute', left: RX0 - 20, top: RY0, width: 1640, height: 110, background: '#e9e4d8', borderRadius: 6, border: `2px solid ${C.slate}`, opacity: 1 - lift1}} />
      {[0, 1, 2].map(i => {
        const vis = 1;
        const x = lerp(RX0 + i * (LW + LG), 860 + i * 120, lift1), y = lerp(RY0 + 10, 830, lift1);
        return vis > 0 ? <div key={i} style={{position: 'absolute', left: 0, top: 0, opacity: vis}}><Print x={x} y={y} w={lerp(LW, 110, lift1)} h={90} t={lift1 > 0.5 ? '' : '{ body }'} sub={`lap ${i + 1}`} /></div> : null;
      })}
      {S.on('3.5s') ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: roll}}>
          <Print x={lerp(RX0 + 3 * (LW + LG), 1260, lift2)} y={lerp(RY0 + 10, 830, lift2)} w={lerp(150, 110, lift2)} h={90} t={lift2 > 0.5 ? '' : 'exit'} c={C.green} sub={lift2 > 0.5 ? '+ 1' : undefined} />
        </div>
      ) : null}
      <div style={{position: 'absolute', left: stopX + (S.on('3.5s') ? 0 : 0), top: RY0 - 30, width: 18, height: 170, borderRadius: 4, background: C.gold, opacity: 1 - lift1}} />
      {lift1 < 1 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - lift1}}><Roller x={RX0 + 3 * (LW + LG) - R - 24 + 150 * roll} y={RY0 - R + 4} r={R} turn={roll * 0.45} label="body" /></div> : null}
      <Illus x={1690} y={RY0 - 50} />
      <Tx at="5.0s" out="10.5s" x={RX0 + 3 * (LW + LG) - 40} y={RY0 + 150} s={28} c={C.green} wt={700}>the test that exits</Tx>
      <Stamp x={800} y={300} ok at="7.6s" s={30} rot={0} sum=" ** 0 of 201 failed (2 unreachable)" />
      {/* the print counted into a formula */}
      <Tx at="10.5s" d={10} x={860} y={930} s={28} c={C.blue} wt={700}>3 iterations</Tx>
      <Tx at="12.7s" x={1260} y={930} s={28} c={C.green} wt={700}>+ 1</Tx>
      <In at="12.7s" d={8} x={160} y={780}>
        <div style={{display: 'inline-block', padding: '12px 20px', borderRadius: 14, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.12), fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.text, opacity: join}}>unwind value = most iterations + 1</div>
      </In>
      <Tx at="17.6s" x={160} y={870} s={28} c={C.dim} wt={600}>no attribute: Kani finds 4 here by itself</Tx>
      <Tx at="19.6s" x={160} y={914} s={28} c={C.dim} wt={600}>(the vector has a fixed length)</Tx>
      {/* callback to the cold open */}
      <In at="23.8s" x={800} y={430} from="right"><Chip color={C.violet} mono size={28}>kani::bounded_any::&lt;_, <span style={{color: S.on('25.2s') ? C.gold : C.violet, textShadow: S.on('25.2s') ? `0 0 12px ${C.gold}` : undefined}}>16</span>&gt;()</Chip></In>
      <In at="23.8s" d={6} x={1340} y={430} from="right"><Chip color={C.teal} mono size={28}>#[kani::unwind(<span style={{color: C.gold, textShadow: S.on('27.4s') ? `0 0 12px ${C.gold}` : undefined}}>17</span>)]</Chip></In>
      <Tx at="27.4s" x={1340} y={500} s={32} c={C.gold} wt={800}>16 + 1</Tx>
    </>
  );
};
void T; void Cap; void Stamp;
