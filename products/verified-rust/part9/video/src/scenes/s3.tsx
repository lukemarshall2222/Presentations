// Scenes for section 3: How an expression parses
import React from 'react';
import {linearGradientTint} from '@remotion/effects/linear-gradient-tint';
import {waves} from '@remotion/effects/waves';
import {C, M, FONT, MONO, H, In, Svg, Ring, rgba, useS, interpolate, CL} from '../kit';
import {paintRust} from '../verus';
import {Fx, Illus} from '../fx';
import {Corner, Lb, Err, Cap, Question, lerp, clamp01} from '../motifs';

// ---------------------------------------------------------------- the precedence ladder (S3.1, called back in S3.3)
const RUNGS: {t: string; k: string; c: string; w: number}[] = [
  {t: 'field access  .f', k: '6.5s', c: C.text, w: 16},
  {t: 'has  is  matches', k: '8.1s', c: C.violet, w: 14},
  {t: "Rust's arithmetic  as  * / %  + -", k: '11.4s', c: C.text, w: 12},
  {t: 'shifts  << >>', k: '12.5s', c: C.text, w: 10},
  {t: 'bit operators  & ^ |', k: '13.4s', c: C.text, w: 9},
  {t: 'comparisons  == != < <= > >=', k: '14.5s', c: C.text, w: 8},
  {t: '&&  ||', k: '15.5s', c: C.text, w: 6},
  {t: 'the arrows  ==> <== <==>', k: '18.2s', c: C.violet, w: 5},
  {t: 'forall  exists  choose', k: '19.4s', c: C.violet, w: 3.5},
  {t: '&&&  |||', k: '23.8s', c: C.gold, w: 2},
];
const Ladder: React.FC<{x: number; y: number; w: number; step: number; s: number; on?: (k: string) => number; short?: boolean}> = ({x, y, w, step, s, on, short}) => (
  <>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <line x1={x} y1={y - 10} x2={x} y2={y + step * 10} stroke={C.line} strokeWidth={6} />
      <line x1={x + w} y1={y - 10} x2={x + w} y2={y + step * 10} stroke={C.line} strokeWidth={6} />
      {RUNGS.map((r, i) => {
        const p = on ? on(r.k) : 1;
        return p > 0 ? <rect key={i} x={x} y={y + i * step + step * 0.78 - r.w / 2} width={w * clamp01(p)} height={r.w} rx={r.w / 2} fill={r.c === C.text ? '#8f98a8' : r.c} /> : null;
      })}
    </svg>
    {RUNGS.map((r, i) => {
      const p = on ? on(r.k) : 1;
      return p > 0 ? <div key={i} style={{position: 'absolute', left: x + 18, top: y + i * step + step * 0.78 - r.w / 2 - s * 1.35, opacity: clamp01(p * 1.5), fontFamily: MONO, fontSize: s, fontWeight: 700, color: r.c, whiteSpace: 'pre'}}>{short ? r.t.replace("Rust's arithmetic  ", '').replace('comparisons  ', '').replace('bit operators  ', '').replace('shifts  ', '').replace('the arrows  ', '').replace('field access  ', '') : r.t}</div> : null;
    })}
  </>
);

