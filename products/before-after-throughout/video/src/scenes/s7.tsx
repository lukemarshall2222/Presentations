// Scenes for section 7: proof_assert! (S7-1 the goal pin, S7-2 stepping stones with light-trail)
import React from 'react';
import {lightTrail} from '@remotion/effects/light-trail';
import {C, FONT, MONO, rgba, useS, In, H, Chip, Svg, Arrow} from '../kit';
import {CodeCard} from '../creusot';
import {Fx, Illus} from '../fx';
import {Report, ProverBox, Cells, TickBox, txt, lerp, clamp01, bell, Cap, Lab, ly, cx} from '../motifs';

/** The goal pin: a teal head on a needle, tip at (x, y). */
export const GoalPin: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <svg width={60 * s} height={110 * s} style={{position: 'absolute', left: x - 30 * s, top: y - 100 * s, opacity: o, overflow: 'visible'}}>
    <line x1={30 * s} y1={50 * s} x2={30 * s} y2={100 * s} stroke={rgba(C.text, 0.8)} strokeWidth={4 * s} strokeLinecap="round" />
    <circle cx={30 * s} cy={30 * s} r={24 * s} fill={C.teal} stroke="#2a6e66" strokeWidth={3 * s} />
    <circle cx={22 * s} cy={22 * s} r={7 * s} fill={rgba('#ffffff', 0.5)} />
  </svg>
);

export const F24: React.FC = () => {
  const S = useS();
  const X = 100, Y = 340, s = 32, W = 820;
  const grow = S.on('6.40s') ? S.ease('6.40s', 14, 30) : 0;
  const shrink = S.on('22.48s') ? S.ease('22.48s', 16) : 0;
  // the pin hovers along the gaps between lines, then pushes into the gap after `let y = 2;`
  const gapY = (g: number) => ly(Y, s, g); // top of line g
  const hov = S.lin('3.44s', 50);
  const hoverG = lerp(1, 4, hov);
  const push = S.ease('3.44s', 12, 52);
  const pinX = cx(X, s, 4) + 10 + 120 * Math.sin(hov * Math.PI * 1.5) * (1 - push);
  const pinY = gapY(hoverG) + 6 + push * 14;
  const pinO = S.on('3.08s') ? S.lin('3.08s', 10) * (1 - S.lin('6.40s', 12, 30)) : 0;
  const run = S.on('19.36s') ? S.lin('19.36s', 60) : 0;
  const ptrY = S.on('19.36s') ? lerp(ly(Y, s, 0), ly(Y, s, 6), run) : 0;
  const slide = S.ease('23.92s', 20);
  const assertLine = shrink > 0.5 ? '    {}' : '    proof_assert!(x@ + y@ == 3);';
  return (
    <>
      <H color={C.teal}>A goal in the middle</H>
      <CodeCard x={X} y={Y} w={W} s={s} gut lines={[
        {t: 'fn f() {', m: 'c'},
        {t: '    // ...', m: ''},
        {t: '    let x = 1;', m: 'c'},
        {t: '    let y = 2;', m: 'c'},
        {t: assertLine, m: 'h', at: S.at('6.40s') + 30, c: shrink > 0.5 ? C.dim : undefined},
        {t: '    // ...', m: ''},
        {t: '}', m: 'c'},
      ]} hl={[{at: '6.40s', a: 3, b: 3, c: C.blue, until: S.at('6.40s') + 15}, {at: S.at('6.40s') + 15, a: 4, b: 4, c: C.blue, until: S.at('6.40s') + 30}, {at: S.at('6.40s') + 30, a: 5, b: 5, c: C.teal, until: 's1'}]}
        marks={[{at: '13.20s', line: 5, a: 18, b: 30, c: C.teal, out: '22.48s'}, {at: '15.28s', line: 5, a: 19, b: 20, c: C.gold, out: '22.48s'}, {at: '15.28s', line: 5, a: 24, b: 25, c: C.gold, out: '22.48s'}]} />
      {pinO > 0 ? <GoalPin x={pinX} y={pinY} o={pinO} /> : null}
      {grow > 0 && grow < 1 ? <div style={{position: 'absolute', left: cx(X, s, 4), top: ly(Y, s, 4) + 4, width: 560 * grow, height: s * 1.3, borderRadius: 6, background: rgba(C.teal, 0.25 * (1 - grow))}} /> : null}
      <In at="15.84s" x={X} y={Y + 7 * s * 1.45 + 60} from="up">
        <Chip color={C.teal} size={28}>views (<span style={{fontFamily: MONO}}>@</span>) and quantifiers (<span style={{fontFamily: MONO}}>forall</span>, <span style={{fontFamily: MONO}}>exists</span>)</Chip>
      </In>
      <Cap at="13.20s" x={X} y={Y + 7 * s * 1.45 + 130} w={900} s={30} c={C.teal}>written in the same logic as contracts</Cap>
      {/* the report and the provers */}
      <div style={{position: 'absolute', left: 0, top: 0, transform: `translate(0px, ${slide * 330}px) scale(${1 - 0.2 * slide})`, transformOrigin: '1600px 400px', opacity: 1 - 0.5 * slide}}>
        <Report x={1040} y={330} w={560} fn="f" at="11.12s" rows={[{t: 'x@ + y@ == 3'}]} />
      </div>
      <ProverBox x={1600} y={640} at="11.12s" d={10} glow={bell(S.lin('23.92s', 24, 10))} />
      {/* run time: an assert! stops the program, a proof_assert! never runs */}
      <In at="s1" x={X + W - 260} y={270} from="down"><Chip mono color={C.blue} size={28}>assert!</Chip></In>
      {S.on('s1') && !S.on('19.36s') ? <Lab x={X + W - 120} y={276} s={24} c={C.blue} o={S.lin('s1', 10, 6)}>← checked at run time</Lab> : null}
      {S.on('s1') ? (
        <Svg>
          {!S.on('19.36s') ? <polygon points={`${X + W - 290},${292} ${X + W - 318},${276} ${X + W - 318},${308}`} fill={C.blue} opacity={S.lin('s1', 10)} /> : null}
          {S.on('19.36s') ? <polygon points={`${X - 12},${ptrY + 24} ${X - 44},${ptrY + 8} ${X - 44},${ptrY + 40}`} fill={C.blue} /> : null}
        </Svg>
      ) : null}
      <Cap at="19.36s" d={10} x={X + W + 30} y={ly(Y, s, 4)} w={320} s={28} c={C.blue}>passed, never checked</Cap>
      <Cap at="22.48s" d={10} x={X} y={Y + 7 * s * 1.45 + 190} w={900} s={30} c={C.dim}><span style={{fontStyle: 'normal'}}>a normal build: <span style={{fontFamily: MONO}}>proof_assert!(…)  ⇒  {'{}'}</span></span></Cap>
    </>
  );
};

