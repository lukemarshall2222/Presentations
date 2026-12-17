// Scenes for section 6: Defensive APIs and Drop
import React from 'react';
import {C, M, In, H, Svg, Arrow, rgba, useS} from '../kit';
import {CodeCard, Padlock} from '../verus';
import {Illus} from '../fx';
import {CornerMap, TBox, Typed, RLine, Lbl, Band, lerp, clamp01, lineY, colX, cardH, txt, mono, GREY} from '../motifs';

const STAGE = 6;

// ---------------------------------------------------------------- F16 Move the precondition into the promise
/** S6-1: an unverified caller's arrow runs straight past the requires gate; count != 0 lifts out of
    requires and drops into ensures as the left side of ==>; three inputs each get an answer. */
export const F16: React.FC = () => {
  const S = useS();
  const cx = 100, cy = 260, s = 24, cw = 860;
  const lines = [
    {t: 'pub fn average(total: u32, count: u32) -> (r: u32)', m: 'e', out: '24.1s'},
    {t: 'pub fn average(total: u32, count: u32) -> (r: Option<u32>)', m: 'e', at: '24.1s'},
    {t: '    requires', m: 's', out: '20.9s'},
    {t: '        count != 0,', m: 's', out: '20.9s'},
    {t: '    ensures', m: 's'},
    {t: '        r == total / count,', m: 's', out: '22.4s'},
    {t: '        count != 0 ==> r == Some(total / count),', m: 's', at: '22.6s'},
    {t: '        count == 0 ==> r is None,', m: 's', at: '27.8s'},
    {t: '{', m: 'e'},
    {t: '    total / count', m: 'e', out: '24.1s'},
    {t: '    if count == 0 { None } else { Some(total / count) }', m: 'e', at: '24.1s'},
    {t: '}', m: 'e'},
  ];
  const red = S.on('13.5s') && !S.on('20.9s');
  const lift = S.ease('20.9s', 12), drop = S.ease('22.4s', 10);
  const chipX = colX(cx, s, 8, true), chipY0 = lineY(cy, s, 3);
  const chipY = chipY0 - 30 * lift + 30 * drop;
  const chipDX = 440 * lift * (1 - drop);
  const GX = 1120, GY = 270;
  const inputs = [{c: 'count = 0', a: 'None'}, {c: 'count = 4', a: 'Some(…)'}, {c: 'count = 7', a: 'Some(…)'}];
  return (
    <>
      <H color={C.green}>Move the precondition into the promise</H>
      <CornerMap stage={STAGE} addAt="22.4s" />
      <Svg>
        <rect x={GX} y={GY} width={1820 - GX} height={300} rx={18} fill={GREY} opacity={0.75} />
        <line x1={GX - 14} y1={GY} x2={GX - 14} y2={GY + 300} stroke={C.green} strokeWidth={12} strokeLinecap="round" />
      </Svg>
      <div style={{position: 'absolute', left: 1440, top: GY + 30, padding: '10px 18px', borderRadius: 12, background: '#2b2f37', border: `2px solid ${M.tr}`, ...txt(26, 700, C.text)}}>unverified caller</div>
      <CodeCard x={cx} y={cy} w={cw} s={s} gut lines={lines as any} />
      {red ? <div style={{position: 'absolute', left: cx + 8, top: lineY(cy, s, 2) - 4, width: 420, height: s * 1.45 * 2 + 8, border: `3px solid ${C.red}`, borderRadius: 8, opacity: S.lin('13.5s', 8)}} /> : null}
      {S.on('13.5s') && !S.on('20.9s') ? (
        <Svg><Arrow x1={1440} y1={GY + 56} x2={cx + cw + 10} y2={lineY(cy, s, 1) + 16} at="13.5s" d={6} color={M.tr} w={4} dash /></Svg>
      ) : null}
      {S.on('20.9s') && !S.on('22.4s', 12) ? <div style={{position: 'absolute', left: chipX - 6 + chipDX, top: chipY, padding: '0 6px', borderRadius: 6, background: rgba(C.gold, 0.2), border: `2px solid ${C.gold}`, ...mono(s, C.text, 600), lineHeight: `${s * 1.45 - 4}px`}}>count != 0</div> : null}
      <TBox x={100} y={600} w={1460} h={150} at="s1" out="s2">
        <Typed x={18} y={10} t="verus avg.rs -V check-api-safety" at="8.0s" cmd s={22} />
        <Typed x={18} y={42} t="error: safe API violation: `requires` clause is nontrivial for function `average`;" at="13.5s" s={22} c={C.red} w={700} />
        <Typed x={18} y={74} t="       unverified, safe client code may be able to call this function without" at="13.5s" d={4} s={22} c={C.red} w={700} />
        <Typed x={18} y={106} t="       satisfying the precondition" at="13.5s" d={8} s={22} c={C.red} w={700} />
      </TBox>
      <TBox x={100} y={600} w={900} h={112} at="30.6s">
        <Typed x={18} y={10} t="verus avg.rs -V check-api-safety" at="30.6s" cmd s={22} rate={0.3} />
        <RLine x={18} y={44} v={1} e={0} at="31.4s" s={22} />
      </TBox>
      <In at="31.4s" d={6} x={1030} y={640} w={500}><span style={txt(28, 700, C.green)}>API check: clean</span></In>
      {inputs.map((it, i) => {
        const at = '39.4s', d = i * 8;
        if (!S.on(at, d)) return null;
        const p = S.ease(at, 16, d);
        const y = GY + 110 + i * 60;
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: lerp(1440, 1140, p), top: y, padding: '4px 14px', borderRadius: 10, background: C.panel, border: `2px solid ${C.line}`, ...mono(24, C.text, 700)}}>{it.c}</div>
            {S.on(at, d + 18) ? <div style={{position: 'absolute', left: 1360, top: y + 4, opacity: S.lin(at, 8, d + 18), ...mono(24, C.green, 700)}}>⇒ {it.a}</div> : null}
          </React.Fragment>
        );
      })}
      <Illus x={1560} y={GY + 250} t="for example" at="39.4s" />
      <Band at="s3" y={790} c={C.green} s={30}>A precondition is a gate you can’t guard from outside the wall. An implication is a promise you keep, whatever comes in.</Band>
    </>
  );
};

