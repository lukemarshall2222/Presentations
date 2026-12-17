// Scenes for section 7: Triangle numbers
import React from 'react';
import {dotGrid} from '@remotion/effects/dot-grid';
import {C, M, FONT, MONO, In, H, Svg, Arrow, rgba, useS} from '../kit';
import {CodeCard, Results, Term} from '../verus';
import {Fx} from '../fx';
import {Ill, Lbl, lerp, lineTop} from '../motifs';

const TRI = [
  {t: 'spec fn triangle(n: nat) -> nat', m: 's'}, {t: '    decreases n,', m: 's'}, {t: '{', m: 's'},
  {t: '    if n == 0 { 0 } else { n + triangle((n - 1) as nat) }', m: 's'}, {t: '}', m: 's'},
];
const LEM = [
  {t: 'proof fn triangle_is_monotonic(i: nat, j: nat)', m: 'p'}, {t: '    ensures', m: 'p'},
  {t: '        i <= j ==> triangle(i) <= triangle(j),', m: 'p'}, {t: '    decreases j,', m: 'p'}, {t: '{', m: 'p'},
  {t: '    if j == 0 {', m: 'p'}, {t: '    } else {', m: 'p'}, {t: '        triangle_is_monotonic(i, (j - 1) as nat);', m: 'p'},
  {t: '    }', m: 'p'}, {t: '}', m: 'p'},
];
const LOOP = [
  {t: 'fn loop_triangle(n: u32) -> (sum: u32)', m: 'e'}, {t: '    requires triangle(n as nat) <= u32::MAX,', m: 's'},
  {t: '    ensures sum == triangle(n as nat),', m: 's'}, {t: '{', m: 'e'}, {t: '    let mut sum: u32 = 0;', m: 'e'},
  {t: '    let mut idx: u32 = 0;', m: 'e'}, {t: '    while idx < n', m: 'e'}, {t: '        invariant', m: 's'},
  {t: '            idx <= n,', m: 's'}, {t: '            sum == triangle(idx as nat),', m: 's'},
  {t: '            triangle(n as nat) <= u32::MAX,', m: 's'}, {t: '        decreases n - idx,', m: 's'}, {t: '    {', m: 'e'},
  {t: '        idx = idx + 1;', m: 'e'}, {t: '        assert(sum + idx <= u32::MAX) by {', m: 'p'},
  {t: '            triangle_is_monotonic(idx as nat, n as nat);', m: 'p'}, {t: '        }', m: 'p'},
  {t: '        sum = sum + idx;', m: 'e'}, {t: '    }', m: 'e'}, {t: '    sum', m: 'e'}, {t: '}', m: 'e'},
];

