// Scenes for section 7: Specs for backward functions (S7-1 values cycling through one slot, S7-2 pause, S7-3 the cairn)
import React from 'react';
import {C, rgba, useS, In, H, Svg, Ring} from '../kit';
import {Illus} from '../fx';
import {P} from '../palette';
import {KCard, cg, Mark, Lbl, VChip, LeanLine, Cairn, Tick, txt, lerp, clamp01, mix, useF, MONOF, MAG, TAN, STONE} from '../motifs';

/** A row of list cells (local to this section). */
const Cells: React.FC<{x: number; y: number; vals: string[]; cw?: number; ch?: number; gap?: number; o?: number; cc?: (i: number) => string; hide?: number}> = ({x, y, vals, cw = 110, ch = 96, gap = 14, o = 1, cc, hide = -1}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
    {vals.map((v, i) => (
      <div key={i} style={{position: 'absolute', left: x + i * (cw + gap), top: y, width: cw, height: ch, boxSizing: 'border-box', borderRadius: 14, border: `2.5px solid ${rgba(cc ? cc(i) : C.slate, 0.85)}`, background: rgba(cc ? cc(i) : C.slate, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(44, 700, cc ? cc(i) : C.text, true)}}>
        {i === hide ? '' : v}
        <div style={{position: 'absolute', top: ch + 6, left: 0, width: cw, textAlign: 'center', ...txt(22, 600, C.dim, true)}}>{i}</div>
      </div>
    ))}
  </div>
);
const cellX = (x: number, i: number, cw = 110, gap = 14) => x + i * (cw + gap) + cw / 2;

// ================================================================ S7-1 A spec for a get and a put
const NTH = `@[step]
theorem list_nth_mut1_spec {T : Type} [Inhabited T] (l : CList T) (i : U32)
    (h : i.val < l.toList.length) :
    list_nth_mut1 l i ⦃ x back =>
      x = l.toList[i.val]! ∧
      ∀ x', (back x').toList = l.toList.set i.val x' ⦄`;
export const F25: React.FC = () => {
  const {S, fi, fo} = useF();
  const g = cg(100, 230, 26);
  const lit = (i: number) => (i === 2 ? fi('9.92s', 8) * fo('s2', 8) : i === 4 ? fi('15.04s', 8) * fo('s3', 8) : i === 5 ? fi('21.28s', 8) : 0);
  const litC = (i: number) => (i === 2 ? C.amber : i === 4 ? C.gold : MAG);
  const RX = 220, RY = 650;
  const lift = S.on('16.00s') ? S.ease('16.00s', 18) : 0;
  // cycling values into slot 2 of back x'
  const cyc = [['22.32s', 'w'], ['23.92s', 'k'], ['25.52s', 'm'], ['27.84s', "x'"]] as const;
  let cur = ''; cyc.forEach(([k, v]) => { if (S.on(k)) cur = v; });
  const curK = cyc.find(([k, v]) => v === cur)?.[0] ?? '22.32s';
  const pop = S.on(curK) ? S.sp(curK) : 0;
  const BY = 840;
  const li = NTH.split('\n')[3].indexOf('list_nth_mut1');
  return (
    <>
      <H color={MAG} at="0.00s">A spec for a get and a put</H>
      <In at="0.40s" x={0} y={0} from="up">
        <KCard x={100} y={230} w={1320} s={26} title="Lean · a spec you write" code={NTH} lit={lit} litC={litC} />
      </In>
      <Mark g={g} l={3} a={li} b={li + 13} c={C.gold} kind="box" o={fi('3.84s', 8)} />
      {/* the list, for example */}
      <Lbl x={RX - 120} y={RY + 26} s={34} mono c={C.text} w={800} o={fi('3.84s', 10)}>l</Lbl>
      <Cells x={RX} y={RY} vals={['p', 'q', 'r', 's']} o={fi('3.84s', 10)} hide={lift > 0.3 ? 2 : -1} cc={i => (i === 2 && S.on('11.60s') ? C.amber : C.slate)} />
      <Illus x={RX + 520} y={RY - 46} t="for example" at="3.84s" />
      <Lbl x={RX + 520} y={RY + 10} s={34} mono c={C.amber} w={800} o={fi('3.84s', 10)}>i = 2</Lbl>
      {S.on('11.60s') ? (
        <Svg><path d={`M${RX - 10},${RY + 140} L${RX - 10},${RY + 156} L${RX + 4 * 124 - 4},${RY + 156} L${RX + 4 * 124 - 4},${RY + 140}`} fill="none" stroke={C.amber} strokeWidth={3} opacity={fi('11.60s', 10) * fo('s3', 10)} /></Svg>
      ) : null}
      <Lbl x={RX + 248} y={RY + 162} center width={400} s={24} c={C.amber} italic o={fi('11.60s', 10) * fo('s3', 10)}>i is a valid index</Lbl>
      {lift > 0 ? <VChip x={lerp(cellX(RX, 2), 1000, lift)} y={lerp(RY + 48, RY + 48, lift) - Math.sin(Math.PI * lift) * 80} c={C.gold} s={40}>{lift > 0.6 ? 'x = r' : 'r'}</VChip> : null}
      <Lbl x={1100} y={RY + 26} s={30} c={C.gold} italic w={700} o={fi('16.00s', 10, 14)}>the get</Lbl>
      {/* the put: back x' */}
      {S.on('21.28s') ? (
        <>
          <Lbl x={RX - 200} y={BY + 26} s={30} mono c={MAG} w={800} o={fi('21.28s', 10)}>back x'</Lbl>
          <Cells x={RX} y={BY} vals={['p', 'q', cur || ' ', 's']} o={fi('21.28s', 10)} cc={i => (i === 2 ? MAG : C.slate)} />
          {cur ? <div style={{position: 'absolute', left: RX + 2 * 124, top: BY, width: 110, height: 96, borderRadius: 14, boxShadow: `0 0 ${28 * (1 - pop)}px ${MAG}`}} /> : null}
          {[0, 1, 3].map(i => <Tick key={i} x={cellX(RX, i) + 40} y={BY - 6} s={28} o={fi('22.32s', 10)} />)}
          <Lbl x={760} y={BY + 22} s={40} mono c={cur === "x'" ? C.gold : C.text} w={700} o={cur ? 1 : 0}>= [p, q, {cur}, s]</Lbl>
          <Lbl x={1260} y={BY + 30} s={28} c={MAG} italic w={700} o={fi('22.32s', 10)}>for any x'</Lbl>
        </>
      ) : null}
      <Lbl x={960} y={970} center width={1600} s={30} c={C.text} italic o={fi('30.24s', 12)}>the complete behaviour of a mutable borrow, in plain list terms</Lbl>
    </>
  );
};

// ================================================================ S7-2 Pause: what does back give?
export const F26: React.FC = () => {
  const {S, fi} = useF();
  const RX = 300, RY = 680;
  const drop = S.on('13.71s') ? S.ease('13.71s', 16) : 0;
  const push = S.on('16.59s') ? S.ease('16.59s', 20) : 0;
  const vals = ['a', drop >= 1 ? 'z' : 'b', 'c'];
  return (
    <>
      <H color={MAG} at="0.00s">Quick check</H>
      <In at="0.32s" x={100} y={250} w={1300} h={300} from="up">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 24, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.07), padding: '34px 44px'}}>
          <div style={{display: 'flex', gap: 60, alignItems: 'baseline'}}>
            <span style={txt(52, 700, C.gold, true)}>l = [a, b, c]</span>
            <span style={txt(52, 700, C.amber, true)}>i = 1</span>
          </div>
          <div style={{...txt(34, 600, C.dim), fontStyle: 'italic', marginTop: 16}}>you get x and back</div>
          <div style={{...txt(42, 700, C.text), marginTop: 26, opacity: fi('8.08s', 10)}}>What is <span style={{fontFamily: MONOF, color: MAG}}>back z</span>?</div>
        </div>
      </In>
      <Ring x={1760} y={190} />
      {S.on('13.07s') ? (
        <>
          <Cells x={RX} y={RY} vals={vals} o={fi('13.07s', 8)} cc={i => (i === 1 && drop >= 1 ? MAG : S.on('14.35s') ? C.gold : C.slate)} />
          {drop < 1 ? <VChip x={lerp(RX + 124 + 55, RX + 124 + 55, drop)} y={lerp(RY - 120, RY + 48, drop)} c={MAG} s={44}>z</VChip> : null}
          <Svg><line x1={RX + 124 + 55} y1={RY - 150} x2={RX + 124 + 55} y2={RY - 10} stroke={MAG} strokeWidth={4} strokeDasharray="10 8" opacity={0.7 * fi('13.71s', 6) * (1 - fi('16.59s', 10))} /></Svg>
          <Lbl x={760} y={RY + 20} s={48} mono c={C.gold} w={800} o={fi('14.35s', 10)}>[a, z, c]</Lbl>
          {/* b, pushed out */}
          {S.on('16.59s') ? <VChip x={lerp(RX + 124 + 55, RX + 124 + 55, push)} y={lerp(RY + 48, RY + 230, push)} c={C.slate} s={44}>{S.on('22.91s') ? 'x = b' : 'b'}</VChip> : null}
          <Tick x={RX + 55} y={RY - 26} o={fi('19.31s', 10)} />
          <Tick x={RX + 2 * 124 + 55} y={RY - 26} o={fi('19.31s', 10, 4)} />
          <Lbl x={RX + 124 + 140} y={RY + 210} s={28} c={C.dim} italic o={fi('16.59s', 10, 10) * (1 - fi('22.91s', 8))}>position one held b</Lbl>
          <Lbl x={RX + 124 + 160} y={RY + 210} s={28} c={C.gold} italic o={fi('22.91s', 10)}>by the first half of the spec</Lbl>
        </>
      ) : null}
    </>
  );
};

