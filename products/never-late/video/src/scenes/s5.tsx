// Scenes for section 5: Sharing without waiting: SRP (S5-1 … S5-4)
import React from 'react';
import {invert} from '@remotion/effects/invert';
import {C, rgba, useS, In, Svg, Arrow, Ring} from '../kit';
import {Fx} from '../fx';
import {Lb, Tx, Draw, Strike, axis, Lane, Ticks, Up, Dl, Blk, Brk, Span, Ladder, rungY, range, lerp, clamp01, mix, txt, bump} from '../motifs';
import {Eq} from './s4';

const H_ = C.sky, M_ = C.rose, L_ = C.sand;

/** The Resource card: a name, its users, and an optional Ceiling badge. */
const ResCard: React.FC<{x: number; y: number; at: string | number; badge?: React.ReactNode; users?: React.ReactNode; baton?: number}> = ({x, y, at, badge, users, baton = 0}) => (
  <In at={at} x={x} y={y} w={460} h={170} from="left">
    <div style={{position: 'relative', height: '100%', boxSizing: 'border-box', borderRadius: 18, border: `3px solid ${C.text}`, background: rgba(C.panel2, 0.9), padding: '16px 24px'}}>
      <div style={{...txt(24, 700, C.dim), letterSpacing: 2, textTransform: 'uppercase'}}>Resource</div>
      <div style={{...txt(38, 800, C.text, true), marginTop: 4}}>counter</div>
      <div style={{marginTop: 10, display: 'flex', gap: 10}}>{users}</div>
      {badge ? <div style={{position: 'absolute', right: 18, top: 18}}>{badge}</div> : null}
      {baton > 0 ? <div style={{position: 'absolute', right: 26, bottom: 24, opacity: baton, padding: '4px 14px', borderRadius: 8, background: C.slate, ...txt(26, 800, C.bg)}}>mutex</div> : null}
    </div>
  </In>
);
const UTag: React.FC<{c: string; children: React.ReactNode}> = ({c, children}) => <span style={{display: 'inline-block', padding: '3px 12px', borderRadius: 8, border: `2px solid ${c}`, background: rgba(c, 0.14), ...txt(26, 700, C.text)}}>{children}</span>;

