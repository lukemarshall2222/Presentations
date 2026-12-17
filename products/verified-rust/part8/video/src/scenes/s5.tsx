// Scenes for section 5: Unverified callers
import React from 'react';
import {filmBurn} from '@remotion/effects/film-burn';
import {C, M, In, H, Svg, Arrow, rgba, useS} from '../kit';
import {CodeCard, Padlock} from '../verus';
import {Fx, Illus} from '../fx';
import {CornerMap, TBox, Typed, RLine, LockBadge, Lbl, Band, lerp, clamp01, lineY, colX, cardH, txt, mono, GREY} from '../motifs';

/** A strip of memory cells: values, optional dashed neighbours, index labels. */
const Strip: React.FC<{x: number; y: number; vals: string[]; cw?: number; n3?: number; lit?: number; o?: number}> = ({x, y, vals, cw = 80, n3 = 3, lit = -1, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o}}>
    {vals.map((v, i) => (
      <div key={i} style={{position: 'absolute', left: i * cw, top: 0, width: cw - 6, height: 60, borderRadius: 8, boxSizing: 'border-box',
        background: i === lit ? rgba(C.blue, 0.35) : i < n3 ? C.panel : 'transparent', border: i < n3 ? `2px solid ${i === lit ? C.blue : C.line}` : `2px dashed ${rgba(C.dim, 0.5)}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center', ...mono(26, i < n3 ? C.text : C.dim, 700)}}>{v}</div>
    ))}
    {vals.map((_, i) => <div key={'i' + i} style={{position: 'absolute', left: i * cw, top: 66, width: cw - 6, textAlign: 'center', ...mono(22, C.dim)}}>{i}</div>)}
  </div>
);

// ---------------------------------------------------------------- F13 Two ways to keep memory safe
const GET = ['#[verifier::external_body]', 'pub fn get(v: &Vec<u64>, i: usize) -> (r: u64)', '    requires', '        i < v.len(),', '    ensures', '        r == v@[i as int],', '{', '    unsafe { *v.get_unchecked(i) }', '}'];
/** S5-1: Rust's bounds bumper stops an index arm and panics; on the Verus side the bumper lifts off the
    memory and becomes get's requires; a call get(&v, 5) stops at the contract. */
export const F13: React.FC = () => {
  const S = useS();
  const LX = 120, LY = 480, CW = 80;
  const arm = S.ease('10.8s', 30);
  const armEnd = Math.min(LX + 3 * CW - 6, lerp(LX + 30, LX + 5 * CW + 40, arm));
  const hit = S.on('13.9s');
  // right side
  const RX = 1000, RY = 700;
  const card = {x: 980, y: 300, s: 22};
  const lift = S.ease('21.4s', 30);
  const bx0 = RX + 3 * CW - 6, by0 = RY - 10;
  const reqY = lineY(card.y, card.s, 4);
  const bx = lerp(bx0, card.x + 100, lift), by = lerp(by0, reqY, lift) - Math.sin(lift * Math.PI) * 120;
  const call = S.ease('30.5s', 20);
  return (
    <>
      <H color={C.blue}>Two ways to keep memory safe</H>
      <CornerMap stage={5} />
      <Lbl x={100} y={250} s={34} c={C.text} w={800}>Rust <span style={txt(26, 600, C.dim)}>checks every time</span></Lbl>
      <CodeCard x={100} y={300} w={780} s={22} plain lines={['let v: Vec<u64> = vec![10, 20, 30];', 'println!("v[1] = {}", v[1]);', 'println!("v[5] = {}", v[5]);']} />
      <Strip x={LX} y={LY} vals={['10', '20', '30', '', '', '', '', '']} cw={CW} n3={3} />
      {/* the bumper */}
      <div style={{position: 'absolute', left: LX + 3 * CW - 10, top: LY - 14, width: 12, height: 88, borderRadius: 4, background: hit ? C.red : C.gold, boxShadow: hit ? `0 0 20px ${C.red}` : undefined}} />
      <Lbl x={LX + 3 * CW + 10} y={LY - 46} s={24} c={hit ? C.red : C.gold}>bounds check</Lbl>
      {S.on('10.8s') ? (
        <Svg>
          <line x1={LX + 10} y1={LY - 24} x2={armEnd} y2={LY - 24} stroke={C.text} strokeWidth={5} strokeLinecap="round" />
          <polygon points={`${armEnd},${LY - 34} ${armEnd + 14},${LY - 24} ${armEnd},${LY - 14}`} fill={C.text} />
        </Svg>
      ) : null}
      <TBox x={100} y={600} w={780} h={150} at="s1">
        <Typed x={18} y={10} t="v[1] = 20" at="s1" s={22} />
        <Typed x={18} y={42} t="thread 'main' … panicked at main.rs:4:28:" at="13.9s" s={22} c={C.red} w={700} />
        <Typed x={18} y={74} t="index out of bounds: the len is 3 but the index is 5" at="13.9s" d={4} s={22} c={C.red} w={700} />
      </TBox>
      <In at="15.2s" x={100} y={770} w={780}><span style={txt(28, 700, C.text)}>A safe API has to survive any caller.</span></In>
      <Illus x={600} y={250} t="illustration" />
      {/* the Verus side */}
      <div style={{position: 'absolute', left: 940, top: 250, width: 2, height: 720, background: C.line}} />
      <In at="s2" x={980} y={250} w={800}><span style={txt(34, 800, C.teal)}>Verus </span><span style={txt(26, 600, C.dim)}>checks every caller</span></In>
      <CodeCard x={card.x} y={card.y} w={840} s={card.s} at="s2" gut border={M.tr} lines={GET.map((t, i) => ({t, m: (['', 'e', 's', 's', 's', 's', '', '', ''][i]) as any}))}
        hl={[{at: '22.4s', a: 3, b: 4, c: C.gold}]} />
      <LockBadge x={card.x + 840 - 54} y={card.y + 10} s={36} at="s2" />
      {S.on('s2') ? <Strip x={RX} y={RY} vals={['10', '20', '30', '', '', '', '', '']} cw={CW} n3={3} o={S.lin('s2', 12)} /> : null}
      {S.on('s2') && lift < 1 ? <div style={{position: 'absolute', left: bx, top: by, width: 12, height: 88, borderRadius: 4, background: C.gold, opacity: 1 - clamp01((lift - 0.8) / 0.2)}} /> : null}
      {S.on('25.5s') ? (
        <Svg>
          <line x1={RX + 10} y1={RY - 24} x2={lerp(RX + 30, RX + 7 * CW + 20, S.ease('25.5s', 24))} y2={RY - 24} stroke={M.tr} strokeWidth={5} strokeDasharray="10 7" strokeLinecap="round" />
        </Svg>
      ) : null}
      <In at="25.5s" d={10} x={RX + 8 * CW - 40} y={RY - 70} w={260} from="fade"><span style={mono(22, M.tr, 700)}>get_unchecked(i)</span></In>
      {/* the call that stops at the contract */}
      {S.on('30.5s') ? (
        <div style={{position: 'absolute', left: lerp(1600, card.x + 860, call), top: lerp(820, reqY - 2, call), padding: '4px 14px', borderRadius: 10, background: C.panel, border: `2px solid ${S.on('33.0s') ? C.red : C.blue}`, ...mono(24, C.text, 700), transform: 'translateX(-100%)'}}>get(&amp;v, 5)</div>
      ) : null}
      <TBox x={980} y={800} w={600} h={150} at="33.0s">
        <Typed x={18} y={10} t="error: precondition not satisfied" at="33.0s" s={22} c={C.red} w={700} />
        <Typed x={18} y={42} t=" 8 |         i < v.len()," at="33.0s" d={4} s={22} />
        <RLine x={18} y={78} v={0} e={1} at="33.0s" d={10} s={22} />
      </TBox>
    </>
  );
};

// ---------------------------------------------------------------- F14 A caller from outside the wall
const GET2 = ['#[verifier::external_body]', 'pub fn get(v: &Vec<u64>, i: usize) -> (r: u64)', '    requires i < v.len(),', '    ensures r == v@[i as int],', '{ … }'];
const MAIN = ['fn main() {', '    let v: Vec<u64> = vec![10, 20, 30];', '    println!("get(&v, 1) = {}", get(&v, 1));', '    println!("get(&v, 5) = {}", get(&v, 5));', '}'];
/** S5-2: main lifts over the wall; zero verified, zero errors; three builds in three tabs: an abort, a
    number pulled from beyond the vector, and a tab that burns out (film-burn) leaving only exit 133. */
export const F14: React.FC = () => {
  const S = useS();
  const WX = 900;
  const over = S.ease('1.0s', 30);
  const mx = lerp(100, 960, over), my = lerp(500, 280, over) - Math.sin(over * Math.PI) * 140;
  const grey = S.lin('12.8s', 14);
  const MX = 100, MY = 520, CW = 100;
  const TW = 480, TY = 670, tx = (i: number) => 100 + i * (TW + 10);
  const reach = S.ease('26.3s', 18), pull = S.ease('26.3s', 26, 18);
  const burnOn = S.on('30.6s') && !S.on('30.6s', 60);
  const burnP = S.lin('30.6s', 60);
  const burnt = S.on('30.6s', 60);
  return (
    <>
      <H color={M.tr}>A caller from outside the wall</H>
      <CornerMap stage={5} addAt="1.0s" />
      <Svg>
        <rect x={WX + 12} y={250} width={1820 - WX - 12} height={350} rx={18} fill={GREY} opacity={0.75} />
        <line x1={WX} y1={250} x2={WX} y2={600} stroke={C.green} strokeWidth={12} strokeLinecap="round" />
      </Svg>
      <Lbl x={1580} y={256} s={24} c="#c3c8d2">never read</Lbl>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, filter: `grayscale(${grey})`, opacity: 1 - 0.5 * grey}}>
        <CodeCard x={100} y={260} w={760} s={22} gut border={M.tr} lines={GET2.map((t, i) => ({t, m: (['', 'e', 's', 's', ''][i]) as any}))} />
        <LockBadge x={100 + 760 - 54} y={270} s={36} />
      </div>
      <CodeCard x={mx} y={my} w={680} s={22} plain lines={MAIN} />
      <TBox x={960} y={482} w={600} h={108} at="s1">
        <Typed x={18} y={8} t="verus get.rs" at="s1" cmd s={22} rate={0.5} />
        <RLine x={18} y={40} v={0} e={0} at="6.7s" s={22} gold />
      </TBox>
      {/* memory */}
      {S.on('s2') ? (
        <>
          <Strip x={MX} y={MY} vals={['10', '20', '30', '?', '?', '?', '?', '?']} cw={CW} n3={3} lit={S.on('16.2s') ? 1 : -1} o={S.lin('s2', 12)} />
          <div style={{position: 'absolute', left: MX + 3 * CW + 6, top: MY - 38, ...txt(24, 600, C.dim), opacity: S.lin('s2', 12)}}>not the vector</div>
          <Illus x={MX + 3 * CW + 200} y={MY - 40} t="illustration" at="s2" />
          {S.on('16.2s') ? <div style={{position: 'absolute', left: MX + CW - 60, top: MY + 96, ...mono(24, C.blue, 700), opacity: S.lin('16.2s', 10)}}>get(&amp;v, 1) = 20</div> : null}
        </>
      ) : null}
      {S.on('26.3s') ? (
        <Svg>
          <line x1={MX + 10} y1={MY - 10} x2={lerp(MX + 30, MX + 5 * CW + 40, reach)} y2={MY - 10} stroke={C.gold} strokeWidth={5} strokeLinecap="round" />
        </Svg>
      ) : null}
      {S.on('26.3s', 18) ? (
        <div style={{position: 'absolute', left: lerp(MX + 5 * CW - 40, tx(1) + 16 + 13.2 * 13, pull), top: lerp(MY + 12, TY + 34 + 66, pull), ...mono(22, C.gold, 700), opacity: pull < 1 ? 1 : 0}}>35871566856192</div>
      ) : null}
      {/* three builds */}
      <TBox x={tx(0)} y={TY} w={TW} h={200} at="18.4s" title="default build">
        <Typed x={14} y={8} t="get(&v, 1) = 20" at="18.4s" s={22} />
        <Typed x={14} y={37} t="unsafe precondition(s) violated:" at="22.9s" s={22} c={C.red} w={700} />
        <Typed x={14} y={66} t="slice::get_unchecked requires" at="22.9s" d={3} s={22} c={C.red} w={700} />
        <Typed x={14} y={95} t="that the index is within the slice" at="22.9s" d={6} s={22} c={C.red} w={700} />
        <Typed x={14} y={128} t="exit 134" at="22.9s" d={14} s={22} c={C.dim} />
      </TBox>
      <TBox x={tx(1)} y={TY} w={TW} h={200} at="18.4s" d={4} title="-C debug-assertions=off">
        <Typed x={14} y={8} t="get(&v, 1) = 20" at="18.4s" d={4} s={22} />
        <Typed x={14} y={37} t="get(&v, 5) =" at="26.3s" s={22} />
        {S.on('26.3s', 44) ? <div style={{position: 'absolute', left: 14 + 13.2 * 13, top: 37 + 29, ...mono(22, C.gold, 700)}}>35871566856192</div> : null}
        <Typed x={14} y={128} t="exit 0" at="26.3s" d={46} s={22} c={C.dim} />
      </TBox>
      {S.on('26.3s', 44) ? <Lbl x={tx(1) + 230} y={TY + 206} s={22} c={C.dim} w={500}>one run’s value</Lbl> : null}
      <div style={{position: 'absolute', left: tx(2), top: TY, width: TW, height: 200, borderRadius: 14, background: '#000', opacity: S.on('18.4s') ? 1 : 0}}>
        {S.on('30.6s') ? <div style={{position: 'absolute', left: 14, top: 128 + 34, ...mono(22, C.dim)}}>exit 133</div> : null}
      </div>
      {!burnt ? (
        <Fx x={tx(2)} y={TY} w={TW} h={200} effects={burnOn ? [filmBurn({progress: 0.08 + 0.92 * burnP, center: [0.5, 0.5], seed: 7})] : []}>
          <TBox x={0} y={0} w={TW} h={200} at="18.4s" d={8} title="-C opt-level=3 -C debug-assertions=off">
            <Typed x={14} y={8} t="get(&v, 1) = 20" at="30.3s" s={22} />
          </TBox>
        </Fx>
      ) : <Lbl x={tx(2) + 14} y={TY - 34} s={22} c={C.dim} m w={500}>-C opt-level=3 -C debug-assertions=off</Lbl>}
      <Band at="s3" c={C.gold} y={928} s={28}>The contract was never checked, because the caller was never verified.</Band>
    </>
  );
};

// ---------------------------------------------------------------- F15 Promises a stranger has to keep
const DIGIT = ['pub trait Digit {', '    fn digit(&self) -> (d: u64)', '        ensures d < 10;', '}', '', 'pub fn spread<T: Digit>(t: &T) -> u64 {', '    let d = t.digit();', '    100 / (10 - d)', '}'];
const TEN = ['struct Ten;', '', 'impl Digit for Ten {', '    fn digit(&self) -> u64 { 10 }', '}', '', 'fn main() {', '    println!("{}", spread(&Ten));', '}'];
/** S5-3: a dial for the divisor 10 - d with a green stop pin; the Ten impl in the grey land wears the "?";
    the needle swings past the pin into the red zone; inside the wall the same impl fails. */
export const F15: React.FC = () => {
  const S = useS();
  const WX = 1000;
  const DC = {x: 840, y: 470}, R = 120;
  // value 10 at the left (180°) .. 0 at the right (0°)
  const ang = (v: number) => Math.PI * (v / 10);
  const pt = (v: number, r: number) => ({x: DC.x + Math.cos(ang(v)) * r * -1 * -1 * (v >= 0 ? 1 : 1) * 1, y: DC.y - Math.sin(ang(v)) * r});
  const P = (v: number, r: number) => ({x: DC.x - Math.cos(Math.PI - ang(v)) * r, y: DC.y - Math.sin(ang(v)) * r});
  const swing = S.ease('22.6s', 20);
  const needleV = lerp(6, -0.6, swing);
  const nv = P(needleV, R - 18);
  void pt;
  const pin = S.sp('13.8s');
  const qLit = S.on('18.6s');
  return (
    <>
      <H color={C.blue}>Promises a stranger has to keep</H>
      <CornerMap stage={5} />
      <Svg>
        <rect x={WX + 12} y={250} width={1820 - WX - 12} height={520} rx={18} fill={GREY} opacity={0.75} />
        <line x1={WX} y1={250} x2={WX} y2={980} stroke={C.green} strokeWidth={12} strokeLinecap="round" />
        {/* the dial */}
        <path d={`M${DC.x - R},${DC.y} A${R},${R} 0 0 1 ${DC.x + R},${DC.y}`} fill="none" stroke={C.line} strokeWidth={18} />
        <path d={`M${P(0.6, R).x},${P(0.6, R).y} A${R},${R} 0 0 1 ${DC.x + R},${DC.y}`} fill="none" stroke={C.red} strokeWidth={18} />
        {[10, 8, 6, 4, 2, 0].map(v => { const a = P(v, R + 26); return <text key={v} x={a.x} y={a.y + 8} fill={C.dim} fontFamily="JetBrains Mono" fontSize={22} textAnchor="middle">{v}</text>; })}
        {S.on('13.8s') ? (() => { const a = P(1, R - 10), b = P(1, R + 14); return <g opacity={Math.min(1, pin * 1.5)}><line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={C.green} strokeWidth={8} strokeLinecap="round" /><circle cx={b.x} cy={b.y} r={8} fill={C.green} /></g>; })() : null}
        <line x1={DC.x} y1={DC.y} x2={nv.x} y2={nv.y} stroke={swing > 0.9 ? C.red : C.text} strokeWidth={6} strokeLinecap="round" />
        <circle cx={DC.x} cy={DC.y} r={10} fill={C.text} />
      </Svg>
      <Lbl x={DC.x - 120} y={DC.y + 14} s={24} m c={C.text} w={700}>10 - d</Lbl>
      {S.on('13.8s') ? <Lbl x={DC.x + 30} y={DC.y + 14} s={24} m c={C.green} w={700} o={pin}>d &lt; 10</Lbl> : null}
      <Illus x={DC.x - 100} y={DC.y + 60} t="illustration" />
      <CodeCard x={100} y={260} w={560} s={22} gut lines={DIGIT.map((t, i) => ({t, m: (['e', 'e', 's', 'e', '', 'e', 'e', 'e', 'e'][i]) as any}))}
        hl={[{at: '13.8s', a: 8, b: 8, c: C.green, until: '22.6s'}, {at: '22.6s', a: 8, b: 8, c: C.red}]} />
      <RLine x={100} y={590} v={1} e={0} at="13.8s" s={22} />
      {/* the stranger */}
      <CodeCard x={1040} y={280} w={680} s={22} at="s2" plain lines={TEN} />
      {S.on('s2') ? <div style={{position: 'absolute', left: 1040 + 520, top: lineY(280, 22, 4) - 14, opacity: S.lin('s2', 10), ...txt(52, 800, qLit ? M.tr : rgba(M.tr, 0.4)), textShadow: qLit ? `0 0 18px ${M.tr}` : undefined, lineHeight: 1}}>?</div> : null}
      <Lbl x={1040} y={248} s={22} c="#c3c8d2">outside verus!</Lbl>
      <TBox x={1040} y={620} w={520} h={140} at="s3">
        <Typed x={18} y={10} t="./digit" at="s3" cmd s={22} />
        <Typed x={18} y={42} t="panicked at digit.rs:12:5:" at="22.6s" s={22} c={C.red} w={700} />
        <Typed x={18} y={74} t="attempt to divide by zero" at="22.6s" d={4} s={22} c={C.red} w={700} />
      </TBox>
      {/* the same impl inside the wall */}
      <CodeCard x={100} y={650} w={580} s={22} at="26.6s" gut lines={[{t: 'impl Digit for Ten {', m: 'e'}, {t: '    fn digit(&self) -> u64 { 10 }', m: 'e'}, {t: '}', m: 'e'}]} title="inside verus!" />
      <In at="26.6s" d={12} x={100} y={828} w={880}>
        <div style={mono(22, C.red, 700)}>error: postcondition not satisfied</div>
        <div style={{...mono(22, C.dim), marginTop: 4}}>{' 7 |         ensures d < 10;'}</div>
      </In>
      <In at="34.4s" x={1040} y={790} w={540}><span style={txt(28, 800, C.text)}>An unverified caller owes:</span></In>
      <In at="34.4s" x={1040} y={834} w={540}><span style={txt(26, 600, C.text)}>· every </span><span style={mono(24, C.teal, 700)}>requires</span><span style={txt(26, 600, C.text)}> on what it calls</span></In>
      <In at="36.9s" x={1040} y={874} w={540}><span style={txt(26, 600, C.text)}>· every </span><span style={mono(24, C.teal, 700)}>ensures</span><span style={txt(26, 600, C.text)}> on traits it implements</span></In>
    </>
  );
};