/** A token chip, for the magnets. big: binding strength (size). */
const Tok: React.FC<{x: number; y: number; t: string; op?: boolean; big?: number; c?: string; o?: number}> = ({x, y, t, op, big = 1, c, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${op ? big : 1})`, opacity: o, fontFamily: MONO, fontSize: 34, fontWeight: 700, padding: '4px 12px', borderRadius: op ? '12px 12px 4px 4px' : 8, color: c || (op ? C.bg : C.text), background: op ? (c ? rgba(c, 0.9) : '#c9ced8') : rgba(C.panel2, 0.9), border: op ? `3px solid ${C.red}` : `2px solid ${C.line}`, whiteSpace: 'nowrap'}}>{t}</div>
);

// ---------------------------------------------------------------- F07 The ladder
export const F07: React.FC = () => {
  const S = useS();
  const t1 = S.on('s1');
  const snapA = S.sp('30.7s', 0, {damping: 9, stiffness: 220});
  const snapB = S.sp('32.4s', 0, {damping: 9, stiffness: 220});
  const push = S.on('35.8s') ? Math.sin(clamp01((S.f - S.at('35.8s')) / 20) * Math.PI) : 0;
  const has = S.sp('39.8s', 0, {damping: 9, stiffness: 220});
  const plus = S.on('43.0s') ? clamp01((S.f - S.at('43.0s')) / 16) : 0;
  const paren = S.lin('46.1s', 10);
  const y1 = 330, y2 = 680;
  return (
    <>
      <H color={C.violet}>The ladder</H>
      <Lb x={110} y={222} s={24} c={C.dim}>tightest at the top</Lb>
      <Ladder x={110} y={262} w={700} step={58} s={24} on={k => S.ease(k, 10)} />
      <Lb x={110} y={856} s={24} c={C.dim} at="23.8s">loosest at the bottom</Lb>
      {t1 ? (
        <>
          <Lb x={880} y={244} s={26} c={C.dim} at="s1">trap 1, with x: u8 and return type u16</Lb>
          <Lb x={880} y={y1 - 22} s={30} mono c={C.teal} at="s1">returns</Lb>
          {paren > 0 ? <><Tok x={1172} y={y1} t="(" c={C.gold} o={paren} /><Tok x={1472} y={y1} t=")" c={C.gold} o={paren} /></> : null}
          <Tok x={1060 + 30 * snapB} y={y1} t="2" />
          <Tok x={1120 + 20 * snapB} y={y1} t="*" op big={0.95} />
          <Tok x={1210 + 30 * snapA} y={y1} t="x" />
          <Tok x={1310} y={y1} t="as" op big={1.15} />
          <Tok x={1420 - 30 * snapA} y={y1} t="u16" />
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            {snapA > 0.3 ? <rect x={1186} y={y1 - 38} width={264} height={76} rx={12} fill="none" stroke={C.blue} strokeWidth={3} opacity={snapA} /> : null}
            {snapB > 0.3 ? <rect x={1040} y={y1 - 48} width={426} height={96} rx={14} fill="none" stroke={C.violet} strokeWidth={3} opacity={snapB} /> : null}
          </svg>
          {S.on('35.8s') ? (
            <>
              <div style={{position: 'absolute', left: 1530 + 40 * push, top: y1 + 60, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.violet, border: `3px dashed ${C.violet}`, borderRight: 'none', borderLeft: 'none', padding: '2px 16px'}}>int</div>
              <div style={{position: 'absolute', left: 1680, top: y1 + 50, width: 110, height: 60, borderRadius: 8, border: `3px solid ${C.blue}`, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.blue, textAlign: 'center', lineHeight: '54px'}}>u16</div>
            </>
          ) : null}
          <Err x={880} y={y1 + 140} s={22} at="35.8s" d={10} msg="type of `returns` clause does not match function return type" rows={[{t: 'the `returns` clause has type `int`', k: 'plain'}]} />
        </>
      ) : null}
      {S.on('s2') ? (
        <>
          <Lb x={880} y={y2 - 86} s={26} c={C.dim}>trap 2</Lb>
          <Lb x={880} y={y2 - 22} s={30} mono c={C.teal}>requires</Lb>
          {paren > 0 ? <><Tok x={1060} y={y2} t="(" c={C.gold} o={paren} /><Tok x={1338} y={y2} t=")" c={C.gold} o={paren} /></> : null}
          <Tok x={1100 + 30 * has} y={y2} t="s" />
          <Tok x={1200} y={y2} t="has" op big={1.1} c={C.violet} />
          <Tok x={1300 - 30 * has} y={y2} t="x" />
          <Tok x={1400 + 90 * Math.sin(plus * Math.PI) * (plus < 1 ? 1 : 0) + (plus >= 1 ? 40 : 0)} y={y2} t="+" op big={0.9} />
          <Tok x={1470 + 90 * Math.sin(plus * Math.PI) * (plus < 1 ? 1 : 0) + (plus >= 1 ? 40 : 0)} y={y2} t="1" />
          {has > 0.3 ? <div style={{position: 'absolute', left: 1090, top: y2 - 44, width: 230, height: 88, borderRadius: 14, border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.12), opacity: has}}><div style={{position: 'absolute', left: 0, right: 0, bottom: -34, textAlign: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.violet}}>bool</div></div> : null}
          <Err x={880} y={y2 + 90} s={22} at="43.0s" d={10} head="error[E0599]" msg="no method named `spec_add` found for type `bool`" />
        </>
      ) : null}
      <Cap at="46.1s" y={880} x={880} w={940} c={C.gold} s={30}>Check where the brackets really are.</Cap>
      <Illus x={1530} y={200} t="magnets: illustration" at="s1" />
      <Corner />
    </>
  );
};

// ---------------------------------------------------------------- F08 Arrows and chains
const BigLine: React.FC<{x: number; y: number; t: string; s?: number; c?: string}> = ({x, y, t, s = 48, c}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: s, lineHeight: 1.3, whiteSpace: 'pre', color: c || C.text}}>{c ? t : paintRust(t, t)}</div>
);
const Performer: React.FC<{x: number; y: number; t: string; c?: string; dashed?: boolean; bow?: number}> = ({x, y, t, c = C.blue, dashed, bow = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${bow * 18} 0 60)`}>
    <circle cx={0} cy={-40} r={34} fill={rgba(c, 0.18)} stroke={c} strokeWidth={4} strokeDasharray={dashed ? '8 6' : undefined} />
    <text x={0} y={-30} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={32} fontWeight={700}>{t}</text>
    <path d="M0,-6 V60 M0,60 L-22,110 M0,60 L22,110" stroke={c} strokeWidth={5} fill="none" strokeDasharray={dashed ? '8 6' : undefined} />
  </g>
);
export const F08: React.FC = () => {
  const S = useS();
  const cw = 48 * 0.6;
  const A = S.on('s1') && !S.on('s2'), B = S.on('s2') && !S.on('s3'), Cc = S.on('s3') && !S.on('s4'), D = S.on('s4') && !S.on('s5'), E = S.on('s5');
  // panel A: right-hinged bracket
  const hinge = S.ease('6.3s', 16);
  // panel B: the right-to-left sweep
  const sweepP = interpolate(S.f, [S.at('16.4s'), S.at('16.4s') + 60], [0, 1], CL);
  const tintOn = S.on('16.4s') && S.f < S.at('16.4s') + 75;
  const front = lerp(1.08, -0.12, sweepP);
  // panel C: collision
  const coll = S.on('22.2s') ? Math.sin(clamp01((S.f - S.at('22.2s')) / 14) * Math.PI) : 0;
  // panel D: curtain call
  const duo = S.ease('33.2s', 18), mix = S.on('36.2s');
  const PX = [520, 800, 1080, 1360];
  const DX = [[420, 580], [800, 960], [1180, 1340]];
  const bowT = S.on('33.2s') ? Math.max(0, Math.sin(clamp01((S.f - S.at('33.2s', 18)) / 20) * Math.PI)) : 0;
  const PY = 480;
  return (
    <>
      <H color={C.violet}>Arrows and chains</H>
      {A ? (
        <>
          <Lb x={300} y={250} s={28} c={C.dim}>implies groups to the right</Lb>
          <BigLine x={300} y={320} t="a ==> b ==> c" />
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            {hinge > 0 ? <path d={`M${300 + 13 * cw + 10},${312} H${lerp(300 + 13 * cw + 10, 300 + 6 * cw - 10, hinge)} M${300 + 13 * cw + 10},${312} V${392} H${lerp(300 + 13 * cw + 10, 300 + 6 * cw - 10, hinge)}`} stroke={C.gold} strokeWidth={5} fill="none" /> : null}
          </svg>
          <Lb x={300} y={430} s={40} mono at="6.3s"><span style={{color: C.text}}>{'a ==> '}</span><span style={{color: C.gold}}>(</span><span style={{color: C.text}}>{'b ==> c'}</span><span style={{color: C.gold}}>)</span></Lb>
          <Lb x={300} y={530} s={40} mono at="10.6s" from="left"><span style={{color: C.text}}>{'a && b ==> c'}</span><span style={{color: C.green}}>{'   the same'}</span></Lb>
          <Illus x={1100} y={330} t="hinged bracket: illustration" at="6.3s" />
        </>
      ) : null}
      {B ? (
        <>
          <Lb x={300} y={250} s={28} c={C.dim}>marker 3: the same arrow, read from the right</Lb>
          <Fx x={280} y={320} w={1000} h={90} effects={tintOn ? [linearGradientTint({start: [front, 0.5], end: [front + 0.06, 0.5], startColor: 'rgba(255,191,94,0)', endColor: '#ffbf5e', amount: 0.85})] : []}>
            <BigLine x={20} y={8} t="r is None <== v@.len() == 0" s={44} c={S.f >= S.at('16.4s') + 60 ? undefined : undefined} />
          </Fx>
          {S.on('16.4s') ? <div style={{position: 'absolute', left: 300 + lerp(26, 0, sweepP) * 26.4, top: 400, width: 60, height: 6, borderRadius: 3, background: C.gold, opacity: 1 - S.lin('16.4s', 10, 62)}} /> : null}
          <Lb x={300} y={460} s={44} mono at="17.7s"><span>{paintRust('v@.len() == 0 ==> r is None', 'b')}</span></Lb>
          <Lb x={300} y={540} s={30} c={C.gold} at="17.7s" d={10}>if the length is zero, r is None</Lb>
        </>
      ) : null}
      {Cc ? (
        <>
          <Lb x={300} y={226} s={28} c={C.dim}>if and only if doesn't group at all</Lb>
          <div style={{position: 'absolute', left: 300, top: 370, display: 'flex', fontFamily: MONO, fontSize: 48, whiteSpace: 'pre', color: C.text}}>
            <span>a </span><span style={{color: M.pf, fontWeight: 700, transform: `translateX(${24 * coll}px)`, display: 'inline-block'}}>{'<==>'}</span><span> b </span><span style={{color: M.pf, fontWeight: 700, transform: `translateX(${-24 * coll}px)`, display: 'inline-block'}}>{'<==>'}</span><span> c</span>
          </div>
          {coll > 0.4 ? <div style={{position: 'absolute', left: 300 + 7 * cw - 10, top: 360, width: 40, height: 80, background: rgba(C.red, 0.5), borderRadius: 20, filter: 'none'}} /> : null}
          <Lb x={300 + 2 * cw} y={290 + 12 * Math.sin(S.f / 12)} s={48} mono c={C.dim} at="22.2s">{'(             )'}</Lb>
          <Err x={300} y={500} s={24} at="25.3s" msg="non-associative operator requires additional parentheses" rows={[{t: 'a <==> b <==> c'}, {t: '         ^^^^', k: 'car'}]} />
        </>
      ) : null}
      {D ? (
        <>
          <Lb x={300} y={250} s={40} mono><span>{paintRust('a <= b < c == d', 'd')}</span></Lb>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            {duo < 0.02 ? (
              <>
                {PX.map((x, i) => <Performer key={i} x={x} y={PY} t={'abcd'[i]} />)}
                {['<=', '<', '=='].map((o, i) => (
                  <g key={o}>
                    <line x1={PX[i] + 4} y1={PY + 20} x2={PX[i + 1] - 4} y2={PY + 20} stroke={C.gold} strokeWidth={4} />
                    <text x={(PX[i] + PX[i + 1]) / 2} y={PY + 8} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontSize={30} fontWeight={700}>{o}</text>
                  </g>
                ))}
              </>
            ) : (
              <g opacity={duo}>
                {DX.map(([l, r], i) => (
                  <g key={i}>
                    <Performer x={l} y={PY} t={'abc'[i]} dashed={i > 0} bow={bowT} />
                    <Performer x={r} y={PY} t={'bcd'[i]} bow={bowT} />
                    <line x1={l + 4} y1={PY + 20} x2={r - 4} y2={PY + 20} stroke={C.gold} strokeWidth={4} />
                    <text x={(l + r) / 2} y={PY + 8} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontSize={30} fontWeight={700}>{['<=', '<', '=='][i]}</text>
                  </g>
                ))}
              </g>
            )}
          </svg>
          <Lb x={760} y={PY + 140} s={24} c={C.dim} at="33.2s">dashed: a stand-in, the same value</Lb>
          <Lb x={300} y={PY + 190} s={40} mono at="34.6s"><span>{paintRust('a <= b && b < c && c == d', 'e')}</span><span style={{color: C.green}}>  ✓</span></Lb>
          <Lb x={300} y={PY + 260} s={34} mono at="36.2s"><span>{paintRust('a < b > c', 'f')}</span><span style={{color: C.dim, fontFamily: FONT}}>  means  </span><span>{paintRust('a < b && b > c', 'g')}</span><span style={{color: C.green}}>  ✓</span></Lb>
          <Illus x={1500} y={260} t="curtain call: illustration" />
        </>
      ) : null}
      {E ? (
        <>
          <Lb x={300} y={250} s={40} mono><span>{paintRust('a == b == c', 'h')}</span><span style={{color: C.dim, fontFamily: FONT}}>{'   with a, b, c: bool'}</span></Lb>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            {[520, 800, 1080].map((x, i) => <Performer key={i} x={x} y={PY} t={'abc'[i]} c={C.orange} />)}
            {[0, 1].map(i => {
              const r = S.lin('40.3s', 16);
              const x0 = [520, 800][i];
              return <g key={i}><line x1={x0 + 30} y1={PY + 20} x2={x0 + 30 + 90 * r} y2={PY + 20} stroke={C.dim} strokeWidth={4} /><line x1={x0 + 250} y1={PY + 20} x2={x0 + 250 - 90 * r} y2={PY + 20} stroke={C.dim} strokeWidth={4} />{S.on('43.2s') ? <text x={x0 + 140} y={PY + 34} textAnchor="middle" fill={C.red} fontSize={40} fontWeight={800} fontFamily={FONT}>×</text> : null}</g>;
            })}
          </svg>
          <Err x={300} y={PY + 150} s={22} at="43.2s" msg="the trait bound `bool: vstd::prelude::Chainable` is not satisfied" rows={[{t: '(three of these, one per link)', k: 'plain'}]} />
          <Lb x={1230} y={PY - 60} s={30} c={C.gold} at="43.2s" d={10}>chains are for integers (and char)</Lb>
          <Lb x={1230} y={PY} s={26} mono c={C.green} at="43.2s" d={16}>write (a == b) == c</Lb>
        </>
      ) : null}
      <Corner blink={3} at="s2" />
    </>
  );
};