// ---------------------------------------------------------------- S5-1: priority inversion, drawn inverted
export const F16: React.FC = () => {
  const S = useS();
  const ta = axis(820, 1780, 0, 24);
  const Y = {H: 430, M: 600, L: 770};
  const lGrow = S.ease('11.60s', 60);         // L runs 1 → 9
  const lEnd = lerp(1, 9, lGrow);
  const hWait = S.ease('16.96s', 10);
  const mEnd = S.on('20.24s') ? lerp(9, S.on('32.64s') ? lerp(18, 30, S.ease('32.64s', 30)) : 18, S.ease('20.24s', 120)) : 9;
  const fxOn = S.on('24.32s') && !S.on('26.60s');
  const inv = bump(S.lin('24.32s', 62));
  const flip = S.ease('24.32s', 14) * (1 - S.ease('25.90s', 14));
  const batonOnL = S.on('11.60s');
  return (
    <>
      <ResCard x={100} y={150} at="1.44s" users={<><UTag c={H_}>H</UTag><UTag c={L_}>L</UTag></>} baton={S.on('8.24s') && !batonOnL ? S.lin('8.24s', 8) : 0} />
      <Svg>
        {S.on('5.64s') ? <Span xa={110} xb={550} y={340} up={false} c={C.amber} o={S.lin('5.64s', 8)} label="Critical Section" s={28} /> : null}
        {S.on('11.28s') ? <g opacity={S.lin('11.28s', 10)}>
          <Lane x0={820} x1={1780} y={Y.H} label="H (7)" c={H_} p={1} o={1 - 0.6 * hWait} />
          <Lane x0={820} x1={1780} y={Y.M} label="M (5)" c={M_} />
          <Lane x0={820} x1={1780} y={Y.L} label="L (2)" c={L_} />
        </g> : null}
        <Blk x1={ta(1)} x2={ta(lEnd)} y={Y.L} c={L_} p={S.on('11.60s') ? 1 : 0} />
        {batonOnL ? <g><rect x={ta(lEnd) - 108} y={Y.L - 78} width={104} height={32} rx={6} fill={C.slate} /><Tx x={ta(lEnd) - 56} y={Y.L - 54} s={24} c={C.bg} w={800}>mutex</Tx></g> : null}
        <Up x={ta(4)} y={Y.H} h={70} o={S.lin('15.20s', 6)} />
        {hWait > 0 ? <rect x={ta(4)} y={Y.H - 30} width={ta(24) - ta(4)} height={22} rx={6} fill={rgba(C.dim, 0.25 * hWait)} /> : null}
        <Up x={ta(9)} y={Y.M} h={70} o={S.lin('20.24s', 6)} />
        {S.on('20.24s') ? <Blk x1={ta(9)} x2={Math.min(1880, ta(mEnd))} y={Y.M} c={M_} /> : null}
        {S.on('29.20s') ? <path d={`M${ta(6)},${Y.H - 8} C${ta(6)},${Y.H + 90} ${ta(14)},${Y.M - 140} ${ta(14)},${Y.M - 50}`} fill="none" stroke={C.red} strokeWidth={4} strokeDasharray="10 8" opacity={S.lin('29.20s', 10)} /> : null}
        {S.on('32.64s') ? <path d={`M${ta(9)},${Y.M - 80} L${ta(9)},${Y.M - 96} L1900,${Y.M - 96}`} fill="none" stroke={C.red} strokeWidth={3.5} opacity={S.lin('32.64s', 8)} /> : null}
      </Svg>
      <Lb at="16.96s" x={ta(4) + 10} y={Y.H - 100} s={28} c={C.dim}>waiting for the baton</Lb>
      <Lb at="22.40s" x={ta(10)} y={Y.M - 50} s={26} c={C.bg} wt={800}>runs as long as it likes</Lb>
      <Lb at="32.64s" x={ta(15)} y={Y.M - 140} s={28} c={C.red}>unbounded</Lb>
      {/* the small ladder card: H, M, L on their rungs; flipped and inverted as H waits for M */}
      {S.on('11.28s') ? (
        <div style={{position: 'absolute', left: 100, top: 400, width: 460, height: 420, opacity: S.lin('11.28s', 10), }}>
          <Fx x={0} y={0} w={460} h={420} effects={fxOn ? [invert({amount: clamp01(inv)})] : []}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: C.panel2, border: `2px solid ${C.line}`}} />
            {([[7, 'H', H_, 2], [5, 'M', M_, 5], [2, 'L', L_, 7]] as [number, string, string, number][]).map(([n0, t, c, n1]) => {
              const n = lerp(n0, n1, flip);
              const y = 40 + (7 - n) * 62;
              return <React.Fragment key={n}>
                <div style={{position: 'absolute', left: 40, top: 40 + (7 - n0) * 62 + 26, width: 240, height: 8, borderRadius: 4, background: C.slate}} />
                <div style={{position: 'absolute', left: 50, top: 40 + (7 - n0) * 62 - 8, ...txt(24, 700, C.dim, true)}}>{n0}</div>
                <div style={{position: 'absolute', left: 300, top: y + 6, ...txt(32, 800, c)}}>{t}</div>
              </React.Fragment>;
            })}
          </Fx>
        </div>
      ) : null}
      <Lb at="24.32s" x={100} y={840} s={34} c={C.amber}>priority inversion</Lb>
      {S.on('32.64s') ? <div style={{position: 'absolute', left: 820, top: 880, opacity: S.lin('32.64s', 10)}}>
        <Eq x={0} y={0} s={34} />
        <div style={{position: 'absolute', left: 450, top: -4, width: 90, height: 50, borderRadius: 8, border: `3px dashed ${C.red}`}} />
        <div style={{position: 'absolute', left: 560, top: 4, ...txt(30, 700, C.red)}}>no term for this</div>
      </div> : null}
    </>
  );
};

