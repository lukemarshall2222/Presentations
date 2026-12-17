// Scenes for section 10: Bounded values (S10-1 … S10-4).
import React from 'react';
import {sphere} from '@remotion/effects/sphere';
import {checkerboard} from '@remotion/effects/checkerboard';
import {C, FONT, MONO, rgba, useS, In, H, Chip} from '../kit';
import {CodeCard, Stamp, Mark, TimeChip} from '../kani';
import {Fx, Illus} from '../fx';
import {Tx, Cap, Trough, Cells, lerp, mo, GOOD_REV, BAD_REV} from '../motifs';

const ROSE = '#ee8fd8';

// ---------------------------------------------------------------- S10-1 · Every vector up to a bound
export const F25: React.FC = () => {
  const S = useS();
  const TY = 330, cs = 70, step = cs + 6;
  const stopX = 8 + 16 * step - 3; // the stop block's centre (trough at x 0)
  const pull = S.ease('4.5s', 40);
  const lock = S.ease('6.2s', 8);
  const green = S.lin('29.2s', 12);
  const tapeEnd = lerp(40, stopX, pull);
  return (
    <>
      <H color={C.gold} at={0}>Every vector up to a bound</H>
      <In at="0.4s" x={0} y={0} from="left">
        <Trough x={0} y={TY} w={1920} s={cs} stopAt={16} stopDash={!S.on('6.2s')} dark={S.lin('31.4s', 12)} darkFrom={16} />
      </In>
      <In at="1.8s" out="s1" x={100} y={TY - 92}><Chip color={C.slate} size={26}>no {mo('kani::any()')} for {mo('Vec')}</Chip></In>
      {/* the steel tape (illustration) */}
      {S.on('4.5s') ? (
        <>
          <div style={{position: 'absolute', left: 0, top: TY - 62, width: tapeEnd, height: 28, borderRadius: 3, background: 'linear-gradient(180deg, #ecd98a, #b89a3a)'}} />
          <div style={{position: 'absolute', left: 0, top: TY - 62, width: tapeEnd, height: 28, borderRadius: 3, background: `repeating-linear-gradient(90deg, #3a2e0c 0 2px, transparent 2px ${step / 2}px)`, opacity: 0.7}} />
          <div style={{position: 'absolute', left: 0, top: TY - 62, width: tapeEnd, height: 28, borderRadius: 3, background: C.green, opacity: 0.85 * green}} />
          <div style={{position: 'absolute', left: tapeEnd - 5, top: TY - 74, width: 10, height: 52, background: '#5a4a18', borderRadius: 3}} />
          <div style={{position: 'absolute', left: tapeEnd - 18, top: TY - 118 + lock * 8, width: 36, height: 30, boxSizing: 'border-box', borderRadius: 8, background: C.gold, border: '3px solid #6b4f10', opacity: lock}} />
          {S.on('9.4s') ? <div style={{position: 'absolute', left: tapeEnd + 28, top: TY - 126, fontFamily: MONO, fontSize: 40, fontWeight: 800, color: C.gold, opacity: S.lin('9.4s', 8)}}>16</div> : null}
        </>
      ) : null}
      <Illus at="4.5s" x={1600} y={TY - 104} />
      {/* the call */}
      <In at="7.7s" x={1000} y={490}><div style={{fontFamily: MONO, fontSize: 34, fontWeight: 800, color: C.violet, padding: '10px 20px', borderRadius: 12, border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.1)}}>kani::bounded_any::&lt;_, <span style={{color: C.gold}}>16</span>&gt;()</div></In>
      <In at="18.6s" x={1000} y={590}><Chip color={C.gold} size={26}>no {mo('-Z', C.gold)} flag in 0.68</Chip></In>
      {/* every length from 0 to 16 */}
      <Tx at="11.1s" x={100} y={440} s={26} c={C.text} wt={700}>every length from 0 to 16, every element any value</Tx>
      {Array.from({length: 17}, (_, L) => {
        const at = S.at('11.6s') + Math.round(L * (S.at('12.3s') - S.at('11.6s')) / 16);
        if (S.f < at) return null;
        const p = S.sp(at, 0);
        return (
          <div key={L} style={{position: 'absolute', left: 100, top: 494 + L * 27 - (1 - p) * 12, opacity: Math.min(1, p * 2)}}>
            <div style={{position: 'absolute', left: 0, top: -2, width: 40, fontFamily: MONO, fontSize: 22, color: C.dim, textAlign: 'right'}}>{L % 4 === 0 ? L : ''}</div>
            {Array.from({length: L}, (_, i) => <div key={i} style={{position: 'absolute', left: 52 + i * 30, top: 0, width: 27, height: 22, boxSizing: 'border-box', borderRadius: 4, border: `2px solid ${C.violet}`, background: rgba(C.violet, 0.65 * S.lin('13.8s', 10))}} />)}
          </div>
        );
      })}
      {/* more than Vec */}
      {[{k: '20.7s', t: 'Vec<T>', x: 1000}, {k: '21.8s', t: 'String', x: 1180}, {k: '22.6s', t: 'Option<Vec<u8>>', x: 1340}].map(c => (
        <In key={c.k} at={c.k} x={c.x} y={690}><Chip color={C.violet} mono size={28}>{c.t}</Chip></In>
      ))}
      <In at="25.2s" x={1000} y={776}><div style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text}}>anything that implements {mo('kani::BoundedArbitrary', C.violet)}</div></In>
      {/* true up to the bound, nothing past it */}
      <Tx at="29.2s" x={1000} y={880} s={30} c={C.green} wt={700}>true up to the bound</Tx>
      <Mark x={stopX + 260} y={TY + 8} s={56} kind="q" at="31.4s" />
      <Tx at="31.4s" x={1340} y={880} s={30} c={C.amber} wt={700}>past it: says nothing</Tx>
    </>
  );
};