// ---------------------------------------------------------------- F09 Bullets
const SX = 200, SW = 980, SLH = 44;
const Strip: React.FC<{y: number; x?: number; lines: string[]; o?: number; tilt?: number; ex?: boolean}> = ({y, x = SX, lines, o = 1, tilt = 0, ex}) => (
  <div style={{position: 'absolute', left: x, top: y, width: SW, height: lines.length * SLH + 18, opacity: o, transform: `rotate(${tilt}deg)`, borderRadius: 4, background: '#e9e3d4', boxShadow: '0 6px 16px rgba(0,0,0,0.45)', border: ex ? `3px dashed ${C.gold}` : undefined, boxSizing: 'border-box'}}>
    {lines.map((l, i) => (
      <div key={i} style={{position: 'absolute', left: 18, top: 9 + i * SLH, fontFamily: MONO, fontSize: 28, lineHeight: `${SLH}px`, whiteSpace: 'pre', color: '#23262e'}}>
        {l.startsWith('&&&') ? <><span style={{color: '#b07a12', fontWeight: 800}}>&amp;&amp;&amp;</span>{l.slice(3)}</> : l}
      </div>
    ))}
  </div>
);
export const F09: React.FC = () => {
  const S = useS();
  const hS = (n: number) => n * SLH + 18 + 16;
  // slot order: [len>0, forall] → add new at bottom → lift len>0 → put it back below forall
  const addP = S.ease('23.4s', 14), liftP = S.ease('24.0s', 12), backP = S.ease('24.7s', 16);
  const top0 = 300;
  const yForall = lerp(top0 + hS(1), top0, liftP);
  const yLen0 = backP > 0 ? lerp(top0 - 60, top0 + hS(2), backP) : lerp(top0, top0 - 60, liftP);
  const xLen0 = backP > 0 ? lerp(SX + 340, SX, backP) : lerp(SX, SX + 340, liftP);
  const yNew = lerp(top0 + hS(1) + hS(2), backP > 0 ? lerp(top0 + hS(2), top0 + hS(2) + hS(1), backP) : top0 + hS(1) + hS(2), 1);
  const yNewAdj = S.on('24.0s') && backP === 0 ? lerp(top0 + hS(1) + hS(2), top0 + hS(2), liftP) : yNew;
  const closeY = Math.max(yForall + hS(2), yLen0 + hS(1), S.on('23.4s') ? yNewAdj + hS(1) : 0) + 4;
  const line = S.ease('9.9s', 16);
  const drop = interpolate(S.f, [S.at('15.5s', 8), S.at('15.5s', 50)], [0, 1], {...CL, easing: (t: number) => t * t});
  const tl = S.ease('28.0s', 18);
  return (
    <>
      <H color={C.gold}>Bullets</H>
      <Lb x={SX} y={240} s={28} mono><span>{paintRust('spec fn all_digits(s: Seq<char>) -> bool {', 'h')}</span></Lb>
      <Strip y={yForall} lines={['&&& forall|i: int| 0 <= i < s.len()', '        ==> is_digit(#[trigger] s[i])']} />
      {S.on('23.4s') ? <Strip y={yNewAdj} x={lerp(SX - 400, SX, addP)} o={addP} lines={['&&& s.len() < 100']} ex /> : null}
      <Strip y={yLen0} x={xLen0} lines={['&&& s.len() > 0']} tilt={liftP * (1 - backP) * -3} />
      <Lb x={SX} y={closeY} s={28} mono c={C.text}>{'}'}</Lb>
      {line > 0 && !S.on('23.4s') ? <div style={{position: 'absolute', left: SX - 20, top: top0 + hS(1) - 10, width: (SW + 40) * line, height: 6, borderRadius: 3, background: C.gold}} /> : null}
      <Lb x={SX + SW - 420} y={top0 + hS(1) - 46} s={24} c={C.gold} at="9.9s" out="15.5s">everything above is closed</Lb>
      <Illus x={SX + 700} y={860} t="paper strips: illustration" />
      {S.on('23.4s') ? <Illus x={SX} y={860} t="for example: s.len() < 100" /> : null}
      {S.on('15.5s') ? (
        <div style={{opacity: S.lin('15.5s', 10) * (1 - 0.6 * S.lin('s3', 10))}}>
          <Ladder x={1320} y={260} w={420} step={40} s={22} short />
          <div style={{position: 'absolute', left: 1640, top: lerp(220, 260 + 9 * 40 + 6, drop), fontFamily: MONO, fontSize: 28, fontWeight: 800, color: C.bg, background: C.gold, borderRadius: 8, padding: '0 8px'}}>&amp;&amp;&amp;</div>
          <Lb x={1320} y={680} s={24} c={C.dim}>looser even than forall</Lb>
        </div>
      ) : null}
      {S.on('28.0s') ? (
        <>
          <div style={{position: 'absolute', left: 1400, top: 790, width: 120, height: 56, borderRadius: 10, border: `3px solid ${C.text}`, fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text, textAlign: 'center', lineHeight: '50px'}}>==</div>
          <div style={{position: 'absolute', left: 1540, top: lerp(650, 790, tl), width: 120, height: 56, borderRadius: 10, border: `3px solid ${C.teal}`, fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.teal, textAlign: 'center', lineHeight: '50px'}}>=~=</div>
          <div style={{position: 'absolute', left: 1680, top: lerp(620, 790, S.ease('28.0s', 18, 6)), width: 140, height: 56, borderRadius: 10, border: `3px solid ${C.teal}`, fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.teal, textAlign: 'center', lineHeight: '50px'}}>=~~=</div>
          <Lb x={1250} y={860} s={24} c={C.dim} at="32.6s">same meaning; only changes what the solver tries</Lb>
        </>
      ) : null}
      <Corner blink={2} at={0} />
    </>
  );
};