// ================================================================ S7-3 The proof pattern
export const F27: React.FC = () => {
  const {S, fi, fo} = useF();
  const BX = 160, BY = 430, s = 40, lh = 64;
  const lines = ['let a ← f x', 'let b ← g a', 'h b'];
  const CXc = 1240, GY = 900;
  const forked = S.on('40.92s');
  const shift = forked ? S.ease('40.92s', 20) : 0;
  const cx = lerp(CXc, 1080, shift);
  const stoneY = (i: number) => GY - 22 - (i + 1) * 66 + 2 + 31; // centre of stone i
  // a line flying to the cairn
  const fly = (i: number, k: string) => {
    if (!S.on(k)) return null;
    const p = S.ease(k, 14);
    if (p >= 1) return null;
    return <LeanLine x={lerp(BX, cx - 120, p)} y={lerp(BY, stoneY(i) - 26, p)} t={lines[i]} s={lerp(s, 28, p)} />;
  };
  const lineO = (i: number, k: string) => (S.on(k) ? 0 : 1);
  const unf = S.on('3.68s') ? S.ease('3.68s', 18) : 0;
  const goneE = ['13.60s', '18.00s', '32.48s'].reduce((a, k) => a + (S.on(k, 14) ? S.ease(k, 12, 14) : 0), 0);
  const steps = [['1.92s', 'unfold'], ['7.76s', 'step, one call at a time'], ['21.36s', 'side goals: scalar_tac, agrind'], ['32.48s', 'conclude: simp_all']];
  const flagTop = stoneY(2) - 31 - 6;
  const flagRest = S.on('34.00s') ? S.ease('34.00s', 20) : 0;
  const fx0 = 520, fy0 = 420;
  const flagX = lerp(fx0, cx, flagRest), flagY = lerp(fy0, flagTop, flagRest);
  const green = fi('37.84s', 10);
  const sideFlag = (k: string, out: string, dy: number, t: string, by: string) => {
    if (!S.on(k)) return null;
    const o = fi(k, 8) * (1 - (S.on(out) ? S.ease(out, 14) : 0));
    return (
      <div style={{position: 'absolute', left: cx + 170, top: stoneY(0) - 30 + dy, opacity: o, display: 'flex', alignItems: 'center', gap: 10}}>
        <svg width={40} height={44}><line x1={4} y1={2} x2={4} y2={42} stroke={TAN} strokeWidth={3} /><polygon points="6,4 36,13 6,22" fill={C.amber} /></svg>
        <span style={txt(26, 700, C.amber, true)}>{t}</span>
        <span style={{...txt(24, 800, C.teal, true), opacity: S.on(out) ? clamp01(S.lin(out, 8)) * 2 : 0}}>{by}</span>
      </div>
    );
  };
  return (
    <>
      <H color={C.gold} at="0.00s">The proof pattern</H>
      {/* the summit flag and the call */}
      {S.on('1.92s') ? (
        <div style={{position: 'absolute', left: flagX - 20, top: flagY - 120, opacity: fi('1.92s', 10)}}>
          <svg width={60} height={124} style={{position: 'absolute', left: 0, top: 0}}><line x1={20} y1={4} x2={20} y2={122} stroke={TAN} strokeWidth={4} /><polygon points="22,6 58,20 22,34" fill={mix(C.gold, C.green, green)} /></svg>
          <div style={{position: 'absolute', left: 64, top: 0, padding: '4px 14px', borderRadius: 10, border: `2.5px solid ${mix(C.gold, C.green, green)}`, background: rgba(mix(C.gold, C.green, green), 0.12), ...txt(30, 700, mix(C.gold, C.green, green), true), whiteSpace: 'pre'}}>{flagRest > 0.5 ? 'post r' : '⦃ r => post r ⦄'}</div>
        </div>
      ) : null}
      <Lbl x={BX} y={360} s={s} mono c={C.text} w={700} o={fi('1.92s', 10) * (1 - unf)}>my_fn x</Lbl>
      <Illus x={BX} y={270} t="for example" at="1.92s" />
      {unf > 0 && goneE < 2.98 ? (
        <div style={{position: 'absolute', left: BX - 24, top: BY - 20, width: 520, height: (3 - goneE) * lh + 40, transform: `scaleY(${unf})`, transformOrigin: 'top', borderRadius: 14, background: P.panel, border: `2px solid ${rgba(C.violet, 0.5)}`, borderLeft: `8px solid ${C.violet}`, opacity: goneE > 2 ? 3 - goneE : 1}} />
      ) : null}
      {unf > 0.6 ? lines.map((l, i) => {
        const k = ['13.60s', '18.00s', '32.48s'][i];
        const litL = i === 0 ? fi('9.76s', 8) : 0;
        const yy = BY + (i - goneE) * lh;
        return lineO(i, k) ? <div key={i}>{litL > 0 ? <div style={{position: 'absolute', left: BX - 16, top: yy - 4, width: 504, height: lh - 8, borderRadius: 8, background: rgba(C.gold, 0.12 * litL)}} /> : null}<LeanLine x={BX} y={yy} t={l} s={s} o={fi('3.68s', 10, 10)} /></div> : null;
      }) : null}
      {fly(0, '13.60s')}{fly(1, '18.00s')}{fly(2, '32.48s')}
      {/* the callee's spec flashing */}
      <Lbl x={BX + 420} y={BY + 2} s={30} mono c={C.gold} w={700} o={fi('12.64s', 6) * fo('13.60s', 8)}>f x ⦃ a =&gt; P a ⦄</Lbl>
      {/* the cairn */}
      <Cairn x={cx} y={GY} baseAt="7.76s" stones={[
        {at: '13.60s', d: 12, t: 'P a'},
        {at: '18.00s', d: 12, t: 'Q b'},
        {at: '32.48s', d: 12, t: 'R r'},
      ]} />
      {sideFlag('21.36s', '28.32s', -40, 'i.val < len', 'scalar_tac')}
      {sideFlag('25.36s', '29.52s', 10, 'x.val + y.val ≤ U32.max', 'agrind')}
      {S.on('21.36s') && !S.on('32.48s') ? <Illus x={cx + 200} y={stoneY(0) + 70} t="for example" /> : null}
      <Lbl x={cx} y={GY + 20} center width={300} s={26} c={C.teal} w={700} italic o={fi('7.76s', 10) * (1 - shift)}>each step lays a stone</Lbl>
      <Lbl x={flagX + 260} y={flagY - 110} s={30} mono c={C.green} w={800} o={green}>simp_all</Lbl>
      {/* induction: the fork and a second cairn */}
      {forked ? (
        <>
          <Svg>
            <path d={`M1340,1010 L1340,960 L1080,${GY + 6}`} fill="none" stroke={TAN} strokeWidth={5} opacity={fi('40.92s', 10)} />
            <path d={`M1340,960 L1600,${GY + 6}`} fill="none" stroke={TAN} strokeWidth={5} opacity={fi('40.92s', 10)} strokeDasharray="600" strokeDashoffset={600 * (1 - S.ease('40.92s', 16))} />
          </Svg>
          <Cairn x={1600} y={GY} baseAt="40.92s" s={24} stones={[
            {at: '43.52s', t: 'P′', w: 260}, {at: '43.52s', d: 6, t: 'Q′', w: 240}, {at: '43.52s', d: 12, t: 'R′', w: 220},
          ]} />
          <Lbl x={1600} y={GY - 300} center width={400} s={26} c={C.dim} italic o={fi('40.92s', 10, 10)}>one cairn per case</Lbl>
          <Illus x={1536} y={GY - 262} t="for example" at="40.92s" />
        </>
      ) : null}
      {/* the four steps */}
      {steps.map(([k, t], i) => (
        <In key={i} at={k} x={BX} y={700 + i * 64} w={700} from="left">
          <div style={{display: 'flex', gap: 16, alignItems: 'center'}}>
            <span style={{width: 40, height: 40, borderRadius: 99, background: C.teal, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', ...txt(24, 800, C.bg)}}>{i + 1}</span>
            <span style={txt(30, 600, C.text)}>{t}</span>
          </div>
        </In>
      ))}
    </>
  );
};