// ---------------------------------------------------------------- F31 Three colours, one program
const DP = {x: 880, y: 240, w: 200, h: 160, g: 32};
const Dots: React.FC<{lit: (r: number, c: number) => number; svg: boolean}> = ({lit, svg}) => {
  const cx = DP.w / 2, cy = DP.h / 2, pts: [number, number, number, number][] = [];
  for (let gy = cy - 2 * DP.g; gy <= DP.h; gy += DP.g) for (let gx = cx - 3 * DP.g; gx <= DP.w; gx += DP.g) {
    const r = Math.round((gy - (cy - 2 * DP.g)) / DP.g), c = Math.round((gx - (cx - 2 * DP.g)) / DP.g);
    pts.push([gx, gy, r, c]);
  }
  return (
    <svg width={DP.w} height={DP.h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      {!svg ? <rect x={0} y={0} width={DP.w} height={DP.h} fill={rgba(M.sp, 0.22)} /> : null}
      {pts.map(([x, y, r, c], i) => {
        const l = c >= 0 && c <= r && r < 4 ? lit(r, c) : 0;
        return svg
          ? <circle key={i} cx={x} cy={y} r={11} fill={l > 0 ? rgba(C.amber, 0.3 + 0.7 * l) : rgba(M.sp, 0.22)} />
          : l > 0 ? <rect key={i} x={x - DP.g / 2} y={y - DP.g / 2} width={DP.g} height={DP.g} fill={rgba(C.amber, 0.3 + 0.7 * l)} /> : null;
      })}
    </svg>
  );
};

export const F31: React.FC = () => {
  const S = useS();
  // lit dots: on "plus" a 3-row triangle with a 4th row lighting under it; then 1, 3, 6, 10
  const N = S.on('9.8s') ? 4 : S.on('9.3s') ? 3 : S.on('8.7s') ? 2 : S.on('8.0s') ? 1 : 0;
  const lit = (r: number) => {
    if (S.on('8.0s')) return r < N ? (r === N - 1 ? S.lin(['8.0s', '8.7s', '9.3s', '9.8s'][N - 1], 6) : 1) : 0;
    if (S.on('6.1s')) return r < 3 ? 0.5 : r === 3 ? S.lin('6.1s', 8) : 0;
    return 0;
  };
  const fxOn = S.on('5.6s') && !S.on('10.4s');
  const dotsO = S.lin('s1', 10) * (1 - S.lin('s2', 10));
  const lifted = S.on('17.5s') && !S.on('25.0s');
  const lift = S.ease('17.5s', 16) * (1 - S.ease('24.9s', 14));
  const LX = 1100, LY = 240, LS = 20;
  const l15 = lineTop(LY, LS, 15);
  const ghostO = S.on('s4') ? 1 - S.lin('s4', 12) : 1;
  const copies = [{x: 900, y: 470, w: 300, h: 220, n: 5, t: 'j − 1', at: '35.1s'}, {x: 1250, y: 505, w: 230, h: 150, n: 3, t: 'j − 2', at: '35.9s'}];
  return (
    <>
      <H color={C.teal}>Three colours, one program</H>
      <CodeCard x={100} y={230} w={760} s={21} gut lines={TRI} hl={[{at: 's1', a: 1, b: 5, c: M.sp, until: '10.6s'}]} />
      <CodeCard x={100} y={425} w={760} s={21} gut lines={LEM} hl={[{at: '10.6s', a: 1, b: 10, c: M.pf, until: '14.6s'}, {at: '35.1s', a: 8, b: 8, c: M.pf, until: '99s'}]} />
      {ghostO > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: ghostO}}>
          <CodeCard x={LX} y={LY} w={720} s={LS} gut border={S.on('16.6s') ? M.ex : C.line}
            lines={LOOP.map((l, i) => (lifted && i >= 14 && i <= 16 ? {t: '', m: l.m} : l))}
            marks={[{at: '21.0s', line: 18, a: 14, b: 23, out: '32.7s'}]} />
          {S.on('16.6s') ? <div style={{position: 'absolute', left: LX, top: LY, width: 720, height: 22 * LS * 1.45 + 30, borderRadius: 16, boxShadow: `0 0 ${30 * (1 - S.lin('16.6s', 30))}px ${M.ex}`}} /> : null}
          {lift > 0 && S.on('17.5s') ? (
            <div style={{position: 'absolute', left: lerp(LX, 100, lift), top: lerp(l15 - 2 - LS * 0.5, 790, lift)}}>
              <CodeCard x={0} y={0} w={720} s={LS} gut border={M.pf} lines={LOOP.slice(14, 17)} />
            </div>
          ) : null}
          <In at="21.0s" out="24.7s" x={100} y={920} w={760}>
            <div style={{fontFamily: MONO, fontSize: 24, color: C.text}}><span style={{color: M.bad, fontWeight: 700}}>error</span>: possible arithmetic underflow/overflow</div>
          </In>
          {/* the dot-grid triangle (illustration) */}
          {dotsO > 0 ? (
            <div style={{position: 'absolute', left: DP.x, top: DP.y, width: DP.w, height: DP.h, opacity: dotsO, borderRadius: 10, overflow: 'hidden', border: `2px solid ${rgba(M.sp, 0.4)}`}}>
              {fxOn
                ? <Fx x={0} y={0} w={DP.w} h={DP.h} effects={[dotGrid({dotSize: 22, gridSize: DP.g})]}><Dots lit={(r) => lit(r)} svg={false} /></Fx>
                : <Dots lit={(r) => lit(r)} svg />}
            </div>
          ) : null}
          {N > 0 && dotsO > 0 ? <div style={{position: 'absolute', left: DP.x, top: DP.y + DP.h + 10, opacity: dotsO, fontFamily: MONO, fontSize: 24, color: C.amber}}>{[1, 3, 6, 10].slice(0, N).join(', ')}</div> : null}
          <Ill x={DP.x} y={DP.y - 30} at="s1" out="s2" />
          {/* ceiling and bars (illustration) */}
          {S.on('27.4s') ? (
            <Svg style={{opacity: S.lin('27.4s', 10)}}>
              <line x1={880} y1={560} x2={1080} y2={560} stroke={M.bad} strokeWidth={4} strokeDasharray="12 8" />
              <text x={880} y={540} fill={M.bad} fontFamily={MONO} fontSize={24}>u32::MAX</text>
              {[1, 3, 6, 10, 15].map((v, i) => {
                const last = i === 4, p = last ? S.ease('27.4s', 14) : S.ease('29.9s', 12, i * 3);
                const h = (v / 15) * 280 * p;
                return <rect key={i} x={890 + i * 38} y={880 - h} width={28} height={h} rx={4} fill={last ? M.sp : rgba(M.sp, 0.5)} />;
              })}
              <text x={880} y={914} fill={C.dim} fontFamily={MONO} fontSize={22}>partial sums</text>
            </Svg>
          ) : null}
          <Lbl x={880} y={598} s={22} c={M.sp} mono at="27.4s">triangle(n)</Lbl>
          <Ill x={880} y={940} at="27.4s" />
        </div>
      ) : null}
      {/* the lemma's shrinking copies (illustration) */}
      {copies.map((cp, i) => S.on(cp.at) ? (
        <div key={i} style={{position: 'absolute', left: cp.x, top: cp.y, width: cp.w, height: cp.h, boxSizing: 'border-box', borderRadius: 12, border: `2px solid ${M.pf}`, background: '#111318', padding: 12, opacity: S.lin(cp.at, 10), transform: `scale(${0.8 + 0.2 * S.ease(cp.at, 12)})`, transformOrigin: '0 50%'}}>
          <div style={{fontFamily: MONO, fontSize: 24, color: M.pf, marginBottom: 10}}>{cp.t}</div>
          {[0.8, 0.4, 0.65, 0.3, 0.7].slice(0, cp.n).map((wd, k) => <div key={k} style={{width: wd * (cp.w - 30), height: 6, borderRadius: 3, background: rgba(M.pf, 0.45), marginBottom: cp.h / 14, marginLeft: k % 2 ? 14 : 0}} />)}
        </div>
      ) : null)}
      {S.on('36.4s') ? <div style={{position: 'absolute', left: 1530, top: 555, fontFamily: MONO, fontSize: 30, color: M.pf, opacity: S.lin('36.4s', 8)}}>…</div> : null}
      {S.on('36.9s') ? (
        <div style={{position: 'absolute', left: 1620, top: 540, width: 120, height: 90, boxSizing: 'border-box', borderRadius: 10, border: `2px solid ${M.pf}`, background: '#111318', padding: '6px 12px', opacity: S.lin('36.9s', 10)}}>
          <div style={{fontFamily: MONO, fontSize: 24, color: M.pf}}>0</div>
          <div style={{fontFamily: MONO, fontSize: 24, color: C.text}}>{'{ }'}</div>
        </div>
      ) : null}
      <Ill x={1600} y={440} at="35.1s" />
      {S.on('39.4s') ? (
        <Svg>
          <Arrow at="39.4s" x1={760} y1={lineTop(425, 21, 8) + 14} x2={895} y2={580} color={M.pf} w={4} bend={-30} />
          <Arrow at="39.4s" d={4} x1={1204} y1={580} x2={1245} y2={580} color={M.pf} w={4} />
          <Arrow at="39.4s" d={8} x1={1484} y1={580} x2={1524} y2={580} color={M.pf} w={4} />
          <Arrow at="39.4s" d={12} x1={1574} y1={580} x2={1614} y2={580} color={M.pf} w={4} />
        </Svg>
      ) : null}
      <Lbl x={900} y={760} s={28} c={C.text} at="39.4s" width={900}>each call is the induction hypothesis</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F32 What ships