// ---------------------------------------------------------------- F10 Your turn: where does forall stop?
const QS = 28, QCW = QS * 0.6, QLH = 44, QX = 180;
const P1Y = 250, P2Y = 460;
const Q1 = ['spec fn p1(s: Seq<int>) -> bool {', '    &&& forall|i: int| 0 <= i < s.len() ==> s[i] > 0', '    &&& s.len() > 2', '}'];
const Q2 = ['spec fn p2(s: Seq<int>) -> bool {', '    forall|i: int| 0 <= i < s.len() ==> s[i] > 0 && s.len() > 2', '}'];
export const F10: React.FC = () => {
  const S = useS();
  const tideP = interpolate(S.f, [S.at('24.0s'), S.at('24.0s') + 85], [0, 1], CL);
  const wavesOn = S.on('24.0s') && S.f < S.at('24.0s') + 95;
  const t2x0 = QX + 20 + 4 * QCW, t2x1 = QX + 20 + 64 * QCW;
  const t1P = interpolate(S.f, [S.at('36.9s'), S.at('36.9s') + 40], [0, 1], CL);
  const t1x0 = QX + 20 + 8 * QCW, t1x1 = QX + 20 + 52 * QCW;
  const box = (label: string, y: number, k: string, ok: boolean) => (
    <div style={{position: 'absolute', left: 1420, top: y, width: 380, height: 92, borderRadius: 14, border: `3px solid ${S.on(k) ? (ok ? C.green : C.red) : C.line}`, background: S.on(k) ? rgba(ok ? C.green : C.red, 0.12) : rgba(C.panel, 0.8), display: 'flex', alignItems: 'center', gap: 22, padding: '0 22px', boxSizing: 'border-box'}}>
      <span style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text}}>{label}</span>
      {S.on(k) ? <span style={{fontFamily: FONT, fontSize: 34, fontWeight: 800, color: ok ? C.green : C.red, opacity: S.lin(k, 8)}}>{ok ? 'true' : 'false'}</span> : null}
    </div>
  );
  const panel = (ls: string[], y: number) => <div style={{position: 'absolute', left: QX, top: y - 10, width: 1180, height: ls.length * QLH + 20, borderRadius: 14, background: '#111318', border: `2px solid ${C.line}`}} />;
  const code = (ls: string[], y: number) => (
    <>
      {ls.map((l, i) => <div key={i} style={{position: 'absolute', left: QX + 20, top: y + i * QLH, fontFamily: MONO, fontSize: QS, lineHeight: `${QLH}px`, whiteSpace: 'pre', color: C.text}}>{paintRust(l, i)}</div>)}
    </>
  );
  return (
    <>
      <H color={C.gold}>Your turn: where does forall stop?</H>
      {panel(Q1, P1Y)}{panel(Q2, P2Y)}
      {/* the tides sit under the code text */}
      {S.on('24.0s') ? (
        <Fx x={t2x0 - 6} y={P2Y + QLH + 2} w={t2x1 - t2x0 + 12} h={QLH - 4} effects={wavesOn ? [waves({colors: ['#b39dff', '#3a2f63'], thickness: 10, gap: 8, amplitude: 6, wavelength: 60, angle: 90, offset: S.f * 3, phase: (S.f * 8) % 360, maskToSourceAlpha: true} as any)] : []}>
          <div style={{position: 'absolute', left: 0, top: 0, width: (t2x1 - t2x0 + 12) * tideP, height: QLH - 4, borderRadius: '6px 20px 20px 6px', background: wavesOn ? '#241d40' : rgba(C.violet, 0.32)}} />
        </Fx>
      ) : null}
      {S.on('36.9s') ? <div style={{position: 'absolute', left: t1x0 - 6, top: P1Y + QLH + 2, width: (t1x1 - t1x0 + 12) * t1P, height: QLH - 4, borderRadius: 8, background: rgba(C.violet, 0.32)}} /> : null}
      {code(Q1, P1Y)}
      {code(Q2, P2Y)}
      {S.on('36.9s', 30) ? <div style={{position: 'absolute', left: QX + 10, top: P1Y + 2 * QLH - 3, width: 1160, height: 6, borderRadius: 3, background: C.gold, opacity: S.lin('36.9s', 8, 30)}} /> : null}
      {S.on('36.9s', 30) ? <Lb x={QX + 20 + 22 * QCW} y={P1Y + 2 * QLH + 6} s={24} c={C.gold} at="36.9s" d={34} out="41.1s">bullet 2 stops it: s.len() &gt; 2 stands alone</Lb> : null}
      {S.on('36.9s', 40) ? <div style={{position: 'absolute', left: QX + 20 + 8 * QCW, top: P1Y + 3 * QLH - 6, width: 12 * QCW, height: 5, borderRadius: 3, background: C.red}} /> : null}
      <Lb x={QX + 20 + 22 * QCW} y={P1Y + 2 * QLH + 4} s={28} mono c={C.red} at="41.1s">0 &gt; 2  false</Lb>
      <Lb x={QX} y={650} s={30} mono at={0}><span>{paintRust('let s = Seq::<int>::empty();', 'q')}</span></Lb>
      <In at="9.7s" x={QX + 560} y={644} w={240} h={56} from="down">
        <div style={{width: 200, height: 52, border: `3px dashed ${S.on('31.9s') ? C.green : C.violet}`, borderRadius: 8, background: S.on('31.9s') ? rgba(C.green, 0.1) : undefined}} />
      </In>
      <Lb x={QX + 800} y={652} s={26} c={C.dim} at="9.7s">no cells</Lb>
      <Lb x={QX + 560} y={712} s={26} c={C.green} at="31.9s">no index to check: the forall holds</Lb>
      {box('p1(s)', 420, '20.7s', false)}
      {box('p2(s)', 540, '19.1s', true)}
      <Question at="s1" y={780} w={1180} x={QX}>s is empty. Which of p1(s) and p2(s) is true?</Question>
      <Lb x={t2x0} y={P2Y + 2 * QLH + 16} s={24} c={C.violet} at="24.0s" d={20}>the forall reaches as far right as it can</Lb>
      <Illus x={1420} y={650} t="tide: illustration" at="24.0s" />
      <Ring x={1760} y={160} />
      <Corner />
    </>
  );
};
