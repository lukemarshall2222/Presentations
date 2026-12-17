// Scenes for section 6: Completing the invariant (S6-1, S6-2, S6-3)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Ring} from '../kit';
import {Term} from '../creusot';
import {Illus} from '../fx';
import {Panel, ColBox, cg, txt, lerp, clamp01, Cap, LoopLine, LL, loopPt, routePt, SignalBox, Gauge, Track, BillionLine, CUT, REQ_EXACT, ENS, INV1, INV2, WHILE} from '../motifs';

const flash = (S: ReturnType<typeof useS>, keys: (string | number)[]) => {
  let lamp = '#7a2f2f', glow = 0;
  keys.forEach(k => { if (S.on(k) && !S.on(k, 28)) { lamp = C.green; glow = 1 - S.lin(k, 28); } });
  return {lamp, glow};
};

/** A triangle of dots of size n (rows 1..n), left-aligned, at (x, y) top-left. */
const Tri: React.FC<{x: number; y: number; n: number; g?: number; r?: number; c?: string; o?: number}> = ({x, y, n, g = 34, r = 11, c = C.gold, o = 1}) => {
  const out: React.ReactNode[] = [];
  for (let row = 0; row < n; row++) for (let j = 0; j <= row; j++) out.push(<circle key={`${row}-${j}`} cx={x + j * g} cy={y + row * g} r={r} fill={c} opacity={o} />);
  return <g>{out}</g>;
};

// ---------------------------------------------------------------- S6-1 (pause beat 3)
export const F17: React.FC = () => {
  const S = useS();
  const LXp = 760, LYp = 330;
  const second = S.on('3.76s') ? S.lin('3.76s', 12) : 0;
  const filled = S.on('17.00s');
  const plate2 = S.on('19.64s') ? 'sum = i (i + 1) / 2' : '';
  const tp = loopPt(0.25);
  const swap = S.on('15.28s') ? S.lin('15.28s', 12) : 0;
  return (
    <>
      <H color={C.teal} at="0.20s">What about sum?</H>
      {S.on('0.88s') ? (
        <div style={{opacity: S.lin('0.88s', 12)}}>
          <Panel x={100} y={250} w={720} s={28} lines={[
            {t: INV1, m: 'h'},
            filled ? {t: INV2, m: 'h', typed: S.lin('17.00s', 24)} : {t: '#[invariant(/* ? */)]', m: 'h', c: C.gold},
            {t: 'while i < n {', m: 'c'}, {t: '    i += 1;', m: 'c'}, {t: '    sum += i;', m: 'c'}, {t: '}', m: 'c'},
          ]} />
        </div>
      ) : null}
      <LoopLine x={LXp} y={LYp} plates={[{t: 'i ≤ n'}, ...(second > 0 ? [{t: plate2, o: second, lit: S.on('19.64s') ? S.lin('19.64s', 10) : 0}] : [])]} plateW={360} fs={26}
        train={{x: tp.x, y: tp.y, a: tp.a, tags: ['sum'], side: true}} />
      <In at="4.88s" out="s1" x={100} y={640} w={620} from="up"><div style={{...txt(42, 700, C.text), whiteSpace: 'normal'}}>What should the invariant say about <span style={{fontFamily: MONO, color: C.teal}}>sum</span>?</div></In>
      <Ring x={1760} y={160} />
      {/* the triangle of size i, beside the sum wagon (callback: S2-1) */}
      {S.on('11.08s') ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('11.08s', 12)}}>
          <Svg><Tri x={1690} y={356} n={4} g={30} r={10} /></Svg>
          <div style={{position: 'absolute', left: 1680, top: 298, ...txt(28, 700, C.gold)}}>size <span style={{fontFamily: MONO}}>i</span></div>
        </div>
      ) : null}
      <In at="13.32s" x={100} y={700} w={640} from="up">
        <div style={{...txt(48, 700, C.gold, true)}}>
          {swap > 0 ? <>
            <span style={{color: C.teal}}>i</span> (<span style={{color: C.teal}}>i</span> + 1) / 2
          </> : 'n (n + 1) / 2'}
        </div>
        <div style={{...txt(28, 600, C.dim), fontStyle: 'italic', marginTop: 8}}>{swap > 0 ? <>the same triangle, with <span style={{fontFamily: MONO}}>i</span> in place of <span style={{fontFamily: MONO}}>n</span></> : 'the triangle formula'}</div>
      </In>
      <Illus x={1600} y={940} />
    </>
  );
};

