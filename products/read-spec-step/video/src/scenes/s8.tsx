// Scenes for section 8: Proving a loop (S8-1 the you-are-here pin, S8-2 fork, cairn and contour map, S8-3 blazed waymarks, S8-4 three footprints)
import React from 'react';
import {liquidContours} from '@remotion/effects/liquid-contours';
import {C, rgba, In, H, Svg} from '../kit';
import {Fx, Illus} from '../fx';
import {KCard, cg, cardH, Mark, Lbl, VChip, StageRow, Pin, Cairn, Register, Foot, Tick, QTag, Walker, txt, lerp, clamp01, mix, useF, MONOF, MAG, TAN, CONT, STONE} from '../motifs';

const V = ['7', '3', '9', '1', '4', '8', '2', '6'];

// ================================================================ S8-1 The loop invariant
const LSPEC = `@[step]
theorem clear_loop_spec (v : alloc.vec.Vec U32) (i : Usize) (h : i.val ≤ v.length) :
  clear_loop v i ⦃ v' =>
    v'.length = v.length ∧
    (∀ j, j < i.val → v'[j]! = v[j]!) ∧
    (∀ j, i.val ≤ j → j < v.length → v'[j]! = 0#u32) ⦄`;
export const F28: React.FC = () => {
  const {S, fi} = useF();
  const g = cg(100, 230, 24);
  const RX = 340, RY = 610, RY2 = 800, CW = 104, GAP = 12, ST = CW + GAP;
  // the pin's stage over time
  const mv = (k: string, a: number, b: number, cur: number) => (S.on(k) ? lerp(a, b, S.ease(k, 12)) : cur);
  let pin = 3;
  pin = mv('31.44s', 3, 1, pin);
  pin = mv('33.00s', 1, 6, pin);
  pin = mv('36.16s', 6, 3, pin);
  const pk = Math.round(pin);
  const fillPre = fi('17.96s', 10), fillZero = fi('26.24s', 10);
  const vp = V.map((v, i) => (i < pk ? (fillPre > 0 ? v : null) : (fillZero > 0 ? '0' : null)));
  const lit = (i: number) => (i === 3 ? fi('15.84s', 8) : i === 4 ? fi('17.96s', 8) : i === 5 ? fi('26.24s', 8) : 0);
  const hi = LSPEC.split('\n')[1].indexOf('(h : ');
  const pinX = (k: number) => RX + k * ST - GAP / 2;
  return (
    <>
      <H color={C.amber} at="0.00s">The loop invariant</H>
      <In at="7.84s" x={0} y={0} from="up">
        <KCard x={100} y={230} w={1340} s={24} title="Lean · a spec you write (for this video, from the source's zero_loop_spec)" code={LSPEC} lit={lit} litC={C.gold} />
      </In>
      <Mark g={g} l={1} a={hi} b={hi + 22} c={C.amber} kind="box" o={fi('10.00s', 8)} />
      <StageRow x={RX} y={RY} vals={V} cw={CW} gap={GAP} label="v" o={fi('1.92s', 10)} labelC={C.text} />
      <Illus x={RX + 8 * ST + 10} y={RY + 30} t="for example" at="1.92s" />
      {/* faint pin marks at every stage */}
      {S.on('10.00s') ? Array.from({length: 9}, (_, k) => <Pin key={k} x={pinX(k)} y={RY - 4} faint c={C.amber} o={0.6 * fi('10.00s', 10, k)} />) : null}
      {S.on('4.72s') ? <Pin x={pinX(pin)} y={RY - 4} o={fi('4.72s', 8)} c={C.red} /> : null}
      <Lbl x={pinX(pin)} y={RY - 108} center width={200} s={30} mono c={C.red} w={800} o={fi('4.72s', 8)}>{`i = ${pk}`}</Lbl>
      {/* v' */}
      {S.on('s2') ? (
        <>
          <StageRow x={RX} y={RY2} vals={vp} cw={CW} gap={GAP} label="v'" labelC={C.gold} o={fi('s2', 10)} cc={i => (vp[i] === null ? C.dim : i < pk ? C.slate : C.green)} />
          <Lbl x={RX + 8 * ST + 10} y={RY2 + 26} s={28} c={C.gold} italic o={fi('s2', 10)}>the result</Lbl>
          <Svg>
            {/* the ruler: same length */}
            {S.on('15.84s') ? <g opacity={fi('15.84s', 10)} stroke={C.gold} strokeWidth={3}>
              <line x1={RX - 8} y1={RY - 2} x2={RX - 8} y2={RY2 + 94} /><line x1={RX + 8 * ST - GAP + 8} y1={RY - 2} x2={RX + 8 * ST - GAP + 8} y2={RY2 + 94} />
            </g> : null}
            {/* equality ties for the cells before i */}
            {fillPre > 0 ? V.map((_, k) => k < pk ? <line key={k} x1={RX + k * ST + CW / 2} y1={RY + 94} x2={RX + k * ST + CW / 2} y2={RY2 - 2} stroke={C.slate} strokeWidth={2.5} strokeDasharray="4 6" opacity={fillPre} /> : null) : null}
          </Svg>
          <Lbl x={RX - 260} y={RY2 + 130} s={26} c={C.slate} italic o={fillPre}>copied behind the pin</Lbl>
          <Lbl x={pinX(pin) + 10} y={RY2 + 130} s={26} c={C.green} italic o={fillZero}>zero from it on</Lbl>
        </>
      ) : null}
      <Lbl x={1490} y={300} width={360} s={30} c={C.text} italic o={fi('31.44s', 12)} style={{whiteSpace: 'normal'}}>what the loop does from <span style={{color: C.gold}}>any</span> starting point</Lbl>
    </>
  );
};

