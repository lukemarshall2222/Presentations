// Scenes for section 5: A first derivation
import React from 'react';
import {blur} from '@remotion/effects/blur';
import {C, H, Svg, Arrow, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {Tx, Cap, Pan, Wire, Deriv, D18, DR, lerp, txt, useFade, CW, tw, clamp01} from '../motifs';

/** Where the text of row i (depth d) of a Deriv starts. */
const rowX = (x: number, s: number, ind: number, d: number, numW = 4.2) => x + d * ind + 12 + numW * CW * s;
const rowY = (y: number, lh: number, s: number, i: number) => y + i * lh + (lh - s * 1.3) / 2;

// ---------------------------------------------------------------- F17: a predicate's kind
export const F17: React.FC = () => {
  const S = useS();
  const X = 140, Y = 270, LH = 80, s = 40, IND = 54;
  const keys = ['4.48s', '7.52s', '10.8s', '14.4s', '16.56s', '19.52s', '22.88s'];
  const rows: DR[] = D18.slice(0, 7).map((r, i) => ({...r, p: S.on(keys[i]) ? S.ease(keys[i], 12) : 0}));
  const AX = 1420;
  const cy = (i: number) => Y + i * LH + LH / 2;
  const cite = (from: number, to: number, k: string, d = 0, bend = 50) => <Arrow key={`${from}-${to}-${d}`} x1={AX} y1={cy(from)} x2={AX + 4} y2={cy(to) + 8} at={k} d={d} color={rgba(C.slate, 0.9)} w={3} bend={bend} dur={14} />;
  const floors = S.on('floors') ? S.lin('floors', 14) : 0;
  const FX = 1480, FL = [900, 820, 740, 660];
  const l5x = rowX(X, s, IND, 1), l5y = rowY(Y, LH, s, 6);
  const liftA = S.on('27.44s') ? S.ease('27.44s', 18) : 0;
  const liftS = S.on('28.8s') ? S.ease('28.8s', 18) : 0;
  return (
    <>
      <H color={C.slate}>A predicate's kind</H>
      <Deriv x={X} y={Y} rows={rows} lh={LH} s={s} ind={IND} whyX={880} />
      {S.on('20.64s') ? <div style={{position: 'absolute', left: X + IND + 2, top: Y + 5 * LH + LH * 0.92, width: 30, height: 4, background: C.slate, opacity: S.lin('20.64s', 8)}} /> : null}
      <Svg>
        {cite(2, 0, '10.8s')}
        {cite(3, 0, '14.4s', 0, 40)}{cite(3, 0, '14.4s', 6, 80)}
        {cite(5, 3, '19.52s')}{cite(5, 2, '19.52s', 6, 90)}
        {cite(6, 2, '22.88s', 0, 120)}{cite(6, 5, '22.88s', 6, 40)}
      </Svg>
      {/* the floors, as a small side elevation */}
      {floors > 0 ? <div style={{position: 'absolute', inset: 0, opacity: floors}}>
        {FL.map((y, i) => (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: FX + i * 40, top: y, width: 340 - i * 40, height: 5, borderRadius: 3, background: rgba(C.rose, 0.35 + 0.15 * i)}} />
            <div style={{position: 'absolute', left: FX - 6 + i * 40, top: y + 8, ...txt(24, 700, C.dim)}}>{i + 1} {['terms', 'types', 'kinds', '□'][i]}</div>
          </React.Fragment>
        ))}
      </div> : null}
      {liftA > 0 ? <Tx x={lerp(l5x, FX + 120, liftA)} y={lerp(l5y, FL[1] - 56, liftA)} t="A" s={s} c={C.lilac} w={700} /> : null}
      {liftS > 0 ? <Tx x={lerp(l5x + 4 * CW * s, FX + 250, liftS)} y={lerp(l5y, FL[2] - 56, liftS)} t="∗" s={s} c={C.rose} w={700} /> : null}
      <Svg>
        <Arrow x1={FX + 150} y1={FL[1] - 34} x2={FX + 246} y2={FL[2] - 34} at="31.2s" color={C.coral} w={4} bend={-30} />
      </Svg>
       <Cap x={FX - 60} y={955} at="32.8s" s={28} c={C.coral} wt={700}>the kind of a predicate on A</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F18: a predicate, and a dependent type
export const F18: React.FC = () => {
  const S = useS();
  const X = 140, Y = 248, LH = 46, s = 28, IND = 40;
  const ap = (k: string, d = 0) => S.on(k, d) ? S.ease(k, 10, d) : 0;
  const keys: (string | null)[] = [null, null, null, null, null, null, null, '1.2s', '4.24s', '7.92s', '7.92s', '10.64s', '10.64s', '10.64s', '11.44s', '17.92s'];
  const rows: DR[] = D18.slice(0, 16).map((r, i) => {
    const k = keys[i];
    const p = k === null ? 1 : ap(k, i === 12 ? 6 : i === 13 ? 9 : 0);
    const o = i < 7 ? 0.5 : i === 12 || i === 13 ? 0.45 : 1;
    return {...r, p, o};
  });
  const carry = S.on('6.56s') ? S.ease('6.56s', 40) : 0;
  const ghost = (from: number, to: number, t: string) => carry > 0 && carry < 1 ? (
    <Tx x={lerp(rowX(X, s, IND, 1), rowX(X, s, IND, 2), carry)} y={lerp(rowY(Y, LH, s, from), rowY(Y, LH, s, to), carry)} t={t} s={s} c={C.paper} o={0.55} />
  ) : null;
  const r15x = rowX(X, s, IND, 2), r15y = rowY(Y, LH, s, 15);
  const CX = 1270;
  return (
    <>
      <H color={C.slate}>A predicate, and a dependent type</H>
      <Deriv x={X} y={Y} rows={rows} lh={LH} s={s} ind={IND} whyX={760} />
      {ghost(2, 9, 'A : ∗')}{ghost(3, 10, '∗ : □')}
      {S.on('15.52s') ? <div style={{position: 'absolute', left: X + 2 * IND + 2, top: Y + 14 * LH + LH * 0.92, width: 26, height: 4, background: C.slate, opacity: S.lin('15.52s', 8)}} /> : null}
      <Cap x={CX} y={rowY(Y, LH, s, 7)} at="1.2s" s={30} c={C.slate} wt={700}>let P be a predicate on A</Cap>
      <Cap x={CX} y={rowY(Y, LH, s, 9) + 10} at="7.92s" s={28} c={C.dim}>carried along by (weak)</Cap>
      <Cap x={CX} y={rowY(Y, LH, s, 14)} at="13.84s" s={30} c={C.lilac} wt={700}>a statement about x</Cap>
      <Cap x={CX} y={rowY(Y, LH, s, 15) + 6} at="25.28s" s={30} c={C.coral} wt={700}>a real dependent type</Cap>
      <Svg>
        <Wire x1={r15x + 1.5 * CW * s} y1={r15y + 4} x2={r15x + 10.5 * CW * s} y2={r15y + 4} h={22} p={S.on('23.8s') ? S.ease('23.8s', 14) : 0} w={3} />
      </Svg>
    </>
  );
};

// ---------------------------------------------------------------- F19: an inhabitant
export const F19: React.FC = () => {
  const S = useS();
  const ap = (k: string, d = 0) => S.on(k, d) ? S.ease(k, 10, d) : 0;
  const LX = 220, LY = 430, LLH = 70, ls = 32;
  const left: DR[] = [
    {d: 0, flag: true, t: 'x : A', p: ap('3.6s')},
    {d: 1, flag: true, t: 'y : P x', p: ap('3.6s', 6)},
    {d: 2, n: '(13)', t: 'P x : ∗', p: ap('5.52s')},
    {d: 1, n: '(14)', t: 'P x → P x : ∗', p: ap('6.72s')},
    {d: 0, n: '(15)', t: '{c|Π}x : A. P x → P x : ∗', p: ap('12s')},
  ];
  // right column: the term, built in shells
  const s = 30, cw = CW * s, RY = 640, Xc = 1080 + 18 * cw;
  const sh1 = S.on('24.08s') ? S.ease('24.08s', 14) : 0;
  const sh2 = S.on('done') ? S.ease('done', 14) : 0;
  const dock = S.on('31.68s') ? S.ease('31.68s', 26) : 0;
  const num = S.on('27.2s') ? '(18)' : S.on('24.08s') ? '(17)' : '(16)';
  const ty = S.on('31.68s') ? '' : S.on('done') ? '' : S.on('24.08s') ? ' : P x → P x' : ' : P x';
  const fl = (k: string, d = 0) => S.on(k, d) ? S.ease(k, 12, d) : 0;
  const r15x = rowX(LX, ls, 46, 0), r15y = rowY(LY, LLH, ls, 4);
  return (
    <>
      <H color={C.blue}>An inhabitant</H>
      {/* the outer flags, over both columns */}
      {[['A : ∗', 0], ['P : A → ∗', 1]].map(([t, i]) => (
        <React.Fragment key={t as string}>
          <div style={{position: 'absolute', left: 110 + (i as number) * 40, top: 240 + (i as number) * 56, padding: '2px 14px', borderRadius: 6, border: `2px solid ${C.slate}`, background: rgba(C.slate, 0.14)}}><Tx x={0} y={0} t={t as string} s={30} c={C.paper} style={{position: 'relative'}} /></div>
          <div style={{position: 'absolute', left: 120 + (i as number) * 40, top: 292 + (i as number) * 56, width: 4, height: 700 - (i as number) * 56, background: C.slate, borderRadius: 2}} />
        </React.Fragment>
      ))}
      <div style={{position: 'absolute', left: LX, top: 360, ...txt(30, 800, C.lilac)}}>the type</div>
      <div style={{position: 'absolute', left: 1000, top: 360, opacity: S.on('term') ? S.lin('term', 10) : 0.35, ...txt(30, 800, C.blue)}}>the term</div>
      <div style={{position: 'absolute', left: 960, top: 360, width: 2, height: 620, background: rgba('#ffffff', 0.08)}} />
      <Deriv x={LX} y={LY} rows={left} lh={LLH} s={ls} ind={46} />
      {S.on('10.64s') ? <div style={{position: 'absolute', left: LX + 2, top: LY + 3 * LLH + LLH * 0.92, width: 26, height: 4, background: C.slate, opacity: S.lin('10.64s', 8)}} /> : null}
      {/* flags rise again over the right column */}
      {S.on('19.52s') ? <>
        <div style={{position: 'absolute', left: 1000, top: 430 + (1 - fl('19.52s')) * 20, opacity: fl('19.52s'), padding: '2px 14px', borderRadius: 6, border: `2px solid ${C.slate}`, background: rgba(C.slate, 0.14)}}><Tx x={0} y={0} t="x : A" s={28} c={C.paper} style={{position: 'relative'}} /></div>
        <div style={{position: 'absolute', left: 1040, top: 500 + (1 - fl('19.52s', 6)) * 20, opacity: fl('19.52s', 6), padding: '2px 14px', borderRadius: 6, border: `2px solid ${C.slate}`, background: rgba(C.slate, 0.14)}}><Tx x={0} y={0} t="y : P x" s={28} c={C.paper} style={{position: 'relative'}} /></div>
        <div style={{position: 'absolute', left: 1004, top: 476, width: 4, height: (RY + 60 - 476) * fl('19.52s') * (1 - sh2), background: C.slate, opacity: 1 - sh2}} />
        <div style={{position: 'absolute', left: 1044, top: 546, width: 4, height: (RY + 60 - 546) * fl('19.52s', 6) * (1 - sh1), background: C.slate, opacity: 1 - sh1}} />
      </> : null}
      {S.on('21.6s') ? <>
        <div style={{position: 'absolute', left: 1080 - 4 * cw - 20, top: RY + 6, ...txt(26, 700, C.dim, true)}}>{num}</div>
        <div style={{position: 'absolute', left: Xc - 6, top: RY - 6, width: cw + 12, height: s * 1.3 + 12, borderRadius: 8, background: rgba(C.paper, 0.15), border: `2px solid ${rgba(C.paper, 0.6)}`, opacity: S.lin('21.6s', 10)}} />
        <Tx x={Xc} y={RY} t="y" s={s} c={C.paper} w={700} o={S.lin('21.6s', 10)} />
        <Tx x={Xc + cw} y={RY} t={ty} s={s} c={C.lilac} />
      </> : null}
      {sh1 > 0 ? <>
        <div style={{position: 'absolute', left: Xc - 10 * cw - 12, top: RY - 14, width: 11 * cw + 24, height: s * 1.3 + 28, borderRadius: 12, border: `3px solid ${C.blue}`, opacity: sh1, transform: `scale(${1.25 - 0.25 * sh1})`}} />
        <Tx x={Xc - 10 * cw} y={RY} t="{b|λy : P x.}" s={s} o={sh1} />
      </> : null}
      {sh2 > 0 ? <>
        <div style={{position: 'absolute', left: Xc - 18 * cw - 24, top: RY - 26, width: 19 * cw + 48, height: s * 1.3 + 52, borderRadius: 16, border: `3px solid ${C.blue}`, opacity: sh2, transform: `scale(${1.2 - 0.2 * sh2})`}} />
        <Tx x={Xc - 18 * cw} y={RY} t="{b|λx : A.}" s={s} o={sh2} />
      </> : null}
      {dock > 0 ? <Tx x={lerp(r15x + 0, Xc + 4 * cw, dock)} y={lerp(r15y, RY, dock)} t="{c|Π}x : A. P x → P x" s={lerp(ls, s, dock)} c={C.lilac} /> : null}
      {dock > 0 ? <Tx x={Xc + cw} y={RY} t=" :" s={s} c={C.lilac} o={dock} /> : null}
      <Cap x={1000} y={RY + 110} at="24.08s" s={28} c={C.dim}>abstract over y …</Cap>
      <Cap x={1240} y={RY + 110} at="done" s={28} c={C.dim}>… then over x</Cap>
      <Cap x={1000} y={RY + 170} at="31.68s" d={20} s={30} c={C.lilac} wt={700}>line (15)'s type, now inhabited</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F20: two floors, and the short version
const BOX = new Set(['(2)', '(3)', '(5)', '(6)', '(7)', '(8)']);
const KEEP = new Set(['(11)', '(16)', '(17)', '(18)']);
// the shortened derivation: [row index in D18, depth, slot]
const SHORT: [number, number][] = [[1, 0], [7, 1], [11, 2], [14, 3], [22, 3], [23, 4], [24, 3], [25, 2]];
export const F20: React.FC = () => {
  const S = useS();
  const X = 700, Y = 246, LH = 29, s = 22, IND = 30;
  const LH2 = 52, Y2 = 300;
  const box = S.on('2.96s') ? S.ease('2.96s', 18) : 0;
  const star = S.on('star') ? S.ease('star', 18) : 0;
  const back = S.on('short') ? S.ease('short', 16) : 0;
  const bl = S.on('12.56s') ? S.ease('12.56s', 45) : 0;
  const skip = S.on('13.76s') ? S.ease('13.76s', 20) : 0;
  const swapped = S.on('13.76s', 22);
  const kind = (r: DR) => r.flag ? 'flag' : r.n === '(1)' || r.n === '(11)' ? 'mid' : BOX.has(r.n!) ? 'box' : 'star';
  const dxOf = (r: DR) => { const k = kind(r); return (k === 'box' ? 380 * box : k === 'star' ? -420 * star : 0) * (1 - back); };
  const sharp = (r: DR) => r.flag || KEEP.has(r.n!);
  const slotOf = (i: number) => SHORT.findIndex(([j]) => j === i);
  const full = (keepSharp: boolean): DR[] => D18.map((r, i) => {
    const shp = sharp(r);
    if (shp !== keepSharp) return {...r, why: undefined, p: 0};
    const sl = slotOf(i);
    let dy = 0, o = 1;
    if (keepSharp) {
      if (sl >= 0) dy = (Y2 - Y + sl * LH2 - i * LH) * skip;
      else o = 1 - skip;
    }
    return {...r, why: undefined, dx: dxOf(r), dy, o, p: 1};
  });
  const fxOn = bl > 0.01 && skip < 1;
  const count = S.on('17.68s') ? Math.round(lerp(18, 4, S.ease('17.68s', 16))) : 18;
  const wf = D18.filter(r => !r.flag && !KEEP.has(r.n!));
  const dialRow = (r: DR, i: number) => {
    if (r.flag || r.n === '(1)' || r.n === '(11)') return null;
    const isBox = BOX.has(r.n!);
    const x = X + r.d * IND + dxOf(r) - 66;
    return (
      <div key={i} style={{position: 'absolute', left: x, top: Y + i * LH + 2, display: 'flex', alignItems: 'center', gap: 6, opacity: 1 - back}}>
        <svg width={24} height={24}><circle cx={12} cy={12} r={10} fill={rgba(C.rose, 0.12)} stroke={C.rose} strokeWidth={2} /><line x1={12} y1={12} x2={isBox ? 18 : 6} y2={5} stroke={C.rose} strokeWidth={2.5} strokeLinecap="round" /></svg>
        <span style={{...txt(22, 700, C.rose, true)}}>{isBox ? '□' : '∗'}</span>
      </div>
    );
  };
  return (
    <>
      <H color={C.rose}>Two floors, and the short version</H>
      {!swapped ? <>
        <Fx x={0} y={0} w={1920} h={1080} effects={fxOn ? [blur({radius: 9 * bl})] : []} style={{opacity: 1 - skip}}>
          <Deriv x={X} y={Y} rows={full(false)} lh={LH} s={s} ind={IND} />
        </Fx>
        <Deriv x={X} y={Y} rows={full(true)} lh={LH} s={s} ind={IND} />
        {D18.map((r, i) => dialRow(r, i))}
      </> : (
        <Deriv x={X} y={Y2} lh={LH2} s={s} ind={IND} rows={SHORT.map(([j, d]) => ({...D18[j], d, why: undefined}))} />
      )}
      <Cap x={1240} y={250} at="8.88s" out="short" s={30} c={C.rose} wt={700}>□: about kinds</Cap>
      <Cap x={120} y={250} at="8.88s" out="short" s={30} c={C.rose} wt={700}>∗: the rest</Cap>
      <Cap x={120} y={300} at="8.88s" out="short" s={26} c={C.dim}>one set of rules, two floors</Cap>
      {S.on('16.12s') ? <div style={{position: 'absolute', left: 160, top: 420, opacity: S.lin('16.12s', 10), ...txt(150, 800, count === 4 ? C.green : C.text, true)}}>{count}</div> : null}
      <Cap x={160} y={620} at="16.12s" s={30} c={C.dim}>numbered lines</Cap>
      {/* the routine checks come back, filled in */}
      {S.on('18.8s') ? wf.map((r, i) => {
        const fill = S.on('19.36s', i * 2) ? S.lin('19.36s', 6, i * 2) : 0;
        return (
          <div key={i} style={{position: 'absolute', left: 1500, top: 300 + i * 46, width: 290, height: 38, borderRadius: 6, border: `2px dashed ${rgba(C.dim, 0.6)}`, opacity: S.lin('18.8s', 10) * 0.85}}>
            <Tx x={10} y={4} t={`${r.n} ${r.t.replace(/\{[a-z]\|([^}]*)\}/g, '$1')}`.slice(0, 20)} s={22} c={C.dim} o={fill} />
          </div>
        );
      }) : null}
      <Cap x={1500} y={955} at="19.36s" s={28} c={C.dim}>filled in automatically</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F21: one judgement, three questions
export const F21: React.FC = () => {
  const S = useS();
  const s = 44, cw = CW * s, X = 960 - 19.5 * cw, Y = 260;
  const blank = S.on('8.48s') ? S.lin('8.48s', 10) : 0;
  const lift = S.on('11.52s') ? S.ease('11.52s', 18) : 0;
  const dis = S.on('13.6s') ? S.lin('13.6s', 18) : 0;
  const rel = S.on('15.36s') ? S.lin('15.36s', 14) : 0;
  const DX = 380, DY = 440, rows = [520, 610, 700];
  const counts = [['well typed?', '3.52s', X + 9 * cw], ['this type?', '5.6s', X + 20 * cw], ['any term of this type?', '8.48s', X + 30 * cw]];
  const verdict = S.on('9.84s') ? S.ease('9.84s', 14) : 0;
  return (
    <>
      <H color={C.amber}>One judgement, three questions</H>
      <Tx x={X} y={Y} t="{b|λx : A. λy : P x.} y" s={s} c={C.paper} o={1 - blank} />
      {blank > 0 ? <Tx x={X + 9 * cw} y={Y} t="?" s={s * 1.2} c={C.amber} w={800} center o={blank} /> : null}
      <Tx x={X + 19 * cw} y={Y} t=" : {c|Π}x : A. P x → P x" s={s} c={C.lilac} />
      <Pan x={DX} y={DY} w={1160} h={420} c={rgba(C.parch, 0.6)} fill="linear-gradient(180deg, #2b2720, #221f1a)" o={S.on('1.52s') ? S.lin('1.52s', 10) : 0} />
      {S.on('1.52s') ? <div style={{position: 'absolute', left: DX + 30, top: DY + 20, ...txt(26, 800, rgba(C.parch, 0.8)), letterSpacing: 3}}>DOCKET · LINE (18)</div> : null}
      {rows.map((y, i) => {
        if (!S.on('1.52s', i * 4)) return null;
        const [t, k, hx] = counts[i] as [string, string, number];
        const isLast = i === 2;
        const ly = isLast ? lift * 200 : 0, lx = isLast ? lift * 40 : 0;
        return (
          <div key={i} style={{position: 'absolute', left: DX + 40 + lx, top: y + ly, width: 1080}}>
            <div style={{position: 'absolute', left: 0, top: 0, ...txt(30, 700, C.parch)}}>count {i + 1}</div>
            <div style={{position: 'absolute', left: 170, top: 46, width: 820 * S.ease('1.52s', 12, i * 4), height: 2, background: rgba(C.parch, 0.4)}} />
            {S.on(k) ? <div style={{position: 'absolute', left: 170, top: -4, opacity: S.lin(k, 10) * (isLast ? 1 - dis : 1), filter: isLast && dis > 0 ? `blur(${6 * dis}px)` : undefined, ...txt(40, 700, C.text)}}>{t}</div> : null}
            {isLast && rel > 0 ? <div style={{position: 'absolute', left: 170, top: -4, opacity: rel, ...txt(40, 800, C.parch)}}>is this statement true?</div> : null}
            {S.on('9.84s') && !(isLast && lift > 0) ? <div style={{position: 'absolute', left: 960, top: -6, opacity: verdict, ...txt(44, 800, C.green)}}>✓</div> : null}
          </div>
        );
      })}
      <Svg>
        {counts.map(([, k, hx], i) => S.on(k as string) ? <line key={i} x1={DX + 210 + (i === 2 ? lift * 40 : 0)} y1={rows[i] - 4 + (i === 2 ? lift * 200 : 0)} x2={hx as number} y2={Y + s * 1.35} stroke={rgba(C.amber, 0.7 * S.lin(k as string, 10) * (i === 2 ? 1 - lift : 1))} strokeWidth={2} /> : null)}
      </Svg>
      {S.on('9.84s') ? <>
        <div style={{position: 'absolute', left: DX + 40, top: 775, width: 1080 * verdict, height: 3, background: C.green}} />
        <div style={{position: 'absolute', left: DX + 40, top: 790, opacity: verdict, ...txt(32, 700, C.green)}}>verdict: yes, yes, yes</div>
      </> : null}
    </>
  );
};