// ---------------------------------------------------------------- S6-2 (callback: S2-3's loading gauge)
export const F18: React.FC = () => {
  const S = useS();
  const LXp = 860, LYp = 290, K = 0.9;
  const passKeys = ['5.84s', '14.88s'];
  const {lamp, glow} = flash(S, passKeys);
  const p2lit = (S.on('5.84s') && !S.on('s2')) || S.on('14.88s') ? 1 : 0;
  const plate2 = S.on('20.48s') ? 'sum = n (n + 1) / 2' : S.on('5.84s') && !S.on('s2') ? '0 = 0' : 'sum = i (i + 1) / 2';
  const slideP = S.on('20.48s') ? S.ease('20.48s', 24) : 0;
  const exit = S.on('17.04s') ? S.ease('17.04s', 30) : 0;
  const trPt = S.on('s3') ? routePt(1 + 1 + exit * 0.7, 1) : {x: LL.J, y: LL.Y, a: 0};
  const tags = S.on('s3') ? ['i = n'] : S.on('4.08s') && !S.on('s2') ? ['i = 0', 'sum = 0'] : [];
  // triangle box (left): empty size 0, then size i, a row of i + 1 coupled under
  const boxO = S.on('s4') ? 1 - S.lin('s4', 12) : 1;
  const row = S.on('9.20s') ? S.ease('9.20s', 30) : 0;
  const couple = S.on('11.68s') ? S.ease('11.68s', 18) : 0;
  const TX = 230, TY = 330, G = 46;
  // the gauge returns
  const gIn = S.on('21.76s') ? S.lin('21.76s', 14) : 0;
  const pass = S.on('25.92s') ? S.ease('25.92s', 50) : 0;
  const req = S.on('27.92s') ? S.lin('27.92s', 12) : 0;
  const GX = 470, GY = 860, GH = 300;
  const triH = 240; // just under the bar
  const wx = lerp(180, 470, pass);
  return (
    <>
      <H color={C.teal} at="0.20s">Why it's enough</H>
      <LoopLine x={LXp} y={LYp} k={K} lamp={lamp} glow={glow} route={S.on('17.04s') ? 1 : 0} plateW={380} fs={30}
        plates={[{t: S.on('s3') ? 'i = n' : 'i ≤ n'}, {t: plate2, lit: p2lit, o: 1 - slideP}]}
        train={{x: trPt.x, y: trPt.y, a: trPt.a, tags, side: false}} />
      {/* the plate slides onto the ensures line */}
      <Panel x={900} y={800} w={760} s={26} lines={[{t: ENS, m: 'k'}]} o={S.on('s3') ? S.lin('s3', 12) : 0} border={S.on('20.48s', 24) ? C.green : C.line} />
      {slideP > 0 && slideP < 1 ? (
        <div style={{position: 'absolute', left: lerp(LXp + K * (LL.J - 190), 960, slideP), top: lerp(LYp + K * 206, 790, slideP), ...txt(24, 700, '#fff', true), padding: '6px 14px', borderRadius: 8, border: `3px solid ${C.teal}`, background: '#1d5c54'}}>sum = n (n + 1) / 2</div>
      ) : null}
      {S.on('20.48s', 24) ? <div style={{position: 'absolute', left: 1680, top: 802, width: 56, height: 56, borderRadius: 99, border: `4px solid ${C.green}`, background: rgba(C.green, 0.15), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(32, 800, C.green)}}>✓</div> : null}
      {/* the triangle, a row coupled on at each pass */}
      {boxO > 0 && S.on('s1') ? (
        <div style={{position: 'absolute', inset: 0, opacity: boxO * S.lin('s1', 10)}}>
          <Svg>
            {!S.on('s2') ? (
              S.on('5.84s') ? <g opacity={S.lin('5.84s', 10)}><path d={`M${TX},${TY} L${TX},${TY + 3 * G} L${TX + 3 * G},${TY + 3 * G} Z`} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="8 8" /><text x={TX + 30} y={TY + 3 * G + 60} fill={C.gold} fontFamily={FONT} fontSize={30} fontWeight={700}>size 0: sum = 0</text></g> : null
            ) : (
              <g>
                <Tri x={TX} y={TY} n={3} g={G} r={15} />
                {row > 0 ? (
                  <g transform={`translate(${lerp(-260, 0, row)} ${lerp(70, 0, couple)})`}>
                    <rect x={TX - 26} y={TY + 3 * G - 22} width={4 * G + 6} height={44} rx={10} fill="none" stroke={C.teal} strokeWidth={3} opacity={1 - couple} />
                    {[0, 1, 2, 3].map(j => <circle key={j} cx={TX + j * G} cy={TY + 3 * G} r={15} fill={C.teal} />)}
                    <circle cx={TX + 10} cy={TY + 3 * G + 34} r={8} fill="#0b0c10" opacity={1 - couple} /><circle cx={TX + 3 * G - 10} cy={TY + 3 * G + 34} r={8} fill="#0b0c10" opacity={1 - couple} />
                  </g>
                ) : null}
                <text x={TX + 5 * G} y={TY + G} fill={C.gold} fontFamily={FONT} fontSize={30} fontWeight={700}>size <tspan fontFamily={MONO}>{couple >= 1 ? 'i + 1' : 'i'}</tspan></text>
                {row > 0 ? <text x={TX + 5 * G} y={TY + 3 * G + 10} fill={C.teal} fontFamily={FONT} fontSize={28} fontWeight={700} opacity={1 - couple}>a row of <tspan fontFamily={MONO}>i + 1</tspan></text> : null}
              </g>
            )}
          </Svg>
          <In at="14.88s" out="s3" x={110} y={620} w={760} from="up"><div style={{...txt(30, 700, C.green, true)}}>sum + (i + 1) = (i + 1) (i + 2) / 2</div></In>
        </div>
      ) : null}
      {/* the overflow goal under the gauge */}
      {gIn > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: gIn}}>
          <Svg>
            <Track x1={110} x2={840} y={GY + 14} />
            <Gauge x={GX} y={GY} w={360} h={GH} label={req > 0 ? '' : 'u64::MAX'} />
            <g>
              <rect x={wx - 100} y={GY - 54} width={200} height={36} rx={6} fill="#5a6070" stroke="#0b0c10" strokeWidth={3} />
              <circle cx={wx - 66} cy={GY - 14} r={13} fill="#0b0c10" /><circle cx={wx + 66} cy={GY - 14} r={13} fill="#0b0c10" />
              <path d={`M${wx - 86},${GY - 56} L${wx - 86},${GY - 56 - triH} L${wx + 86},${GY - 56} Z`} fill={rgba(C.gold, 0.4)} stroke={C.gold} strokeWidth={3} />
              <text x={wx - 40} y={GY - 80} fill={C.text} fontFamily={MONO} fontSize={24} fontWeight={700}>size ≤ n</text>
            </g>
          </Svg>
          {req > 0 ? (
            <div style={{position: 'absolute', left: 110, top: GY - GH - 120, width: 740, textAlign: 'center', opacity: req}}>
              <div style={{...txt(24, 700, C.violet, true)}}>{REQ_EXACT}</div>
              <div style={{...txt(28, 700, C.green), fontStyle: 'italic', marginTop: 4}}>fits, by the precondition</div>
            </div>
          ) : null}
        </div>
      ) : null}
      <Illus x={1600} y={940} />
    </>
  );
};