// ================================================================ S8-2 Proving shape A
const PROOF_A = `  unfold clear_loop
  simp; split
  · step …          -- the recursive call: this same spec
  · simp; scalar_tac  -- i = length: nothing to do
termination_by v.length - i.val
decreasing_by scalar_decr_tac`;
export const F29: React.FC = () => {
  const {S, fi, fo} = useF();
  const g = cg(880, 240, 26);
  let cur = -1;
  ([['3.36s', 0], ['6.00s', 1], ['11.84s', 2], ['27.28s', 3], ['36.24s', 4], ['41.04s', 5]] as [string, number][]).forEach(([k, l]) => { if (S.on(k)) cur = l; });
  const litC = (i: number) => (i <= 1 ? C.teal : i >= 4 ? C.amber : C.gold);
  const name = fi('22.00s', 10);
  // the trail
  const F0 = {x: 560, y: 230}, FK = {x: 560, y: 400}, LB = {x: 300, y: 1000}, RB = {x: 800, y: 600};
  const split = S.on('6.00s') ? S.ease('6.00s', 24) : 0;
  // contour map, behind the left branch
  const MX = 70, MY = 670, MW = 560, MH = 330;
  const fxOn = S.on('36.24s') && !S.on('46.64s');
  const fxIn = fi('36.24s', 14) * (1 - fi('46.32s', 9));
  const bands = [5, 4, 3, 2, 1, 0];
  const bandY = (k: number) => MY + 30 + k * 56;
  const along = (y: number) => ({x: lerp(FK.x, LB.x, (y - FK.y) / (LB.y - FK.y)), y});
  // the walker steps down one contour per call
  const t0 = S.at('41.04s'), t1 = S.at('46.32s');
  const stepP = S.f < t0 ? 0 : Math.min(5, ((S.f - t0) / (t1 - t0)) * 5);
  const n0 = Math.min(5, Math.floor(stepP));
  const pos = Math.min(5, n0 + clamp01((stepP - n0) * 3));
  const wk = S.on('41.04s') ? along(bandY(0) + pos * 56) : null;
  const q = fi('26.04s', 10) * (1 - fi('50.72s', 10));
  const sign = (t: string) => <span style={{padding: '4px 12px', border: `2px solid ${TAN}`, borderRadius: 8, background: '#2a2418', color: TAN}}>{t}</span>;
  return (
    <>
      <H color={C.amber} at="0.00s">Proving shape A</H>
      <In at="0.48s" x={0} y={0} from="up">
        <KCard x={880} y={240} w={950} s={26} title={<span style={{color: C.dim}}>the proof of <span style={{color: mix(C.dim, C.gold, name), fontFamily: MONOF}}>clear_loop_spec</span>, in outline</span>} code={PROOF_A} lit={i => (i === cur ? 1 : 0)} litC={litC} />
      </In>
      {/* the liquid contour map (heavy effect), then its plain lines and numbers */}
      {fxIn > 0 ? (
        <>
          <Fx x={MX} y={MY} w={MW} h={MH} style={{opacity: fxIn}} effects={fxOn ? [liquidContours({firstColor: '#2c3660', secondColor: '#0e1428', spacing: 44, scale: 320, complexity: 0.2, smoothness: 0.7, seed: 7, offsetX: 0, offsetY: (S.f - S.at('36.24s')) * 0.6, phase: 3.2 + stepP * 0.5})] : []}>
            <div style={{position: 'absolute', inset: 0, background: '#0e1428'}} />
          </Fx>
          <div style={{position: 'absolute', left: MX - 2, top: MY - 2, width: MW + 4, height: MH + 4, boxShadow: `inset 0 0 40px 30px ${C.bg}`, opacity: fxIn}} />
        </>
      ) : null}
      <Svg>
        {S.on('36.24s') ? bands.map((b, k) => (
          <path key={k} d={`M${MX + 20},${bandY(k) + 10} C${MX + 160},${bandY(k) - 16} ${MX + 360},${bandY(k) + 26} ${MX + MW - 70},${bandY(k)}`} fill="none" stroke={b === 0 ? C.green : CONT} strokeWidth={b === 0 ? 4 : 3} opacity={fi('36.24s', 10, k * 2)} />
        )) : null}
        {/* the trail and its fork */}
        <line x1={F0.x} y1={F0.y} x2={FK.x} y2={FK.y} stroke={TAN} strokeWidth={6} strokeLinecap="round" opacity={fi('3.36s', 10)} />
        {split > 0 ? <g>
          <line x1={FK.x} y1={FK.y} x2={lerp(FK.x, LB.x, split)} y2={lerp(FK.y, LB.y, split)} stroke={TAN} strokeWidth={6} strokeLinecap="round" />
          <line x1={FK.x} y1={FK.y} x2={lerp(FK.x, RB.x, split)} y2={lerp(FK.y, RB.y, split)} stroke={TAN} strokeWidth={6} strokeLinecap="round" />
        </g> : null}
        {wk ? <Walker x={wk.x} y={wk.y} r={13} /> : null}
      </Svg>
      {S.on('36.24s') ? bands.map((b, k) => <Lbl key={k} x={MX + MW - 50} y={bandY(k) - 20} s={28} mono c={b === 0 ? C.green : C.slate} w={800} o={fi('39.76s', 8, k * 3)}>{b}</Lbl>) : null}
      <Illus x={650} y={710} t="for example" at="36.24s" />
      <Lbl x={650} y={756} s={26} c={C.amber} italic o={fi('39.76s', 10)}>v.length - i.val</Lbl>
      {/* branch signs */}
      <Lbl x={290} y={296} s={26} mono w={800} o={fi('8.64s', 10)}>{sign('i < v.length')}</Lbl>
      <Lbl x={600} y={296} s={26} mono w={800} o={fi('10.88s', 10)}>{sign('i = v.length')}</Lbl>
      {/* the cairn on the left branch */}
      <Cairn x={200} y={640} baseAt="13.36s" s={24} stones={[
        {at: '13.36s', d: 8, t: 'index', w: 240}, {at: '13.36s', d: 20, t: 'i + 1', w: 220},
        {at: '16.52s', t: S.on('22.00s') ? 'clear_loop_spec' : <span style={{color: C.text}}>clear_loop v1 i2</span>, w: 300, lit: fi('22.00s', 10)},
      ]} />
      {q > 0 ? <QTag x={364} y={430} s={36} o={q} /> : null}
      <Lbl x={60} y={372} s={24} c={C.gold} italic o={fi('22.00s', 10) * fo('50.72s', 8)}>the very theorem being proved</Lbl>
      <Lbl x={60} y={372} s={26} c={C.green} w={700} italic o={fi('50.72s', 10, 6)}>terminates</Lbl>
      {/* the right branch */}
      <Lbl x={RB.x} y={RB.y + 14} center width={200} s={32} mono c={C.green} w={800} o={fi('29.64s', 10)}>ok v</Lbl>
      <Lbl x={RB.x} y={RB.y + 60} center width={260} s={28} mono c={C.teal} w={800} o={fi('30.76s', 10)}>scalar_tac</Lbl>
      {S.on('30.76s') ? <Tick x={RB.x + 120} y={RB.y + 78} o={fi('30.76s', 10)} /> : null}
      <Lbl x={880} y={g.line(6) + 50} s={28} c={C.amber} italic width={940} o={fi('46.32s', 10)} style={{whiteSpace: 'normal'}}>the measure goes down on every call: this is where the loop is shown to terminate</Lbl>
    </>
  );
};