// ---------------------------------------------------------------- S10-2 · Both pass
export const F26: React.FC = () => {
  const S = useS();
  const s = 22;
  const PX = 1040, cs = 34, step = cs + 4, N = 20;
  const parts = [{y: 300, bad: false}, {y: 690, bad: true}];
  const tmpl = S.ease('12.2s', 16);
  const edge = S.lin('24.2s', 10);
  const past = S.lin('26.3s', 10);
  const flash = S.on('17.9s') && !S.on('17.9s', 24) ? 0.5 + 0.5 * Math.sin((S.f - S.at('17.9s')) / 2) : 0;
  return (
    <>
      <H color={C.gold} at={0}>Both pass</H>
      <CodeCard x={100} y={240} w={900} s={s} gut at="3.0s" lines={GOOD_REV.map(t => ({t, m: 'c' as const}))} />
      <Tx at="3.0s" x={PX} y={238} s={26} c={C.green} wt={700}>correct</Tx>
      <In at="8.8s" x={100} y={500}><div style={{display: 'flex', gap: 14, alignItems: 'center'}}>
        <Chip color={C.teal} size={24}>same harness</Chip>
        <Chip color={C.teal} mono size={24}>bounded_any::&lt;_, <span style={{color: C.gold}}>16</span>&gt;()</Chip>
        <Chip color={C.teal} mono size={24}>unwind(<span style={{color: C.gold}}>17</span>)</Chip>
      </div></In>
      <CodeCard x={100} y={566} w={900} s={s} gut at="5.4s" lines={BAD_REV.map(t => ({t, m: 'c' as const}))} marks={[{at: '5.4s', line: 4, a: 8, b: 17, c: rgba(C.red, 0.6)}]} />
      <Tx at="5.4s" x={PX} y={628} s={26} c={C.red} wt={700}>broken</Tx>
      {/* the two parts (illustration) */}
      {S.on('11.0s') ? parts.map((p, k) => (
        <div key={k} style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('11.0s', 10, k * 4)}}>
          {Array.from({length: N}, (_, i) => {
            const tex = p.bad && i >= 16;
            const col = tex && past > 0 ? C.red : C.blue;
            return <div key={i} style={{position: 'absolute', left: PX + i * step, top: p.y, width: cs, height: 48, boxSizing: 'border-box', borderRadius: 4,
              background: tex ? `repeating-linear-gradient(45deg, ${rgba(col, 0.7)} 0 5px, transparent 5px 10px)` : rgba(C.blue, 0.45), border: `2px solid ${col}`}} />;
          })}
          <div style={{position: 'absolute', left: PX + N * step + 4, top: p.y + 8, fontFamily: FONT, fontSize: 26, color: C.dim}}>…</div>
        </div>
      )) : null}
      <Illus at="11.0s" x={PX + 580} y={238} />
      {/* the template, exactly 16 cells long */}
      {tmpl > 0 ? parts.map((p, k) => (
        <div key={k} style={{position: 'absolute', left: PX - 4, top: p.y - 22 - (1 - tmpl) * 40, width: 16 * step + 2, height: 16, borderRadius: 4, background: C.gold, opacity: tmpl}}>
          {edge > 0 ? <div style={{position: 'absolute', right: -6, top: -10, width: 8, height: 88, borderRadius: 3, background: C.gold, boxShadow: `0 0 ${18 * edge}px ${C.gold}`}} /> : null}
        </div>
      )) : null}
      {/* results */}
      {[{k: '13.9s', y: 362, time: 'about 7 s'}, {k: '15.6s', y: 752, time: 'about 9.5 s'}].map((r, i) => (
        <React.Fragment key={i}>
          <Mark x={PX} y={r.y} s={46} kind="ok" at={r.k} />
          <In at={r.k} x={PX + 58} y={r.y + 8}><div style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.green, whiteSpace: 'pre', background: rgba(C.green, 0.3 * flash), borderRadius: 6}}>** 0 of 605 failed (10 unreachable)</div></In>
          <TimeChip x={PX + 58} y={r.y + 52} t={r.time} at={r.k} d={6} s={24} />
        </React.Fragment>
      ))}
      <Tx at="17.9s" x={PX} y={486} s={26} c={C.text} wt={700}>same checks, same counts, both green</Tx>
      <Cap at="26.3s" x={PX} y={880} w={780} c={C.red}>the bug lives past the template</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S10-3 · Where the bug lives