// ---------------------------------------------------------------- S5-2: a Ceiling computed as the highest user; the bar rising on lock
export const F17: React.FC = () => {
  const S = useS();
  const LX = 1000, LY = 360, GAP = 64;
  const rise = S.ease('18.80s', 48);
  const dim = S.ease('26.20s', 14);
  const n7 = S.ease('6.96s', 30), drop = S.ease('12.88s', 12);
  return (
    <>
      <Lb at="1.36s" x={100} y={140} s={52} c={C.text} wt={800}>Stack Resource Policy</Lb>
      <ResCard x={120} y={300} at="5.12s" users={<><UTag c={H_}>H · 7</UTag><UTag c={L_}>L · 2</UTag></>}
        badge={<div style={{width: 120, height: 70, borderRadius: 12, border: `3px dashed ${S.on('12.88s') ? C.copper : C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(40, 800, C.copper, true)}}>{drop > 0.5 ? '7' : ''}</div>} />
      {/* the two numbers rising toward the badge */}
      {S.on('6.96s') && drop < 1 ? <>
        <div style={{position: 'absolute', left: lerp(160, 470, n7 * (S.on('12.88s') ? 1 : 0.7)), top: lerp(560, 360, n7 * (S.on('12.88s') ? 1 : 0.6)), ...txt(40, 800, H_, true), opacity: 1 - drop}}>7</div>
        <div style={{position: 'absolute', left: lerp(260, 400, n7 * 0.6), top: lerp(560, 440, n7 * 0.6), ...txt(40, 800, L_, true), opacity: 1 - drop}}>2</div>
      </> : null}
      <Lb at="12.88s" x={420} y={490} s={34} c={C.copper}>Ceiling 7</Lb>
      <Lb at="6.96s" x={120} y={610} s={28} c={C.dim} wrap w={460}>the highest priority of any task that uses it</Lb>
      <Svg>
        <Ladder x={LX} y={LY} w={320} gap={GAP} o={S.lin('13.88s', 12)} kernel={1} names={{7: 'H', 5: 'M', 2: 'L'}} nameC={{7: H_, 5: M_, 2: L_}} bar={7 * rise} barO={S.lin('14.92s', 10)} dim={dim} lamps={{2: S.on('18.80s') ? 1 : 0}} s={34} />
        {dim > 0 ? <rect x={LX - 16} y={rungY(LY, GAP, 8) - 20} width={352} height={40} rx={20} fill="none" stroke={C.copper} strokeWidth={3} opacity={S.lin('27.52s', 10)} /> : null}
      </Svg>
      <Lb at="18.80s" x={LX + 400} y={rungY(LY, GAP, 2) - 20} s={28} c={C.copper}>L locks</Lb>
      <Lb at="13.88s" x={LX + 400} y={rungY(LY, GAP, 7) + 40} s={28} c={C.copper} out="18.80s">System Ceiling</Lb>
      <Lb at="20.40s" x={LX - 30} w={380} right y={rungY(LY, GAP, 7) - 30} s={30} c={C.copper}>System Ceiling = 7</Lb>
      <In at="22.64s" x={120} y={900} w={1680} from="up">
        <div style={{...txt(38, 700, C.text), textAlign: 'center'}}>a Job may start only if its priority is <span style={{color: C.amber}}>strictly above</span> the System Ceiling</div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S5-3: pending lamps pressing on the underside of the bar (pause)
export const F18: React.FC = () => {
  const S = useS();
  const LX = 760, LY = 300, GAP = 52;
  const ta = axis(560, 1500, 0, 14);
  const Y = {H: 800, M: 880, L: 960};
  // L runs 0 → 3.5 before the pause, then on to 6 after it
  const lEnd = S.on('15.54s') ? lerp(3.5, 6, S.ease('15.54s', 150)) : lerp(0, 3.5, S.ease('1.68s', 220));
  const pressP = S.ease('15.54s', 14) * (1 - S.ease('23.06s', 8));
  const fall = S.ease('23.06s', 16);
  const hOn = S.on('24.42s') ? 1 : 0, mOn = S.on('25.30s') ? 1 : 0;
  const bracketW = S.ease('26.94s', 14);
  const ghost = S.ease('30.66s', 16);
  return (
    <>
      <Svg>
        <Ladder x={LX} y={LY} w={300} gap={GAP} o={S.lin('1.68s', 10)} kernel={1} names={{7: 'H', 5: 'M', 2: 'L'}} nameC={{7: H_, 5: M_, 2: L_}} bar={7 * (1 - fall)} barO={S.lin('1.68s', 10)} lamps={{7: S.on('6.72s') ? 1 - S.ease('24.42s', 8) : 0, 5: S.on('7.68s') ? 1 - S.ease('25.30s', 8) : 0}} press={{5: pressP}} s={32} />
        {S.on('1.68s') ? <g opacity={S.lin('1.68s', 10)}>
          <Lane x0={560} x1={1500} y={Y.H} label="H" c={H_} />
          <Lane x0={560} x1={1500} y={Y.M} label="M" c={M_} />
          <Lane x0={560} x1={1500} y={Y.L} label="L" c={L_} />
          <Blk x1={ta(0)} x2={ta(lEnd)} y={Y.L} h={40} c={L_} />
          <rect x={ta(1)} y={Y.L - 46} width={Math.max(0, ta(Math.max(1, lEnd)) - ta(1))} height={6} rx={3} fill={C.copper} />
        </g> : null}
        <Up x={ta(1)} y={Y.H} h={56} o={S.lin('6.72s', 6)} />
        <Up x={ta(1.5)} y={Y.M} h={56} o={S.lin('7.68s', 6)} />
        {hOn ? <Blk x1={ta(6)} x2={ta(8)} y={Y.H} h={40} c={H_} p={S.ease('24.42s', 12)} /> : null}
        {mOn ? <Blk x1={ta(8)} x2={ta(10.5)} y={Y.M} h={40} c={M_} p={S.ease('25.30s', 12)} /> : null}
        {ghost > 0 ? <Blk x1={ta(1.5)} x2={ta(lerp(1.5, 12, ghost))} y={Y.M} h={40} c={M_} ghost o={0.8} /> : null}
        {bracketW > 0 ? <Span xa={ta(1)} xb={ta(lerp(1, 6, bracketW))} y={Y.H - 64} c={C.amber} label={bracketW > 0.9 ? 'one Critical Section' : ''} s={26} /> : null}
      </Svg>
      <Lb at="8.96s" x={520} y={rungY(LY, GAP, 6) - 50} s={96} c={C.amber} wt={800}>?</Lb>
      <Lb at="18.02s" x={LX + 380} y={rungY(LY, GAP, 7) - 30} s={30} c={C.text} mono>7 &gt; 7? <span style={{color: C.red}}>no</span></Lb>
      <Lb at="18.98s" x={LX + 380} y={rungY(LY, GAP, 5) - 30} s={30} c={C.text} mono>5 &gt; 7? <span style={{color: C.red}}>no</span></Lb>
      <Lb at="1.68s" x={LX - 20} y={rungY(LY, GAP, 8) - 80} s={28} c={C.copper} out="23.06s">bar at 7: L holds the Resource</Lb>
      <Ring x={1760} y={190} />
    </>
  );
};

// ---------------------------------------------------------------- S5-4: preemptions as nested arcs folding into a stack; the bar narrowing into BASEPRI
export const F19: React.FC = () => {
  const S = useS();
  const ta = axis(260, 1000, 0, 16);
  const stretch = S.ease('33.76s', 24);
  const csEnd = lerp(5, 9, stretch);
  const bEnd = lerp(5, 9, S.ease('36.24s', 24));
  const fly = S.ease('10.16s', 18);
  const na = axis(260, 1000, 0, 12);
  const NY = {H: 660, M: 760, L: 860};
  const fold = S.ease('19.60s', 24);
  const arcs: [number, number, string, number][] = [[0, 12, L_, 50], [2, 9, M_, 34], [4, 6, H_, 18]];
  const LX = 1420, LY = 320, GAP = 52;
  const narrow = S.ease('24.24s', 20);
  const fieldY = 880;
  return (
    <>
      <In at="3.28s" x={100} y={140} w={1720} from="left">
        <div style={{...txt(40, 800, C.text)}}><span style={{color: S.on('21.00s') ? C.amber : C.text}}>Stack</span> Resource Policy: proven for the kernel (Verus), not assumed</div>
      </In>
      <Svg>
        {/* top strip: H waits on L's Critical Section */}
        {S.on('6.72s') ? <g opacity={S.lin('6.72s', 10)}>
          <Lane x0={260} x1={1000} y={300} label="H" c={H_} />
          <Lane x0={260} x1={1000} y={380} label="L" c={L_} />
          <Blk x1={ta(0)} x2={ta(csEnd + 1)} y={380} h={36} c={L_} />
          <rect x={ta(1)} y={338} width={ta(csEnd) - ta(1)} height={6} rx={3} fill={C.copper} />
          <Up x={ta(1)} y={300} h={56} />
          <Blk x1={ta(bEnd)} x2={ta(bEnd + 2)} y={300} h={36} c={H_} />
          {fly < 1 ? <Span xa={lerp(ta(1), 1250, fly)} xb={lerp(ta(5), 1330, fly)} y={lerp(240, 280, fly)} c={C.amber} label="B" s={28} o={1 - 0.5 * fly} /> : null}
          {S.on('36.24s') ? <Span xa={ta(1)} xb={ta(bEnd)} y={240} c={C.amber} label="H waits" s={26} /> : null}
        </g> : null}
        {/* nested arcs */}
        {S.on('18.96s') ? <g opacity={S.lin('18.96s', 10)}>
          {(['H', 'M', 'L'] as const).map(n => <Lane key={n} x0={260} x1={1000} y={NY[n]} label={n} c={n === 'H' ? H_ : n === 'M' ? M_ : L_} />)}
          <Blk x1={na(0)} x2={na(2)} y={NY.L} h={36} c={L_} /><Blk x1={na(9)} x2={na(12)} y={NY.L} h={36} c={L_} />
          <Blk x1={na(2)} x2={na(4)} y={NY.M} h={36} c={M_} /><Blk x1={na(6)} x2={na(9)} y={NY.M} h={36} c={M_} />
          <Blk x1={na(4)} x2={na(6)} y={NY.H} h={36} c={H_} />
          {arcs.map(([a, b, c, h], i) => {
            // an arc over the lanes, folding down into a plate in a column at the right
            const ax = lerp(na(a), 1080, fold), bx = lerp(na(b), 1220, fold);
            const by = lerp(625, 880 - i * 50, fold);
            const hh = lerp(h, 0, fold);
            return <path key={i} d={`M${ax},${by} Q${(ax + bx) / 2},${by - 2 * hh} ${bx},${by}`} fill="none" stroke={c} strokeWidth={lerp(4, 30, fold)} strokeLinecap="round" />;
          })}
        </g> : null}
        {/* ladder and BASEPRI */}
        <Ladder x={LX} y={LY} w={280} gap={GAP} o={S.lin('22.40s', 10)} kernel={1} bar={7} barO={S.lin('22.40s', 10) * (1 - narrow)} s={28} names={{7: 'H', 2: 'L'}} nameC={{7: H_, 2: L_}} />
        {S.on('27.60s') ? <Arrow x1={1290} y1={940} x2={LX + 20} y2={fieldY + 30} at="27.60s" color={C.copper} w={5} /> : null}
        {S.on('30.24s') ? <g><line x1={1350} y1={790} x2={1820} y2={790} stroke={C.dim} strokeWidth={3} strokeDasharray="10 8" opacity={S.lin('30.24s', 8)} />
          <Arrow x1={1760} y1={700} x2={1760} y2={782} at="30.24s" color={C.sky} w={4} /></g> : null}
      </Svg>
      {narrow > 0 ? <div style={{position: 'absolute', left: lerp(LX, LX + 20, narrow), top: lerp(rungY(LY, GAP, 7) - 38, fieldY, narrow), width: lerp(280, 300, narrow), height: lerp(rungY(LY, GAP, 0) + 10 - rungY(LY, GAP, 7) + 38, 64, narrow), borderRadius: 10, border: `3px solid ${mix(C.copper, C.slate, narrow)}`, background: rgba(C.slate, 0.15 * narrow), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(32, 700, C.text, true), opacity: Math.min(1, narrow * 2)}}>{narrow > 0.7 ? 'BASEPRI = 7' : ''}</div> : null}
      <Lb at="10.16s" x={1100} y={250} s={32} c={C.text} mono>R = C + <span style={{color: C.amber}}>B</span> + …</Lb>
      <Lb at="11.60s" x={100} y={420} s={32} c={C.text}>no deadlock: nobody waits for a lock</Lb>
      <Lb at="15.44s" x={100} y={466} s={32} c={C.text}>no lock queues: lock never blocks</Lb>
      <Lb at="19.60s" x={1060} y={640} s={30} c={C.amber}>a stack</Lb>
      <Lb at="27.60s" x={1120} y={948} s={28} c={C.copper} mono>lock</Lb>
      <Lb at="30.24s" x={1560} y={680} s={28} c={C.sky}>a Task body</Lb>
      <Lb at="30.24s" x={1580} y={800} s={26} c={C.dim}>unprivileged</Lb>
      <Lb at="38.00s" x={100} y={516} s={30} c={C.amber}>cost: every high task that shares the Resource</Lb>
    </>
  );
};