// ================================================================ S8-3 Proving shape B
const LSD = `theorem loop.spec_decr_nat
  (measure : α → Nat) (inv : α → Prop) (post : β → Prop)
  (body : α → Result (ControlFlow α β)) (x : α)
  (hBody : ∀ x, inv x → body x ⦃ r =>
      match r with
      | .done y => post y
      | .cont x' => inv x' ∧ measure x' < measure x ⦄)
  (hInv : inv x) :
  loop body x ⦃ post ⦄`;
export const F30: React.FC = () => {
  const {S, fi, fo} = useF();
  const g = cg(100, 230, 24);
  const LL = LSD.split('\n');
  let cur = -1;
  ([['22.40s', 3], ['25.12s', 5], ['28.16s', 6], ['33.84s', 7], ['35.76s', 8]] as [string, number][]).forEach(([k, l]) => { if (S.on(k)) cur = l; });
  const mi = LL[1].indexOf('measure'), ii = LL[1].indexOf('inv'), pi = LL[1].indexOf('post');
  // the trail
  const TY = 880, PX = [200, 460, 720, 980, 1240], RX = 1580;
  const nums = [5, 4, 3, 2, 1];
  const focus = S.on('s2') && !S.on('35.76s');
  const dimO = (k: number) => (focus && k !== 0 ? 0.3 : 1);
  const postO = (k: number) => (focus && k > 1 ? 0.3 : 1);
  const lay = (k: number) => (S.on('35.76s', k * 7) ? S.lin('35.76s', 8, k * 7) : 0);
  const blazeLit = (k: number) => (k === 1 ? fi('29.04s', 8) : k === 0 ? fi('33.84s', 8) : 0) + (k >= 2 ? lay(k - 1) : 0);
  return (
    <>
      <H color={C.amber} at="0.00s">Proving shape B</H>
      <In at="2.72s" x={0} y={0} from="up">
        <KCard x={100} y={230} w={920} s={24} title="Lean · in the Aeneas library" code={LSD} lit={i => (i === cur ? 1 : 0)} />
      </In>
      <Mark g={g} l={0} a={8} b={26} c={C.gold} kind="box" o={fi('4.76s', 8)} />
      <Mark g={g} l={1} a={mi} b={mi + 7} c={C.amber} kind="box" o={fi('8.72s', 8)} />
      <Mark g={g} l={1} a={ii} b={ii + 3} c={C.gold} kind="box" o={fi('14.00s', 8)} />
      <Mark g={g} l={1} a={pi} b={pi + 4} c={C.green} kind="box" o={fi('17.36s', 8)} />
      {/* what you supply, what you prove */}
      <In at="s1" x={1080} y={240} w={760}>
        <div style={{...txt(32, 800, C.text)}}>you supply three things</div>
        <div style={{...txt(28, 600, C.amber), marginTop: 12, opacity: fi('8.72s', 10)}}>measure <span style={{color: C.dim, fontWeight: 500}}>· a number that goes down</span></div>
        <div style={{...txt(28, 600, C.gold), marginTop: 8, opacity: fi('14.00s', 10)}}>invariant <span style={{color: C.dim, fontWeight: 500}}>· holds at the start of each round</span></div>
        <div style={{...txt(28, 600, C.green), marginTop: 8, opacity: fi('17.36s', 10)}}>postcondition <span style={{color: C.dim, fontWeight: 500}}>· what you want at the end</span></div>
      </In>
      <In at="22.40s" x={1080} y={470} w={760}>
        <div style={{...txt(32, 800, C.text)}}>and prove one fact, about a single round</div>
      </In>
      <In at="39.60s" x={1080} y={560} w={760}>
        <div style={{...txt(28, 600, C.dim)}}><span style={{fontFamily: MONOF, color: C.slate}}>loop.spec</span> · any well-founded measure</div>
      </In>
      {/* the trail of waymarks */}
      {S.on('s1') ? (
        <div style={{position: 'absolute', inset: 0, opacity: fi('s1', 12)}}>
          <Svg>
            <path d={`M100,${TY + 40} L${RX - 20},${TY + 40}`} stroke={rgba(TAN, 0.5)} strokeWidth={5} />
            {PX.map((x, k) => {
              const nx = k < 4 ? PX[k + 1] : RX - 30;
              const checked = (k === 0 && S.on('28.16s')) || lay(k) > 0;
              return <line key={k} x1={x + 10} y1={TY + 40} x2={nx - 10} y2={TY + 40} stroke={checked ? C.gold : TAN} strokeWidth={checked ? 8 : 5} opacity={dimO(k)} />;
            })}
            {S.on('25.12s') ? <path d={`M${(PX[0] + PX[1]) / 2},${TY + 40} C${(PX[0] + PX[1]) / 2},${TY - 120} ${RX - 300},${TY - 170} ${RX - 10},${TY - 90}`} fill="none" stroke={C.green} strokeWidth={4} strokeDasharray="10 8" opacity={fi('25.12s', 10) * fo('33.84s', 10)} /> : null}
          </Svg>
          {PX.map((x, k) => (
            <div key={k} style={{position: 'absolute', left: x - 50, top: TY - 90, width: 100, height: 130, opacity: postO(k)}}>
              <div style={{position: 'absolute', left: 46, top: 40, width: 8, height: 90, background: TAN}} />
              <div style={{position: 'absolute', left: 0, top: 0, width: 100, height: 56, borderRadius: 8, background: '#2a2418', border: `2.5px solid ${TAN}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(30, 800, C.amber, true)}}>
                <span style={{opacity: fi('8.72s', 8, k * 3)}}>{nums[k]}</span>
              </div>
              <div style={{position: 'absolute', left: 58, top: 66, width: 22, height: 34, borderRadius: 3, background: mix('#6b5a28', C.gold, blazeLit(k)), boxShadow: blazeLit(k) > 0 ? `0 0 16px ${rgba(C.gold, 0.8 * blazeLit(k))}` : undefined, opacity: fi('14.00s', 8, k * 3)}} />
            </div>
          ))}
          <Register x={RX} y={TY - 120} w={240} h={150} o={fi('17.36s', 10)}>
            <div style={{position: 'absolute', left: 14, top: 18, ...txt(26, 700, C.green)}}>post</div>
            <div style={{position: 'absolute', left: 14, top: 58, width: 90, height: 2, background: rgba(C.green, 0.6)}} />
            <div style={{position: 'absolute', left: 134, top: 18, ...txt(22, 600, C.dim)}}>summit</div>
          </Register>
          <Illus x={RX} y={TY + 70} t="illustration" />
        </div>
      ) : null}
      <Lbl x={PX[0] - 40} y={TY - 140} s={26} c={C.amber} italic o={fi('12.16s', 10) * fo('s2', 8)}>the length minus i</Lbl>
      <Lbl x={(PX[0] + PX[1]) / 2 - 60} y={TY + 56} s={26} c={C.gold} w={700} italic o={fi('22.40s', 10) * fo('35.76s', 8)}>one round</Lbl>
      <Lbl x={PX[1] + 70} y={TY - 140} s={28} mono c={C.amber} w={800} o={fi('31.28s', 10) * fo('35.76s', 8)}>4 &lt; 5</Lbl>
      <Lbl x={RX - 330} y={TY - 220} s={26} mono c={C.green} w={700} o={fi('25.12s', 10) * fo('33.84s', 10)}>.done y =&gt; post y</Lbl>
      <Lbl x={PX[0] - 60} y={TY - 140} s={26} c={C.gold} italic w={700} o={fi('33.84s', 10)}>holds at the start</Lbl>
    </>
  );
};

// ================================================================ S8-4 The parent, in one step
const CSPEC = `theorem clear_spec (v : alloc.vec.Vec U32) :
  clear v ⦃ v' => v'.length = v.length ∧
    ∀ j, j < v.length → v'[j]! = 0#u32 ⦄ := by
  unfold clear
  step
  simp_all`;
export const F31: React.FC = () => {
  const {S, fi, fo} = useF();
  const g = cg(100, 230, 26);
  const L = CSPEC.split('\n');
  const z0 = L[2].indexOf("v'[j]!"), l0 = L[1].indexOf("v'.length");
  const proofO = (i: number) => (i < 3 ? 1 : fi(['23.68s', '24.80s', '25.60s'][i - 3], 8));
  const RX = 300, RY = 640, RY2 = 800, CW = 90, GAP = 10, ST = CW + GAP;
  const rowsO = fi('12.04s', 10) * fo('s2', 12);
  const before = S.on('17.76s') ? 1 - S.ease('17.76s', 16) : 1;
  const cover = S.on('20.56s') ? S.ease('20.56s', 20) : 0;
  const vp = V.map((_, i) => (cover > 0 ? '0' : null));
  const climb = fi('28.16s', 12);
  return (
    <>
      <H color={C.amber} at="0.00s">The parent, in one step</H>
      <In at="1.04s" x={0} y={0} from="up">
        <KCard x={100} y={230} w={840} s={26} title="Lean · a spec you write (for this video)" code={CSPEC} op={proofO}
          spans={[...(S.on('4.88s') ? [{l: 2, a: z0, b: z0 + 14, c: C.gold}] : []), ...(S.on('6.32s') ? [{l: 1, a: l0, b: l0 + 20, c: C.gold}] : [])]} />
      </In>
      <In at="7.92s" x={0} y={0} from="up">
        <KCard x={1000} y={230} w={640} s={26} title="Lean · generated by Aeneas" code={`def clear (v : alloc.vec.Vec U32) :\n    Result (alloc.vec.Vec U32) := do\n  clear_loop v 0#usize`} />
      </In>
      <Mark g={cg(1000, 230, 26)} l={2} a={15} b={22} c={C.amber} kind="box" o={fi('10.32s', 8)} />
      {/* S8-1's rows, the pin at stage 0 */}
      {rowsO > 0 ? (
        <div style={{opacity: rowsO}}>
          <StageRow x={RX} y={RY} vals={V} cw={CW} gap={GAP} label="v" s={34} />
          <StageRow x={RX} y={RY2} vals={vp} cw={CW} gap={GAP} label="v'" labelC={C.gold} s={34} cc={() => (cover > 0 ? C.green : C.dim)} />
          <Pin x={RX - GAP / 2} y={RY - 4} c={C.red} label="i = 0" />
          <Svg>
            {before > 0.02 ? <rect x={RX - 6 - 120 * before} y={RY - 10} width={120 * before} height={RY2 + 100 - RY} rx={10} fill={rgba(C.slate, 0.12)} stroke={rgba(C.slate, 0.5)} strokeWidth={2} strokeDasharray="6 6" /> : null}
            {cover > 0 ? <rect x={RX - 6} y={RY2 - 8} width={(8 * ST) * cover} height={110} rx={12} fill="none" stroke={C.green} strokeWidth={3} /> : null}
          </Svg>
          <Lbl x={RX + 8 * ST + 30} y={RY + 20} s={32} mono c={C.text} w={700} o={fi('14.64s', 10)}>0 ≤ v.length</Lbl>
          {S.on('14.64s') ? <Tick x={RX + 8 * ST + 300} y={RY + 40} o={fi('14.64s', 10, 6)} /> : null}
          <Lbl x={RX + 8 * ST + 30} y={RY2 + 20} s={28} c={C.dim} italic o={fi('17.76s', 10)}>nothing before i</Lbl>
          <Lbl x={RX + 8 * ST + 30} y={RY2 + 60} s={28} c={C.green} italic o={fi('20.56s', 10)}>from i on: the whole vector</Lbl>
        </div>
      ) : null}
      {/* three footprints */}
      {S.on('s2') ? (
        <>
          <Svg>
            {[0, 1, 2].map(k => <Foot key={k} x={200 + k * 170} y={760 - (k % 2) * 30} sc={1.4} c={C.teal} flip={k % 2 === 1} o={fi(['23.68s', '24.80s', '25.60s'][k], 8)} />)}
          </Svg>
          {['unfold clear', 'step', 'simp_all'].map((t, k) => <Lbl key={k} x={200 + k * 170} y={820} center width={200} s={26} mono c={C.teal} w={800} o={fi(['23.68s', '24.80s', '25.60s'][k], 8)}>{t}</Lbl>)}
          <Cairn x={420} y={990} baseAt="24.80s" s={24} stones={[{at: '24.80s', d: 6, t: 'clear_loop_spec', w: 320}]} />
          <Lbl x={110} y={590} s={30} c={C.text} w={700} o={fi('23.68s', 10)}>the parent: three steps</Lbl>
          {/* the loop's own proof, small and grey */}
          {climb > 0 ? (
            <div style={{position: 'absolute', inset: 0, opacity: climb * 0.75}}>
              <Svg>
                {[0, 1, 2, 3, 4, 5].map(k => <path key={k} d={`M1040,${700 + k * 48} C1180,${684 + k * 48} 1320,${716 + k * 48} 1460,${700 + k * 48}`} fill="none" stroke={CONT} strokeWidth={2.5} />)}
                <line x1={1500} y1={600} x2={1500} y2={660} stroke={STONE} strokeWidth={5} />
                <line x1={1500} y1={660} x2={1330} y2={930} stroke={STONE} strokeWidth={5} />
                <line x1={1500} y1={660} x2={1720} y2={860} stroke={STONE} strokeWidth={5} />
                {[0, 1, 2].map(k => <rect key={k} x={1560} y={760 - k * 30} width={140 - k * 16} height={24} rx={12} fill="#4b5166" stroke={STONE} strokeWidth={2} />)}
              </Svg>
              <Lbl x={1040} y={600} s={26} c={C.dim} w={700}>the loop's own proof</Lbl>
            </div>
          ) : null}
          <Lbl x={960} y={960} center width={1400} s={32} c={C.text} w={600} italic o={fi('31.20s', 12)} >three footprints against the long climb</Lbl>
        </>
      ) : null}
    </>
  );
};
