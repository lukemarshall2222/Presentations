// Scenes for section 5: Loop invariants
import React from 'react';
import {C, M, FONT, MONO, In, H, Svg, Arrow, Ring, rgba, useS} from '../kit';
import {ErrBlock, Mark, Results} from '../verus';
import {Illus} from '../fx';
import {Code, L2, Lbl, lineTop, lerp, tx, mx, Strip, FibStrip, FIBS, fibX, Tok} from '../motifs';

const STRIP = ['induction'];
const FIB = ['spec fn fib(n: nat) -> nat', '    decreases n,', '{', '    if n == 0 { 0 } else if n == 1 { 1 }', '    else { fib((n - 2) as nat) + fib((n - 1) as nat) }', '}'];
const IMPL = ['fn fib_impl(n: u64) -> (result: u64)', '    requires fib(n as nat) <= u64::MAX,', '    ensures result == fib(n as nat),', '{', '    if n == 0 { return 0; }', '    let mut prev: u64 = 0;', '    let mut cur: u64 = 1;', '    let mut i: u64 = 1;', '    while i < n', '        decreases n - i,', '    {', '        i = i + 1;', '        let new_cur = cur + prev;', '        prev = cur;', '        cur = new_cur;', '    }', '    cur', '}'];
const IMODE = 'esseeeeeesseeeeeee';

