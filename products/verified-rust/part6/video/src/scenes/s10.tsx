// Scenes for section 10: Calling a logically atomic function
import React from 'react';
import {C, M, H, Svg, rgba, useS} from '../kit';
import {CodeCard, Mark} from '../verus';
import {Illus} from '../fx';
import {Tx, KeyCard, MiniKey, Envelope, Coin, Strongbox, Msg, ExpTag, Roll, mono, txt, lerp, along, clamp01, TEAL, GOLD} from '../motifs';

const ln = (t: string, m: '' | 'e' | 's' | 'p' = 'e', extra: any = {}) => ({t, m, ...extra});

// ---------------------------------------------------------------- F29 Owning the key outright
const RESET_CLIENT = [
  ln('let (var, Tracked(mut perm)) = PAtomicU64::new(3);'),
  ln('reset(&var) atomically |update| {'),
  ln('    perm = Commit::get(update(perm));', 'p'),
  ln('};'),
  ln('assert(perm.is_for(var));', 'p'),
  ln('assert(perm.points_to(0));', 'p'),
];
const INC_CLIENT = (loop: boolean) => [
  ln('let (var, Tracked(mut perm)) = PAtomicU64::new(3);'),
  ln(loop ? 'let prev = increment(&var) atomically loop |update|' : 'let prev = increment(&var) atomically |update|'),
  ...(loop ? [ln('    invariant', 's'), ln('        perm.is_for(var),', 's'), ln('        perm.points_to(3),', 's')] : []),
  ln('{'),
  ln('    match update(perm) {', 'p'),
  ln('        Err((p, _)) => perm = p,', 'p'),
  ln(loop ? '        Ok(p) => { perm = p; break }' : '        Ok(p) => perm = p,', 'p'),
  ln('    }'),
  ln('};'),
  ln('assert(prev == 3);', 'p'),
  ln('assert(perm.is_for(var));', 'p'),
  ln('assert(perm.points_to(4));', 'p'),
];
/** A block outline that lifts off the code and folds along two creases into an envelope (CSS 3D, once). */
const FoldBlock: React.FC<{x: number; y: number; w: number; h: number; fold: number; o?: number}> = ({x, y, w, h, fold, o = 1}) => {
  const third = h / 3;
  const panel = (k: number): React.CSSProperties => ({position: 'absolute', left: 0, width: w, height: third, boxSizing: 'border-box', border: `3px solid ${TEAL}`, background: rgba(TEAL, 0.16 + 0.1 * k)});
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, perspective: 900, opacity: o}}>
      <div style={{...panel(0), top: 0, transformOrigin: '50% 100%', transform: `rotateX(${-178 * fold}deg)`, zIndex: 2}} />
      <div style={{...panel(1), top: third}} />
      <div style={{...panel(0), top: 2 * third, transformOrigin: '50% 0%', transform: `rotateX(${178 * fold}deg)`, zIndex: 2}} />
    </div>
  );
};
/** Animation S10-1: the caller's key in an open hand; the atomically block lifts off and folds into an envelope with
    an update(perm) slot; the key goes in and comes back holding 0; then the increment client's return loop, the
    checkpoint flag, the break, and the loop erased. */
