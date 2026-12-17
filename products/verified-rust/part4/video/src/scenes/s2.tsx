// Scenes for section 2: Why a true fact fails
import React from 'react';
import {C, M, FONT, MONO, In, H, Svg, Arrow, rgba, useS} from '../kit';
import {Term, ErrBlock, Mark} from '../verus';
import {Illus} from '../fx';
import {Code, Mach, Lbl, Abs, lineTop, lerp, tx, mx, FibStrip, FIBS, fibX, blob, Strip, CAUSES, stripX, STRIP_Y, STRIP_W, STRIP_H} from '../motifs';

// ---------------------------------------------------------------- F04 First suspect: the statement
const IO = ['spec fn in_order(a: int, b: int, c: int) -> bool {', '    &&& a <= b', '    &&& b <= c', '}', '', 'proof fn test(x: int)', '    requires 0 <= x <= 10,', '{', '    assert(in_order(0, x, 5));', '}'];
export const F04: React.FC = () => {
  const S = useS();
  const SX = 560, SY = 884, CW = 90, GAP = 12, U = 18;
  const bx = (i: number) => fibX(SX, i, CW, GAP);
  const top = (i: number) => SY - 10 - Math.max(4, FIBS[i] * U);
  // the scriber's progress along the bar tops, in segments
  const seg = (k: number) => k === 0 ? S.ease('12.0s', 24) : k === 1 ? S.ease('14.9s', 14) : S.ease('15.6s', 12, (k - 2) * 8);
  const flat = S.on('14.9s');
  const split = S.ease('30.0s', 18);
  const chisel = S.lin('30.0s', 26);
  const gone = 's3';
  return (
    <>
      <H color={C.red}>First suspect: the statement</H>
      {/* the strict lemma */}
      <Code x={100} y={250} w={790} at="s1" out={gone} lines={[
        {t: 'proof fn lemma_fib_is_monotonic(i: nat, j: nat)', m: 'p'},
        {t: '    requires', m: 's'}, {t: '        i < j,', m: 's'},
        {t: '    ensures', m: 's'}, {t: '        fib(i) < fib(j),', m: 's', bg: M.bad, bgAt: '8.6s'},
        {t: '    decreases j - i,', m: 's'}, {t: '{ … }', m: 'p'},
      ]} />
      <ErrBlock x={950} y={250} w={870} s={24} at="8.6s" out={gone} msg="postcondition not satisfied" src="        fib(i) < fib(j)," caret={[8, 15]} label="failed this postcondition" results={[2, 1]} />
      {S.on('19.0s') && !S.on(gone, 8) ? <Mark x={950} y={480} s={50} kind="ok" at="19.0s" label="Verus is right: the claim is false" /> : null}
      {/* the strip, steel bars and the scriber */}
      {!S.on(gone, 8) ? (
        <div style={{opacity: 1 - S.lin(gone, 8)}}>
          <FibStrip x={SX} y={SY} cw={CW} gap={GAP} at="s2" col={i => (flat && (i === 1 || i === 2) ? M.bad : undefined)} />
          {S.on('s2') ? (
            <Svg>
              {FIBS.slice(0, 8).map((v, i) => {
                const p = S.ease('s2', 14, 6 + i * 2);
                const h = Math.max(4, v * U) * p;
                return <rect key={i} x={bx(i) - 28} y={SY - 10 - h} width={56} height={h} rx={3} fill="url(#steel)" stroke="#7d8696" strokeWidth={2} />;
              })}
              <defs><linearGradient id="steel" x1="0" x2="1"><stop offset="0" stopColor="#6c7484" /><stop offset="0.5" stopColor="#b9c0cc" /><stop offset="1" stopColor="#5d6573" /></linearGradient></defs>
              {Array.from({length: 7}, (_, k) => {
                const p = seg(k);
                if (p <= 0) return null;
                const x1 = bx(k), y1 = top(k), x2 = lerp(x1, bx(k + 1), p), y2 = lerp(y1, top(k + 1), p);
                const bad = k === 1;
                return (
                  <g key={k}>
                    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={bad ? M.bad : C.gold} strokeWidth={4} />
                    {p >= 1 ? <text x={(bx(k) + bx(k + 1)) / 2} y={Math.min(top(k), top(k + 1)) - 18} textAnchor="middle" fill={bad ? M.bad : C.gold} fontFamily={MONO} fontWeight={700} fontSize={30}>{bad ? '=' : '<'}</text> : null}
                    {p > 0 && p < 1 ? <polygon points={`${x2},${y2} ${x2 - 10},${y2 - 30} ${x2 + 10},${y2 - 30}`} fill={C.gold} /> : null}
                  </g>
                );
              })}
            </Svg>
          ) : null}
          <Illus x={SX + 860} y={SY + 14} t="steel bars: illustration" at="s2" />
          <Lbl x={1420} y={700} at="14.9s" s={28} c={M.bad} w={700}>fib(1) == fib(2)</Lbl>
        </div>
      ) : null}
      {/* expand-errors */}
      <Code x={100} y={250} w={830} at={S.at(gone, 8)} lines={IO.map((t, i) => ({t, m: (i < 4 ? 's' : i === 4 ? '' : 'p') as any, bg: i === 8 ? M.bad : undefined, bgAt: '25.3s'}))} />
      <Term x={960} y={250} w={860} s={24} at={S.at(gone, 12)} title="verus --expand-errors" rows={[
        {t: 'verus --expand-errors test.rs', cmd: true, at: S.at(gone, 14)},
        {t: 'error: assertion failed', c: M.bad, at: S.at(gone, 30)},
        {t: '    assert(in_order(0, x, 5));', at: S.at(gone, 30)},
        {t: '           ^^^^^^^^^^^^^^^^^', c: M.bad, at: S.at(gone, 30)},
        {t: 'note: diagnostics via expansion', at: S.at(gone, 30)},
        {t: '    &&& b <= c', at: S.at(gone, 30)},
        {t: '        ^^^^^^', c: M.bad, at: S.at(gone, 30)},
        {t: 'in_order(0, x, 5)', at: S.at(gone, 30)},
        {t: '|   0 <= x ✔', c: M.ok, at: '33.2s'},
        {t: '|   x <= 5 ✘', c: M.bad, at: '35.6s'},
      ]} />
      {/* the laminated board, chiselled into its two parts */}
      {S.on('25.3s') ? (
        <div style={{position: 'absolute', left: 960, top: 720, width: 620, height: 230, opacity: S.lin('25.3s', 10)}}>
          {[0, 1].map(k => {
            const dy = (k === 0 ? -1 : 1) * 34 * split;
            return (
              <div key={k} style={{position: 'absolute', left: 0, top: 58 + k * 56 + dy, width: 520, height: 56, boxSizing: 'border-box', background: k === 0 ? '#5a4a36' : '#4e4030', border: '2px solid #8a7356', borderRadius: k === 0 ? '10px 10px 0 0' : '0 0 10px 10px', display: 'flex', alignItems: 'center', paddingLeft: 24, ...mx(30, C.text, 700)}}>
                <span style={{opacity: split}}>{k === 0 ? '0 <= x' : 'x <= 5'}</span>
              </div>
            );
          })}
          <div style={{position: 'absolute', left: 0, top: 58 + 56 - 2, width: 520, height: 4, background: C.gold, opacity: 1 - split}} />
          <div style={{position: 'absolute', left: 0, width: 520, top: 92, textAlign: 'center', opacity: 1 - split, ...mx(32, C.text, 700)}}>in_order(0, x, 5)</div>
          {chisel > 0 && chisel < 1 ? <svg width={80} height={40} style={{position: 'absolute', left: -60 + 560 * chisel, top: 94}}><polygon points="0,6 60,6 80,20 60,34 0,34" fill="#b9c0cc" stroke="#6c7484" strokeWidth={2} /></svg> : null}
          {S.on('33.2s') ? <Mark x={540} y={58 - 34 + 0} s={50} kind="ok" at="33.2s" /> : null}
          {S.on('35.6s') ? <Mark x={540} y={58 + 56 + 34 + 4} s={50} kind="bad" at="35.6s" /> : null}
          <Illus x={0} y={0} t="laminated board: illustration" />
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- F05 The map of this video
const CX = 960, CY = 590, RX = 620, RY = 285;
const SLOT = (k: number) => { const a = (-90 + k * 45) * Math.PI / 180; return [CX + RX * Math.cos(a), CY + RY * Math.sin(a)]; };
const TW = 320, TH = 116;
const Icon: React.FC<{k: number}> = ({k}) => {
  const S = useS();
  const W = 110, Hh = 96;
  if (k === 0) { // wrong claim, struck
    const p = S.ease('s1', 12, 8);
    return <svg width={W} height={Hh}><text x={8} y={58} fill={C.text} fontFamily={MONO} fontSize={26} fontWeight={700}>a&lt;b</text><line x1={4} y1={50} x2={4 + 80 * p} y2={50} stroke={M.bad} strokeWidth={5} strokeLinecap="round" /></svg>;
  }
  if (k === 1) { // a forall whose trigger lights
    const on = S.lin('8.6s', 8);
    return <svg width={W} height={Hh}><text x={14} y={70} fill={C.gold} fontFamily={FONT} fontSize={64} fontWeight={800}>∀</text><rect x={66} y={52} width={30} height={22} rx={4} fill={on ? rgba(C.gold, on) : 'none'} stroke={C.gold} strokeWidth={3} />{on > 0 ? <circle cx={81} cy={63} r={22} fill={rgba(C.gold, 0.25 * on)} /> : null}</svg>;
  }
  if (k === 2) { // a definition with a blind shut over its body
    const p = S.ease('10.8s', 16, 6);
    return <svg width={W} height={Hh}><rect x={12} y={10} width={84} height={76} rx={6} fill="#2a2f39" stroke={C.violet} strokeWidth={3} /><rect x={20} y={20} width={56} height={6} fill={C.violet} />{[0, 1, 2].map(i => <rect key={i} x={24} y={38 + i * 14} width={60 - i * 10} height={5} fill={C.dim} />)}{Array.from({length: 4}, (_, i) => <rect key={i} x={16} y={32 + i * 12} width={76} height={11 * p} fill="#59606e" stroke="#3a404d" />)}</svg>;
  }
  if (k === 3) { // dominoes, the first tipping
    const p = S.ease('14.4s', 12);
    return <svg width={W} height={Hh}>{[0, 1, 2, 3].map(i => <rect key={i} x={14 + i * 24} y={24} width={12} height={56} rx={2} fill={C.text} transform={i === 0 ? `rotate(${30 * p} ${26} ${80})` : undefined} />)}</svg>;
  }
  if (k === 4) { // two sets, =?
    return <svg width={W} height={Hh}><path d={blob(30, 48, 24, 30, 1)} fill={rgba(C.violet, 0.2)} stroke={C.violet} strokeWidth={3} /><path d={blob(84, 48, 22, 30, 3)} fill={rgba(C.blue, 0.2)} stroke={C.blue} strokeWidth={3} /><text x={57} y={58} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={24}>=?</text></svg>;
  }
  if (k === 5) { // a tray with a closed lid
    const p = S.ease('s4', 14, 14);
    return <svg width={W} height={Hh} style={{overflow: 'visible'}}><rect x={4} y={28} width={102} height={62} rx={6} fill="#2a2f39" stroke={M.z} strokeWidth={3} /><text x={12} y={56} fill={C.text} fontFamily={MONO} fontSize={24} fontWeight={700}>x*y &amp;</text><text x={12} y={82} fill={C.text} fontFamily={MONO} fontSize={24} fontWeight={700}>pow</text><rect x={0} y={20} width={110} height={10} rx={4} fill={M.z} transform={`rotate(${-70 * (1 - p)} 0 25)`} /></svg>;
  }
  if (k === 6) { // a gauge whose needle drops
    const p = S.ease('25.6s', 14);
    const a = lerp(-30, -170, p) * Math.PI / 180;
    return <svg width={W} height={Hh}><path d="M14,76 A41,41 0 0 1 96,76" fill="none" stroke={M.z} strokeWidth={6} /><path d="M14,76 A41,41 0 0 1 22,52" fill="none" stroke={M.bad} strokeWidth={6} /><line x1={55} y1={76} x2={55 + Math.cos(a) * 36} y2={76 + Math.sin(a) * 36} stroke={C.amber} strokeWidth={5} strokeLinecap="round" /><circle cx={55} cy={76} r={6} fill={C.amber} /></svg>;
  }
  return null;
};
export const F05: React.FC = () => {
  const S = useS();
  const keys = ['s1', 's2', '10.8s', 's3', '16.8s', 's4', 's5'];
  const fold = S.ease('33.2s', 26);
  const done = fold >= 1;
  return (
    <>
      <H color={C.amber}>The usual causes</H>
      <div>
        <Lbl x={CX - 200} y={CY - 150} width={400} center at={0} s={32} c={C.text} w={700}>a true fact fails</Lbl>
        <Mach x={CX - 120} y={CY - 90} ledgeW={0} />
      </div>
      {CAUSES.map((c, k) => {
        if (!S.on(keys[k]) || done) return null;
        const [sx, sy] = SLOT(k);
        const p = S.sp(keys[k]);
        const l = lerp(sx - TW / 2, stripX(k), fold), t = lerp(sy - TH / 2, STRIP_Y, fold);
        const w = lerp(TW, STRIP_W, fold), h = lerp(TH, STRIP_H, fold);
        return (
          <div key={c} style={{position: 'absolute', left: l, top: t, width: w, height: h, boxSizing: 'border-box', borderRadius: lerp(18, 10, fold), background: rgba(C.panel2, 0.95), border: `2px solid ${lerp(1, 0, fold) > 0.5 ? rgba(C.gold, 0.6) : C.line}`, opacity: Math.min(1, p * 1.6), transform: `scale(${0.8 + 0.2 * p})`, overflow: 'hidden'}}>
            <div style={{position: 'absolute', left: 6, top: (TH - 96) / 2, opacity: 1 - fold * 2}}><Icon k={k} /></div>
            <div style={{position: 'absolute', left: lerp(124, 0, fold), right: 0, top: 0, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: fold > 0.5 ? 'center' : 'flex-start', ...tx(lerp(28, 24, fold), 700, fold > 0.5 ? '#7d8391' : C.text)}}>{c}</div>
          </div>
        );
      })}
      {S.on('s6') && !done ? (() => {
        const [sx, sy] = SLOT(7);
        return (
          <div style={{position: 'absolute', left: sx - TW / 2, top: sy - TH / 2, width: TW, height: TH, boxSizing: 'border-box', borderRadius: 18, border: `3px dashed ${rgba(C.amber, 0.7)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: S.lin('s6', 12) * (1 - fold), ...tx(56, 800, C.amber)}}>?</div>
        );
      })() : null}
      <Lbl x={CX} y={CY + 102} width={540} center at="28.0s" s={26} c={C.amber} w={700}>Z3 is good, not complete</Lbl>
      <Lbl x={CX} y={CY + 140} width={540} center at="31.0s" s={26} c={C.text} w={600}>usually: one fact you can hand it</Lbl>
      {done ? <Strip /> : null}
    </>
  );
};
