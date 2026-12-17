// Scenes for section 3: Asking questions
import React from 'react';
import {mirror} from '@remotion/effects/mirror';
import {tear} from '@remotion/effects/tear';
import {C, M, FONT, MONO, In, H, Svg, Arrow, rgba, useS} from '../kit';
import {ErrBlock, Mark, Results, Term} from '../verus';
import {Fx, Illus} from '../fx';
import {Code, L2, Lbl, Abs, lineTop, lerp, tx, mx, blob, Strip, Tok} from '../motifs';

const SIG: L2[] = [
  {t: 'pub proof fn lemma_len_intersect<A>(s1: Set<A>, s2: Set<A>)', m: 'p'},
  {t: '    ensures', m: 's'},
  {t: '        s1.intersect(s2).len() <= s1.len(),', m: 's'},
  {t: '    decreases s1.len(),', m: 's'},
  {t: '{', m: 'p'},
];
const GOAL = 's1.intersect(s2).len() <= s1.len()';
const ASSUME = `        assume(${GOAL});`;
const STRIP = ['collections'];

// ---------------------------------------------------------------- F06 A true lemma, rejected
export const F06: React.FC = () => {
  const S = useS();
  const drift = S.ease('2.2s', 26);
  const c1 = [lerp(1320, 1400, drift), 420], c2 = [lerp(1660, 1560, drift), 420];
  const D1 = [[-110, -40], [-70, 50], [-20, -60], [70, -25], [85, 45]];
  const D2 = [[80, -40], [90, 50]];
  const grab = S.ease('15.7s', 12), lift = S.ease('17.1s', 18);
  const aPos = [c1[0] - 110, lerp(c1[1] - 40, 262, lift)];
  const part = S.ease('6.1s', 16);
  const cur = S.on('29.7s') && Math.floor((S.f - S.at('29.7s')) / 14) % 2 === 0;
  const Y = 250, s = 24;
  return (
    <>
      <Strip lit={STRIP} />
      <H color={C.violet}>A true lemma, rejected</H>
      <Code x={100} y={Y} w={900} s={s} at="s1" lines={[
        ...SIG,
        {t: '    if s1.is_empty() {', m: 'p'},
        {t: '    } else {', m: 'p'},
        {t: '        let a = s1.choose();', m: 'p', bg: C.gold, bgAt: '15.7s', bgOut: '18.2s'},
        {t: '        lemma_len_intersect(s1.remove(a), s2);', m: 'p', bg: C.gold, bgAt: '18.2s', bgOut: 's2'},
        {t: '    }', m: 'p'},
        {t: '', at: '29.7s', node: cur ? <div style={{position: 'absolute', left: 26.4 + 4 * 14.4, top: 6, width: 13, height: 24, background: C.text}} /> : null},
        {t: '}', m: 'p'},
      ]} />
      {/* the nested, smaller lemma */}
      {S.on('18.2s') ? (
        <In at="18.2s" x={590} y={lineTop(Y, s, 4) + 6} w={390} h={124} from="pop">
          <div style={{position: 'absolute', inset: 0, borderRadius: 12, border: `2.5px solid ${C.violet}`, background: '#181b22'}} />
          <div style={{position: 'absolute', left: 14, top: 8, ...mx(22, C.violet, 700)}}>lemma_len_intersect</div>
          <svg width={110} height={80} style={{position: 'absolute', left: 10, top: 40}}>
            <path d={blob(52, 38, 46, 30, 2)} fill={rgba(C.violet, 0.18)} stroke={C.violet} strokeWidth={2.5} />
            {D1.slice(1).map(([dx, dy], i) => <circle key={i} cx={52 + dx * 0.36} cy={38 + dy * 0.4} r={5} fill={C.text} />)}
          </svg>
          <div style={{position: 'absolute', left: 130, top: 62, ...mx(24, C.text, 700)}}>s1.remove(a)</div>
        </In>
      ) : null}
      {/* the two sets */}
      <Svg>
        <defs><clipPath id="c1clip"><path d={blob(c1[0], c1[1], 170, 125, 1)} /></clipPath></defs>
        <path d={blob(c1[0], c1[1], 170, 125, 1)} fill={rgba(C.violet, 0.14)} stroke={C.violet} strokeWidth={3} />
        <path d={blob(c2[0], c2[1], 160, 120, 3)} fill={rgba(C.blue, 0.12)} stroke={C.blue} strokeWidth={3} />
        <path d={blob(c2[0], c2[1], 160, 120, 3)} fill={rgba(C.gold, 0.35 * drift)} clipPath="url(#c1clip)" />
        {D1.map(([dx, dy], i) => {
          const gold = i >= 3 && drift > 0.9;
          if (i === 0 && S.on('15.7s')) return null;
          return <circle key={i} cx={c1[0] + dx} cy={c1[1] + dy} r={10} fill={gold ? C.gold : C.text} />;
        })}
        {D2.map(([dx, dy], i) => <circle key={'b' + i} cx={c2[0] + dx} cy={c2[1] + dy} r={10} fill={C.blue} />)}
        {/* the overlap as its own set, each element joined to its partner */}
        {part > 0 ? (
          <g opacity={part}>
            <path d={blob(1480, 690, 120, 56, 5)} fill={rgba(C.gold, 0.16)} stroke={C.gold} strokeWidth={3} />
            {[[1440, 690], [1520, 690]].map(([x, y], i) => (
              <g key={i}>
                <line x1={x} y1={y} x2={c1[0] + D1[3 + i][0]} y2={c1[1] + D1[3 + i][1]} stroke={C.gold} strokeWidth={2} strokeDasharray="6 6" />
                <circle cx={x} cy={y} r={10} fill={C.gold} />
              </g>
            ))}
          </g>
        ) : null}
        {/* the pincer and the element a */}
        {S.on('15.7s') ? (
          <g>
            <line x1={aPos[0] - 30 + 18 * grab} y1={aPos[1] - 70} x2={aPos[0] - 12 + 4 * grab} y2={aPos[1] - 6} stroke={C.gold} strokeWidth={5} strokeLinecap="round" />
            <line x1={aPos[0] + 30 - 18 * grab} y1={aPos[1] - 70} x2={aPos[0] + 12 - 4 * grab} y2={aPos[1] - 6} stroke={C.gold} strokeWidth={5} strokeLinecap="round" />
            <circle cx={aPos[0]} cy={aPos[1]} r={10} fill={C.text} />
            <text x={aPos[0] + 22} y={aPos[1] + 9} fill={C.gold} fontFamily={MONO} fontSize={28} fontWeight={700}>a</text>
          </g>
        ) : null}
      </Svg>
      <Lbl x={c1[0] - 40} y={548} at={0} s={28} c={C.violet} mono w={700}>s1</Lbl>
      <Lbl x={c2[0] + 60} y={548} at={0} s={28} c={C.blue} mono w={700}>s2</Lbl>
      <Lbl x={1365} y={758} at="6.1s" s={24} c={C.gold} mono w={700}>s1.intersect(s2)</Lbl>
      <Lbl x={1250} y={800} at="6.6s" s={24} c={C.dim} w={600}>every element has a partner in s1</Lbl>
      <Illus x={1600} y={250} t="illustration" at="2.2s" />
      <ErrBlock x={100} y={720} w={1030} s={22} at="s2" msg="postcondition not satisfied" src={'        ' + GOAL + ','} caret={[8, 34]} label="failed this postcondition" results={[1, 1]} />
    </>
  );
};