// ---------------------------------------------------------------- S7-2
export const F25: React.FC = () => {
  const S = useS();
  const X = 100, Y = 290, s = 28, W = 1000;
  const aside = S.ease('s2', 20);
  const back = S.on('s3');
  const sent = S.on('16.64s') ? S.lin('16.64s', 40) : 0;
  // the strip of ten line-blocks
  const BX = 640, BY = 290, BH = 52, BG = 12;
  const lineY = (i: number) => BY + i * (BH + BG); // i is 0-based
  const t0 = S.at('30.72s');
  const lampLine = !S.on('27.48s') ? 4 : S.f < t0 ? 4 : S.f < t0 + 15 ? lerp(4, 5, (S.f - t0) / 15) : S.f < t0 + 30 ? lerp(5, 6, (S.f - t0 - 15) / 15) : S.f < t0 + 45 ? lerp(6, 7, (S.f - t0 - 30) / 15) : S.f < t0 + 52 ? 7 : S.f < t0 + 64 ? lerp(7, 6, (S.f - t0 - 52) / 12) : 6;
  const moving = S.f >= t0 && S.f < t0 + 45;
  const marks: [number, 'ok' | 'bad', number][] = [[4, 'ok', S.at('29.68s')], [5, 'ok', t0 + 15], [6, 'ok', t0 + 30], [7, 'bad', t0 + 45]];
  const stripO = S.on('s2') ? S.lin('s2', 14, 8) * (1 - S.lin('s3', 14)) : 0;
  const lampIn = S.on('27.48s') ? S.ease('27.48s', 14) : 0;
  const lampY = lineY(lampLine) + BH / 2;
  return (
    <>
      <H color={C.teal}>Stepping stones</H>
      {/* use one: helping the provers */}
      <div style={{position: 'absolute', left: 0, top: 0, opacity: (1 - aside) * (back ? 0 : 1), transform: `translateX(${-aside * 200}px)`}}>
        <CodeCard x={X} y={Y} w={W} s={s} gut at="2.60s" lines={[
          {t: 'if t[i] > 0 {', m: 'c'},
          {t: '    // …', m: ''},
          {t: '    proof_assert! {', m: 'h'},
          {t: '        lemma_num_of_pos_increasing(0,i@+1,t@.len(),t@);', m: 'h'},
          {t: '        count@ < u@.len()', m: 'h'},
          {t: '    };', m: 'h'},
          {t: '    u[count] = t[i];', m: 'c'},
          {t: '    count += 1;', m: 'c'},
          {t: '}', m: 'c'},
        ]} hl={[{at: '2.60s', a: 1, b: 2, c: C.blue, until: '14.08s'}, {at: '14.08s', a: 3, b: 6, c: C.teal, until: '15.20s'}, {at: '15.20s', a: 4, b: 4, c: C.teal, until: '16.64s'}, {at: '16.64s', a: 5, b: 5, c: C.teal, until: '20.88s'}, {at: '20.88s', a: 3, b: 7, c: C.teal}]}
          marks={[{at: '11.12s', line: 7, a: 4, b: 12, c: C.gold}]} />
        <Lab x={X} y={Y - 40} s={22} c={C.dim} o={S.lin('2.60s', 10)}>from Creusot's tests (filter_positive), cut</Lab>
        {/* t and u */}
        <In at="6.56s" x={X} y={700} w={900} from="up">
          <div style={{position: 'relative', height: 200}}>
            <div style={{position: 'absolute', left: 0, top: 14, ...txt(32, 700, C.blue, true)}}>t</div>
            <Cells x={50} y={0} vals={[3, -1, 5]} cw={90} h={70} s={30} />
            <div style={{position: 'absolute', left: 0, top: 114, ...txt(32, 700, C.blue, true)}}>u</div>
            <Cells x={50} y={100} vals={[S.on('6.56s', 20) ? 3 : '', S.on('6.56s', 36) ? 5 : '']} cw={90} h={70} s={30} />
            <Illus x={360} y={20} t="for example" />
          </div>
        </In>
        <Cap at="15.20s" x={X + W + 40} y={Y + 2 + 14 + 3 * s * 1.45} w={600} s={28} c={C.teal}>a lemma call: the little help</Cap>
        {S.on('20.88s') ? (
          <Svg><path d={`M ${X + W - 30},${ly(Y, s, 2) + 20} Q ${X + W + 10},${ly(Y, s, 4)} ${cx(X, s, 13, true) + 30},${ly(Y, s, 6) + 20}`} fill="none" stroke={C.teal} strokeWidth={4} strokeDasharray="600" strokeDashoffset={600 * (1 - S.ease('20.88s', 16))} /></Svg>
        ) : null}
      </div>
      <Report x={1160} y={560} w={660} fn="filter_positive" at="12.00s" out="s2" rows={[{t: 'count@ < u@.len()', sub: <span>bounds of <span style={{fontFamily: MONO}}>u[count]</span></span>, st: [['12.00s', 'q'], ['20.88s', 'ok']]}]} />
      <ProverBox x={1580} y={300} w={230} h={170} at="s1" out="s2" />
      {sent > 0 && sent < 1 ? (
        <div style={{position: 'absolute', left: sent < 0.5 ? lerp(X + 400, 1560, sent * 2) : lerp(1560, X + W - 80, (sent - 0.5) * 2), top: sent < 0.5 ? lerp(ly(Y, s, 4), 360, sent * 2) : lerp(360, ly(Y, s, 4), (sent - 0.5) * 2), display: 'flex', alignItems: 'center', gap: 8, padding: '4px 12px', borderRadius: 8, background: C.panel2, border: `2px solid ${C.teal}`, ...txt(24, 700, C.text, true)}}>
          count@ &lt; u@.len() {sent >= 0.5 ? <TickBox st="ok" s={28} /> : null}
        </div>
      ) : null}
      {S.on('16.64s', 40) && !S.on('s2') ? <div style={{position: 'absolute', left: X + W - 60, top: ly(Y, s, 4) + 4}}><TickBox st="ok" s={34} /></div> : null}
      {/* use two: debugging with a UV lamp */}
      {stripO > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: stripO}}>
          {Array.from({length: 10}, (_, i) => (
            <div key={i} style={{position: 'absolute', left: BX, top: lineY(i), width: 460 - (i % 3) * 60, height: BH, borderRadius: 8, background: rgba(C.text, 0.14), border: `2px solid ${rgba(C.text, 0.25)}`, display: 'flex', alignItems: 'center', paddingLeft: 14, ...txt(22, 600, C.dim, true)}}>line {i + 1}</div>
          ))}
          <div style={{position: 'absolute', left: BX + 480, top: lineY(9) + 6}}><TickBox st="bad" s={40} /></div>
          <div style={{position: 'absolute', left: BX + 530, top: lineY(9) + 10, ...txt(28, 700, C.red)}}>proof fails</div>
          <Illus x={BX} y={BY - 44} />
          {marks.map(([i, k, at], j) => S.f >= at && S.on('29.68s') ? (
            <div key={j} style={{position: 'absolute', left: BX - 60, top: lineY(i) + 6}}><TickBox st={k} s={40} p={clamp01((S.f - at) / 10)} /></div>
          ) : null)}
          {S.on('33.76s') ? (
            <>
              <div style={{position: 'absolute', left: BX - 70, top: lineY(7) - BG / 2 - 3, width: 560 * S.ease('33.76s', 14), height: 6, borderRadius: 3, background: C.gold}} />
              <div style={{position: 'absolute', left: BX - 520, top: lineY(7) - 24, width: 430, textAlign: 'right', opacity: S.lin('33.76s', 10), ...txt(30, 700, C.gold), whiteSpace: 'normal'}}>the fact stops holding here</div>
            </>
          ) : null}
          {/* the lamp, its light and its trail */}
          {lampIn > 0 ? (
            <Fx x={BX - 40} y={BY - 60} w={900} h={760} effects={moving ? [lightTrail({direction: 90, distance: 170, intensity: 2.6, decay: 0.9, samples: 32, color: '#b39dff'})] : []}>
              <div style={{position: 'absolute', left: 0, top: lampY - (BY - 60) - 40, width: 560, height: 80, borderRadius: 40, background: `radial-gradient(ellipse at 70% 50%, ${rgba('#b39dff', 0.5)}, ${rgba('#b39dff', 0)} 70%)`, opacity: lampIn}} />
              <div style={{position: 'absolute', left: 560, top: lampY - (BY - 60) - 34, opacity: lampIn, display: 'flex', alignItems: 'center', gap: 10}}>
                <div style={{width: 40, height: 68, borderRadius: '20px 6px 6px 20px', background: '#4b3f7a', border: `3px solid #b39dff`, boxShadow: `0 0 24px #b39dff`}} />
                <div style={{width: 90, height: 30, borderRadius: 8, background: '#3a404d', border: `2px solid ${rgba(C.text, 0.5)}`}} />
              </div>
            </Fx>
          ) : null}
          {lampIn > 0 ? <div style={{position: 'absolute', left: BX + 660, top: lampY + 40, opacity: lampIn}}><Chip mono color={C.teal} size={24}>proof_assert!</Chip></div> : null}
          <Cap at="27.48s" x={1350} y={300} w={520} s={30} c={C.text}>put one halfway, see if it proves</Cap>
          <Cap at="30.72s" x={1350} y={360} w={520} s={30} c={C.text}>move it up or down</Cap>
        </div>
      ) : null}
      {/* trusted: an assumption */}
      {back ? (
        <>
          <CodeCard x={X} y={460} w={760} s={32} gut at="s3" d={14} lines={[{t: '    proof_assert!(…);', m: S.on('37.04s') ? 't' : 'h'}]} />
          <In at="37.04s" x={X + 60} y={390} from="down"><Chip mono color={C.orange} size={30} solid>#[trusted]</Chip></In>
          <Report x={1000} y={400} w={760} fn="filter_positive" at="s3" d={14} rows={[
            {t: 'count@ < u@.len()', st: [['s3', 'ok']], strike: '38.56s', out: '40.20s'},
            {t: 'count@ < u@.len()', c: C.orange, box: false, at: '40.20s', sub: <span style={{color: C.orange}}>assumed: not proved</span>},
          ]} />
          <Cap at="38.56s" x={1000} y={720} w={760} s={30} c={C.dim}>not sent to the provers</Cap>
          <Cap at="41.84s" x={X} y={640} w={800} s={36} c={C.orange}>it widens what you trust</Cap>
        </>
      ) : null}
    </>
  );
};