// ---------------------------------------------------------------- S6-3
export const F19: React.FC = () => {
  const S = useS();
  const lit = (k: string, c: string) => (S.on(k) ? rgba(c, 0.2 * S.lin(k, 10)) : undefined);
  const GOALS = ['[loop invariant]', '[sum_up_to ensures]', '[integer overflow]', '[integer overflow]', '[loop invariant]'];
  const lamps = GOALS.map((_, i) => (S.on('8.40s', i * 5) ? 'green' : 'off') as 'green' | 'off');
  const back = S.on('14.08s') ? S.lin('14.08s', 14) : 0;
  return (
    <>
      <H color={C.green} at="0.20s">Proved</H>
      <In at="0.48s" x={100} y={230} w={860}>
        <Panel x={0} y={0} w={860} s={26} lines={[
          {t: REQ_EXACT, m: 'k', bg: lit('2.32s', C.violet)}, {t: ENS, m: 'k', bg: lit('3.44s', C.violet)},
          {t: WHILE[0], m: 'c'}, {t: WHILE[1], m: 'c'}, {t: WHILE[2], m: 'c'},
          {t: '    ' + INV1, m: 'h', bg: lit('5.04s', C.teal)}, {t: '    ' + INV2, m: 'h', bg: lit('5.04s', C.teal)},
          ...WHILE.slice(3).map(t => ({t, m: 'c'})),
        ]} />
      </In>
      <Term x={1020} y={216} w={800} s={28} at="s1" title="terminal · sketch" rows={[{t: 'cargo creusot', cmd: true, at: 's1'}]} />
      <SignalBox x={1080} y={348} s={0.95} col lamps={lamps} labels={GOALS} at="8.40s" />
      {back > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: back}}>
          <Svg><BillionLine x={160} y={890} w={1600} stopV={CUT} cutLabel={1} fs={24} /></Svg>
        </div>
      ) : null}
    </>
  );
};