const AX0 = 140, AST = 80, BY = 420, BH = 64;
const ax = (v: number) => AX0 + v * AST;
const WOOD = 'repeating-linear-gradient(0deg, #8b6b45 0 9px, #7a5c3a 9px 18px)';
export const F27: React.FC = () => {
  const S = useS();
  const veneer = 17 * S.ease('2.5s', 24) + S.ease('8.5s', 18);
  const b0 = S.at('5.1s'), b1 = S.at('8.5s', 14);
  const blisterOn = S.f >= b0 && S.f < b1;
  const grow = S.ease('5.1s', 22);
  const flat = S.ease('8.5s', 14);
  const rad = Math.max(1, 100 * grow * (1 - flat));
  const PS = 300, FX = ax(18) + AST / 2 - PS / 2, FY = BY + BH / 2 - PS * 0.55;
  return (
    <>
      <H color={C.gold} at={0}>Where the bug lives</H>
      {/* the board of lengths */}
      <In at="1.0s" x={0} y={0} from="fade">
        <div style={{position: 'absolute', left: ax(0) - 20, top: BY, width: ax(20) - ax(0) + 60, height: BH, borderRadius: 8, background: WOOD, border: '2px solid #5a4128', boxSizing: 'border-box'}} />
        {Array.from({length: 21}, (_, v) => (
          <React.Fragment key={v}>
            <div style={{position: 'absolute', left: ax(v) + AST / 2 - 1, top: BY + BH, width: 2, height: 12, background: C.dim}} />
            <div style={{position: 'absolute', left: ax(v) + AST / 2 - 30, width: 60, top: BY + BH + 14, textAlign: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: v >= 17 ? C.red : C.text}}>{v}</div>
          </React.Fragment>
        ))}
      </In>
      <Tx at="1.0s" x={ax(0) - 20} y={BY - 56} s={26} c={C.dim}>length of the vector</Tx>
      {/* gold veneer over what the proof covered */}
      {S.on('2.5s') ? <div style={{position: 'absolute', left: ax(0) - 20, top: BY - 4, width: veneer * AST + 20, height: BH + 8, borderRadius: 8, background: 'linear-gradient(180deg, #ffd88a, #e0a640)', border: `2px solid ${C.gold}`, boxSizing: 'border-box', boxShadow: S.on('7.4s') ? `4px 0 ${18 * S.lin('7.4s', 8)}px ${C.gold}` : undefined}} /> : null}
      <Tx at="2.5s" d={10} x={ax(5)} y={BY + 12} s={30} c="#3a2a08" wt={800}>checked: 0 … 16</Tx>
      {/* the blister rises under the bare board just past the edge */}
      {blisterOn ? (
        <Fx x={FX} y={FY} w={PS} h={PS} effects={[sphere({radius: rad, position: [0.5, 0.55], shading: 0.45, rotationX: -18, render: 'front'})]}>
          <div style={{width: PS, height: PS, background: WOOD, position: 'relative'}}>
            {Array.from({length: 14}, (_, i) => <div key={i} style={{position: 'absolute', left: (i * 53) % (PS - 20), top: (i * 97) % (PS - 20), width: 20, height: 20, borderRadius: 10, background: rgba(C.red, 0.85)}} />)}
          </div>
        </Fx>
      ) : null}
      <Illus at="5.1s" x={1600} y={572} />
      <Tx at="5.6s" out="10.5s" x={ax(17) + 20} y={BY - 200} s={30} c={C.red} wt={800}>the bug lives here</Tx>
      {/* the counterexample drops out */}
      {S.on('10.5s') ? (
        <div style={{position: 'absolute', left: 0, top: (1 - S.ease('10.5s', 16)) * -80, width: 1920, height: 1080, opacity: S.lin('10.5s', 10)}}>
          <Tx x={ax(0)} y={550} s={24} c={C.red} wt={700}>17 elements, the first one true</Tx>
          <Cells x={ax(0)} y={592} n={17} s={40} gap={6} c={C.red} letters={[S.on('15.0s') ? 'T' : null]} />
        </div>
      ) : null}
      {S.on('16.5s') ? <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: S.lin('16.5s', 10)}}>
        <Cells x={ax(0)} y={680} n={17} s={40} gap={6} c={C.red} letters={[S.on('18.5s') ? 'F' : null]} />
        <Tx x={ax(0)} y={732} s={24} c={C.red} wt={700}>after two reversals: position 0 is false</Tx>
      </div> : null}
      <Stamp x={ax(12) - 20} y={620} ok={false} at="18.5s" d={6} s={30} rot={0} sum="** 1 of 605 failed (10 unreachable)" />
      {/* not complete; try more than one bound */}
      <Cap at="21.0s" x={ax(0)} y={810} c={C.amber}>a bounded proof says nothing past its bound</Cap>
      {[16, 17].map((v, i) => S.on('26.3s', i * 5) ? (
        <div key={v} style={{position: 'absolute', left: ax(v) + AST / 2 - 4, top: BY - 70, width: 8, height: 80, borderRadius: 3, background: C.gold, opacity: S.lin('26.3s', 8, i * 5)}} />
      ) : null)}
      <Tx at="26.3s" x={ax(0)} y={890} s={28} c={C.gold} wt={700}>useful, not complete: try more than one bound</Tx>
      <TimeChip x={ax(16) + AST / 2 - 196} y={BY - 128} t="about 9.5 s" at="32.0s" s={24} />
      <TimeChip x={ax(17) + AST / 2 + 16} y={BY - 128} t="about 12 s" at="34.4s" s={24} />
    </>
  );
};

