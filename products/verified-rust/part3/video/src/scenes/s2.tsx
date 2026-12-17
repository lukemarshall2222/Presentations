// Scenes for section 2: forall and exists
import React from 'react';
import {pattern} from '@remotion/effects/pattern';
import {C, M, MONO, H, Svg, rgba, useS, rnd} from '../kit';
import {Fx, Illus} from '../fx';
import {PCode, Cells, Cap, QBadge, Machine, lerp, txt, useFade, useTrack} from '../motifs';

// ---------------------------------------------------------------- F04 Three ways to say "all even"
export const F04: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const track = useTrack();
  const RY = 760, X0 = 100, GAP = 8;
  // the shared cell row: 5 cells, a sixth on "exactly", back to 5 for the recursion, then 12 and 20
  const n6 = S.on('8.8s') && !S.on('s2') ? S.ease('8.8s', 14) : 0;
  const g12 = S.ease('34.2s', 16), g20 = S.ease('34.2s', 16, 26);
  const cw = lerp(100, 78, g20);
  const nShow = 20;
  const cellO = (i: number) => i < 5 ? 1 : i === 5 ? Math.max(n6, g12) : i < 12 ? g12 : g20;
  const cx = (i: number) => X0 + i * (cw + GAP);
  const lift = (i: number) => (i === 4 && S.on('24.6s') ? 50 * S.ease('24.6s', 12) : 0) + (i === 3 && S.on('25.4s') ? 50 * S.ease('25.4s', 12) : 0);
  const peeled = (i: number) => (i === 4 && S.on('24.6s')) || (i === 3 && S.on('25.4s'));
  const brRight = track([[0, 3], ['24.6s', 3], ['25.4s', 2]], 10);
  const rec = S.on('s2') && !S.on('s3');
  const sz = 22, lh = 33;
  const c1y = 240;
  return (
    <>
      <H color={C.violet}>Three ways to say "all even"</H>
      {/* card 1: one requires line per element */}
      <PCode x={100} y={c1y} w={440} s={sz} at="s1" o={S.on('s2') ? 0.5 : 1} lines={[
        {t: 'requires', m: 'p'},
        ...[0, 1, 2, 3, 4].map(k => ({t: `    is_even(s[${k}]),`, m: 'p' as const})),
      ]} />
      {S.on('s1') && !S.on('s2') ? (
        <Svg>
          {[0, 1, 2, 3, 4].map(k => {
            const y = c1y + 11 + (k + 1) * lh + lh / 2, xr = 380 + 30 * k;
            return <polyline key={k} points={`${100 + 48 + 18 * 13.2},${y} ${xr},${y} ${xr},${500} ${cx(k) + 50},${RY - 6}`} fill="none" stroke={rgba(C.teal, 0.7)} strokeWidth={2} opacity={S.lin('s1', 10, k * 3)} />;
          })}
        </Svg>
      ) : null}
      {/* card 2: the recursive spec function */}
      <PCode x={570} y={c1y} w={600} s={sz} at="s2" o={S.on('s3') ? 0.5 : 1} lines={[
        {t: 'spec fn all_evens(s: Seq<int>) -> bool', m: 's'},
        {t: '    decreases s.len(),', m: 's'},
        {t: '{', m: 's'},
        {t: '    if s.len() == 0 { true }', m: 's'},
        {t: '    else { is_even(s.last())', m: 's'},
        {t: '        && all_evens(s.drop_last()) }', m: 's'},
        {t: '}', m: 's'},
      ]} />
      {rec ? (
        <div style={{position: 'absolute', left: 590, top: 520, opacity: S.lin('s2', 12), display: 'flex', alignItems: 'center', gap: 14}}>
          <span style={txt(26, 700, C.violet)}>fuel 2</span>
          {[0, 1].map(k => {
            const gone = k === 1 ? S.on('24.6s') : S.on('25.4s');
            return <div key={k} style={{width: 44, height: 26, borderRadius: 6, border: `2.5px solid ${C.violet}`, background: gone ? 'transparent' : rgba(C.violet, 0.6)}} />;
          })}
          {S.on('26.6s') ? <span style={{...txt(26, 600, C.dim), opacity: S.lin('26.6s', 10)}}>would need 5</span> : null}
        </div>
      ) : null}
      {/* card 3: one forall */}
      <PCode x={1200} y={c1y} w={560} s={sz} at="s3" lines={[
        {t: 'forall|i: int| 0 <= i < s.len()', m: 's', gold: [{a: 0, b: 6, at: '36.7s', c: C.teal}]},
        {t: '    ==> is_even(s[i])', m: 's'},
      ]} />
      {/* the shared row */}
      <Cells x={X0} y={RY} n={nShow} cw={cw} gap={GAP} cell={i => {
        const o = cellO(i);
        if (o <= 0) return {o: 0};
        if (i === 5 && !S.on('s2')) return {o, bd: C.slate, dash: true, txt: <span style={txt(30, 800, C.slate)}>?</span>};
        if (rec && peeled(i)) return {o, lift: lift(i), bd: C.violet, txt: <span style={txt(24, 700, C.violet, true)}>even</span>};
        if (rec && i === 4 && S.on('13.5s')) return {o, bd: C.violet, bg: rgba(C.violet, 0.2)};
        if (rec && i === 0 && S.on('26.6s')) return {o, bd: C.slate, txt: <span style={txt(30, 800, C.slate)}>?</span>};
        return {o};
      }} />
      <Cap x={cx(5) - 40} y={RY + 116} at="8.8s" out="s2" s={26} c={C.slate}>only for length 5</Cap>
      {rec && S.on('15.9s') ? (
        <>
          <Svg><path d={`M${X0},${RY + 112} v14 H${cx(brRight) + cw} v-14`} fill="none" stroke={C.violet} strokeWidth={4} opacity={S.lin('15.9s', 10)} /></Svg>
          <div style={{position: 'absolute', left: X0, top: RY + 136, opacity: S.lin('15.9s', 10), ...txt(24, 700, C.violet, true)}}>all_evens(s.drop_last())</div>
        </>
      ) : null}
      {S.on('s3') ? (
        <>
          <Svg><line x1={X0} y1={RY + 118} x2={cx(lerp(4, lerp(11, 19, g20), g12)) + cw} y2={RY + 118} stroke={C.teal} strokeWidth={5} strokeLinecap="round" opacity={S.lin('s3', 10)} /></Svg>
          <Cap x={X0} y={RY + 134} at="s3" s={26} c={C.teal}>one statement, any length: nothing peels</Cap>
        </>
      ) : null}
      <Illus x={1590} y={150} at="8.8s" />
    </>
  );
};