export const F29: React.FC = () => {
  const S = useS();
  const s2 = S.on('s2');
  const s3 = S.on('s3');
  const EX = 1360, EY = 470; // envelope (folded) top-left
  const lift = S.ease('8.9s', 18);
  const fold = S.ease('11.4s', 30);
  const folded = fold >= 1;
  // block outline: from code lines 2..4 to the envelope spot
  const bx = lerp(100, EX - 60, lift), by = lerp(258 + 32 * 1, EY - 40, lift), bw = lerp(820, 330, lift), bh = lerp(110, 200, lift);
  const HX = 1420, HY = 800; // key card home
  // s1 key: in at 17.0, out at 18.2
  const kin = S.ease('17.0s', 16), kout = S.ease('18.2s', 20);
  let kx = HX, ky = HY, ksc = 1, ko = 1;
  if (!s2) {
    if (S.on('18.2s')) { kx = lerp(EX + 260, HX, kout); ky = lerp(EY + 40, HY, kout); ksc = lerp(0.4, 1, kout); }
    else if (S.on('17.0s')) { kx = lerp(HX, EX + 40, kin); ky = lerp(HY, EY + 40, kin); ksc = lerp(1, 0.4, kin); ko = 1 - clamp01((kin - 0.8) * 5); }
  }
  // s2 loop round the envelope
  const LCX = EX + 105, LCY = EY + 60, RX = 280, RY = 190;
  const loopDraw = S.ease('24.0s', 20);
  const lapA = S.on('25.1s') && !S.on('28.0s') ? S.ease('25.1s', 80) : -1;
  const lapB = S.on('29.8s') && !S.on('31.6s') ? S.ease('29.8s', 48) : -1;
  const lap = lapA >= 0 ? lapA : lapB;
  const gone = s3 ? S.ease('s3', 16) : 0;
  const brk = S.on('32.7s') && !s3;
  const ell = (a: number): [number, number] => [LCX + RX * Math.cos(a), LCY + RY * Math.sin(a)];
  const envO = s2 ? 1 : folded ? 1 : 0;
  return (
    <>
      <ExpTag />
      <H color={GOLD}>Owning the key outright</H>
      {!s2 ? (
        <CodeCard x={100} y={250} w={900} s={22} gut lines={RESET_CLIENT} hl={[{at: '8.9s', a: 2, b: 4, c: TEAL, until: '17.0s'}, {at: '17.0s', a: 3, b: 3, c: GOLD, until: '20.0s'}]} />
      ) : (
        <CodeCard x={100} y={250} w={900} s={22} gut lines={INC_CLIENT(!s3)} hl={[{at: '28.3s', a: 3, b: 5, c: TEAL, until: '32.7s'}, {at: '32.7s', a: 9, b: 9, c: GOLD, until: 's3'}]}
          marks={[{at: '37.0s', line: 9, a: 0, b: 18, c: M.bad, wave: true}]} />
      )}
      {!s2 ? <Mark x={1030} y={250 + 22 * 0.5 + 32 * 5 + 16} kind="ok" at="20.0s" s={40} /> : null}
      {/* the key card in an open hand */}
      <Tx x={HX} y={HY + 130} s={24} w={600} c={C.dim} o={S.lin('3.4s', 10)}>the caller's own key, no case</Tx>
      {S.on('3.4s') ? (
        <KeyCard x={kx} y={ky} w={330} o={ko * S.lin('3.4s', 10)} sc={ksc}
          holds={s2 ? <Roll a="value 3" b="value 4" p={S.ease('31.4s', 14)} /> : <Roll a="value 3" b="value 0" p={S.ease('20.0s', 14)} />} />
      ) : null}
      {/* the block lifting and folding */}
      {S.on('8.9s') && !folded && !s2 ? <FoldBlock x={bx} y={by} w={bw} h={bh} fold={fold} /> : null}
      {S.on('8.9s') && !folded && !s2 ? <Tx x={bx + 14} y={by + bh / 2 - 16} s={24} mn w={700} c={TEAL} o={1 - fold}>atomically |update| {'{ … }'}</Tx> : null}
      {envO ? <Envelope x={EX} y={EY} s={1} label="" o={1} /> : null}
      {(S.on('13.3s') || s2) ? (
        <div style={{position: 'absolute', left: EX - 10, top: EY + 150, padding: '2px 10px', borderRadius: 8, background: '#0b0c10', border: `3px solid ${GOLD}`, ...mono(24, GOLD, 700), opacity: s2 ? 1 : S.lin('13.3s', 10)}}>update(perm)</div>
      ) : null}
      {S.on('18.2s') && !s2 ? <Tx x={EX + 250} y={EY - 40} s={24} mn w={700} c={GOLD} o={S.lin('18.2s', 8)}>Commit::get</Tx> : null}
      {/* the return loop */}
      {s2 ? (
        <Svg>
          <ellipse cx={LCX} cy={LCY} rx={RX} ry={RY} fill="none" stroke={C.slate} strokeWidth={5} pathLength={1} strokeDasharray={brk ? '0.9 0.1' : `${loopDraw} 1`} strokeDashoffset={brk ? -0.2 : 0} opacity={1 - gone} />
        </Svg>
      ) : null}
      {s2 && lap >= 0 ? (() => { const p = ell(Math.PI / 2 + lap * Math.PI * 2); return <MiniKey x={p[0] - 80} y={p[1] - 18} t={lapB >= 0 && lap > 0.9 ? 'perm · 4' : 'perm · 3'} />; })() : null}
      {S.on('28.3s') && !s3 ? (
        <div style={{position: 'absolute', left: LCX - 4, top: LCY - RY - 70, opacity: S.lin('28.3s', 10)}}>
          <svg width={30} height={70}><line x1={4} y1={0} x2={4} y2={70} stroke={C.text} strokeWidth={4} /><polygon points="6,2 28,12 6,22" fill={TEAL} /></svg>
          <div style={{position: 'absolute', left: 34, top: -6, ...mono(24, TEAL, 700)}}>perm.points_to(3)</div>
        </div>
      ) : null}
      {brk ? <Tx x={LCX + RX - 20} y={LCY + 110} s={26} mn w={700} c={GOLD}>break</Tx> : null}
      <Msg x={100} y={840} at="37.0s" w={1000} s={22} t="cannot show atomic update was committed" />
      {S.on('38.3s') ? (() => {
        const full = '= help: if the atomic update has an abort case, please use `atomically loop` instead';
        const n = Math.round(full.length * S.lin('38.3s', 40));
        return <div style={{position: 'absolute', left: 100, top: 910, ...mono(22, C.dim, 600)}}>{full.slice(0, n)}</div>;
      })() : null}
      <Illus x={1720} y={975} at="3.4s" />
      {S.on('37.0s') ? <Tx x={380} y={512} s={24} w={700} c={M.bad}>assertion failed</Tx> : null}
    </>
  );
};

