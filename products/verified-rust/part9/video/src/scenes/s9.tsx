// Scenes for section 9: Running a spec
import React from 'react';
import {C, M, FONT, MONO, H, In, Svg, Arrow, Ring, rgba, useS, interpolate, CL} from '../kit';
import {CodeCard, Term, Padlock, paintRust} from '../verus';
import {Illus} from '../fx';
import {Corner, Lb, Err, Cap, Question, IntLine, Seg, lerp, clamp01} from '../motifs';
import {Chips} from '../lib';

/** The macro drawn as a pair of rollers; spin is the rollers' turn in turns. */
const Rollers: React.FC<{x: number; y: number; h: number; spin: number; label?: string}> = ({x, y, h, spin, label = 'exec_spec_verified!'}) => (
  <>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      {[0, 1].map(i => (
        <g key={i}>
          <rect x={x + i * 64} y={y} width={56} height={h} rx={28} fill="#3a404d" stroke={C.violet} strokeWidth={3} />
          {Array.from({length: 8}, (_, k) => {
            const yy = y + 20 + (((k / 8 + spin * (i ? -1 : 1)) % 1 + 1) % 1) * (h - 40);
            return <line key={k} x1={x + i * 64 + 8} y1={yy} x2={x + i * 64 + 48} y2={yy} stroke={rgba(C.violet, 0.6)} strokeWidth={3} />;
          })}
        </g>
      ))}
    </svg>
    <div style={{position: 'absolute', left: x - 90, top: y + h + 10, width: 300, textAlign: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.violet}}>{label}</div>
  </>
);

// ---------------------------------------------------------------- F26 A spec that runs
export const F26: React.FC = () => {
  const S = useS();
  const spin = S.ease('4.0s', 30) + S.ease('15.0s', 20) + S.ease('s2', 40);
  const feed = S.ease('s1', 14);
  const jam = S.on('11.6s');
  const fixed = S.on('15.0s');
  const through = S.ease('15.0s', 20);
  return (
    <>
      <H color={C.violet}>A spec that runs</H>
      <CodeCard x={80} y={240} w={680} s={24} gut lines={[
        {t: 'spec fn is_digit(c: char) -> bool {', m: 's'},
        {t: fixed ? "    '0' <= c && c <= '9'" : "    '0' <= c <= '9'", m: 's', c: jam && !fixed ? C.red : undefined},
        {t: '}', m: 's'},
        {t: 'spec fn all_digits(s: Seq<char>) -> bool {', m: 's'},
        {t: '    &&& s.len() > 0', m: 's'},
        {t: '    &&& forall|i: int| 0 <= i < s.len()', m: 's'},
        {t: '            ==> is_digit(s[i])', m: 's'},
        {t: '}', m: 's'},
      ]} />
      <Rollers x={790} y={250} h={420} spin={spin} />
      {S.on('s1') && !S.on('15.0s', 20) ? (
        <div style={{position: 'absolute', left: lerp(420, fixed ? 900 : 740, fixed ? through : feed), top: 600, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: jam && !fixed ? C.red : C.text, opacity: fixed ? 1 - through : 1, whiteSpace: 'pre', background: '#111318', padding: '2px 8px', borderRadius: 6}}>{fixed ? "'0' <= c && c <= '9'" : "'0' <= c <= '9'"}</div>
      ) : null}
      <Err x={80} y={660} s={24} at="11.6s" out="15.0s" msg="mismatched types" rows={[{t: 'expected `bool`, found `char`', k: 'plain'}]} />
      <Lb x={80} y={600} s={26} c={C.green} at="15.0s" out="s2">write the chain with and</Lb>
      {S.on('s2') ? (
        <>
          <CodeCard x={980} y={240} w={840} s={24} gut at="s2" lines={[
            {t: 'fn exec_is_digit(c: char) -> (res: bool)', m: 'e'},
            {t: '    ensures res == is_digit(c)', m: 'p', at: '18.6s'},
            {t: ' ', m: ''},
            {t: 'fn exec_all_digits(s: &[char]) -> (res: bool)', m: 'e', at: '16.8s'},
            {t: '    ensures res == all_digits(s.deep_view())', m: 'p', at: '18.8s'},
          ]} />
          <Illus x={1560} y={196} t="along these lines" at="s2" />
        </>
      ) : null}
      <Lb x={980} y={490} s={26} at="s3"><span style={{color: C.dim, fontFamily: MONO}}>verification results:: </span><span style={{color: C.green, fontFamily: MONO, fontWeight: 700}}>3 verified, 0 errors</span></Lb>
      <Term x={980} y={550} w={840} s={24} at="22.6s" title="main" rows={[{t: "exec_all_digits(v.as_slice())   // v: ['4', '2']", c: C.text}, {t: 'true', c: C.green, at: '23.4s'}]} />
      <Lb x={260} y={790} s={26} c={C.dim} at="24.6s">the fragment</Lb>
      <Chips x={260} y={830} w={1560} s={26} items={[
        {t: 'fixed-width integers, char', at: '25.4s', c: C.blue},
        {t: 'int, nat: no', at: '27.5s', c: C.dim},
        {t: 'bounded quantifiers', at: '29.1s', c: C.teal},
        {t: 'Seq → Vec', at: '30.4s', c: C.violet},
        {t: 'Map → HashMap', at: '31.0s', c: C.violet},
        {t: 'Set → HashSet', at: '31.7s', c: C.violet},
        {t: 'your own types', at: '32.5s', c: C.gold},
      ]} />
      <Illus x={790} y={210} t="rollers: illustration" at={0} />
      <Corner />
    </>
  );
};