// ---------------------------------------------------------------- F12 A loop with no invariant
export const F12: React.FC = () => {
  const S = useS();
  const SX = 1124, SY = 510, CW = 76, GAP = 8;
  const cellAt = (i: number) => (i === 0 ? '3.9s' : i === 1 ? '4.6s' : S.at('6.6s', (i - 2) * 6));
  const walk = Math.min(5, Math.floor(S.lin('11.5s', 40) * 6));
  const Y = 240, s = 24, lh = s * 1.45;
  const cover = S.ease('25.3s', 10);
  const bolt = (k: number) => S.on('25.3s', 10 + k * 6);
  const spill = S.on('21.8s');
  return (
    <>
      <Strip lit={STRIP} />
      <H color={C.blue}>A loop with no invariant</H>
      <Code x={1030} y={240} w={790} s={24} lines={FIB.map(t => ({t, m: 's' as const}))} />
      <FibStrip x={SX} y={SY} cw={CW} gap={GAP} ch={60} s={28} at="3.9s" cellAt={cellAt} col={i => (spill && i === 7 ? M.bad : undefined)} />
      {S.on('6.6s') ? (
        <Svg>
          {[2, 3, 4, 5, 6, 7].map(i => {
            const k = S.at('6.6s', (i - 2) * 6);
            return (
              <g key={i}>
                <Arrow x1={fibX(SX, i - 2, CW, GAP)} y1={SY - 4} x2={fibX(SX, i, CW, GAP) - 8} y2={SY - 4} bend={-30} at={k - 6} color={C.violet} w={2.5} dur={8} />
                <Arrow x1={fibX(SX, i - 1, CW, GAP)} y1={SY - 4} x2={fibX(SX, i, CW, GAP) - 4} y2={SY - 4} bend={-18} at={k - 6} color={C.violet} w={2.5} dur={8} />
              </g>
            );
          })}
        </Svg>
      ) : null}
      {spill ? <div style={{position: 'absolute', right: 1920 - (fibX(SX, 7, CW, GAP) + 40), top: SY + 70, ...mx(26, M.bad, 700), opacity: S.lin('21.8s', 8)}}>19740274219868223167 &gt; u64::MAX</div> : null}
      {S.on('11.5s') && !spill ? (
        <>
          {[['prev', walk, C.blue], ['cur', walk + 1, C.teal]].map(([t, i, c]: any) => (
            <div key={t} style={{position: 'absolute', left: fibX(SX, i, CW, GAP) - 40, top: SY + 66, width: 80, textAlign: 'center', ...mx(24, c, 700)}}>▲<br />{t}</div>
          ))}
        </>
      ) : null}
      <Code x={100} y={Y} w={880} s={s} at="s1" lines={IMPL.map((t, i) => ({t, m: IMODE[i] as any,
        bg: i === 1 || i === 2 ? C.gold : i === 12 ? M.bad : undefined, bgAt: i === 12 ? 's2' : '13.0s', bgOut: i === 1 || i === 2 ? 's2' : undefined,
        c: i === 2 && S.on('s2') ? undefined : undefined}))} />
      {S.on('s2') ? <div style={{position: 'absolute', left: 100, top: lineTop(Y, s, 2), width: 880, height: lh, background: rgba(M.bad, 0.2)}} /> : null}
      <Lbl x={760} y={lineTop(Y, s, 1) + 14} at="13.0s" out="s2" s={24} c={C.gold} w={800}>contract</Lbl>
      <ErrBlock x={1030} y={660} w={790} s={22} at="s2" msg="postcondition not satisfied" extra={[
        {t: 'error: possible arithmetic underflow/overflow', c: M.bad},
        {t: '   |         let new_cur = cur + prev;'},
        {t: '   |                       ^^^^^^^^^^', c: M.bad},
      ]} results={[2, 2]} />
      {/* the sheet-metal cover over the loop body */}
      {S.on('25.3s') ? (
        <div style={{position: 'absolute', left: 112, top: lineTop(Y, s, 9) - 2, width: 856, height: lh * 7 + 4, opacity: cover, transform: `translateY(${(1 - cover) * -20}px)`}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: 'linear-gradient(135deg, #7d8696, #5a6170 40%, #6c7484 70%, #4e5562)', border: '3px solid #9aa3b5', boxShadow: '0 12px 30px rgba(0,0,0,0.5)'}} />
          {[[18, 18], [820, 18], [18, lh * 7 - 34], [820, lh * 7 - 34]].map(([x, y], k) => bolt(k) ? (
            <svg key={k} width={22} height={22} style={{position: 'absolute', left: x, top: y}}><circle cx={11} cy={11} r={9} fill="#c9ced8" stroke="#3a404d" strokeWidth={2} /><line x1={5} y1={11} x2={17} y2={11} stroke="#3a404d" strokeWidth={2.5} transform={`rotate(${S.lin('25.3s', 6, 10 + k * 6) * 180} 11 11)`} /></svg>
          ) : null)}
          {S.on('29.8s') ? (
            <div style={{position: 'absolute', left: 300, top: lh * 3.5 - 30, padding: '8px 22px', borderRadius: 8, background: '#d9d2c0', border: '2px solid #8a8370', ...mx(30, '#2a2d35', 700), opacity: S.lin('29.8s', 8), transform: `scale(${1.2 - 0.2 * S.ease('29.8s', 8)})`}}>!(i &lt; n)</div>
          ) : null}
        </div>
      ) : null}
      <Lbl x={1030} y={886} at="25.3s" s={26} c={C.text} w={700}>after the loop, only: the condition is false</Lbl>
      {S.on('25.3s') ? <Illus x={1030} y={612} t="cover: illustration" at="25.3s" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- F13 One fact at a time
export const F13: React.FC = () => {
  const S = useS();
  const HY = 240, LY = 380, s = 24, lh = s * 1.45;
  const NX0 = 1260, NW = 500, NY = 330;
  const nx = (v: number) => NX0 + (v / 10) * NW; // i from 0 to 10, n = 7
  const N = 7;
  const right = S.ease('9.1s', 16), left = S.ease('17.8s', 18);
  const ok = S.on('19.9s');
  const copy = S.ease('24.0s', 18);
  const fits = S.ease('34.2s', 14), unk = S.on('35.7s'), slide = S.ease('38.8s', 20);
  const bars = [18, 28, 43, 66, 101, 151, 227, 330];
  return (
    <>
      <Strip lit={STRIP} />
      <H color={C.blue}>One fact at a time</H>
      <Code x={100} y={HY} w={900} s={s} lines={[
        {t: 'fn fib_impl(n: u64) -> (result: u64)', m: 'e'},
        {t: '    requires fib(n as nat) <= u64::MAX,', m: 's', bg: C.gold, bgAt: '24.0s', bgOut: '27.0s'},
        {t: '    ensures result == fib(n as nat),', m: 's', bg: ok ? C.green : M.bad, bgAt: 0},
      ]} />
      <Code x={100} y={LY} w={900} s={s} lines={[
        {t: 'while i < n', m: 'e'},
        {t: '    invariant', m: 's'},
        {t: '        0 < i <= n,', m: 's', at: 's2', bg: C.gold, bgAt: 's2', bgOut: 's3'},
        {t: '        fib(n as nat) <= u64::MAX,', m: 's', at: '24.6s', bg: C.gold, bgAt: '24.6s', bgOut: '28.0s'},
        {t: '        cur == fib(i as nat),', m: 's', at: 's1', bg: M.bad, bgAt: 's1', bgOut: 's3'},
        {t: '        prev == fib((i - 1) as nat),', m: 's', at: 's3', bg: C.gold, bgAt: 's3', bgOut: '24.6s'},
        {t: '    decreases n - i,', m: 's'},
        {t: '{', m: 'e'},
        {t: '    i = i + 1;', m: 'e'},
        {t: '    let new_cur = cur + prev;', m: 'e', bg: M.bad, bgAt: 0},
        {t: '    prev = cur;', m: 'e'},
        {t: '    cur = new_cur;', m: 'e'},
        {t: '}', m: 'e'},
      ]} />
      {copy > 0 && copy < 1 ? (
        <Svg><Arrow x1={680} y1={lineTop(HY, s, 1) + lh / 2} x2={600} y2={lineTop(LY, s, 3) + lh / 2} bend={-120} at="24.0s" color={C.gold} w={3} dur={14} dash={false} /></Svg>
      ) : null}
      <Lbl x={720} y={lineTop(LY, s, 3) + 2} at="24.6s" out="30.0s" s={24} c={C.gold} w={700}>copied in</Lbl>
      <Lbl x={1020} y={lineTop(HY, s, 2) + 2} at={0} s={26} c={ok ? C.green : M.bad} w={700}>{ok ? 'holds' : 'postcondition'}</Lbl>
      <Lbl x={580} y={lineTop(LY, s, 9 - [S.on('s2'), S.on('24.6s'), S.on('s1'), S.on('s3')].filter(v => !v).length) + 2} at="s1" s={26} c={M.bad} w={700}>{S.on('30.6s') ? 'only the overflow is left' : 'overflow'}</Lbl>
      {/* the number line for i */}
      {S.on('s1') ? (
        <Svg>
          <g opacity={S.lin('s1', 10) * (1 - S.lin('s4', 10))}>
            <line x1={NX0 - 20} y1={NY} x2={NX0 + NW + 20} y2={NY} stroke={C.dim} strokeWidth={4} />
            {Array.from({length: 11}, (_, v) => <line key={v} x1={nx(v)} y1={NY - 10} x2={nx(v)} y2={NY + 10} stroke={C.dim} strokeWidth={3} />)}
            <text x={nx(0)} y={NY + 44} fill={C.dim} fontFamily={MONO} fontSize={26} textAnchor="middle">0</text>
            <text x={nx(N)} y={NY + 44} fill={C.text} fontFamily={MONO} fontSize={28} fontWeight={700} textAnchor="middle">n</text>
            <text x={NX0 + NW + 40} y={NY + 10} fill={C.dim} fontFamily={MONO} fontSize={28}>i</text>
            {right > 0 ? <rect x={nx(N)} y={NY - 34} width={(NX0 + NW + 20 - nx(N)) * right} height={20} rx={8} fill={rgba(C.amber, 0.55)} /> : null}
            {left > 0 ? <rect x={nx(1)} y={NY + 56} width={(nx(N) - nx(1)) * left} height={20} rx={8} fill={rgba(C.teal, 0.55)} /> : null}
            <circle cx={nx(N)} cy={NY} r={13} fill={left >= 1 ? C.green : C.bg} stroke={left >= 1 ? C.green : C.text} strokeWidth={4} />
          </g>
        </Svg>
      ) : null}
      <Lbl x={1260} y={250} at="9.1s" out="s4" s={24} c={C.amber} w={700}>at the exit: i &gt;= n</Lbl>
      <Lbl x={1260} y={420} at="17.8s" out="s4" s={24} c={C.teal} w={700}>0 &lt; i &lt;= n</Lbl>
      <Lbl x={1520} y={420} at="19.9s" out="s4" s={24} c={C.green} w={700}>so i == n</Lbl>
      {/* fib's bars under the u64 ceiling */}
      {S.on('s4') ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: S.lin('s4', 10), transform: `translate(${slide * 0}px, ${slide * 0}px)`}}>
          <Svg>
            <line x1={1110} y1={420} x2={1800} y2={420} stroke={M.bad} strokeWidth={3} strokeDasharray="12 8" />
            {bars.map((h, i) => {
              const last = i === bars.length - 1;
              const hh = last ? lerp(0, 330, fits) : h * S.ease('s4', 14, i * 2);
              const dash = !last && unk;
              const x = 1130 + i * 82;
              return (
                <g key={i}>
                  <rect x={x} y={760 - hh} width={56} height={hh} rx={4} fill={dash ? 'none' : rgba(C.violet, 0.5)} stroke={C.violet} strokeWidth={2.5} strokeDasharray={dash ? '8 6' : undefined} />
                  {dash ? <text x={x + 28} y={760 - hh - 12} textAnchor="middle" fill={C.amber} fontFamily={FONT} fontWeight={800} fontSize={30}>?</text> : null}
                </g>
              );
            })}
            <line x1={1110} y1={762} x2={1800} y2={762} stroke={C.dim} strokeWidth={3} />
          </Svg>
          <Lbl x={1600} y={380} at="s4" s={24} c={M.bad} mono w={700}>u64::MAX</Lbl>
          <Lbl x={1700} y={772} at="34.2s" s={24} c={C.violet} mono w={700}>fib(n)</Lbl>
          <Lbl x={1130} y={772} at="35.7s" s={24} c={C.amber} w={700}>not known to fit</Lbl>
          <Illus x={1120} y={300} t="illustration" at="s4" />
        </div>
      ) : null}
      {S.on('38.8s') ? (
        <In at="38.8s" x={1130} y={830} from="pop">
          <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '14px 24px', borderRadius: 14, border: `2.5px solid ${C.violet}`, background: '#1e1b2c', ...tx(30, 700, C.text)}}>
            a fact about <span style={{...mx(32, C.violet, 700)}}>fib</span>, not the loop
          </div>
        </In>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- F14 Your turn: an empty lemma
const LEMQ: L2[] = [
  {t: 'proof fn lemma_fib_is_monotonic(i: nat, j: nat)', m: 'p'},
  {t: '    requires', m: 's'}, {t: '        i <= j,', m: 's'},
  {t: '    ensures', m: 's'}, {t: '        fib(i) <= fib(j),', m: 's'},
];
const LOOP = ['while i < n', '    invariant … ,', '    decreases n - i,', '{', '    i = i + 1;', '    proof {', '        lemma_fib_is_monotonic(i as nat, n as nat);', '    }', '    let new_cur = cur + prev;', '    prev = cur;', '    cur = new_cur;', '}'];
export const F14: React.FC = () => {
  const S = useS();
  const LX = 100, LYY = 250, s = 26, lh = s * 1.45, LW = 780;
  const slideIn = S.ease('9.0s', 18);
  const red = S.on('21.3s');
  const pulse = S.lin('25.7s', 20);
  const loopOk = S.on('26.3s');
  const jy = lineTop(LYY, s, 3) - 4; // the mortise, in the contract face
  return (
    <>
      <Strip lit={STRIP} />
      <H color={C.teal}>Your turn: an empty lemma</H>
      <Code x={LX} y={LYY} w={LW} s={s} lines={[...LEMQ, {t: '{ }', m: 'p', bg: M.bad, bgAt: '21.3s'}]} />
      <Lbl x={LX + LW - 150} y={LYY - 40} at={0} s={24} c={C.dim} w={700}>contract</Lbl>
      <Code x={1000} y={340} w={820} s={24} border={loopOk ? C.green : C.line} lines={LOOP.map((t, i) => ({t, m: (i === 1 || i === 2 ? 's' : i >= 5 && i <= 7 ? 'p' : 'e') as any, bg: i >= 5 && i <= 7 ? C.amber : undefined, bgAt: 0}))} />
      <Lbl x={1000} y={300} at={0} s={24} c={C.dim} w={700}>inside fib_impl</Lbl>
      {/* mortise in the contract face, tenon on a rail from the loop's call */}
      <Svg>
        <rect x={LX + LW - 26} y={jy} width={28} height={44} fill={C.bg} stroke={C.dim} strokeWidth={2} />
        {S.on('9.0s') ? (
          <g transform={`translate(${(1 - slideIn) * 120} 0)`}>
            <path d={`M${LX + LW + 2},${jy + 22} H${1000 - 4}`} stroke={pulse > 0 ? C.green : C.teal} strokeWidth={14} strokeLinecap="round" />
            <rect x={LX + LW - 24} y={jy + 4} width={30} height={36} rx={3} fill={pulse > 0 ? C.green : C.teal} />
            <path d={`M${1000 - 4},${jy + 22} V${lineTop(340, 24, 6) + 17}`} stroke={pulse > 0 ? C.green : C.teal} strokeWidth={6} fill="none" />
          </g>
        ) : null}
        {pulse > 0 && pulse < 1 ? <circle cx={lerp(LX + LW, 1000, pulse)} cy={jy + 22} r={16} fill={rgba(C.green, 0.8)} /> : null}
      </Svg>
      {S.on('9.0s') ? <Illus x={LX} y={556} t="joint: illustration" at="9.0s" /> : null}
      <In at="s1" out="s2" x={100} y={800} w={1500}>
        <div style={{...tx(36, 700, C.text)}}>The lemma has no proof yet. Run Verus: which function turns red?</div>
      </In>
      <Ring x={1760} y={160} />
      <ErrBlock x={100} y={600} w={820} s={22} at="21.3s" msg="postcondition not satisfied" src="        fib(i) <= fib(j)," caret={[8, 16]} label="failed this postcondition" results={[4, 1]} />
      {loopOk ? <Mark x={1000} y={806} s={50} kind="ok" at="26.3s" label="fib_impl verifies: it sees only the contract" /> : null}
      {S.on('27.9s') ? (
        <div style={{position: 'absolute', left: 220, top: lineTop(LYY, s, 5) - 2, transform: `rotate(-4deg) scale(${0.8 + 0.2 * S.sp('27.9s')})`, opacity: S.lin('27.9s', 8), padding: '8px 18px', borderRadius: 6, background: '#efe6c8', boxShadow: '0 8px 18px rgba(0,0,0,0.45)', ...tx(28, 800, '#3a3326')}}>
          IOU: proof{S.on('30.7s') ? <span style={{fontWeight: 600, color: '#6b5f45'}}> · later</span> : null}
          <div style={{position: 'absolute', left: -6, top: -6, width: 14, height: 14, borderRadius: 7, background: M.bad}} />
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- F15 Proving the lemma
export const F15: React.FC = () => {
  const S = useS();
  const Y = 240, s = 24, lh = s * 1.45;
  const panes = ['j < 2', 'i == j', 'i == j - 1', 'else'];
  const green = (k: number) => k < 3 && S.on('8.3s', k * 8);
  const done = S.on('s3');
  const b0 = S.on('17.0s'), split = S.ease('18.6s', 16), outl = S.on('20.0s');
  return (
    <>
      <Strip lit={STRIP} />
      <H color={C.teal}>Proving the lemma</H>
      <Code x={100} y={Y} w={900} s={s} border={done ? C.green : C.line} lines={[
        {t: 'proof fn lemma_fib_is_monotonic(i: nat, j: nat)', m: 'p'},
        {t: '    requires', m: 's'}, {t: '        i <= j,', m: 's'},
        {t: '    ensures', m: 's'}, {t: '        fib(i) <= fib(j),', m: 's'},
        {t: '    decreases j - i,', m: 's', at: '14.4s', bg: C.gold, bgAt: '14.4s', bgOut: '17.0s'},
        {t: '{', m: 'p'},
        {t: '    if j < 2 {', m: 'p', at: '1.3s', bg: C.green, bgAt: '8.3s'},
        {t: '    } else if i == j {', m: 'p', at: '1.3s', bg: C.green, bgAt: S.at('8.3s', 8)},
        {t: '    } else if i == j - 1 {', m: 'p', at: '1.3s', bg: C.green, bgAt: S.at('8.3s', 16)},
        {t: '    } else {', m: 'p', at: '1.3s'},
        {t: '        assume(false);', m: 't', c: M.tr, tr: true, at: '3.0s', out: 's2'},
        {t: '        lemma_fib_is_monotonic(i, (j - 1) as nat);', m: 'p', at: S.at('s2', 8), bg: C.teal, bgAt: S.at('s2', 8), bgOut: '14.4s'},
        {t: '    }', m: 'p', at: '1.3s'},
        {t: '}', m: 'p'},
      ]} />
      {panes.map((p, k) => {
        if (!S.on('1.3s', 4 + k * 3)) return null;
        const top = lineTop(Y, s, 6 + k + (S.on('14.4s') ? 1 : 0)) + 4;
        const c = k === 3 ? (S.on('s2') ? C.teal : M.tr) : green(k) ? C.green : C.dim;
        return <div key={k} style={{position: 'absolute', left: 1030, top, opacity: S.lin('1.3s', 8, 4 + k * 3), ...mx(24, c, 700)}}>{'▸ ' + p}</div>;
      })}
      <Lbl x={1240} y={lineTop(Y, s, 10)} at="8.3s" out="s2" s={24} c={C.dim} w={600}>three cases need nothing</Lbl>
      {/* fib(j) as a bar: fib(j - 1) with fib(j - 2) on top */}
      {b0 ? (
        <div style={{position: 'absolute', left: 1450, top: 300, width: 360, height: 420, opacity: S.lin('17.0s', 10)}}>
          <svg width={360} height={420} style={{position: 'absolute', left: 0, top: 0}}>
            <rect x={60} y={400 - 160} width={90} height={160} fill={rgba(C.violet, 0.5)} stroke={C.violet} strokeWidth={3} />
            <rect x={60} y={400 - 160 - 100 * split} width={90} height={100 * split} fill={rgba(C.violet, 0.25)} stroke={outl ? C.green : C.violet} strokeWidth={outl ? 4 : 3} strokeDasharray={outl ? '8 6' : undefined} />
            {split < 0.05 ? <rect x={60} y={140} width={90} height={260} fill={rgba(C.violet, 0.5)} stroke={C.violet} strokeWidth={3} /> : null}
            <line x1={20} y1={400} x2={260} y2={400} stroke={C.dim} strokeWidth={3} />
          </svg>
          <div style={{position: 'absolute', left: 160, top: split < 0.05 ? 250 : 300, ...mx(26, C.text, 700)}}>{split < 0.05 ? 'fib(j)' : 'fib(j - 1)'}</div>
          {split > 0.05 ? <div style={{position: 'absolute', left: 160, top: 170, ...mx(26, C.text, 700), opacity: split}}>fib(j - 2)</div> : null}
          {outl ? <div style={{position: 'absolute', left: 160, top: 206, ...tx(26, 800, C.green)}}>≥ 0</div> : null}
        </div>
      ) : null}
      {S.on('17.0s') ? <Illus x={1450} y={740} t="illustration" at="17.0s" /> : null}
      <Lbl x={1450} y={780} at="20.0s" s={28} c={C.green} mono w={700}>fib(j) &gt;= fib(j - 1)</Lbl>
      {done ? <Mark x={1030} y={Y + 6} s={50} kind="ok" at="s3" /> : null}
      <In at="s3" d={8} x={100} y={810} w={900}>
        <div style={{borderRadius: 14, border: `2px solid ${C.line}`, background: '#111318', padding: '10px 20px'}}>
          <div style={{...mx(22, C.dim, 700)}}>fib_impl</div>
          <div style={{...mx(24, C.text, 500), background: rgba(S.on('24.3s') ? C.green : M.bad, 0.2)}}>    let new_cur = cur + prev;</div>
        </div>
      </In>
      {S.on('24.3s') ? <Mark x={1020} y={850} s={46} kind="ok" at="24.3s" label="no overflow" /> : null}
      {S.on('24.8s') ? <In at="24.8s" x={1240} y={860}><Results v={5} e={0} s={24} /></In> : null}
    </>
  );
};

// ---------------------------------------------------------------- F16 Two errors, one cause?
const OPS = [5, -3, 4, -5, 2, -2, 6];
export const F16: React.FC = () => {
  const S = useS();
  const Y = 250, s = 22, lh = s * 1.45;
  const BX = 1300, BW = 56, BG = 10, ZY = 800, U = 18;
  const bx = (i: number) => BX + i * (BW + BG);
  const run = OPS.reduce((a: number[], v) => [...a, (a[a.length - 1] ?? 0) + v], []);
  const trace = S.lin('4.7s', S.at('6.6s') - S.at('4.7s'));
  const lift = S.ease('24.3s', 14);
  const knot = S.ease('25.9s', 14);
  const mA = [1230, lineTop(Y, s, 4) - 2], mB = [1300, lineTop(Y, s, 12) - 2];
  const K = [1265, lerp(-60, 300, knot)];
  const markY = (y: number) => y - lift * 70 + knot * 0;
  const pre = 4;
  const pop = S.ease('30.8s', 14), old = S.ease('32.4s', 14);
  const s3 = S.on('s3');
  return (
    <>
      <Strip lit={['induction', 'collections']} />
      <H color={C.blue}>Two errors, one cause?</H>
      <Code x={100} y={Y} w={1110} s={s} at="s1" lines={[
        {t: 'let mut s = 0i128;', m: 'e'},
        {t: 'for i in 0usize..operations.len()', m: 'e'},
        {t: '    invariant', m: 's'},
        {t: '        i64::MIN <= s <= i64::MAX * i,', m: 's'},
        {t: '        s == sum(operations@.take(i as int)),', m: 's', bg: M.bad, bgAt: '14.5s', bgOut: '24.3s'},
        {t: '        forall|j: int| 0 <= j <= i ==> sum(#[trigger] operations@.take(j)) >= 0,', m: 's'},
        {t: '{', m: 'e'},
        {t: '    s = s + operations[i] as i128;', m: 'e'},
        {t: '', out: 's2'},
        {t: '    assume(s == sum(operations@.take((i + 1) as int)));', m: 't', c: M.tr, tr: true, at: 's2', out: '34.5s'},
        {t: '    assert(operations@[..i] =~= operations@.take((i + 1) as int).drop_last());', m: 'p', at: '34.5s', bg: C.gold, bgAt: '34.5s'},
        {t: '    if s < 0 {', m: 'e'},
        {t: '        return false;', m: 'e', bg: M.bad, bgAt: '12.2s', bgOut: '24.3s'},
        {t: '    }', m: 'e'},
        {t: '}', m: 'e'},
        {t: 'true', m: 'e'},
      ]} />
      {/* the two marks on strings, drawn up by one knot */}
      {S.on('12.2s') && knot < 1 ? (
        <>
          <Svg>
            {S.on('16.6s') ? [mA, mB].map(([x, y], i) => S.on(i === 0 ? '14.5s' : '12.2s') ? <line key={i} x1={x + 24} y1={markY(y)} x2={K[0]} y2={K[1]} stroke={C.dim} strokeWidth={2} opacity={S.lin('16.6s', 10)} /> : null) : null}
          </Svg>
          {S.on('14.5s') ? <div style={{position: 'absolute', left: 0, top: -lift * 70}}><Mark x={mA[0]} y={mA[1]} s={46} kind="bad" at="14.5s" label="invariant not satisfied at end of loop body" /></div> : null}
          <div style={{position: 'absolute', left: 0, top: -lift * 70}}><Mark x={mB[0]} y={mB[1]} s={46} kind="bad" at="12.2s" label="postcondition not satisfied, at this exit" /></div>
        </>
      ) : null}
      {knot > 0 ? (
        <Svg>
          <g opacity={1 - S.lin('s3', 10)}>
            {[mA, mB].map(([x, y], i) => <line key={i} x1={x + 24} y1={y - 70} x2={K[0]} y2={K[1]} stroke={C.dim} strokeWidth={2} />)}
            <circle cx={K[0]} cy={K[1]} r={14} fill={C.gold} />
            {[mA, mB].map(([x, y], i) => <circle key={'m' + i} cx={x + 24} cy={y - 70 + 22} r={20} fill={rgba(M.bad, 0.15)} stroke={M.bad} strokeWidth={3} />)}
          </g>
        </Svg>
      ) : null}
      <Lbl x={1300} y={240} at="25.9s" out="s3" s={30} c={C.gold} w={800}>one problem</Lbl>
      {/* the operations as bars */}
      <Svg>
        <line x1={BX - 20} y1={ZY} x2={bx(OPS.length) + 4} y2={ZY} stroke={C.dim} strokeWidth={3} />
        {OPS.map((v, i) => {
          const popped = s3 && i === pre - 1;
          const dy = popped ? -60 * pop : 0;
          return <rect key={i} x={bx(i)} y={(v > 0 ? ZY - v * U : ZY) + dy} width={BW} height={Math.abs(v) * U} rx={4} fill={rgba(v > 0 ? C.green : M.bad, 0.55)} stroke={v > 0 ? C.green : M.bad} strokeWidth={2} opacity={popped ? 1 - 0.6 * pop : 1} />;
        })}
        {trace > 0 ? (
          <polyline points={run.slice(0, Math.max(1, Math.ceil(trace * run.length))).map((v, i) => `${bx(i) + BW / 2},${ZY - v * U * 0.5 - 4}`).join(' ')} fill="none" stroke={C.gold} strokeWidth={4} />
        ) : null}
        {/* the prefix brackets */}
        {S.on('29.4s') ? <path d={`M${bx(0)},${ZY - 104} V${ZY - 120} H${lerp(bx(pre) - BG, bx(pre - 1) - BG, old)} V${ZY - 104}`} fill="none" stroke={C.gold} strokeWidth={4} opacity={S.lin('29.4s', 8)} /> : null}
        {S.on('32.4s') ? <path d={`M${bx(0)},${ZY - 136} V${ZY - 150} H${bx(pre - 1) - BG} V${ZY - 136}`} fill="none" stroke={C.teal} strokeWidth={3} strokeDasharray="8 6" opacity={S.lin('32.4s', 8)} /> : null}
      </Svg>
      <Lbl x={BX} y={ZY + 100} at={0} s={24} c={C.dim} w={600}>operations (for example)</Lbl>
      <Lbl x={BX} y={640} at="6.6s" out="12.2s" s={24} c={C.gold} w={700}>running balance ≥ 0</Lbl>
      <Lbl x={1570} y={ZY - 152} at="29.4s" s={24} c={C.gold} mono w={700}>take(i + 1)</Lbl>
      <Lbl x={1570} y={ZY - 192} at="32.4s" s={24} c={C.teal} mono w={700}>drop_last: [..i]</Lbl>
      {S.on('35.9s') ? <In at="35.9s" x={100} y={Y + 16 * lh + 30}><Results v={4} e={0} s={24} /></In> : null}
    </>
  );
};