// ---------------------------------------------------------------- F05 An and that never ends
const TW = 180, TH = 92;
const Tile: React.FC<{op: string; glow?: number}> = ({op, glow = 0}) => (
  <div style={{position: 'absolute', left: 6, top: 6, width: TW - 12, height: TH - 12, borderRadius: 12, background: glow ? rgba(C.green, 0.25) : '#262b35', border: `2.5px solid ${glow ? C.green : C.violet}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, boxSizing: 'border-box'}}>
    <span style={txt(28, 700, C.text, true)}>f(·)</span><span style={txt(28, 700, C.teal, true)}>{op}</span>
  </div>
);
/** A strip of tiles, drawn by `pattern` while it runs and as plain repeated DOM outside its window. */
const Strip: React.FC<{y: number; op: string; scroll: number; fx: boolean; reveal: number; o?: number}> = ({y, op, scroll, fx, reveal, o = 1}) => {
  const W = 1920;
  const off = ((scroll % TW) + TW) % TW;
  const clip = `inset(0 ${(1 - reveal) * 50}% 0 ${(1 - reveal) * 50}%)`;
  return (
    <div style={{position: 'absolute', left: 0, top: y, width: W, height: TH, clipPath: clip, opacity: o}}>
      {fx ? (
        <Fx x={0} y={0} w={W} h={TH} effects={[pattern({scale: 1, cropRight: W - TW, offsetU: off / W, wrap: true})]}>
          <Tile op={op} />
        </Fx>
      ) : (
        Array.from({length: 13}, (_, k) => <div key={k} style={{position: 'absolute', left: off + (k - 1) * TW, top: 0, width: TW, height: TH}}><Tile op={op} /></div>)
      )}
    </div>
  );
};
export const F05: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const track = useTrack();
  const MK = 960; // the fixed marker
  // which tile index sits under the marker
  const at = S.f;
  const kf: [number, number][] = [[S.at('6.8s'), -4], [S.at('10.5s'), 0], [S.at('11.1s'), 1], [S.at('18.2s'), 4]];
  let idx = -4;
  for (let i = 1; i < kf.length; i++) if (at >= kf[i - 1][0]) idx = lerp(kf[i - 1][1], kf[i][1], Math.min(1, (at - kf[i - 1][0]) / (kf[i][0] - kf[i - 1][0])));
  const scroll = MK - TW / 2 - idx * TW; // x of tile 0's left edge
  const fxOn = S.on('6.8s') && !S.on('18.2s');
  const reveal = S.on('6.8s') ? S.ease('6.8s', S.at('11.8s') - S.at('6.8s')) : 0;
  const lift = S.ease('2.6s', 16);
  const jam = S.on('20.2s') ? S.ease('20.2s', 20) : 0;
  const UY = 400, LY = 600;
  const zx = 1580, zy = 690;
  // the pile at the intake: tiles stacked against the opening
  const pile = Array.from({length: 9}, (_, k) => ({x: zx + 10 + (k % 3) * 70 + rnd('px' + k) * 20, y: zy - 60 - Math.floor(k / 3) * 46 - rnd('py' + k) * 10, r: (rnd('pr' + k) - 0.5) * 30}));
  const bet = S.on('32.8s') ? S.ease('32.8s', 30) : 0;
  return (
    <>
      <H color={C.violet}>An and that never ends</H>
      <PCode x={100} y={240} w={560} s={30} at={0} lines={[{t: 'forall|i: int| f(i)', m: 's', o: 1 - 0.5 * lift}]} />
      {/* the single tile, lifting out of the card */}
      {S.on('2.6s') && !S.on('6.8s') ? <div style={{position: 'absolute', left: lerp(380, MK - TW / 2, lift), top: lerp(250, UY, lift), width: TW, height: TH}}><Tile op="&&" /></div> : null}
      {S.on('6.8s') ? <Strip y={UY} op="&&" scroll={scroll} fx={fxOn} reveal={reveal} o={1 - 0.75 * jam} /> : null}
      {/* the index ruler: plain DOM, scrolling with the strip */}
      {S.on('6.8s') ? (
        <div style={{position: 'absolute', left: 0, top: UY + TH + 6, width: 1920, height: 40, opacity: reveal * (1 - jam), clipPath: `inset(0 ${(1 - reveal) * 50}% 0 ${(1 - reveal) * 50}%)`}}>
          {Array.from({length: 30}, (_, k) => k - 12).map(i => {
            const x = scroll + i * TW + TW / 2;
            if (x < 20 || x > 1900) return null;
            return <div key={i} style={{position: 'absolute', left: x - 40, width: 80, textAlign: 'center', ...txt(26, 700, Math.abs(x - MK) < TW / 2 ? C.text : C.dim, true)}}>{i}</div>;
          })}
        </div>
      ) : null}
      {S.on('6.8s') && !S.on('20.2s') ? <Svg><polygon points={`${MK - 14},${UY - 26} ${MK + 14},${UY - 26} ${MK},${UY - 6}`} fill={C.text} opacity={reveal} /></Svg> : null}
      <Cap x={1880 - 420} y={UY - 70} w={420} at="11.8s" out="s3" s={26} c={C.dim} style={{textAlign: 'right'}}>forever, both ways</Cap>
      {/* the or strip */}
      {S.on('15.4s') ? <Strip y={LY} op="||" scroll={scroll + TW / 2} fx={fxOn} reveal={S.ease('15.4s', 16)} o={1 - jam} /> : null}
      {S.on('17.4s') && !S.on('20.2s') ? (
        <>
          <div style={{position: 'absolute', left: scroll + TW / 2 + 2 * TW, top: LY, width: TW, height: TH, opacity: S.lin('17.4s', 8)}}><Tile op="||" glow={1} /></div>
          <Cap x={scroll + TW / 2 + 2 * TW} y={LY + TH + 10} at="17.4s" s={26} c={C.green}>at least one</Cap>
        </>
      ) : null}
      <Cap x={100} y={UY - 60} at="6.8s" out="s3" s={26} c={C.violet}>forall: an and that never ends</Cap>
      <Cap x={100} y={LY - 56} at="15.4s" out="s3" s={26} c={C.violet}>exists: an or that never ends</Cap>
      {/* the solver: jammed, then a bet */}
      <Machine x={zx} y={zy} at="s3" />
      {S.on('20.2s') ? pile.map((p, k) => {
        const chosen = k < 3;
        const tO = S.lin('20.2s', 8, k * 3) * (chosen ? 1 : 1 - bet);
        const tx = chosen ? lerp(p.x, zx + 60 + k * 50, bet) : p.x, ty = chosen ? lerp(p.y, zy - 40 - bet * 30 + (bet > 0.95 ? (bet - 0.95) * 600 : 0), bet) : p.y;
        return <div key={k} style={{position: 'absolute', left: tx, top: ty, width: TW * 0.7, height: TH * 0.7, opacity: tO * (bet > 0 && chosen ? 1 - S.lin('32.8s', 10, 34) : 1), transform: `rotate(${chosen ? p.r * (1 - bet) : p.r}deg) scale(0.7)`, transformOrigin: '0 0'}}><Tile op="&&" /></div>;
      }) : null}
      {S.on('32.8s') ? (
        <Svg>
          {/* tongs: two arms meeting at a hinge */}
          {(() => {
            const hx = lerp(zx + 200, zx + 130, bet), hy = lerp(zy - 260, zy - 150, bet);
            return (
              <g opacity={S.lin('32.8s', 8) * (1 - S.lin('32.8s', 10, 40))}>
                <path d={`M${hx},${hy} L${hx - 120},${hy + 120}`} stroke={C.slate} strokeWidth={10} strokeLinecap="round" />
                <path d={`M${hx},${hy} L${hx + 20},${hy + 130}`} stroke={C.slate} strokeWidth={10} strokeLinecap="round" />
                <circle cx={hx} cy={hy} r={10} fill={C.slate} />
              </g>
            );
          })()}
        </Svg>
      ) : null}
      <Cap x={760} y={760} w={760} at="27.1s" s={30} c={C.text}>undecidable: no method can settle every statement</Cap>
      <Cap x={760} y={860} w={760} at="32.8s" s={30} c={C.dim}>only what the proof seems to need</Cap>
      {S.on('39.8s') ? <div style={{position: 'absolute', left: 760, top: 910, opacity: S.lin('39.8s', 8), transform: `scale(${0.8 + 0.2 * S.sp('39.8s')})`, transformOrigin: '0 50%', ...txt(64, 800, C.gold)}}>trigger</div> : null}
      <Illus x={1590} y={150} at="6.8s" />
    </>
  );
};