// ---------------------------------------------------------------- F27 Your turn: does the average overflow?
export const F27: React.FC = () => {
  const S = useS();
  const bar = S.ease('6.5s', 20), half = S.ease('10.2s', 18);
  const climb = interpolate(S.f, [S.at('26.5s'), S.at('29.8s')], [0, 1], CL);
  const crack = S.on('29.8s');
  const lclimb = interpolate(S.f, [S.at('31.2s'), S.at('34.2s')], [0, 1], CL);
  const SX0 = 1080, SX1 = 1760, SY0 = 860; // staff: bottom at SY0, line gap 26
  const topU64 = SY0 - 156;
  return (
    <>
      <H color={C.gold}>Your turn: does the average overflow?</H>
      <CodeCard x={110} y={240} w={760} s={28} gut lines={[
        {t: 'exec_spec_verified! {', m: ''},
        {t: ' ', m: ''},
        {t: 'spec fn avg(x: u64, y: u64) -> u64 {', m: 's'},
        {t: '    ((x + y) / 2) as u64', m: 's'},
        {t: '}', m: 's'},
        {t: ' ', m: ''},
        {t: '}', m: ''},
      ]} marks={[{at: 0, line: 4, a: 6, b: 11, c: C.violet}, {at: '23.3s', line: 4, a: 6, b: 11, c: C.red, wave: true}]} />
      <Lb x={110} y={575} s={26} c={C.violet} at="6.5s" out="s1">in the spec, x + y is an int: it can't overflow</Lb>
      <Svg>
        {S.on('6.5s') && !S.on('s2') ? (
          <g opacity={S.lin('6.5s', 10)}>
            <IntLine x0={940} x1={1800} y={420} />
            <rect x={1000} y={392} width={700 * bar * (1 - 0.5 * half)} height={22} rx={11} fill={C.violet} transform={`translate(0 ${half * 70})`} />
            <Seg a={1000} b={1500} y={500} c={rgba(C.blue, 0.7)} h={10} />
            <text x={1510} y={508} fill={C.blue} fontFamily={MONO} fontSize={24} fontWeight={700}>u64</text>
            <text x={1000} y={380} fill={C.violet} fontFamily={MONO} fontSize={24} fontWeight={700}>x + y</text>
          </g>
        ) : null}
      </Svg>
      <Lb x={1000} y={540} s={24} c={C.blue} at="10.2s" out="s2">the cast brings the half back to a u64</Lb>
      <Question at="s1" x={110} y={660} w={760}>Does the generated exec_avg verify?</Question>
      {S.on('s2') ? <Lb x={110} y={760} s={34} c={C.red} w={800}>It doesn't.</Lb> : null}
      <Err x={240} y={810} s={22} at="23.3s" msg="possible arithmetic underflow/overflow" rows={[{t: '((x + y) / 2) as u64'}, {t: '  ^^^^^', k: 'car'}]} results={[1, 1]} />
      {S.on('26.5s') ? (
        <>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            {Array.from({length: 9}, (_, l) => <line key={l} x1={SX0} y1={SY0 - l * 26} x2={SX1} y2={SY0 - l * 26} stroke={C.dim} strokeWidth={2} />)}
            <path d={`M${SX0 - 14},${SY0 + 6} H${SX0 - 24} V${SY0 - 156} H${SX0 - 14}`} stroke={C.blue} strokeWidth={4} fill="none" />
            {(() => {
              const y = lerp(SY0 - 13, SY0 - 156 - 50, climb);
              const x = SX0 + 100 + climb * 180;
              return <g><ellipse cx={x} cy={y} rx={16} ry={11} fill={crack ? C.red : C.blue} />{crack ? <path d={`M${x - 6},${y - 10} l6,8 l-5,4 l7,8`} stroke={C.bg} strokeWidth={3} fill="none" /> : null}</g>;
            })()}
            {S.on('31.2s') ? (() => {
              const y = lerp(SY0 - 13, SY0 - 208 - 104, lclimb);
              const x = SX0 + 400 + lclimb * 180;
              const ledgers = Math.max(0, Math.ceil((SY0 - 208 - y) / 26));
              return <g>{Array.from({length: ledgers}, (_, k) => <line key={k} x1={x - 28} y1={SY0 - 208 - (k + 1) * 26} x2={x + 28} y2={SY0 - 208 - (k + 1) * 26} stroke={C.violet} strokeWidth={2} />)}<ellipse cx={x} cy={y} rx={16} ry={11} fill={C.violet} /></g>;
            })() : null}
          </svg>
          <Lb x={SX0 - 60} y={SY0 + 10} s={24} c={C.blue}>u64's range</Lb>
          <Lb x={SX0 + 40} y={topU64 - 110} s={24} c={C.red} at="29.8s">runs off the end</Lb>
          <Lb x={SX0 + 330} y={SY0 + 10} s={24} c={C.violet} at="31.2s">the spec's sum: no top</Lb>
          <Illus x={SX0 + 300} y={topU64 - 230} t="climbing note: illustration" at="26.5s" />
        </>
      ) : null}
      <Cap at="31.2s" y={950} x={900} w={940} s={30} c={C.text}>The spec can't overflow. The code it turns into can.</Cap>
      <Ring x={1760} y={160} />
      <Corner />
    </>
  );
};

// ---------------------------------------------------------------- F28 Recommends becomes requires
export const F28: React.FC = () => {
  const S = useS();
  const travel = S.ease('9.4s', 30);
  const relet = S.on('10.2s');
  const rev = S.on('s3');
  return (
    <>
      <H color={C.violet}>Recommends becomes requires</H>
      <CodeCard x={80} y={240} w={680} s={24} gut lines={[
        {t: 'spec fn avg(x: u64, y: u64) -> u64', m: 's'},
        {t: '    recommends x + y <= u64::MAX', m: 's', at: 's1'},
        {t: '{ ((x + y) / 2) as u64 }', m: 's'},
      ]} />
      <Rollers x={800} y={240} h={300} spin={S.ease('9.4s', 30) + S.ease('s3', 30, 10)} />
      <CodeCard x={1010} y={240} w={810} s={24} gut lines={[
        {t: 'fn exec_avg(x: u64, y: u64) -> (res: u64)', m: 'e'},
        {t: '    requires x + y <= u64::MAX,', m: 'p', at: '10.4s'},
        {t: '    ensures res == avg(x, y),', m: 'p'},
      ]} />
      <Illus x={1560} y={196} t="along these lines" />
      {S.on('9.4s') && !S.on('10.4s', 4) ? (
        <div style={{position: 'absolute', left: lerp(140, 1050, travel), top: lerp(300, 300 - 60 * Math.sin(travel * Math.PI), travel), fontFamily: MONO, fontSize: 24, fontWeight: 700, whiteSpace: 'pre', color: relet ? M.pf : M.sp, background: '#111318', border: `2px solid ${relet ? M.pf : M.sp}`, borderRadius: 8, padding: '2px 10px'}}>{relet ? 'requires' : 'recommends'} x + y &lt;= u64::MAX</div>
      ) : null}
      {S.on('11.3s') ? (
        <>
          <Svg><Arrow x1={1100} y1={480} x2={1100} y2={378} at="11.3s" color={C.blue} w={4} /></Svg>
          <div style={{position: 'absolute', left: 1120, top: 430, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.teal, border: `2px solid ${C.teal}`, borderRadius: 8, padding: '0 10px', opacity: S.lin('11.3s', 10)}}>caller must show x + y ≤ MAX</div>
        </>
      ) : null}
      <Term x={1010} y={500} w={810} s={24} at="15.2s" title="verified" rows={[{t: '2 verified, 0 errors', c: C.green}, {t: 'exec_avg(3, 5) = 4', c: C.text}]} />
      {S.on('s2') ? (
        <>
          <CodeCard x={1010} y={660} w={810} s={24} gut at="s2" border={C.orange} lines={[
            {t: '// exec_spec_unverified!: no proof, no requires', m: ''},
            {t: 'fn exec_avg(x: u64, y: u64) -> u64', m: 't'},
          ]} />
          <Padlock x={1770} y={672} s={30} />
          <Term x={1010} y={790} w={810} s={22} at="20.8s" title="unverified" rows={[{t: 'exec_avg(3, 5) = 4', c: C.text}, {t: 'exec_avg(u64::MAX, 1):', c: C.text, at: '21.9s'}, {t: 'panicked: attempt to add with overflow', c: C.red, at: '21.9s'}, {t: 'exit 101', c: C.red, at: '22.4s'}]} />
          <Lb x={80} y={520} s={26} c={C.dim} at="24.0s">unverified: for trying a spec on examples</Lb>
          <Lb x={80} y={560} s={26} c={C.green} at="26.5s">verified: for code you'll ship</Lb>
        </>
      ) : null}
      {rev ? (
        <>
          <div style={{position: 'absolute', left: 80, top: 650, width: 300, height: 80, borderRadius: 12, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.1), fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.blue, textAlign: 'center', lineHeight: '74px'}}>exec fn f</div>
          <Svg><Arrow x1={390} y1={690} x2={560} y2={690} at="31.2s" color={C.violet} w={5} /></Svg>
          <div style={{position: 'absolute', left: 580, top: 650, width: 300, height: 80, borderRadius: 12, border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.1), fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.violet, textAlign: 'center', lineHeight: '74px', opacity: S.lin('31.2s', 10, 10)}}>spec twin f</div>
          <Lb x={80} y={750} s={26} mono c={C.dim} at="31.2s">#[verus_verify(dual_spec)]</Lb>
          <Lb x={80} y={800} s={24} c={C.dim} at="31.2s">the other direction: exec code gets a spec twin</Lb>
        </>
      ) : null}
      <Corner />
    </>
  );
};