// ---------------------------------------------------------------- F17 A fast path behind unsafe
const U = ['pub unsafe fn average_unchecked(total: u32, count: u32) -> (r: u32)', '    requires count != 0,', '    ensures r == total / count,', '{', '    total / count', '}', ''];
const A = ['pub fn average(total: u32, count: u32) -> (r: Option<u32>)', '    ensures', '        count != 0 ==> r == Some(total / count),', '        count == 0 ==> r is None,', '{', '    if count == 0 { None } else { Some(unsafe { average_unchecked(total, count) }) }', '}'];
const N = ['pub fn average(total: u32, count: u32) -> (r: Option<u32>)', '{', '    Some(unsafe { average_unchecked(total, count) })', '}'];
const GU = ['e', 's', 's', 'e', 'e', 'e', ''];
/** S6-2: a circuit: input → average (a fuse in series, if count == 0) → average_unchecked in a hazard-striped
    casing; a pulse runs once; the fuse is lifted out and the junction lights red; the Digit trait reports. */
export const F17: React.FC = () => {
  const S = useS();
  const cx = 100, cy = 250, s = 22;
  const CXc = 1560; // circuit spine x
  const casing = S.ease('5.7s', 12);
  const fuse = S.ease('7.8s', 14);
  const fuseOut = S.ease('18.8s', 16);
  const pulse = S.on('14.4s') && !S.on('14.4s', 28) ? (S.f - S.at('14.4s')) / 28 : -1;
  const pY = lerp(300, 600, pulse);
  const junctionRed = S.on('20.4s');
  const flash = S.on('28.2s') && !S.on('28.2s', 18) ? Math.sin(((S.f - S.at('28.2s')) / 18) * Math.PI) : 0;
  const stripes = (o: number) => `repeating-linear-gradient(135deg, ${rgba(C.amber, o)} 0 14px, ${rgba('#111111', o)} 14px 28px)`;
  return (
    <>
      <H color={C.amber}>A fast path behind unsafe</H>
      <CornerMap stage={STAGE} />
      <CodeCard x={cx} y={cy} w={1180} s={s} gut out="18.8s" lines={[...U, ...A].map((t, i) => ({t, m: ([...GU, 'e', 's', 's', 's', 'e', 'e', 'e'][i] || '') as any}))}
        hl={[{at: '7.8s', a: 13, b: 13, c: C.green, until: 's1'}]} />
      <CodeCard x={cx} y={cy} w={1180} s={s} gut at="18.8s" from="fade" lines={[...U, ...N].map((t, i) => ({t, m: ([...GU, 'e', 'e', 'e', 'e'][i] || '') as any}))}
        hl={[{at: '20.4s', a: 10, b: 10, c: C.red}]} />
      {/* the circuit */}
      <Svg>
        <circle cx={CXc} cy={290} r={16} fill="none" stroke={C.text} strokeWidth={4} />
        <line x1={CXc} y1={306} x2={CXc} y2={350} stroke={C.text} strokeWidth={4} />
        <rect x={1320} y={350} width={480} height={140} rx={14} fill={rgba(C.blue, 0.08)} stroke={C.blue} strokeWidth={3} />
        {/* the wire through average, with the fuse in series */}
        <line x1={CXc} y1={350} x2={CXc} y2={392} stroke={C.text} strokeWidth={4} />
        <line x1={CXc} y1={448} x2={CXc} y2={540} stroke={junctionRed ? C.red : C.text} strokeWidth={4} />
        {fuseOut > 0.5 ? <line x1={CXc} y1={392} x2={CXc} y2={448} stroke={C.text} strokeWidth={4} /> : null}
        {fuse > 0 ? (
          <g opacity={fuse * (1 - fuseOut)} transform={`translate(0 ${-80 * fuseOut})`}>
            <rect x={CXc - 16} y={392} width={32} height={56} rx={6} fill="#20242c" stroke={C.green} strokeWidth={3} />
            <path d={`M${CXc},396 q8,8 0,16 q-8,8 0,16 q8,8 0,16`} fill="none" stroke={C.green} strokeWidth={2.5} />
          </g>
        ) : null}
        {junctionRed ? <circle cx={CXc} cy={540} r={14} fill={C.red} opacity={0.9} /> : null}
        {pulse >= 0 ? <circle cx={CXc} cy={pY} r={10} fill={C.gold} /> : null}
      </Svg>
      <Lbl x={1336} y={358} s={24} m c={C.blue} w={700}>average</Lbl>
      {fuse > 0 && fuseOut < 1 ? <Lbl x={CXc + 26} y={404} s={22} m c={C.green} w={700} o={fuse * (1 - fuseOut)}>if count == 0</Lbl> : null}
      {S.on('17.3s') ? <Lbl x={CXc + 28} y={276} s={24} c={C.text} o={S.lin('17.3s', 10)}>no requires</Lbl> : null}
      {/* the casing */}
      <div style={{position: 'absolute', left: 1360, top: 540, width: 400, height: 100, borderRadius: 14, boxSizing: 'border-box', border: `8px solid transparent`, background: `linear-gradient(#1c2027, #1c2027) padding-box, ${stripes(casing * (0.6 + 0.4 * flash))} border-box`, boxShadow: flash ? `0 0 ${30 * flash}px ${C.amber}` : undefined}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 16, textAlign: 'center', ...mono(22, C.text, 700)}}>average_unchecked</div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 48, textAlign: 'center', ...mono(22, C.amber, 700), opacity: casing}}>unsafe</div>
      </div>
      <Illus x={1380} y={650} t="illustration" />
      <TBox x={100} y={760} w={1180} h={180} at="s1" out="s2">
        <Typed x={18} y={10} t="verus avg.rs -V check-api-safety" at="s1" cmd s={22} rate={0.5} />
        <RLine x={18} y={44} v={2} e={0} at="14.4s" s={22} />
      </TBox>
      <TBox x={100} y={760} w={1180} h={180} at="20.4s" out="s3">
        <Typed x={18} y={10} t="error: precondition not satisfied" at="20.4s" s={22} c={C.red} w={700} />
        <Typed x={18} y={42} t=" 6 |     requires count != 0," at="20.4s" d={4} s={22} />
        <Typed x={18} y={74} t="   |              ---------- failed precondition" at="20.4s" d={6} s={22} c={C.red} />
        <Typed x={18} y={106} t="14 |     Some(unsafe { average_unchecked(total, count) })" at="20.4s" d={8} s={22} />
        <RLine x={18} y={138} v={1} e={1} at="20.4s" d={12} s={22} />
      </TBox>
      <TBox x={100} y={760} w={1180} h={180} at="s3">
        <Typed x={18} y={10} t="verus digit.rs -V check-api-safety" at="s3" cmd s={22} rate={0.4} />
        <Typed x={18} y={42} t="error: safe API violation: `ensures` clause is nontrivial for trait method" at="34.2s" s={22} c={C.red} w={700} />
        <Typed x={18} y={74} t="       `Digit::digit`; unverified, safe client code may be able to implement" at="34.2s" d={4} s={22} c={C.red} w={700} />
        <Typed x={18} y={106} t="       this trait without satisfying the postcondition" at="34.2s" d={8} s={22} c={C.red} w={700} />
        <Typed x={18} y={138} t=" 7 |         ensures d < 10;" at="34.2s" d={10} s={22} />
      </TBox>
      <CodeCard x={1320} y={676} w={500} s={22} at="30.5s" from="down" gut lines={[{t: 'pub trait Digit {', m: 'e'}, {t: '    fn digit(&self) -> (d: u64)', m: 'e'}, {t: '        ensures d < 10;', m: 's'}, {t: '}', m: 'e'}]}
        marks={[{at: '34.2s', line: 3, a: 8, b: 22}]} />
    </>
  );
};