// ---------------------------------------------------------------- F30 The key in a shared case
const SHARED_CLIENT = [
  ln('let (var, Tracked(perm)) = PAtomicU64::new(6);'),
  ln('let tracked inv = AtomicInvariant::<int, PermissionU64, UserInv>::new(', 'p'),
  ln('    perm.id(), perm, 235', 'p'),
  ln(');', 'p'),
  ln('let tracked mut credit = vstd::invariant::create_open_invariant_credit();', 'p'),
  ln('increment(&var) atomically loop |update| {'),
  ln('    let tracked mut spare = None;', 'p'),
  ln('    open_atomic_invariant!(credit => &inv => perm => {', 'p'),
  ln('        let tracked res = update(perm);', 'p'),
  ln('        match res {', 'p'),
  ln('            Ok(p) => perm = p,', 'p'),
  ln('            Err((p, c)) => { perm = p; spare = Some(c); }', 'p'),
  ln('        }', 'p'),
  ln('    });', 'p'),
  ln('    match spare {', 'p'),
  ln('        None => break,', 'p'),
  ln('        Some(c) => credit = c,', 'p'),
  ln('    }'),
  ln('};'),
];
/** A revolving door with one compartment (CSS 3D, once): two leaves crossing at the axis. */
const RevolvingDoor: React.FC<{cx: number; cy: number; turn: number; o?: number; label?: React.ReactNode}> = ({cx, cy, turn, o = 1, label}) => {
  const W = 240, Hh = 220;
  const leaf = (deg: number, k: number) => (
    <div key={k} style={{position: 'absolute', left: -W / 2, top: -Hh / 2, width: W, height: Hh, boxSizing: 'border-box', border: `4px solid ${GOLD}`, background: rgba(GOLD, 0.12), transform: `rotateY(${deg}deg)`, backfaceVisibility: 'visible', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      {k === 0 && label ? <div style={{...mono(24, C.text, 700), padding: '2px 8px', background: '#0b0c10', borderRadius: 6}}>{label}</div> : null}
    </div>
  );
  return (
    <div style={{position: 'absolute', left: cx, top: cy, width: 0, height: 0, perspective: 1000, opacity: o}}>
      <div style={{position: 'absolute', left: 0, top: 0, transformStyle: 'preserve-3d', transform: 'rotateX(-8deg)'}}>
        {leaf(turn * 360, 0)}
        {leaf(turn * 360 + 90, 1)}
      </div>
      <div style={{position: 'absolute', left: -150, top: Hh / 2 + 6, width: 300, height: 8, borderRadius: 4, background: C.slate}} />
    </div>
  );
};
/** Animation S10-2: the gold strongbox holds the counter's key, its rule on the plate; its door becomes a revolving
    door that turns once around update(perm); a coin drops into the spare pocket on abort; the long key bar returns,
    is cut into four ticks, and they go through one per turn. */
export const F30: React.FC = () => {
  const S = useS();
  const DX = 1500, DY = 440;
  const door = S.on('11.4s');
  const t1 = S.ease('13.8s', 60);
  const t2 = S.on('29.7s') ? S.ease('29.7s', Math.round(3.6 * 30)) * 4 : 0;
  const turn = t1 + t2;
  const coinDrop = S.on('17.4s') ? S.ease('17.4s', 18) : 0;
  const coinCarry = S.on('20.3s') ? S.ease('20.3s', 20) : 0;
  const PX = 1360, PY = 760;
  const cut = S.on('29.7s');
  return (
    <>
      <ExpTag />
      <H color={GOLD}>The key in a shared case</H>
      <CodeCard x={100} y={250} w={1080} s={22} gut lines={SHARED_CLIENT} hl={[{at: '3.7s', a: 2, b: 4, c: GOLD, until: 's1'}, {at: '11.4s', a: 8, b: 9, c: GOLD, until: '17.4s'}, {at: '17.4s', a: 12, b: 12, c: C.slate, until: '21.5s'}, {at: '21.5s', a: 16, b: 16, c: GOLD, until: 's2'}]} />
      {!door ? (
        <div style={{opacity: S.lin('3.7s', 10)}}>
          <Strongbox x={DX - 150} y={DY - 100} w={300} h={210} edge={GOLD} open={S.ease('5.0s', 16)} rule={S.on('7.8s') ? 'perm.id() == id' : undefined} ruleS={24}>
            <MiniKey x={40} y={60} t="perm" />
          </Strongbox>
        </div>
      ) : (
        <RevolvingDoor cx={DX} cy={DY} turn={turn} label={S.on('13.8s') && !cut ? 'update(perm)' : undefined} o={S.lin('11.4s', 10)} />
      )}
      {door ? <Tx x={DX - 120} y={DY - 190} s={24} mn w={700} c={GOLD}>perm.id() == id</Tx> : null}
      {/* the linearization point */}
      {S.on('16.2s') && !S.on('17.4s') ? <div style={{position: 'absolute', left: DX - 3, top: DY - 140, width: 6, height: 280, background: GOLD, boxShadow: `0 0 18px ${GOLD}`, opacity: S.lin('16.2s', 6)}} /> : null}
      {/* the caller's pocket */}
      {S.on('17.4s') && !S.on('s2') ? (
        <>
          <div style={{position: 'absolute', left: PX, top: PY, width: 160, height: 90, borderRadius: '0 0 40px 40px', border: `3px solid ${C.slate}`, borderTop: 'none'}} />
          <Tx x={PX + 180} y={PY + 20} s={24} mn w={700} c={C.text}>{S.on('21.5s') ? 'spare: None' : 'spare'}</Tx>
          {!S.on('21.5s') ? <Coin x={lerp(DX, PX + 80, coinDrop) + (coinCarry ? lerp(0, DX - PX - 80, coinCarry) : 0)} y={lerp(DY + 60, PY + 50, coinDrop) - (coinCarry ? lerp(0, PY + 50 - DY - 60, coinCarry) : 0)} r={24} o={coinCarry > 0.95 ? 0 : 1} /> : null}
          {S.on('20.3s') && !S.on('21.5s') ? <Tx x={PX} y={PY - 50} s={24} w={600} c={C.dim}>for the next lap</Tx> : null}
          {S.on('23.8s') ? <Tx x={DX + 140} y={DY - 20} s={26} mn w={700} c={GOLD}>break →</Tx> : null}
        </>
      ) : null}
      <Mark x={1760} y={DY - 140} kind="ok" at="s2" s={48} />
      {/* callback: the long key bar, jammed; then cut into four ticks */}
      {S.on('26.1s') ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('26.1s', 10)}}>
          {!cut ? (
            <>
              <div style={{position: 'absolute', left: 1240, top: 760, width: 330, height: 40, borderRadius: 8, background: rgba(TEAL, 0.3), border: `3px solid ${TEAL}`}} />
              <div style={{position: 'absolute', left: 1580, top: 740, width: 14, height: 80, background: GOLD}} />
              <Tx x={1240} y={820} s={24} mn w={700} c={M.bad}>non-atomic here</Tx>
            </>
          ) : (
            [0, 1, 2, 3].map(i => {
              const p = clamp01(t2 - i);
              const x = lerp(1240 + i * 90, DX - 30, p);
              const y = lerp(760, DY - 20, p);
              return <div key={i} style={{position: 'absolute', left: x, top: y, width: 60, height: 40, borderRadius: 8, background: rgba(i === 3 ? GOLD : TEAL, 0.3), border: `3px solid ${i === 3 ? GOLD : TEAL}`, opacity: p >= 1 ? 0 : 1}} />;
            })
          )}
        </div>
      ) : null}
      {S.on('33.3s') ? <Tx x={1240} y={880} s={26} mn w={700} c={GOLD}>commit: value 6 ⇒ 7</Tx> : null}
      <Illus x={1640} y={960} at="3.7s" />
    </>
  );
};

