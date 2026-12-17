// Scenes for section 7: Everything a signature can say
import React from 'react';
import {snowFall} from '@remotion/effects/snow-fall';
import {C, M, FONT, MONO, H, In, Svg, Arrow, Ring, rgba, useS, interpolate, CL} from '../kit';
import {CodeCard, Contract, Padlock, paintRust} from '../verus';
import {Fx, Illus} from '../fx';
import {Corner, Lb, Err, Cap, Question, CodeBox, StrikeBar, lerp, clamp01} from '../motifs';

// ---------------------------------------------------------------- F19 The full card
/** An accordion card: a header and panels that unfold on their keys. */
const Accordion: React.FC<{x: number; y: number; w: number; c: string; title: string; rows: {t: string; k?: string}[]}> = ({x, y, w, c, title, rows}) => {
  const S = useS();
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w}}>
      <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, color: c, marginBottom: 8}}>{title}</div>
      <div style={{borderRadius: 12, border: `3px solid ${c}`, background: rgba(c, 0.06), overflow: 'hidden', perspective: 600}}>
        {rows.map((r, i) => {
          const p = r.k === undefined ? 1 : S.ease(r.k, 12);
          if (p <= 0) return null;
          return (
            <div key={i} style={{height: 50 * p, overflow: 'hidden', borderTop: i ? `2px dashed ${rgba(c, 0.5)}` : undefined, transform: `rotateX(${(1 - p) * 80}deg)`, transformOrigin: 'top'}}>
              <div style={{fontFamily: MONO, fontSize: 24, lineHeight: '50px', whiteSpace: 'pre', color: C.text, paddingLeft: 16}}>{paintRust(r.t, r.t)}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export const F19: React.FC = () => {
  const S = useS();
  const unf = S.ease('24.9s', 14);
  const gap = S.on('s2') ? S.ease('s2', 14, 20) * (1 - S.ease('s3', 12)) : 0;
  const call = S.ease('32.5s', 18);
  const stop = S.on('s3') ? S.ease('s3', 16, 6) : 0;
  const BX = 960;
  return (
    <>
      <H color={C.blue}>The full card</H>
      <Accordion x={140} y={230} w={500} c={C.blue} title="exec fn" rows={[{t: 'requires …'}, {t: 'ensures …'}, {t: 'returns …', k: '5.8s'}, {t: 'opens_invariants …', k: '6.6s'}, {t: 'no_unwind [when …]', k: '8.3s'}]} />
      <Accordion x={700} y={230} w={520} c={C.teal} title="proof fn" rows={[{t: 'requires …'}, {t: 'ensures …'}, {t: 'decreases …', k: '11.1s'}, {t: 'by (bit_vector |', k: '12.4s'}, {t: '  nonlinear_arith | integer_ring)', k: '12.4s'}]} />
      <Accordion x={1280} y={230} w={540} c={C.violet} title="spec fn" rows={[{t: 'recommends …', k: '15.0s'}, {t: 'decreases … when … via …', k: '16.0s'}, {t: 'open / closed', k: '18.2s'}, {t: 'uninterp', k: '19.9s'}]} />
      {S.on('s1') && !S.on('s2') ? (
        <>
          <div style={{position: 'absolute', left: 300, top: 600, width: 1200, opacity: S.lin('s1', 10) * (1 - S.lin('s2', 8))}}>
            <div style={{fontFamily: MONO, fontSize: 32, whiteSpace: 'pre', color: C.text, padding: '10px 20px', background: '#111318', borderRadius: 12, border: `2px solid ${C.gold}`}}>{paintRust("returns (c as u32 - '0' as u32) as u32", 'r')}</div>
            <div style={{height: 70 * unf, overflow: 'hidden', transform: `rotateX(${(1 - unf) * 70}deg)`, transformOrigin: 'top'}}>
              <div style={{fontFamily: MONO, fontSize: 32, whiteSpace: 'pre', color: C.text, padding: '12px 20px', marginTop: 8, background: rgba(C.teal, 0.08), borderRadius: 12, border: `2px dashed ${C.teal}`}}>{paintRust("ensures result == (c as u32 - '0' as u32) as u32", 'e')}</div>
            </div>
          </div>
          <Lb x={300} y={550} s={26} c={C.gold} at="s1">marker 7: returns e is shorthand</Lb>
        </>
      ) : null}
      {S.on('s2') ? (
        <>
          <CodeCard x={1000} y={590} w={600} s={24} gut lines={[
            {t: '#[verifier::allow_in_spec]', m: ''},
            {t: 'fn double(x: u8) -> u16', m: 'e'},
            {t: '    returns (2 * x) as u16', m: 'e'},
            {t: '{ 2 * (x as u16) }', m: 'e'},
          ]} />
          {S.on('s3') ? <StrikeBar x={1030} y={622} w={400} p={S.lin('s3', 10)} /> : null}
          <CodeCard x={240} y={640} w={640} s={24} gut lines={[{t: 'spec fn quad(x: u8) -> int', m: 's'}, {t: '{ 2 * double(x) }', m: 's'}]} />
          <Svg>
            <line x1={BX - 20} y1={570} x2={BX - 20} y2={680 - 60 * gap} stroke={C.slate} strokeWidth={6} />
            <line x1={BX - 20} y1={700 + 60 * gap} x2={BX - 20} y2={860} stroke={C.slate} strokeWidth={6} />
            {S.on('32.5s') && !S.on('s3') ? <line x1={640} y1={700} x2={lerp(640, 1010, call)} y2={700} stroke={C.green} strokeWidth={5} /> : null}
            {S.on('s3') ? <line x1={640} y1={700} x2={lerp(640, BX - 30, stop)} y2={700} stroke={C.red} strokeWidth={5} /> : null}
          </Svg>
          <Lb x={BX - 110} y={872} s={24} c={C.slate}>mode boundary</Lb>
          <Lb x={240} y={770} s={30} mono c={C.green} at="32.5s" d={14} out="s3">quad(3) == 12  ✓</Lb>
          <Err x={240} y={790} s={24} at="36.9s" msg="cannot call function `double` with mode exec" />
          <Illus x={1560} y={890} t="illustration" />
        </>
      ) : null}
      <Corner blink={7} at="s1" />
    </>
  );
};

// ---------------------------------------------------------------- F20 Two ways out of a function
/** A room in cross-section: a door on the right wall and a trapdoor in the floor. */
const Room: React.FC<{x: number; y: number; w: number; h: number; label?: string; boards?: number; trusted?: number; latch?: number; latchLift?: number; doorText?: string; doorSeal?: number; small?: boolean}> =
  ({x, y, w, h, label, boards = 0, trusted = 0, latch = 0, latchLift = 0, doorText, doorSeal = 0, small}) => {
    const tx = x + w * 0.35, tw = w * 0.28;
    const dy = y + h * 0.42, dh = h * 0.58;
    return (
      <>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <path d={`M${x},${y} V${y + h} H${tx} M${tx + tw},${y + h} H${x + w} V${dy + dh} M${x + w},${dy} V${y} H${x}`} fill="none" stroke={C.text} strokeWidth={8} />
          <rect x={x + 4} y={y + 4} width={w - 8} height={h - 8} fill={rgba(C.blue, 0.05)} />
          {/* trapdoor: hinged flap */}
          <line x1={tx} y1={y + h} x2={tx + tw * 0.9} y2={y + h + tw * 0.4} stroke={trusted > 0 ? C.orange : C.dim} strokeWidth={6} />
          {Array.from({length: 4}, (_, i) => boards > i / 4 ? <rect key={i} x={tx - 10} y={y + h - 6 + i * 12} width={tw + 20} height={9} fill="#8a7d5f" opacity={clamp01((boards - i / 4) * 4)} /> : null)}
          {latch > 0 ? <rect x={tx + tw - 10} y={y + h - 8 - latchLift * 30} width={70} height={14} rx={4} fill={latchLift > 0.5 ? C.red : C.gold} opacity={latch} transform={`rotate(${-latchLift * 30} ${tx + tw} ${y + h})`} /> : null}
          {doorSeal > 0 ? <line x1={x + w} y1={dy} x2={x + w} y2={dy + dh} stroke={C.red} strokeWidth={12} opacity={doorSeal} /> : null}
        </svg>
        {label ? <div style={{position: 'absolute', left: x + 16, top: y + 10, fontFamily: MONO, fontSize: small ? 24 : 30, fontWeight: 700, color: C.blue}}>{label}</div> : null}
        {!small ? <div style={{position: 'absolute', left: x + w + 14, top: dy - 34, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.green}}>returns</div> : null}
        {!small ? <div style={{position: 'absolute', left: tx - 412, top: y + h + 14, width: 400, textAlign: 'right', fontFamily: FONT, fontSize: 24, fontWeight: 700, color: trusted > 0 ? C.orange : C.dim, whiteSpace: 'nowrap'}}>unwinds (the side way out)</div> : null}
        {trusted > 0 ? <div style={{position: 'absolute', left: tx + tw + 8, top: y + h + 2, opacity: trusted}}><Padlock x={0} y={0} s={32} /></div> : null}
        {doorText ? <div style={{position: 'absolute', left: x + w - 250, top: dy + 8, width: 236, fontFamily: MONO, fontSize: 22, lineHeight: 1.3, color: C.teal, textAlign: 'right'}}>{doorText}</div> : null}
      </>
    );
  };
const GET = [
  {t: 'fn get(v: &Vec<u64>, i: usize) -> (res: u64)', m: 'e' as const},
  {t: '    ensures', m: 'e' as const},
  {t: '        i < v.len() && res == v@[i as int],', m: 's' as const},
  {t: '    no_unwind when i < v.len()', m: 'e' as const},
  {t: '{', m: 'e' as const},
  {t: '    if i < v.len() {', m: 'e' as const},
  {t: '        v[i]', m: 'e' as const},
  {t: '    } else {', m: 'e' as const},
  {t: '        bail();', m: 'e' as const},
  {t: '        0', m: 'e' as const},
  {t: '    }', m: 'e' as const},
  {t: '}', m: 'e' as const},
];
const BAIL = [
  {t: '#[verifier::external_body]', m: 't' as const},
  {t: 'fn bail()', m: 't' as const},
  {t: '    ensures false,', m: 't' as const},
  {t: '{ panic!("index out of bounds"); }', m: 't' as const},
];
export const F20: React.FC = () => {
  const S = useS();
  const RX = 1000, RY = 260, RW = 520, RH = 300;
  const tok1 = S.ease('5.4s', 20), tok2 = S.ease('7.0s', 20);
  const boards = S.on('14.0s') ? S.lin('14.0s', 30) : 0;
  const panicT = S.ease('10.6s', 30);
  const tr = S.lin('20.8s', 12);
  const latch = S.lin('32.4s', 10);
  const shut = S.ease('37.0s', 10);
  const lift = S.on('41.8s') ? S.ease('41.8s', 10) : 0;
  return (
    <>
      <H color={C.blue}>Two ways out of a function</H>
      {/* the second room: a plain panic, boarded over */}
      {S.on('s1') && !S.on('s2') ? (
        <div style={{opacity: S.lin('s1', 10) * (1 - S.lin('s2', 10))}}>
          <Room x={160} y={300} w={420} h={220} label='panic!("…")' boards={boards} small />
          {!S.on('14.0s') ? <div style={{position: 'absolute', left: 300 + 30 * panicT, top: 420 + 60 * panicT, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.red}}>panic!</div> : null}
          <Err x={160} y={600} s={22} at="14.0s" msg="precondition not satisfied" rows={[{t: 'false', k: 'src'}, {t: '^^^^^ failed precondition', k: 'car'}, {t: "(vstd's specification of panic)", k: 'plain'}]} />
          <Lb x={160} y={790} s={26} c={C.text} at="15.5s">every panic must be proved unreachable</Lb>
        </div>
      ) : null}
      {S.on('s2') ? (
        <>
          <CodeCard x={110} y={230} w={720} s={22} gut lines={GET} hl={[{at: '24.2s', a: 2, b: 3, c: C.teal, until: '32.4s'}, {at: '32.4s', a: 4, b: 4}]} />
          <CodeCard x={110} y={680} w={600} s={22} gut lines={BAIL} at="20.8s" border={C.orange} />
          <Padlock x={660} y={690} s={30} />
        </>
      ) : null}
      <Room x={RX} y={RY} w={RW} h={RH} label="get" boards={0} trusted={tr} latch={latch} latchLift={lift > 0 ? lift : 0} doorText={S.on('24.2s') ? 'ensures i < v.len() && res == …' : undefined} />
      {S.on('5.4s') && !S.on('s1') ? <div style={{position: 'absolute', left: lerp(RX + 200, RX + RW + 120, tok1), top: RY + RH - 70, width: 40, height: 40, borderRadius: 20, background: C.green}} /> : null}
      {S.on('7.0s') && !S.on('s1') ? <div style={{position: 'absolute', left: RX + RW * 0.42, top: lerp(RY + RH - 70, RY + RH + 120, tok2), width: 40, height: 40, borderRadius: 20, background: C.amber, opacity: 1 - S.lin('7.0s', 8, 16)}} /> : null}
      <Lb x={RX + RW * 0.35} y={RY + RH + 76} s={24} mono c={C.orange} at="20.8s">only through bail()</Lb>
      <Lb x={RX + RW * 0.35 + 300} y={RY + RH + 4} s={24} mono c={C.gold} at="32.4s">i &lt; v.len()</Lb>
      <Lb x={RX} y={RY + RH + 116} s={24} c={C.gold} at="37.0s">latch: if the index is in range, the trapdoor stays shut</Lb>
      {S.on('s3') ? (
        <>
          <Lb x={RX} y={RY + RH + 160} s={26} mono at="40.3s"><span style={{color: C.dim}}>no_unwind caller:  </span><span style={{color: C.text}}>get(v, 1)</span><span style={{color: C.green}}> ✓</span></Lb>
          <Lb x={RX + 450} y={RY + RH + 160} s={26} mono at="41.8s"><span style={{color: C.text}}>get(v, 5)</span><span style={{color: C.red}}> ✗</span></Lb>
          <Err x={760} y={RY + RH + 210} s={22} at="41.8s" d={6} msg="cannot show this call will not unwind, in function marked `no_unwind`" rows={[{t: 'call to get might unwind', k: 'plain'}, {t: 'i < v.len()  this condition needs to hold to show that the callee', k: 'plain'}, {t: '             will not unwind', k: 'plain'}]} results={[4, 1]} />
        </>
      ) : null}
      <Illus x={RX + RW - 200} y={RY - 46} t="room: illustration" />
      <Corner blink={8} at={0} />
    </>
  );
};

// ---------------------------------------------------------------- F21 Your turn: after a call that can't return
export const F21: React.FC = () => {
  const S = useS();
  const RX = 1080, RY = 380, RW = 440, RH = 240;
  const snowOn = S.on('29.6s') && S.f < S.at('29.6s') + 90;
  const snowT = S.on('29.6s') ? (S.f - S.at('29.6s')) / 30 : 0;
  const sealed = S.lin('24.5s', 12);
  const red = S.on('34.8s');
  return (
    <>
      <H color={C.gold}>Your turn: after a call that can't return</H>
      <Contract x={110} y={240} w={720} s={24} sig="fn get(v: &Vec<u64>, i: usize) -> (res: u64)" ens={[{t: 'i < v.len() && res == v@[i as int]'}]} botLabel="ensures" />
      <CodeCard x={110} y={480} w={720} s={26} gut lines={[
        {t: 'fn caller(v: &Vec<u64>)', m: 'e'},
        {t: '    requires', m: 'e'},
        {t: '        v.len() == 3,', m: 's'},
        {t: '{', m: 'e'},
        {t: '    let y = get(v, 5);', m: 'e', c: red ? C.red : undefined},
        {t: '    assert(false);', m: 'p'},
        {t: '}', m: 'e'},
      ]} hl={[{at: '8.7s', a: 5, b: 5, until: '10.6s'}, {at: '10.6s', a: 6, b: 6, until: 's1'}]} />
      {S.on('31.5s') ? <div style={{position: 'absolute', left: 560, top: 484, transform: `scale(${S.sp('31.5s')})`, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.bg, background: C.orange, borderRadius: 8, padding: '2px 10px'}}>no_unwind</div> : null}
      <Lb x={500} y={730} s={26} c={C.green} w={800} at="s2"><span style={{fontWeight: 800}}>✓</span>  3 verified, 0 errors</Lb>
      <Room x={RX} y={RY} w={RW} h={RH} label="get" trusted={1} doorSeal={sealed} doorText={S.on('24.5s') ? '5 < 3' : 'ensures …'} />
      {S.on('24.5s') ? <StrikeBar x={RX + RW - 90} y={RY + RH * 0.42 + 22} w={80} p={S.lin('24.5s', 8, 8)} /> : null}
      {/* the path after the call, which nothing reaches */}
      {S.on('29.6s') ? (
        <>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            <line x1={1000} y1={860} x2={1820} y2={860} stroke={C.dim} strokeWidth={4} strokeDasharray="12 10" />
          </svg>
          <Lb x={1380} y={870} s={24} c={C.dim}>after the call: nothing reaches here</Lb>
          {snowOn ? (
            <Fx x={980} y={680} w={860} h={180} style={{opacity: 1 - clamp01((snowT - 2.6) * 3)}} effects={[snowFall({time: snowT, flakes: 3000, size: 6, speed: 120, wind: 0, opacity: 1, seed: 7, wiggleAmount: 2} as any)]}>
              <div style={{position: 'absolute', inset: 0}} />
            </Fx>
          ) : null}
          {['false', '1 == 2', 'v.len() == 7'].map((t, i) => {
            const k = `${29.9 + i * 0.5}s`;
            if (!S.on(k)) return null;
            const p = S.ease(k, 24);
            return <div key={t} style={{position: 'absolute', left: 1020 + i * 260, top: lerp(690, 812, p), fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text}}>{t}<span style={{color: C.green, opacity: clamp01(p * 2 - 1)}}> ✓</span></div>;
          })}
          <Illus x={1560} y={640} t="for example" at="29.9s" />
        </>
      ) : null}
      <Question at="s1" x={240} y={850} w={840}>v has 3 elements. Does assert(false) verify?</Question>
      <Ring x={1760} y={160} />
      <Corner />
    </>
  );
};

// ---------------------------------------------------------------- F22 Inherited, and generic
const TRAIT = ['trait Scale {', '    fn scale(&self, x: u64) -> (r: u64)', '        requires x < 100,', '        ensures r >= x;', '}'];
const Beads: React.FC<{x: number; y: number; t: string; p: number}> = ({x, y, t, p}) => (
  <div style={{position: 'absolute', left: x, top: y, display: 'flex', opacity: p > 0.8 ? 1 - (p - 0.8) * 5 : 1}}>
    {t.split('').map((ch, i) => <span key={i} style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.orange, display: 'inline-block', transform: `translateY(${Math.sin(i * 1.7 + p * 9) * 6 * p}px) scale(${1 - 0.3 * p})`, filter: 'none', whiteSpace: 'pre'}}>{ch}</span>)}
  </div>
);
export const F22: React.FC = () => {
  const S = useS();
  const paper = S.ease('s1', 18);
  const ink = S.lin('9.0s', 14);
  const bead1 = S.on('17.3s') ? S.lin('17.3s', 50) : 0;
  const bead2 = S.on('21.4s') ? S.lin('21.4s', 50) : 0;
  const any = S.on('28.2s') ? S.ease('28.2s', 30) : 0;
  const clo = S.on('30.9s') ? S.ease('30.9s', 20) : 0;
  const fv = S.ease('32.2s', 70);
  const top = !S.on('s3');
  return (
    <>
      <H color={C.blue}>Inherited, and generic</H>
      <div style={{position: 'absolute', left: 140, top: 240, opacity: top ? 1 : 0.35}}>
        <CodeBox lines={TRAIT} s={26} />
      </div>
      {S.on('s1') ? (
        <div style={{position: 'absolute', left: 170 + 20 * (1 - paper), top: 232, width: 700, height: 290, opacity: paper * (top ? 1 : 0.35), transform: 'rotate(-1.2deg)', background: 'rgba(240,238,230,0.16)', border: '2px solid rgba(240,238,230,0.45)', borderRadius: 4}}>
          <div style={{position: 'absolute', right: 12, top: 6, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.orange}}>impl Scale for Twice</div>
          <div style={{position: 'absolute', left: 150, top: 166, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.orange, opacity: ink, whiteSpace: 'pre'}}>ensures r == 2 * x</div>
        </div>
      ) : null}
      {S.on('17.3s') && top ? <Beads x={480} y={322} t="requires x < 50" p={bead1} /> : null}
      {S.on('21.4s') && top ? <Beads x={240} y={450} t="no_unwind" p={bead2} /> : null}
      <Lb x={960} y={260} s={28} mono at="10.5s" dim="s3"><span style={{color: C.text}}>t.scale(10)</span><span style={{color: C.dim, fontFamily: FONT}}>  direct:  </span><span style={{color: C.green}}>r == 20</span></Lb>
      <Lb x={960} y={320} s={28} mono at="13.8s" dim="s3"><span style={{color: C.text}}>s.scale(10)</span><span style={{color: C.dim, fontFamily: FONT}}>  S: Scale:  </span><span style={{color: C.green}}>r &gt;= 10</span></Lb>
      <Lb x={960} y={380} s={24} c={C.dim} at="13.8s" dim="s3">a generic call reads only the trait's layer</Lb>
      <Err x={140} y={560} s={22} at="18.0s" out="s3" msg="trait method implementation cannot declare `requires` clauses;" rows={[{t: 'these can only be inherited from the trait declaration', k: 'plain'}]} />
      <Err x={140} y={680} s={22} at="22.0s" out="s3" msg="trait method implementation cannot declare an `unwind` specification;" rows={[{t: 'this can only be inherited from the trait declaration', k: 'plain'}]} />
      {S.on('s3') ? (
        <>
          <div style={{position: 'absolute', left: 140, top: 600, width: 420, height: 110, borderRadius: 14, border: `3px solid ${C.blue}`, background: '#111318', fontFamily: MONO, fontSize: 26, color: C.text, padding: '12px 18px', boxSizing: 'border-box'}}>
            {paintRust('fn f()', 'f')}<br />{paintRust('    opens_invariants none', 'o')}
          </div>
          <div style={{position: 'absolute', left: 470, top: 580, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.bg, background: C.teal, borderRadius: 999, padding: '2px 14px'}}>none</div>
          <Svg>
            <Arrow x1={560} y1={630} x2={880} y2={560} at="s3" d={6} color={C.green} w={4} />
            <Arrow x1={560} y1={650} x2={880} y2={640} at="s3" d={12} color={C.green} w={4} />
            <Arrow x1={560} y1={680} x2={lerp(560, 880, any > 0.5 ? 1 - (any - 0.5) * 2 : any * 2) || 560} y2={lerp(680, 720, Math.min(1, any * 2))} at="28.2s" color={any > 0.5 ? C.red : C.dim} w={4} head={false} />
            <Arrow x1={560} y1={700} x2={lerp(560, 880, clo > 0.5 ? 1 - (clo - 0.5) * 2 : clo * 2) || 560} y2={lerp(700, 800, Math.min(1, clo * 2))} at="30.9s" color={clo > 0.5 ? C.red : C.dim} w={4} head={false} />
          </Svg>
          <Lb x={900} y={540} s={26} mono c={C.text} at="s3" d={6}>quiet()   <span style={{color: C.teal}}>none</span>  <span style={{color: C.green}}>✓</span></Lb>
          <Lb x={900} y={620} s={26} mono c={C.text} at="s3" d={12}>a proof lemma  <span style={{color: C.green}}>✓</span></Lb>
          <Lb x={900} y={700} s={26} mono c={C.text} at="28.2s">plain()   <span style={{color: C.orange}}>any</span>  <span style={{color: C.red}}>✗</span></Lb>
          <Lb x={900} y={780} s={26} mono c={C.text} at="30.9s">f(1)      <span style={{color: C.dim}}>a closure</span>  <span style={{color: C.red}}>✗</span></Lb>
          <Err x={1300} y={700} s={22} at="31.4s" msg="callee may open invariants" rows={[{t: 'that caller cannot', k: 'plain'}]} />
        </>
      ) : null}
      {S.on('32.2s') ? (
        <>
          <Svg>
            <line x1={300} y1={900} x2={lerp(300, 1300, fv)} y2={900} stroke={C.blue} strokeWidth={5} />
            <polygon points={`${lerp(300, 1300, fv) + 18},900 ${lerp(300, 1300, fv) - 6},888 ${lerp(300, 1300, fv) - 6},912`} fill={C.blue} />
          </Svg>
          <Lb x={300} y={850} s={24} c={C.dim}>a function value</Lb>
          {[['call_requires', '33.6s'], ['call_ensures', '35.0s']].map(([t, k], i) => S.on(k) ? (
            <div key={t} style={{position: 'absolute', left: lerp(300, 1300, fv) - 60 - i * 230 - 200, top: 925, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.violet, border: `2px solid ${C.violet}`, borderRadius: 8, padding: '0 10px', background: rgba(C.violet, 0.1)}}>{t}</div>
          ) : null)}
        </>
      ) : null}
      <Illus x={1560} y={850} t="illustration" at="s1" />
      <Corner />
    </>
  );
};