// ---------------------------------------------------------------- F07 Is that the only problem?
export const F07: React.FC = () => {
  const S = useS();
  const X = 260, Y = 240, s = 24, lh = s * 1.45, W = 900;
  const yA = (i: number) => lineTop(Y, s, i);
  const tideK = Math.floor(S.lin('s1', S.at('10.4s') - S.at('s1')) * 10);
  const tideO = S.lin('s1', 6) * (1 - S.lin('s2', 10));
  const flip = S.ease('20.8s', 14);
  const red = S.lin('23.9s', 10);
  const face = flip < 0.5
    ? <div style={{position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, background: '#111318', transform: `perspective(600px) rotateX(${flip * 180}deg)`}}><div style={{...mx(s, M.tr, 500), lineHeight: `${lh}px`, paddingLeft: s * 1.1}}>{ASSUME}</div></div>
    : <div style={{position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, background: '#111318', transform: `perspective(600px) rotateX(${flip * 180 - 180}deg)`}}><div style={{position: 'absolute', inset: 0, background: rgba(red ? M.bad : C.teal, 0.18)}} /><div style={{...mx(s, red ? M.bad : C.teal, 700), lineHeight: `${lh}px`, paddingLeft: s * 1.1, position: 'relative'}}>{`        assert(${GOAL});`}</div></div>;
  const redTint = red ? <div style={{position: 'absolute', inset: 0, background: rgba(M.bad, 0.18 * red)}} /> : null;
  // the fork in the gutter (state B: lines 0..11 shown, the last } at 12)
  const fk = S.ease('s2', 22);
  const yB = (i: number) => yA(i) + lh / 2;
  return (
    <>
      <Strip lit={STRIP} />
      <H color={C.orange}>Is that the only problem?</H>
      <Code x={X} y={Y} w={W} s={s} lines={[
        ...SIG,
        {t: '    if s1.is_empty() {', m: 'p', bg: C.green, bgAt: '18.4s', node: redTint},
        {t: ASSUME, m: 't', c: M.tr, tr: true, at: S.at('s2', 10), bg: C.green, bgAt: '18.4s', node: S.on('20.8s') ? face : null},
        {t: '    } else {', m: 'p', bg: C.green, bgAt: '18.4s'},
        {t: '        let a = s1.choose();', m: 'p', bg: C.green, bgAt: '18.4s'},
        {t: '        lemma_len_intersect(s1.remove(a), s2);', m: 'p', bg: C.green, bgAt: '18.4s'},
        {t: ASSUME, m: 't', c: M.tr, tr: true, at: S.at('s2', 10), bg: C.green, bgAt: '18.4s'},
        {t: '    }', m: 'p'},
        {t: '    assume(' + GOAL + ');', m: 't', c: M.tr, tr: true, at: '4.1s', out: 's2'},
        {t: '}', m: 'p'},
      ]} />
      {/* the tide: with the one fact granted, everything above goes through */}
      {tideO > 0 ? (
        <div style={{position: 'absolute', left: X + 2, width: W - 4, top: yA(10 - tideK), height: tideK * lh, background: rgba(C.green, 0.16 * tideO), borderTop: `3px solid ${rgba(C.green, 0.8 * tideO)}`}} />
      ) : null}
      <Lbl x={X + W + 24} y={yA(10) + 2} at="14.6s" out="s2" s={28} c={M.tr} w={700}>← the only gap</Lbl>
      <Lbl x={X + W + 24} y={yA(2)} at="6.8s" out="s2" s={28} c={C.green} w={700}>goes through</Lbl>
      {/* the fork */}
      {fk > 0 ? (
        <Svg>
          <g opacity={fk} stroke={C.dim} strokeWidth={4} fill="none" strokeLinecap="round">
            <path d={`M200,${yB(12)} V${yB(11)}`} />
            <path d={`M200,${yB(11)} Q200,${yB(10)} 240,${yB(10)}`} />
            <path d={`M200,${yB(11)} Q160,${yB(11) - 20} 160,${yB(9)} V${yB(6) + 20} Q160,${yB(6)} 240,${yB(6)}`} />
          </g>
          {[6, 10].map(i => {
            const p = S.ease('s2', 18, 4);
            const pts = i === 6 ? [[200, yB(12)], [160, yB(9)], [240, yB(6)]] : [[200, yB(12)], [200, yB(11)], [240, yB(10)]];
            const k = Math.min(1.999, p * 2), a = pts[Math.floor(k)], b = pts[Math.floor(k) + 1], f = k - Math.floor(k);
            return p < 1 ? <circle key={i} cx={lerp(a[0], b[0], f)} cy={lerp(a[1], b[1], f)} r={9} fill={M.tr} /> : null;
          })}
        </Svg>
      ) : null}
      <Lbl x={112} y={yA(6)} at="s2" s={24} c={C.dim} mono w={700}>if</Lbl>
      <Lbl x={88} y={yA(10)} at="s2" s={24} c={C.dim} mono w={700}>else</Lbl>
      <Lbl x={X + W + 24} y={yA(5) + 18} at="18.4s" out="20.8s" s={28} c={C.green} w={700}>both still green</Lbl>
      {/* the stake */}
      {S.on('25.5s') ? (
        <Svg>
          <g transform={`translate(${X + W + 40} ${yA(6) - 30 + 30 * (1 - S.ease('25.5s', 10))})`}>
            <polygon points="0,0 22,0 22,70 11,92 0,70" fill="#8a6a45" stroke="#c49a66" strokeWidth={2} />
            <rect x={-4} y={-6} width={30} height={10} rx={3} fill="#6d5236" />
          </g>
        </Svg>
      ) : null}
      <Lbl x={X + W + 90} y={yA(6) + 2} at="25.5s" s={28} c={M.bad} w={700}>dig here</Lbl>
      <Lbl x={X + W + 24} y={yA(6) + 2 - 40} at="23.9s" out="25.5s" s={28} c={M.bad} w={700}>fails</Lbl>
      <In at="27.3s" x={260} y={yA(13) + 30} w={1400}>
        <div style={{...tx(36, 700, C.text)}}><span style={{fontFamily: MONO, color: M.tr}}>assume</span> = a question to the solver, not an answer.</div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- F08 Walking the assume upward
export const F08: React.FC = () => {
  const S = useS();
  const L = (y: number) => lerp(300, 440, (940 - y) / 660), R = (y: number) => lerp(1300, 1160, (940 - y) / 660);
  const climb = S.ease('25.1s', 22) * (1 - S.ease('25.1s', 22, 24));
  const goalOk = S.on('14.3s');
  const comb = S.ease('30.6s', 40);
  const Rung: React.FC<{y: number; at: any; t: string; c: string; ok?: any; t2?: string; c2?: string; at2?: any}> = ({y, at, t, c, t2, c2, at2}) => {
    if (!S.on(at)) return null;
    const p = S.sp(at);
    const sw = at2 !== undefined && S.on(at2);
    const col = sw ? c2! : c;
    return (
      <div style={{position: 'absolute', left: L(y) + 6, top: y - 28, width: R(y) - L(y) - 12, height: 56, borderRadius: 8, boxSizing: 'border-box', background: `linear-gradient(180deg, ${rgba(col, 0.28)}, ${rgba(col, 0.14)})`, border: `2.5px ${col === M.tr ? 'dashed' : 'solid'} ${col}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: Math.min(1, p * 1.5), transform: `scaleX(${0.85 + 0.15 * p})`, ...mx(24, col === M.tr ? M.tr : C.text, 700)}}>
        {sw ? t2 : t}
      </div>
    );
  };
  return (
    <>
      <Strip lit={STRIP} />
      <H color={C.orange}>Walking the assume upward</H>
      <Lbl x={100} y={210} at={0} s={26} c={C.dim} w={600}>the empty branch</Lbl>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translateY(${climb * 70}px)`}}>
        <Svg>
          <line x1={300} y1={945} x2={440} y2={285} stroke="#8a7356" strokeWidth={14} strokeLinecap="round" />
          <line x1={1300} y1={945} x2={1160} y2={285} stroke="#8a7356" strokeWidth={14} strokeLinecap="round" />
          {S.on('14.3s') ? <Arrow x1={1230} y1={630} x2={1238} y2={720} at="14.3s" color={C.green} w={5} /> : null}
        </Svg>
        <Rung y={870} at="s1" t="assert(s1.len() == 0);" c={C.teal} />
        <Rung y={750} at={0} t={`assert(${GOAL});`} c={goalOk ? C.green : M.bad} />
        <Rung y={600} at="s2" t="assume(s1.intersect(s2).len() == 0);" c={M.tr} t2="assert(s1.intersect(s2).len() == 0);" c2={C.teal} at2="s3" />
        <Rung y={450} at="s3" t="assume(s1.intersect(s2) == Set::<A>::empty());" c={S.on('22.2s') ? C.green : M.tr} t2="assert(s1.intersect(s2) =~= Set::<A>::empty());" c2={S.on('32.6s') ? C.green : C.teal} at2="s4" />
        {S.on('8.0s') ? <Mark x={1330} y={844} s={50} kind="ok" at="8.0s" label="known" /> : null}
        <Lbl x={1330} y={732} at={0} s={28} c={goalOk ? C.green : M.bad} w={700}>goal</Lbl>
        {S.on('22.2s') ? <Mark x={1250} y={424} s={50} kind="ok" at="22.2s" /> : null}
        <Lbl x={480} y={330} at="25.1s" s={26} c={C.dim} w={600}>each rung: simpler, and implies the one below</Lbl>
      </div>
      <Illus x={100} y={960 - 50} t="ladder: illustration" at={0} />
      {/* the comb through the two sets */}
      {S.on('s4') ? (
        <div style={{opacity: S.lin('s4', 12)}}>
          <Svg>
            {[[1610, 420], [1610, 680]].map(([x, y], i) => (
              <path key={i} d={blob(x, y, 160, 76, 2 + i)} fill={rgba(C.gold, 0.08)} stroke={S.on('32.6s') ? C.green : C.gold} strokeWidth={3} />
            ))}
            {comb > 0 && comb < 1 ? (
              <g transform={`translate(${lerp(1420, 1810, comb)} 0)`}>
                <rect x={0} y={320} width={12} height={460} rx={4} fill="#c9b48a" />
                {Array.from({length: 22}, (_, i) => <line key={i} x1={0} y1={334 + i * 20} x2={-30} y2={334 + i * 20} stroke="#c9b48a" strokeWidth={4} />)}
              </g>
            ) : null}
          </Svg>
          <Lbl x={1480} y={300} at="s4" s={24} c={C.gold} mono w={700}>s1.intersect(s2)</Lbl>
          <Lbl x={1470} y={560} at="s4" s={24} c={C.gold} mono w={700}>Set::&lt;A&gt;::empty()</Lbl>
          {S.on('32.6s') ? <Mark x={1585} y={772} s={54} kind="ok" at="32.6s" /> : null}
          <Lbl x={1515} y={842} at="33.0s" s={24} c={C.green} w={700}>element by element</Lbl>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- F09 What I know, what I want
const PA = ['s1.remove(a)', '.intersect(s2).len() <=', ' s1.remove(a)', '.len()', '   // we know this'];
const PB = ['s1', '.intersect(s2).len() <=', ' s1', '.len()', '   // we want this'];
const OFF_A = [0, 12, 35, 48, 54], OFF_B = [0, 2, 25, 28, 34];
const Station: React.FC<{x: number; y: number; t: string; c?: string; cloud?: boolean}> = ({x, y, t, c = C.text, cloud}) => (
  <div style={{position: 'absolute', left: x - 90, top: y - 38, width: 180, height: 76, borderRadius: 14, boxSizing: 'border-box', border: `2.5px solid ${cloud ? C.violet : C.dim}`, background: cloud ? rgba(C.violet, 0.16) : '#20242c', display: 'flex', alignItems: 'center', justifyContent: 'center', ...mx(28, c, 700)}}>{t}</div>
);
export const F09: React.FC = () => {
  const S = useS();
  const BX = 160, CWd = 16.8;
  const al = S.ease('5.2s', 24);
  const rhs = S.on('s1') && !S.on('s3');
  const dimTop = 1 - 0.6 * S.lin('s3', 12);
  const mir = S.on('s3') && !S.on('30.4s');
  const swap = S.ease('30.6s', 20);
  const RowL = [[300, 's1', true], [500, '∩ s2', false], [700, '− a', false]] as const;
  return (
    <>
      <Strip lit={STRIP} />
      <H color={C.violet}>What I know, what I want</H>
      <Lbl x={100} y={206} at={0} s={26} c={C.dim} w={600}>the other branch</Lbl>
      <div style={{opacity: dimTop}}>
        {S.on('1.7s') ? (
          <div style={{position: 'absolute', left: 120, top: 252, width: 1340, height: 120, borderRadius: 14, background: '#111318', border: `2px solid ${C.line}`, opacity: S.lin('1.7s', 10)}}>
            {PA.map((p, k) => (
              <div key={'a' + k} style={{position: 'absolute', left: 40 + OFF_A[k] * CWd, top: 14, ...mx(28, k === 4 ? C.dim : C.text, 500), background: rhs && (k === 2 || k === 3) ? rgba(C.gold, 0.22) : undefined}}>{p}</div>
            ))}
            {PB.map((p, k) => (
              <div key={'b' + k} style={{position: 'absolute', left: 40 + lerp(OFF_B[k], OFF_A[k], al) * CWd, top: 62, ...mx(28, k === 4 ? C.dim : C.text, 500), background: rhs && (k === 2 || k === 3) ? rgba(C.gold, 0.22) : undefined}}>{p}</div>
            ))}
          </div>
        ) : null}
        <Code x={120} y={400} w={1100} s={24} gut={false} at="17.9s" lines={['assert(s1.remove(a).len() == s1.len() - 1);']} />
        {S.on('17.9s') ? <Mark x={1240} y={404} s={48} kind="ok" at="17.9s" label="removing a takes one away" /> : null}
        <Code x={120} y={490} w={1100} s={24} gut={false} at="s2" lines={[
          'assert(s1.intersect(s2).len() <= s1.intersect(s2).remove(a).len() + 1);',
          'assert(s1.intersect(s2).len() <= s1.remove(a).intersect(s2).len() + 1);',
        ]} />
        <Lbl x={1240} y={432 + 70} at="s2" s={24} c={C.dim} w={600}>intersect, then remove</Lbl>
        <Lbl x={1240} y={467 + 70} at="s2" s={24} c={C.dim} w={600}>remove, then intersect</Lbl>
        {S.on('24.1s') ? <Mark x={1520} y={494} s={42} kind="ok" at="24.1s" /> : null}
        {S.on('27.8s') ? <Mark x={1520} y={529} s={42} kind="bad" at="27.8s" label="assertion failed" /> : null}
      </div>
      {/* the two orders as rows of stations: one the reflection of the other */}
      {S.on('s3') ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: S.lin('s3', 8)}}>
          <Fx x={160} y={640} w={1600} h={150} effects={mir ? [mirror({direction: 'horizontal', position: 0.5})] : []}>
            <svg width={1600} height={150} style={{position: 'absolute', left: 0, top: 0}}>
              {[[230, 330], [430, 530]].map(([a, b], i) => <line key={i} x1={a} y1={75} x2={b} y2={75} stroke={C.dim} strokeWidth={4} />)}
              <line x1={630} y1={75} x2={700} y2={75} stroke={C.gold} strokeWidth={4} />
              <path d={blob(745, 75, 50, 42, 4)} fill={rgba(C.gold, 0.3)} stroke={C.gold} strokeWidth={3} />
            </svg>
            {RowL.map(([x, t, cl], i) => <Station key={i} x={x - 160} y={75} t={t} cloud={cl} />)}
            {mir ? null : (
              <>
                <svg width={1600} height={150} style={{position: 'absolute', left: 0, top: 0}}>
                  {[[1370, 1270], [1170, 1070]].map(([a, b], i) => <line key={i} x1={a} y1={75} x2={b} y2={75} stroke={C.dim} strokeWidth={4} />)}
                  <line x1={970} y1={75} x2={900} y2={75} stroke={C.gold} strokeWidth={4} />
                  <path d={blob(855, 75, 50, 42, 6)} fill={rgba(C.gold, 0.3)} stroke={C.gold} strokeWidth={3} />
                </svg>
                <Station x={1440} y={75} t="s1" cloud />
                <Station x={lerp(1240, 1040, swap)} y={75} t="∩ s2" />
                <Station x={lerp(1040, 1240, swap)} y={75} t="− a" />
              </>
            )}
          </Fx>
          <Lbl x={160} y={810} at="30.4s" s={26} c={C.dim} w={600}>intersect s2, then remove a</Lbl>
          <Lbl x={1410} y={810} at="30.4s" s={26} c={C.dim} w={600}>remove a, then intersect s2</Lbl>
          <Lbl x={160 + 800 - 22} y={683} at="33.9s" s={40} c={C.dim} mono w={700}>=</Lbl>
          <Lbl x={160 + 800 - 14} y={760} at="33.9s" s={34} c={C.amber} w={800}>?</Lbl>
          <Lbl x={760} y={860} at="33.9s" s={26} c={C.dim} w={600} width={400} center>not known equal</Lbl>
          <Illus x={160} y={600} t="schematic" at="s3" />
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- F10 Finished, then cleaned
const SC: L2[] = [
  {t: '    if s1.is_empty() {', m: 'p'},
  {t: '        assert(s1.intersect(s2) =~= Set::<A>::empty());', m: 'p', pin: '14.6s', bg: C.gold, bgAt: '14.6s'},
  {t: ASSUME, m: 't', c: M.tr, tr: true, out: '6.6s'},
  {t: '    } else {', m: 'p'},
  {t: '        let a = s1.choose();', m: 'p'},
  {t: '        lemma_len_intersect(s1.remove(a), s2);', m: 'p'},
  {t: '        assert(s1.remove(a).intersect(s2).len() + 1 <= s1.len());', m: 'p'},
  {t: '        assert(s1.intersect(s2).len() <= s1.intersect(s2).remove(a).len() + 1);', m: 'p'},
  {t: '        assert(s1.intersect(s2).remove(a) =~= s1.remove(a).intersect(s2));', m: 'p', at: 's1', c: C.gold, pin: '14.6s', bg: C.gold, bgAt: '14.6s'},
  {t: '        assert(s1.intersect(s2).len() <= s1.remove(a).intersect(s2).len() + 1);', m: 'p'},
  {t: '        assert(s1.intersect(s2).len() <= s1.len());', m: 'p'},
  {t: '    }', m: 'p'},
];
const CLEAN: L2[] = [
  {t: '    if s1.is_empty() {', m: 'p'},
  {t: '        // s1 is empty, so the overlap is s1 itself', at: '20.6s'},
  {t: '        assert(s1.intersect(s2).len() == 0) by {', m: 'p', bg: C.teal, bgAt: '17.0s', bgOut: '22.4s'},
  {t: '            assert(s1.intersect(s2) =~= s1);', m: 'p', pin: 0},
  {t: '        }', m: 'p', bg: C.teal, bgAt: '17.0s', bgOut: '22.4s'},
  {t: '    } else {', m: 'p'},
  {t: '        let a = s1.choose();', m: 'p'},
  {t: '        lemma_len_intersect(s1.remove(a), s2);', m: 'p'},
  {t: '        // remove-then-intersect is intersect-then-remove', at: '20.6s'},
  {t: '        assert(s1.intersect(s2).remove(a).len() <= s1.remove(a).len()) by {', m: 'p', bg: C.teal, bgAt: '17.0s', bgOut: '22.4s'},
  {t: '            assert(s1.intersect(s2).remove(a) =~= s1.remove(a).intersect(s2));', m: 'p', pin: 0},
  {t: '        }', m: 'p', bg: C.teal, bgAt: '17.0s', bgOut: '22.4s'},
  {t: '    }', m: 'p'},
];
const SCRAP = [
  '        assert(s1.remove(a).intersect(s2).len() + 1 <= s1.len());',
  '        assert(s1.intersect(s2).len() <= s1.intersect(s2).remove(a).len() + 1);',
  '        assert(s1.intersect(s2).len() <= s1.remove(a).intersect(s2).len() + 1);',
  '        assert(s1.intersect(s2).len() <= s1.len());',
];
export const F10: React.FC = () => {
  const S = useS();
  const sw = S.on('17.0s');
  const tp = S.lin('21.4s', 26);
  const fall = S.ease('21.4s', 14, 22);
  return (
    <>
      <Strip lit={STRIP} />
      <H color={C.teal}>Finished, then cleaned</H>
      {!sw ? <Code x={100} y={240} w={1080} s={22} out="17.0s" lines={SC} /> : null}
      {S.on('4.6s') && !sw ? <In at="4.6s" x={100} y={660}><Results v={2} e={0} s={24} /></In> : null}
      <Term x={100} y={720} w={1080} s={22} at="s2" out="s3" title="verus --no-cheating" rows={[
        {t: 'verus --no-cheating lemma.rs', cmd: true, at: 's2'},
        {t: 'error: `assume`/`admit` not allowed with `--no-cheating`', c: M.bad, at: '8.4s'},
      ]} />
      <Lbl x={1230} y={760} at="8.4s" out="s3" s={32} c={C.text} w={700}>A finished proof<br />has no assume.</Lbl>
      {/* the cleaned version, and the scaffolding collected on a perforated strip */}
      {sw ? (
        <>
          <Code x={100} y={240} w={1180} s={22} at="17.0s" lines={CLEAN} />
          {fall < 1 ? (
            <div style={{position: 'absolute', left: 0, top: 0, transform: `translateY(${fall * 260}px) rotate(${fall * 4}deg)`, opacity: 1 - fall}}>
              <Fx x={100} y={760} w={1180} h={170} effects={tp > 0 ? [tear({progress: tp * 1.3, angle: 90, rotation: 18, jaggedness: 12})] : []}>
                <div style={{position: 'absolute', left: 0, top: 10, width: 1180, height: 150, borderRadius: 12, background: '#181b22', border: `2px solid ${C.line}`, opacity: S.lin('17.0s', 12)}}>
                  {SCRAP.map((t, i) => <div key={i} style={{position: 'absolute', left: 12, top: 10 + i * 32, ...mx(22, C.dim, 500)}}>{t}</div>)}
                </div>
              </Fx>
              <div style={{position: 'absolute', left: 100, top: 762, width: 1180, borderTop: `3px dashed ${C.dim}`, opacity: S.lin('17.0s', 12)}} />
            </div>
          ) : null}
          <Lbl x={1300} y={800} at="17.0s" out="21.4s" s={26} c={C.dim} w={600}>scaffolding</Lbl>
          {S.on('23.1s') ? <In at="23.1s" x={100} y={720}><Results v={2} e={0} s={24} /></In> : null}
        </>
      ) : null}
    </>
  );
};