export const F32: React.FC = () => {
  const S = useS();
  const outs: Record<number, string> = {2: '13.4s', 3: '14.0s', 8: '14.9s', 9: '14.9s', 10: '14.9s', 11: '14.9s', 12: '15.8s', 13: '15.8s', 15: '17.5s', 16: '17.5s', 17: '17.5s'};
  const count = S.on('17.5s') ? 10 : S.on('15.8s') ? 13 : S.on('14.9s') ? 15 : S.on('14.0s') ? 19 : S.on('13.4s') ? 20 : 21;
  const lines = LOOP.map((l, i) => {
    const n = i + 1;
    if (n === 7 && S.on('15.8s')) return {t: '    while idx < n {', m: 'e'};
    return outs[n] ? {...l, out: outs[n]} : l;
  });
  const fold = S.ease('10.3s', 16);
  const v = Math.round(5 * S.lin('3.8s', 14));
  const ship = S.ease('23.2s', 22);
  const lid = S.ease('23.2s', 14, 20);
  const CX = 1000, CY = 540, CW = 840, CH = 410;
  return (
    <>
      <H color={C.blue}>What ships</H>
      <div style={{position: 'absolute', left: lerp(100, CX + 25, ship), top: lerp(250, CY + 30, ship)}}>
        <CodeCard x={0} y={0} w={790} s={22} gut lines={lines} hl={[{at: '20.6s', a: 1, b: 21, c: M.ex, until: '23.2s'}]} />
        {S.on('s2') ? (
          <div style={{position: 'absolute', left: 620, top: -52, whiteSpace: 'nowrap', ...{borderRadius: 10, border: `2px solid ${count === 10 && S.on('20.6s') ? C.amber : C.line}`, background: '#1a1d24', padding: '2px 12px'}, fontFamily: MONO, fontSize: 24, color: count === 10 && S.on('20.6s') ? C.amber : C.text, opacity: S.lin('s2', 8) * (1 - S.lin('23.2s', 8))}}>{count} lines</div>
        ) : null}
      </div>
      <Term at="s1" out="s2" x={960} y={250} w={860} s={22} rows={[{t: 'verus triangle.rs --compile', cmd: true, at: 0}, {t: ' ', at: '3.8s'}]} />
      {S.on('3.8s') && !S.on('s2') ? <div style={{position: 'absolute', left: 990, top: 336}}><Results v={v} e={0} s={22} /></div> : null}
      {S.on('s2') && fold < 1 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translateX(${fold * 900}px) scaleY(${1 - fold})`, transformOrigin: '50% 700px', opacity: S.lin('s2', 10) * (1 - fold)}}>
          <CodeCard x={960} y={330} w={860} s={22} gut lines={TRI} />
          <CodeCard x={960} y={540} w={860} s={22} gut lines={LEM} />
        </div>
      ) : null}
      {/* the crate (illustration) */}
      {S.on('22.4s') ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('22.4s', 10)}}>
          <div style={{position: 'absolute', left: CX, top: CY, width: CW, height: CH, boxSizing: 'border-box', border: `4px solid ${C.amber}`, borderTop: 'none', borderRadius: '0 0 16px 16px', background: rgba(C.amber, 0.05)}} />
          <div style={{position: 'absolute', left: CX - 10, top: CY - 8, width: CW + 20, height: 16, borderRadius: 8, background: C.amber, transformOrigin: '10px 8px', transform: `rotate(${lerp(-30, 0, lid)}deg)`}} />
          <div style={{position: 'absolute', left: CX - 170, top: CY + CH / 2 - 20, width: 150, textAlign: 'right', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.amber}}>binary</div>
          {S.on('23.2s') && lid >= 1 ? <div style={{position: 'absolute', left: CX + 4, top: CY + 8, width: CW - 8, height: CH - 12, borderRadius: '0 0 12px 12px', background: rgba(C.amber, 0.12 * S.lin('23.2s', 10, 34))}} /> : null}
        </div>
      ) : null}
      <Ill x={CX + CW - 150} y={CY - 50} at="22.4s" />
      {S.on('25.4s') ? (
        <div style={{position: 'absolute', left: CX + 40, top: 250, opacity: 0.6 * S.lin('25.4s', 10) * (1 - S.lin('26.7s', 12))}}>
          {[0.74, 0.6, 0.12, 0.2, 0.38, 0.58, 0.62, 0.38, 0.6, 0.85, 0.12].map((wd, i) => (
            <div key={i} style={{marginLeft: [0, 0, 0, 0, 0.1, 0.1, 0.1, 0.06, 0.06, 0.1, 0.06][i] * 600, width: wd * 600, height: 14, marginBottom: 8, borderRadius: 6, border: `2px dashed ${rgba(C.text, 0.7)}`}} />
          ))}
        </div>
      ) : null}
      <Lbl x={100} y={850} s={30} c={C.text} at="24.2s" width={900}>Everything else was the argument for why it's right.</Lbl>
    </>
  );
};
