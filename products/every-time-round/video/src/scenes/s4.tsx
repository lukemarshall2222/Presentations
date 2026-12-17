// Scenes for section 4: Loop invariants (S4-1, S4-2)
import React from 'react';
import {linearProgressiveBlur} from '@remotion/effects/linear-progressive-blur';
import {C, FONT, MONO, rgba, useS, In, H, Svg} from '../kit';
import {Fx, Illus} from '../fx';
import {Panel, ColBox, cg, txt, lerp, clamp01, Cap, LoopLine, LL, routePt, loopPt, SignalBox, Milepost, Track, REQ_EXACT, ENS, INV1} from '../motifs';

const SLEEPERS = `repeating-linear-gradient(90deg, #434a58 0 10px, transparent 10px 26px)`;

/** A green flash of the signal lamp after a key: green for ~0.9 s, then back to red. */
const useLamp = () => {
  const S = useS();
  return (keys: string[], base: string = '#7a2f2f') => {
    let lamp = base, glow = 0;
    keys.forEach(k => { if (S.on(k) && !S.on(k, 28)) { lamp = C.green; glow = 1 - S.lin(k, 28); } });
    return {lamp, glow};
  };
};

// ---------------------------------------------------------------- S4-1 (linear-progressive-blur)
export const F11: React.FC = () => {
  const S = useS();
  const lampOf = useLamp();
  const unroll = S.on('8.16s') ? S.ease('8.16s', 30) : 0;
  const blurOn = S.on('9.92s') && !S.on('12.88s');
  const blurAmt = S.on('9.92s') ? S.ease('9.92s', 24) : 0;
  const fold = S.on('12.88s') ? S.ease('12.88s', 30) : 0;
  const LXp = 420, LYp = 430;
  const draw = S.on('s1') ? S.ease('s1', 40) : 0;
  const sig = S.on('17.12s') ? S.lin('17.12s', 12) : 0;
  // the train: in on "starts," round on "every", out on "exit"
  const uIn = S.on('19.76s') ? S.ease('19.76s', 30) : 0;
  const uRound = S.on('21.92s') ? S.ease('21.92s', 54) : 0;
  const uOut = S.on('27.92s') ? S.ease('27.92s', 36, 8) : 0;
  const u = uIn + uRound + uOut;
  const tp = routePt(u, 1);
  const passIn = S.at('19.76s') + 26, passRound = S.at('21.92s') + 50;
  const {lamp, glow} = lampOf([passIn, passRound] as any);
  const route = S.on('27.92s') ? S.ease('27.92s', 10) : 0;
  const dimL = S.on('32.00s') ? S.lin('32.00s', 14) : 0;
  const arc = S.on('26.08s') ? S.ease('26.08s', 40) : 0;
  return (
    <>
      <H color={C.teal} at="0.20s">What a loop needs</H>
      <In at="0.80s" x={100} y={240} w={900}>
        <Panel x={0} y={0} w={900} s={26} lines={[{t: REQ_EXACT, m: 'k'}, {t: ENS, m: 'k'}, {t: 'pub fn sum_up_to(n: u64) -> u64 { … }', m: 'c'}]} />
      </In>
      <SignalBox x={1560} y={220} s={0.75} lamps={['red']} at="5.44s" />
      {/* the loop unrolled, pass after pass, to the horizon */}
      {unroll > 0 && fold < 1 ? (
        <Fx x={100} y={440} w={1720} h={560} effects={blurOn ? [linearProgressiveBlur({start: [0.12, 0.8], end: [0.78, 0.36], startBlur: 0, endBlur: Math.max(0, 22 * blurAmt)})] : []}>
          <div style={{position: 'absolute', inset: 0, perspective: '900px', perspectiveOrigin: '1400px 120px', opacity: unroll * (1 - fold)}}>
            <div style={{position: 'absolute', left: 60, top: 200, width: 9000, height: 190, transformOrigin: 'left center', transform: `rotateY(${66}deg) scale(1.5) scaleX(${lerp(1, 0.05, fold)})`}}>
              {['pass 1', 'pass 2', 'pass 3', 'pass 4', 'pass 5', 'pass 6', '…', 'pass 6,074,000,999'].map((t, k) => (
                <div key={k} style={{position: 'absolute', left: k * 900, top: 0, width: 880, height: 190, opacity: clamp01(unroll * 8 - k * 0.9)}}>
                  <div style={{position: 'absolute', left: 0, top: 110, width: 880, height: 46, background: SLEEPERS}} />
                  <div style={{position: 'absolute', left: 0, top: 112, width: 880, height: 6, background: '#cfd3dc'}} />
                  <div style={{position: 'absolute', left: 0, top: 146, width: 880, height: 6, background: '#cfd3dc'}} />
                  <div style={{position: 'absolute', left: 200, top: 86, width: 480, height: 16, background: '#59606e', borderRadius: 4}} />
                  <div style={{position: 'absolute', left: 200, top: 30, ...txt(40, 700, C.blue, true)}}>i += 1; sum += i;</div>
                  <div style={{position: 'absolute', left: 30, top: -40, ...txt(56, 800, C.text)}}>{t}</div>
                </div>
              ))}
            </div>
          </div>
        </Fx>
      ) : null}
      {unroll > 0 && fold < 1 ? <div style={{opacity: 1 - fold}}><Illus x={120} y={960} /></div> : null}
      {/* the loop line, its signal, a train */}
      {draw > 0 ? (
        <LoopLine x={LXp} y={LYp} k={1} draw={draw} route={route} signal={sig} lamp={sig > 0 ? lamp : undefined} glow={glow} dimLoop={dimL}
          plates={[{t: '', lit: dimL}]}
          train={uIn > 0 ? {x: tp.x, y: tp.y, a: tp.a, o: 1 - (S.on('27.92s') ? S.lin('27.92s', 20, 40) : 0)} : null}>
          {S.on('24.56s') ? <path d={`M${LL.J - 90},${LL.Y + 40} l14,14 l26,-28`} fill="none" stroke={C.teal} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" opacity={S.lin('24.56s', 10) * (1 - 0.7 * dimL)} /> : null}
          {arc > 0 ? <path d={`M${LL.cx},${LL.cy + LL.ry + 30} A${LL.rx + 30},${LL.ry + 30} 0 1 0 ${LL.cx - 0.01},${LL.cy + LL.ry + 30}`} fill="none" stroke={C.teal} strokeWidth={6} pathLength={1} strokeDasharray={`${arc * 0.94} 1`} opacity={1 - 0.7 * dimL} /> : null}
          {S.on('27.92s') ? <path d={`M${LL.x1 - 140},${LL.Y + 40} l14,14 l26,-28`} fill="none" stroke={C.teal} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" opacity={S.lin('27.92s', 10, 40) * (1 - 0.7 * dimL)} /> : null}
        </LoopLine>
      ) : null}
      {draw > 0 ? <Illus x={1600} y={960} /> : null}
      <In at="24.56s" x={LXp + LL.J - 330} y={LYp + LL.Y + 78} w={300} from="fade"><div style={{...txt(28, 700, C.teal), textAlign: 'right', opacity: 1 - 0.7 * dimL}}>holds on entry</div></In>
      <In at="26.08s" x={LXp + LL.cx + LL.rx + 60} y={LYp + 60} w={300} from="fade"><div style={{...txt(28, 700, C.teal), opacity: 1 - 0.7 * dimL}}>kept by each pass</div></In>
      <In at="27.92s" x={LXp + LL.x1 - 220} y={LYp + LL.Y + 78} w={300} from="fade"><div style={{...txt(28, 700, C.teal), opacity: 1 - 0.7 * dimL}}>holds on exit</div></In>
      <Cap at="32.00s" y={940} s={38} c={C.teal}>all the prover knows</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S4-2
export const F12: React.FC = () => {
  const S = useS();
  const lampOf = useLamp();
  const PX = 100, PY = 250, PS = 28;
  const g = cg(PX, PY, PS);
  const typed = S.on('0.88s') ? S.lin('0.88s', 22) : 0;
  const noView = S.on('29.40s') ? S.ease('29.40s', 20) : 0;
  const LXp = 760, LYp = 300;
  // mileposts 0 … n along the bottom
  const MY = 860, posts = [800, 960, 1120, 1280, 1460, 1720], names = ['0', '1', '2', '3', '…', 'n'];
  const mpos = S.on('20.80s') ? lerp(1280, 1720, S.ease('20.80s', 24)) : S.on('15.84s') ? lerp(1120, 1280, S.ease('15.84s', 16)) : S.on('13.16s') ? lerp(800, 1120, S.ease('13.16s', 18)) : 800;
  const {lamp, glow} = lampOf(['8.32s', '17.12s']);
  const plate = S.on('s3') ? 'i ≤ n' : S.on('17.12s') ? 'i + 1 ≤ n' : S.on('s2') ? 'i ≤ n' : S.on('8.32s') ? '0 ≤ n' : 'i ≤ n';
  const route = S.on('20.80s') ? S.ease('20.80s', 10) : 0;
  const tr = S.on('8.32s') ? (S.on('20.80s') ? routePt(1 + 1 + S.ease('20.80s', 30, 6) * 0.6, 1) : S.on('15.84s') ? loopPt(S.ease('15.84s', 30)) : {x: LL.J, y: LL.Y, a: 0}) : null;
  const atLines = (t: string) => t;
  const inv = noView > 0 ? '#[invariant(i <= n)]' : INV1;
  return (
    <>
      <H color={C.teal} at="0.20s">A first invariant</H>
      <Panel x={PX} y={PY} w={600} s={PS} lines={[
        {t: 'let mut sum = 0;', m: 'c'}, {t: 'let mut i = 0;', m: 'c'},
        {t: atLines(inv), m: 'h', typed: noView > 0 ? 1 : typed, h: S.on('0.88s') ? S.ease('0.88s', 10) : 0},
        {t: 'while i < n {', m: 'c'}, {t: '    i += 1;', m: 'c'}, {t: '    sum += i;', m: 'c'}, {t: '}', m: 'c'},
      ]} />
      {/* the two @ lifting off */}
      {S.on('29.40s') ? [13, 19].map((c, i) => (
        <div key={c} style={{position: 'absolute', left: g.col(c), top: g.line(3) - 50 * noView, ...txt(PS, 700, C.violet, true), lineHeight: `${g.lh}px`, opacity: 1 - noView}}>@</div>
      )) : null}
      <Svg>
        {S.on('3.36s') ? <path d={`M${g.col(23)},${g.line(3) + g.lh / 2} h20 V${g.line(4) + g.lh / 2} h-${(23 - 13) * g.cw + 8}`} fill="none" stroke={C.teal} strokeWidth={3} pathLength={1} strokeDasharray={`${S.ease('3.36s', 14)} 1`} /> : null}
      </Svg>
      <LoopLine x={LXp} y={LYp} k={1} draw={S.ease('0.20s', 30)} route={route} lamp={lamp} glow={glow} signal={S.on('5.52s') ? 1 : 0.6}
        plates={[{t: S.on('5.52s') ? plate : '', lit: glow}]}
        train={tr ? {x: tr.x, y: tr.y, a: tr.a} : null} />
      {/* mileposts 0 … n, the train marker never past n */}
      <Svg>
        <Track x1={780} x2={1780} y={MY} />
        {posts.map((x, i) => names[i] === '…' ? <text key={i} x={x} y={MY + 60} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={30}>…</text> : <Milepost key={i} x={x} y={MY} label={names[i]} c={i === 5 ? C.gold : C.dim} fs={30} />)}
        {S.on('8.32s') ? <g transform={`translate(${mpos},${MY - 8})`}><rect x={-30} y={-26} width={60} height={34} rx={9} fill="#dfe3ea" stroke="#0b0c10" strokeWidth={3} /><text x={0} y={-36} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={26} fontWeight={700}>i</text></g> : null}
        {S.on('13.16s') && !S.on('s3') ? (
          <g opacity={S.lin('13.16s', 10)}>
            <path d={`M${mpos + 40},${MY - 60} V${MY - 72} H1720 V${MY - 60}`} fill="none" stroke={C.dim} strokeWidth={3} strokeDasharray="8 6" />
            <text x={(mpos + 1760) / 2} y={MY - 84} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={28} fontWeight={700}>i &lt; n</text>
          </g>
        ) : null}
      </Svg>
      <Illus x={1660} y={MY + 80} />
      <In at="26.56s" x={760} y={950} w={1060} from="up"><div style={{textAlign: 'center', ...txt(36, 700, C.text, true)}}>¬(i &lt; n)  ∧  i ≤ n  ⇒  <span style={{color: C.gold}}>i = n</span></div></In>
      <Cap at="30.56s" y={620} x={100} w={620} left s={32} c={C.teal}>comparing: no view needed</Cap>
      <In at="33.92s" x={100} y={700} w={640} from="fade">
        <div style={{...txt(32, 600, C.violet), fontStyle: 'italic'}}>arithmetic: the view matters</div>
        <div style={{...txt(30, 700, C.violet, true), marginTop: 10}}>n@ * (n@ + 1)</div>
      </In>
    </>
  );
};