// ---------------------------------------------------------------- F31 Paying to open
/** Animation S10-3: the strongbox grows a coin slot; one coin minted before the call and spent once; a coin press in
    the loop, struck out; a coin coming back on each abort and going round; dropped, the next lap's hand is empty. */
export const F31: React.FC = () => {
  const S = useS();
  const BX = 1460, BY = 300;
  const slotX = BX + 150, slotY = BY + 20;
  const mint = S.ease('11.0s', 20), spend = S.ease('13.2s', 18);
  const s2 = S.on('s2'), s3 = S.on('s3'), s4 = S.on('s4');
  const LCX = 1460, LCY = 760, RX = 300, RY = 140;
  // a coin round the loop (s3): from the Err branch back to the slot
  const ell = (a: number): [number, number] => [LCX + RX * Math.cos(a), LCY + RY * Math.sin(a)];
  const round = s3 && !s4 ? S.lin('25.4s', Math.round((30.6 - 25.4) * 30)) : 0;
  const offEdge = s4 ? S.ease('s4', 30) : 0;
  return (
    <>
      <ExpTag />
      <H color={GOLD}>Paying to open</H>
      <div style={{opacity: S.lin('6.7s', 10)}}>
        <Strongbox x={BX} y={BY} w={300} h={200} edge={GOLD} slot={S.ease('6.7s', 12)} open={s2 ? 0 : S.ease('13.4s', 14)} />
      </div>
      {S.on('8.6s') && !S.on('11.0s') ? <Coin x={BX - 60} y={BY + 80} r={26} o={S.lin('8.6s', 8)} /> : null}
      {/* s1: reset buys one coin and spends it once */}
      {S.on('s1') && !s2 ? (
        <>
          <CodeCard x={100} y={260} w={1180} s={22} gut at="s1" lines={[
            ln('let tracked mut credit = vstd::invariant::create_open_invariant_credit();', 'p'),
            ln('reset(&var) atomically |update| { … };'),
          ]} hl={[{at: '11.0s', a: 1, b: 1, c: GOLD, until: '13.2s'}, {at: '13.2s', a: 2, b: 2, c: GOLD}]} />
          {(() => { const p = along([[1310, 285], [slotX - 60, BY - 60], [slotX, slotY]], spend ? 0.4 + 0.6 * spend : 0.4 * mint); return <Coin x={p[0]} y={p[1]} r={24} o={spend > 0.95 ? 0 : mint} />; })()}
          {S.on('13.7s') ? <Tx x={BX} y={BY + 230} s={24} w={600} c={C.dim}>opened once</Tx> : null}
        </>
      ) : null}
      {/* the loop track (s2 on) */}
      {s2 ? (
        <Svg>
          <ellipse cx={LCX} cy={LCY} rx={RX} ry={RY} fill="none" stroke={C.slate} strokeWidth={6} opacity={S.lin('s2', 10)} />
        </Svg>
      ) : null}
      {s2 && !s3 ? (
        <>
          <CodeCard x={100} y={260} w={1240} s={22} gut lines={[
            ln('increment(&var) atomically loop |update| {'),
            ln('    let tracked mut credit = vstd::invariant::create_open_invariant_credit();', 'p'),
            ln('    …'),
            ln('};'),
          ]} marks={[{at: '19.4s', line: 1, a: 28, b: 32, c: M.bad}]} />
          {S.on('17.6s') ? (
            <div style={{position: 'absolute', left: LCX - 70, top: LCY - 50, width: 140, height: 100, opacity: S.lin('17.6s', 10)}}>
              <div style={{position: 'absolute', left: 30, top: 0, width: 80, height: 30, background: C.slate, borderRadius: 4}} />
              <div style={{position: 'absolute', left: 60, top: 30, width: 20, height: 30, background: C.slate}} />
              <div style={{position: 'absolute', left: 0, top: 62, width: 140, height: 26, background: '#5c6372', borderRadius: 4}} />
              <div style={{position: 'absolute', left: 50, top: 40}}><Coin x={20} y={14} r={14} /></div>
              {S.on('19.4s') ? <svg width={160} height={110} style={{position: 'absolute', left: -10, top: -5}}><line x1={0} y1={105} x2={160} y2={0} stroke={M.bad} strokeWidth={6} /><line x1={0} y1={0} x2={160} y2={105} stroke={M.bad} strokeWidth={6} /></svg> : null}
            </div>
          ) : null}
          {S.on('17.6s') ? <Tx x={LCX - 90} y={LCY + 60} s={24} w={600} c={C.dim}>coin press</Tx> : null}
          <Msg x={100} y={460} at="19.4s" w={1240} s={22} t="creating an invariant credit in potentially-unbounded ghost code" sub={['in this `atomically` block with a loop']} />
        </>
      ) : null}
      {/* s3/s4: the refund going round */}
      {s3 ? (
        <>
          <CodeCard x={100} y={260} w={1040} s={22} gut lines={[
            ln('        Err((p, c)) => { perm = p; spare = Some(c); }', 'p'),
            ln('    …'),
            ln('        Some(c) => credit = c,', 'p'),
          ]} hl={[{at: '27.1s', a: 1, b: 1, c: C.slate, until: '29.8s'}, {at: '29.8s', a: 3, b: 3, c: GOLD, until: 's4'}]} />
          <Tx x={LCX + RX + 16} y={LCY - 16} s={24} mn w={700} c={C.slate}>Err</Tx>
          {!s4 && S.on('25.4s') ? (() => { const p = round < 0.85 ? ell(round / 0.85 * Math.PI * 1.5) : along([ell(Math.PI * 1.5), [slotX, slotY]], (round - 0.85) / 0.15); return <Coin x={p[0]} y={p[1]} r={24} />; })() : null}
          {S.on('29.8s') && !s4 ? <Tx x={LCX - 120} y={LCY - 16} s={24} w={600} c={GOLD}>funds the next lap</Tx> : null}
          {s4 ? <Coin x={lerp(LCX + RX, LCX + RX + 140, offEdge)} y={lerp(LCY, LCY + 200, offEdge * offEdge)} r={24} o={1 - clamp01((offEdge - 0.7) / 0.3)} /> : null}
          {S.on('33.3s') ? <Tx x={LCX - 140} y={LCY - 16} s={24} w={600} c={M.bad}>next lap: nothing to pay</Tx> : null}
          {S.on('39.8s') ? <Tx x={LCX + RX - 40} y={LCY + RY + 20} s={26} w={700} c={GOLD} o={S.lin('39.8s', 10)}>refund</Tx> : null}
        </>
      ) : null}
      <Msg x={100} y={460} at="34.6s" w={1100} s={22} kind="error[E0382]" t="use of moved value: `credit`" sub={['value moved here, in previous iteration of loop']} />
      <Illus x={100} y={975} at="6.7s" />
    </>
  );
};