// ---------------------------------------------------------------- F18 Drop runs everywhere
type DL = {t: string; at?: string; m?: string};
const DR: DL[] = [
  {t: 'struct Noisy { id: u64 }', m: 'e'}, {t: ''},
  {t: 'fn log_drop(id: u64)', at: 's3', m: 'e'}, {t: '    opens_invariants none', at: 's4', m: 's'}, {t: '    no_unwind', at: 's4', m: 's'}, {t: '{', at: 's3', m: 'e'}, {t: '}', at: 's3', m: 'e'}, {t: ''},
  {t: 'impl Drop for Noisy {', m: 'e'}, {t: '    fn drop(&mut self)', m: 'e'}, {t: '        opens_invariants none', at: 's2', m: 's'}, {t: '        no_unwind', at: 's3', m: 's'}, {t: '    {', m: 'e'},
  {t: '        log_drop(self.id);', at: 's3', m: 'e'}, {t: '    }', m: 'e'}, {t: '}', m: 'e'},
];
/** S6-3: boats leave three basins through breakwater gaps past ringing bell buoys; drop as a quayside winch
    with a sealed cover (opens_invariants none) and a ratchet pawl (no_unwind); a helper drum pays out. */
export const F18: React.FC = () => {
  const S = useS();
  const basins = S.ease('12.6s', 20);
  const BX = (i: number) => 790 + i * 340, BY = 270, BW = 300, BH = 150;
  const boat = (i: number) => clamp01((S.f - S.at('4.8s', i * 26)) / 24);
  const winch = S.ease('12.6s', 20, 10);
  const W = {x: 1080, y: 560};
  const gbOpenRed = S.on('14.9s') && !S.on('18.7s');
  const sealed = S.ease('18.7s', 12);
  const seatRed = S.on('20.7s') && !S.on('s3');
  const pawl = S.ease('s3', 12);
  const helper = S.ease('23.6s', 16);
  const cable = S.on('26.7s') ? clamp01((Math.min(S.f, S.at('29.6s')) - S.at('26.7s')) / 80) : 0;
  const hRed = S.on('28.0s') && !S.on('29.6s');
  const hFixed = S.ease('29.6s', 14);
  const H2 = {x: 1380, y: 600};
  const ring = (cx: number, cy: number, t: number) => t > 0 && t < 1 ? [0, 1, 2].map(k => <circle key={k} cx={cx} cy={cy} r={14 + (t * 40 + k * 12)} fill="none" stroke={C.gold} strokeWidth={2.5} opacity={(1 - t) * 0.8} />) : null;
  return (
    <>
      <H color={C.teal}>Drop runs everywhere</H>
      <CornerMap stage={STAGE} />
      <CodeCard x={100} y={250} w={600} s={22} gut lines={DR.map(l => ({t: l.t, at: l.at, m: (l.m || '') as any}))}
        hl={[{at: '14.9s', a: 10, b: 10, c: C.red, until: '18.7s'}, {at: '20.7s', a: 10, b: 11, c: C.red, until: 's3'}]} />
      {/* three basins */}
      {basins < 1 ? (
        <Svg style={{opacity: 1 - basins}}>
          {[0, 1, 2].map(i => {
            const x = BX(i), y = BY, t = boat(i);
            const gapX = x + BW - 60;
            const bx = lerp(x + 60, gapX + 90, t), by = lerp(y + 70, y + BH + 40, t);
            return (
              <g key={i}>
                <rect x={x} y={y} width={BW} height={BH} rx={16} fill="#132033" />
                <path d={`M${x},${y + BH} V${y} H${x + BW} V${y + BH} H${gapX + 40} M${gapX},${y + BH} H${x}`} fill="none" stroke={C.slate} strokeWidth={8} strokeLinecap="round" />
                <text x={gapX + 4} y={y + BH + 34} fill={C.text} fontFamily="JetBrains Mono" fontSize={28} fontWeight={700}>{'}'}</text>
                <circle cx={gapX + 70} cy={y + BH + 18} r={10} fill={C.gold} />
                {ring(gapX + 70, y + BH + 18, clamp01((S.f - S.at('4.8s', i * 26 + 16)) / 20))}
                {S.on('4.8s', i * 26) || i >= 0 ? (
                  <g transform={`translate(${bx} ${by})`} opacity={S.on('4.8s', i * 26) ? 1 : 1}>
                    <path d="M-34,0 H34 L24,18 H-24 Z" fill="#8a93a5" />
                    <rect x={-22} y={-22} width={44} height={22} rx={4} fill={M.ex} />
                  </g>
                ) : null}
                <text x={x + 14} y={y + 30} fill={C.dim} fontFamily="JetBrains Mono" fontSize={22}>{['fn a()', 'fn b()', 'fn c()'][i]}</text>
              </g>
            );
          })}
        </Svg>
      ) : null}
      {basins < 1 ? <Lbl x={790} y={BY + BH + 56} s={24} c={C.text} o={1 - basins}>a <span style={mono(24, M.ex, 700)}>Noisy</span> value leaves scope: <span style={mono(24, C.gold, 700)}>drop</span> runs</Lbl> : null}
      {/* the winch */}
      {winch > 0 ? (
        <Svg style={{opacity: winch}}>
          {/* gearbox with its cover */}
          <rect x={W.x - 210} y={W.y - 50} width={110} height={100} rx={10} fill="#262a33" stroke={gbOpenRed ? C.red : C.slate} strokeWidth={4} />
          <g transform={`rotate(${-70 * (1 - sealed)} ${W.x - 210} ${W.y - 50})`}>
            <rect x={W.x - 214} y={W.y - 62} width={118} height={14} rx={4} fill={sealed > 0.9 ? C.teal : '#4a505c'} />
          </g>
          {sealed > 0.9 ? <circle cx={W.x - 155} cy={W.y - 55} r={8} fill={C.gold} /> : null}
          <line x1={W.x - 100} y1={W.y} x2={W.x - 70} y2={W.y} stroke={C.slate} strokeWidth={10} />
          {/* drum with ratchet teeth */}
          <circle cx={W.x} cy={W.y} r={70} fill="#2b2f37" stroke={C.slate} strokeWidth={4} />
          {Array.from({length: 16}, (_, k) => { const a = (k / 16) * Math.PI * 2; return <path key={k} d={`M${W.x + Math.cos(a) * 70},${W.y + Math.sin(a) * 70} L${W.x + Math.cos(a + 0.2) * 84},${W.y + Math.sin(a + 0.2) * 84} L${W.x + Math.cos(a + 0.39) * 70},${W.y + Math.sin(a + 0.39) * 70}`} fill={C.slate} />; })}
          <circle cx={W.x} cy={W.y} r={24} fill={C.slate} />
          {/* the pawl seat and pawl */}
          <path d={`M${W.x + 60},${W.y - 120} l40,0 l-20,30 Z`} fill="none" stroke={seatRed ? C.red : C.dim} strokeWidth={3} strokeDasharray="6 4" />
          {pawl > 0 ? <path d={`M${W.x + 80},${W.y - 140 + 46 * pawl} l26,-10 l-8,40 Z`} fill={C.teal} /> : null}
          {/* helper drum */}
          {helper > 0 ? (
            <g opacity={helper}>
              <circle cx={H2.x} cy={H2.y} r={46} fill="#2b2f37" stroke={C.slate} strokeWidth={4} />
              {Array.from({length: 10}, (_, k) => { const a = (k / 10) * Math.PI * 2; return <rect key={k} x={H2.x + Math.cos(a) * 50 - 5} y={H2.y + Math.sin(a) * 50 - 5} width={10} height={10} fill={C.slate} />; })}
              <rect x={H2.x + 70} y={H2.y - 40} width={80} height={76} rx={8} fill="#262a33" stroke={hRed ? C.red : C.slate} strokeWidth={4} />
              {hFixed > 0 ? <rect x={H2.x + 66} y={H2.y - 52} width={88} height={12} rx={4} fill={C.teal} opacity={hFixed} /> : null}
              {hFixed > 0 ? <path d={`M${H2.x - 10},${H2.y - 96} l26,-10 l-8,40 Z`} fill={C.teal} opacity={hFixed} /> : null}
              <line x1={H2.x + 46} y1={H2.y} x2={H2.x + 46} y2={H2.y + 50 + cable * 100} stroke={C.text} strokeWidth={3} />
            </g>
          ) : null}
        </Svg>
      ) : null}
      {winch > 0 ? (
        <>
          <Lbl x={W.x - 150} y={W.y + 104} s={30} m c={C.gold} w={700} o={winch}>drop</Lbl>
          <Lbl x={W.x - 290} y={W.y - 120} s={22} m c={gbOpenRed ? C.red : C.teal} w={700} o={winch}>opens_invariants none</Lbl>
          <Lbl x={W.x + 118} y={W.y - 128} s={22} m c={seatRed ? C.red : C.teal} w={700} o={winch}>no_unwind</Lbl>
          {helper > 0 ? <Lbl x={H2.x - 60} y={H2.y + 60} s={22} m c={C.text} w={700} o={helper}>log_drop</Lbl> : null}
          <Illus x={W.x + 420} y={W.y + 110} t="illustration" />
        </>
      ) : null}
      <TBox x={760} y={810} w={800} h={110} at="14.9s" out="18.7s">
        <Typed x={18} y={10} t="error: a `Drop` implementation must be marked" at="14.9s" s={22} c={C.red} w={700} />
        <Typed x={18} y={42} t="       `opens_invariants none`" at="14.9s" d={4} s={22} c={C.red} w={700} />
      </TBox>
      <TBox x={760} y={810} w={800} h={110} at="20.7s" out="s3">
        <Typed x={18} y={10} t="error: a `Drop` implementation must be marked" at="20.7s" s={22} c={C.red} w={700} />
        <Typed x={18} y={42} t="       `no_unwind`" at="20.7s" d={4} s={22} c={C.red} w={700} />
      </TBox>
      <TBox x={760} y={810} w={800} h={170} at="26.7s" out="s4">
        <Typed x={18} y={10} t="error: cannot show this call will not unwind, in" at="26.7s" s={22} c={C.red} w={700} />
        <Typed x={18} y={42} t="       function marked `no_unwind`" at="26.7s" d={4} s={22} c={C.red} w={700} />
        <Typed x={18} y={74} t="error: callee may open invariants that caller cannot" at="28.0s" s={22} c={C.red} w={700} />
        <RLine x={18} y={108} v={2} e={1} at="28.0s" d={8} s={22} />
      </TBox>
      <TBox x={760} y={810} w={800} h={100} at="30.4s">
        <RLine x={18} y={14} v={3} e={0} at="30.8s" s={22} />
      </TBox>
      <Band at="32.2s" x={100} y={926} w={1460} s={26} c={M.tr}>An unverified Drop must keep the same promise, unchecked. Don’t fill a generic with a type whose destructor might panic.</Band>
    </>
  );
};