// ---------------------------------------------------------------- S10-4 · Your own bounded types
export const F28: React.FC = () => {
  const S = useS();
  const cap = S.ease('18.1s', 14);
  const nCells = 6;
  const capW = lerp(nCells, 4, cap);
  const VX = 1100, VY = 300;
  const fxOn = S.f >= S.at('30.5s') && S.f < S.at('30.5s', 90);
  const BX = 1180, BYy = 520, CS = 90;
  const rose = S.on('22.7s');
  return (
    <>
      <H color={C.gold} at={0}>Your own bounded types</H>
      <CodeCard x={100} y={240} w={800} s={24} gut at="2.9s" out="29.0s" lines={[
        {t: '#[derive(kani::BoundedArbitrary)]', m: 'k'}, {t: 'struct MyVector<T> {', m: 'c'}, {t: '    #[bounded]', m: 'c'}, {t: '    vector: Vec<T>,', m: 'c'}, {t: '    capacity: usize,', m: 'c'}, {t: '}', m: 'c'},
      ]} hl={[{at: '10.2s', a: 3, b: 3, c: C.gold, until: '15.1s'}, {at: '15.1s', a: 5, b: 5, c: C.violet, until: 's2'}]} marks={[{at: '7.0s', line: 1, a: 9, b: 15, c: C.gold}]} />
      <CodeCard x={100} y={510} w={960} s={22} gut at="s2" out="29.0s" lines={[
        {t: '#[kani::proof]', m: 'h'}, {t: '#[kani::unwind(5)]', m: 'h'}, {t: 'fn check_my_vector() {', m: 'h'}, {t: '    let v: MyVector<u8> = kani::bounded_any::<_, 4>();', m: 'h'},
        {t: '    assert!(v.vector.len() <= 4);', m: 'h'}, {t: '    kani::cover!(v.vector.len() == 4 && v.capacity == usize::MAX);', m: 'h'}, {t: '}', m: 'h'},
      ]} marks={[{at: '18.1s', line: 4, a: 49, b: 50, c: C.gold}]} />
      {/* the fields drawn at the right: cells under a gold cap, an ordinary cloud for capacity */}
      {S.f < S.at('29.0s', 10) ? <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: 1 - S.lin('29.0s', 10)}}>
        {S.on('10.2s') ? <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: S.lin('10.2s', 8)}}>
          <div style={{position: 'absolute', left: VX, top: VY - 54, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text}}>vector</div>
          {Array.from({length: nCells}, (_, i) => {
            const c = i < 4 && rose ? ROSE : C.violet;
            return <div key={i} style={{position: 'absolute', left: VX + i * 70, top: VY, width: 60, height: 60, boxSizing: 'border-box', borderRadius: 8, border: `3px solid ${c}`, background: rgba(c, i < capW - 0.01 ? 0.4 : 0.06)}} />;
          })}
          <div style={{position: 'absolute', left: VX - 6, top: VY - 16, width: capW * 70 + 2, height: 10, borderRadius: 4, background: C.gold}} />
          <div style={{position: 'absolute', left: VX + capW * 70 - 8, top: VY - 16, width: 10, height: 90, borderRadius: 4, background: C.gold}} />
        </div> : null}
        <Tx at="18.1s" x={VX + nCells * 70 + 14} y={VY + 8} s={34} mono c={C.gold} wt={800}>4</Tx>
        <Tx at="15.1s" x={VX} y={VY + 104} s={28} mono c={C.text} wt={700}>capacity</Tx>
        {S.on('15.1s') ? <div style={{position: 'absolute', left: VX + 170, top: VY + 92, width: 360, height: 56, borderRadius: 28, background: rgba(rose ? ROSE : C.violet, 0.3), border: `2px solid ${rose ? ROSE : C.violet}`, opacity: S.lin('15.1s', 10), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.text}}>{rose ? mo('usize::MAX') : <span>every {mo('usize')}</span>}</div> : null}
        <Stamp x={VX} y={490} ok at="19.4s" s={26} rot={0} sum="** 0 of 155 failed (2 unreachable)" />
        <In at="20.7s" x={VX} y={610}><Chip color={ROSE} mono size={24}>** 1 of 1 cover properties satisfied</Chip></In>
        <In at="27.5s" x={VX + 160} y={VY - 70}><Chip color={C.gold} size={26}>one bound per type</Chip></In>
      </div> : null}
      {/* TwoBags: one bound shared by two fields */}
      <CodeCard x={100} y={240} w={800} s={24} gut at="29.0s" d={6} lines={[
        {t: '#[derive(kani::BoundedArbitrary)]', m: 'k'}, {t: 'struct TwoBags {', m: 'c'}, {t: '    #[bounded]', m: 'c'}, {t: '    a: Vec<u8>,', m: 'c'}, {t: '    #[bounded]', m: 'c'}, {t: '    b: Vec<u8>,', m: 'c'}, {t: '}', m: 'c'},
      ]} marks={[{at: '29.0s', line: 3, a: 4, b: 14, c: C.gold}, {at: '29.0s', line: 5, a: 4, b: 14, c: C.gold}]} />
      <In at="29.0s" d={10} x={100} y={560}><Chip color={C.teal} mono size={26}>let t: TwoBags = kani::bounded_any::&lt;_, <span style={{color: C.gold}}>3</span>&gt;();</Chip></In>
      <Tx at="29.0s" d={12} x={100} y={640} s={28} c={C.gold} wt={700}>one bound per type: both fields share it</Tx>
      {S.on('30.5s') ? (
        <>
          <Fx x={BX} y={BYy} w={4 * CS} h={4 * CS} style={{opacity: S.lin('30.5s', 8)}} effects={fxOn ? [checkerboard({colors: ['#b39dff', '#3e3354'], cellSize: CS, gap: 4, maskToSourceAlpha: true})] : []}>
            <div style={{position: 'relative', width: 4 * CS, height: 4 * CS, background: fxOn ? '#141826' : 'transparent'}}>
              {fxOn ? null : Array.from({length: 16}, (_, i) => {
                const a = i % 4, b = 3 - Math.floor(i / 4);
                const corner = a === 3 && b === 3 && S.on('33.9s');
                return <div key={i} style={{position: 'absolute', left: a * CS + 2, top: (3 - b) * CS + 2, width: CS - 4, height: CS - 4, background: corner ? ROSE : (a + b) % 2 ? '#3e3354' : '#b39dff', boxShadow: corner ? `0 0 24px ${ROSE}` : undefined}} />;
              })}
            </div>
          </Fx>
          {[0, 1, 2, 3].map(v => <div key={'x' + v} style={{position: 'absolute', left: BX + v * CS + CS / 2 - 15, top: BYy + 4 * CS + 8, width: 30, textAlign: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: v === 3 && S.on('32.1s') ? C.gold : C.text}}>{v}</div>)}
          {[0, 1, 2, 3].map(v => <div key={'y' + v} style={{position: 'absolute', left: BX - 40, top: BYy + (3 - v) * CS + CS / 2 - 16, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: v === 3 && S.on('32.1s') ? C.gold : C.text}}>{v}</div>)}
          <div style={{position: 'absolute', left: BX, top: BYy + 4 * CS + 44, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim}}>length of {mo('a')}</div>
          <div style={{position: 'absolute', left: BX - 40, top: BYy - 48, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim}}>length of {mo('b')}</div>
        </>
      ) : null}
      <Tx at="30.5s" d={6} x={BX + 4 * CS + 30} y={BYy + 110} w={340} s={26} c={C.text} wt={600}>every square: a pair of lengths the harness covers</Tx>
      <Illus at="30.5s" x={BX + 4 * CS + 30} y={BYy + 4 * CS - 30} />
      <Tx at="33.9s" x={BX + 4 * CS + 30} y={BYy + 20} s={28} c={ROSE} wt={800}>(3, 3) reachable</Tx>
    </>
  );
};
