// Scenes for section 3: assume_specification
import React from 'react';
import {C, M, In, H, Svg, Arrow, Ring, rgba, useS} from '../kit';
import {CodeCard, Padlock, Mark} from '../verus';
import {Illus} from '../fx';
import {CornerMap, TBox, Typed, RLine, LockBadge, Lbl, Band, OLabel, lerp, clamp01, lineY, colX, cardH, txt, mono, GREY} from '../motifs';

const STAGE = 3;

// ---------------------------------------------------------------- F07 A label on someone else's function
const WR = ['#[verifier::external_body]', 'fn wrapper_swap<T>(a: &mut T, b: &mut T)', '    ensures', '        *final(a) == *old(b),', '        *final(b) == *old(a),', '{', '    std::mem::swap(a, b);', '}'];
const AS = ['pub assume_specification<T>[ std::mem::swap::<T> ](a: &mut T, b: &mut T)', '    ensures', '        *final(a) == *old(b),', '        *final(b) == *old(a);'];
const LBL = ['*final(a) == *old(b),', '*final(b) == *old(a);'];
const PAN = ['Vec::push', 'Vec::len', 'Vec::pop', 'Option::unwrap', 'Option::is_some', 'u64::checked_add'];

/** S3-1: wrapper_swap in a door with its own nameplate, callers detouring to it; an orange label peels off
    and sticks on std::mem::swap; a duplicate label slides out from under it; a pan over labelled functions. */
export const F07: React.FC = () => {
  const S = useS();
  const pan = S.ease('36.2s', S.at('40.1s') - S.at('36.2s'));
  const PX = -1340 * pan;
  const WX = 720, s = 22;
  const card = {x: 470, y: 330};
  const swap = {x: 1250, y: 420, w: 380, h: 84};
  const callers = [300, 440, 580];
  const peelP = S.ease('18.3s', 8), flyP = S.ease('18.3s', 22, 8);
  const lab = {x: lerp(1190, swap.x - 10, flyP), y: lerp(856, swap.y + swap.h + 10, flyP)};
  const dupP = S.ease('30.1s', 16);
  const red = S.on('30.1s', 10);
  const straight = S.ease('26.6s', 14);
  return (
    <>
      <H color={M.tr}>A label on someone else’s function</H>
      <CornerMap stage={STAGE} addAt="19.0s" />
      <div style={{position: 'absolute', left: PX, top: 0, width: 3200, height: 1080}}>
        <Svg>
          <rect x={WX} y={250} width={2400} height={560} rx={18} fill={GREY} opacity={0.75} />
          <rect x={100} y={250} width={WX - 100} height={560} rx={18} fill={rgba(C.green, 0.06)} />
          <line x1={WX} y1={250} x2={WX} y2={card.y - 20} stroke={C.green} strokeWidth={12} strokeLinecap="round" />
          <line x1={WX} y1={card.y + cardH(s, 8) + 20} x2={WX} y2={810} stroke={C.green} strokeWidth={12} strokeLinecap="round" />
          <rect x={WX - 70} y={card.y - 34} width={140} height={14} rx={4} fill={M.tr} />
        </Svg>
        <div style={{position: 'absolute', left: 0, top: 0, width: 3200, height: 1080, opacity: 1 - clamp01(pan * 1.8)}}>
        <Lbl x={120} y={262} s={26} c={C.green} m w={700}>verus!</Lbl>
        <Lbl x={1150} y={262} s={26} c="#c3c8d2">the standard library: grey land</Lbl>
        {callers.map((y, i) => <div key={i} style={{position: 'absolute', left: 130, top: y, padding: '8px 18px', borderRadius: 10, background: C.panel, border: `2px solid ${C.line}`, ...txt(26, 700, C.text)}}>caller</div>)}
        <div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - 0.65 * straight}}>
        <CodeCard x={card.x} y={card.y} w={600} s={s} border={M.tr} lines={WR} gut={false} />
        <LockBadge x={card.x + 600 - 50} y={card.y + 10} s={34} />
        </div>
        <div style={{position: 'absolute', opacity: 1 - 0.65 * straight, left: card.x + 150, top: card.y - 70, padding: '4px 18px', borderRadius: 8, background: C.gold, ...mono(26, C.bg, 700)}}>wrapper_swap</div>
        <div style={{position: 'absolute', left: swap.x, top: swap.y, width: swap.w, height: swap.h, borderRadius: 12, background: '#2b2f37', border: `2px solid ${red ? C.red : '#6b7180'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...mono(32, C.text, 700)}}>std::mem::swap</div>
        <Svg>
          {/* callers detour to the nameplate, then go straight to swap */}
          {callers.map((y, i) => <g key={i} opacity={1 - straight}><Arrow x1={240} y1={y + 24} x2={card.x + 150} y2={card.y - 50} bend={-40 + i * 10} at="13.4s" d={i * 4} color={C.gold} w={4} /></g>)}
          {callers.map((y, i) => <Arrow key={'s' + i} x1={240} y1={y + 24} x2={swap.x - 8} y2={swap.y + 20 + i * 22} at="26.6s" d={i * 3} color={C.green} w={4} />)}
          <Arrow x1={card.x + 330} y1={lineY(card.y, s, 7) + 14} x2={swap.x - 8} y2={swap.y + 60} at={0} d={10} color={rgba(M.tr, 0.8)} w={3} dash head={false} />
        </Svg>
        {/* the assume_specification card */}
        <CodeCard x={100} y={840} w={1060} s={s} at="s1" border={M.tr} lines={AS} out="30.1s" />
        {/* the backing sheet and the label */}
        {S.on('s1') && !S.on('30.1s') ? <div style={{position: 'absolute', left: 1176, top: 842, width: 400, height: 110, borderRadius: 10, background: rgba('#ffffff', 0.08), border: `2px dashed ${rgba('#ffffff', 0.25)}`, opacity: 1 - flyP}} /> : null}
        {S.on('s1') ? (
          <>
            {dupP > 0 ? <OLabel x={lab.x + 26 * dupP} y={lab.y + 34 * dupP} w={380} s={s} lines={LBL} c={C.red} /> : null}
            <OLabel x={lab.x} y={lab.y} w={380} s={s} lines={LBL} peel={peelP * (1 - flyP)} rot={-4 * Math.sin(flyP * Math.PI)} c={red ? C.red : M.tr} o={S.lin('s1', 10)} />
          </>
        ) : null}
        {S.on('30.1s') ? <Lbl x={swap.x + 30} y={swap.y + swap.h + 150} s={24} c={C.red} m w={700} o={dupP}>vstd/std_specs/core.rs:177</Lbl> : null}
        </div>
        {/* the pan: function after function, each with its orange label */}
        {PAN.map((t, i) => {
          const x = 1960 + (i % 3) * 380, y = 340 + Math.floor(i / 3) * 210;
          return (
            <div key={t} style={{position: 'absolute', left: x, top: y}}>
              <div style={{width: 340, height: 70, borderRadius: 12, background: '#2b2f37', border: '2px solid #6b7180', display: 'flex', alignItems: 'center', justifyContent: 'center', ...mono(28, C.text, 700)}}>{t}</div>
              <OLabel x={20} y={78} w={300} s={22} lines={['ensures …']} />
            </div>
          );
        })}
      </div>
      <TBox x={100} y={840} w={1440} h={150} at="30.1s" out="36.2s">
        <Typed x={18} y={10} t="error: duplicate specification for `core::mem::swap`" at="30.1s" s={22} c={C.red} w={700} />
        <Typed x={18} y={42} t="   ::: vstd/std_specs/core.rs:177:1" at="30.1s" d={6} s={22} />
        <Typed x={18} y={74} t="177 | pub assume_specification<T>[ core::mem::swap::<T> ](a: &mut T, b: &mut T)" at="30.1s" d={10} s={22} />
      </TBox>
      <Illus x={1600} y={262} t="illustration" at="s1" />
      {S.on('36.2s') ? <In at="36.2s" d={30} x={100} y={880} w={1440}><span style={txt(34, 800, M.tr)}>vstd ships hundreds of these labels. </span><span style={txt(28, 600, C.dim)}>a few of them</span></In> : null}
    </>
  );
};

// ---------------------------------------------------------------- F08 When there's no label
const FIELD = ['______', 'a - b', '(if a >= b { a - b }', '(if a >= b { a - b } else { b - a })'];
/** S3-2: the help line lifts out of the terminal into a form with an empty ensures field; the field fills
    as it is said, with a fork beside it; then a padlock tab: yours, never checked. */
export const F08: React.FC = () => {
  const S = useS();
  const lift = S.ease('10.7s', 22);
  const fi = S.on('21.9s') ? 3 : S.on('19.8s') ? 2 : S.on('18.0s') ? 1 : 0;
  const caret = fi === 0 && S.on('10.7s', 20) && Math.floor(S.f / 15) % 2 === 0;
  const pulse = S.on('15.5s') ? Math.sin(clamp01((S.f - S.at('15.5s')) / 18) * Math.PI) : 0;
  const FX = 700, FY = 250;
  const fieldY = FY + 124;
  const fork = S.ease('19.8s', 18);
  return (
    <>
      <H color={M.tr}>When there’s no label</H>
      <CornerMap stage={STAGE} />
      <CodeCard x={100} y={260} w={560} s={24} gut lines={[{t: 'fn main() {', m: 'e'}, {t: '    let d = 3u64.abs_diff(5);', m: 'e'}, {t: '    assert(d == 2);', m: 'p', at: '16.5s'}, {t: '}', m: 'e'}]} />
      <TBox x={100} y={500} w={1460} h={214} at="s1" out="10.7s">
        <Typed x={18} y={12} t="error: `…abs_diff` is not supported (note: you may be able to add a Verus specification to this" at="s1" s={22} c={C.red} w={700} />
        <Typed x={18} y={44} t="       function with `assume_specification`)" at="s1" d={6} s={22} c={C.red} w={700} />
        <Typed x={18} y={76} t="  |     let d = 3u64.abs_diff(5);" at="s1" d={10} s={22} />
        <Typed x={18} y={108} t="  = help: the following declaration may resolve this error:" at="s1" d={14} s={22} c={C.dim} />
      </TBox>
      {S.on('s1', 16) ? (
        <div style={{position: 'absolute', left: lerp(118, FX + 24, lift), top: lerp(500 + 34 + 140, FY + 18, lift), ...mono(22, C.gold, 600), opacity: S.on('10.7s', 20) ? 0 : 1}}>
          {'          pub assume_specification [core::num::<impl u64>::abs_diff] (_0: u64, _1: u64) -> u64;'.slice(lift > 0 ? 10 : 0)}
        </div>
      ) : null}
      {/* the form */}
      {S.on('10.7s', 14) ? (
        <div style={{position: 'absolute', left: FX, top: FY, width: 1120, height: 200, opacity: S.lin('10.7s', 10, 14), borderRadius: 14, background: C.panel, border: `2px solid ${C.line}`}}>
          <div style={{position: 'absolute', left: 24, top: 18, ...mono(22, C.text, 500)}}>{'pub assume_specification[ u64::abs_diff ](a: u64, b: u64) -> (r: u64)'}</div>
          <div style={{position: 'absolute', left: 24, top: 64, ...mono(22, C.teal, 700)}}>    ensures</div>
          <div style={{position: 'absolute', left: 92, top: 112, height: 50, minWidth: 260, padding: '0 16px', boxSizing: 'border-box', borderRadius: 8, background: '#111318', border: `${2 + 3 * pulse}px solid ${S.on('29.5s') ? M.tr : C.gold}`, display: 'flex', alignItems: 'center', ...mono(24, C.text, 600)}}>
            <span style={{color: C.dim}}>r ==&nbsp;</span><span style={{color: fi ? C.text : C.dim}}>{FIELD[fi]}</span>{caret ? <span style={{color: C.gold}}>▏</span> : null}
          </div>
        </div>
      ) : null}
      {S.on('29.5s') ? <div style={{position: 'absolute', left: FX + 1120 - 64, top: FY + 112 - 6 - (1 - S.sp('29.5s')) * 30}}><Padlock x={0} y={0} s={44} /></div> : null}
      <In at="29.5s" d={6} x={FX + 700} y={FY + 214} w={400}><span style={txt(30, 800, M.tr)}>yours; never checked</span></In>
      {/* the fork */}
      {fork > 0 ? (
        <>
          <Svg style={{opacity: fork}}>
            <path d={`M${FX + 320},${FY + 230} V${FY + 270} M${FX + 320},${FY + 270} Q${FX + 320},${FY + 310} ${FX + 200},${FY + 330} M${FX + 320},${FY + 270} Q${FX + 320},${FY + 310} ${FX + 440},${FY + 330}`} fill="none" stroke={C.gold} strokeWidth={4} />
          </Svg>
          <Lbl x={FX + 70} y={FY + 340} s={26} m c={C.text} o={fork}>a &gt;= b ⇒ a - b</Lbl>
          <Lbl x={FX + 400} y={FY + 340} s={26} m c={S.on('21.9s') ? C.text : C.dim} o={fork}>a &lt; b ⇒ b - a</Lbl>
        </>
      ) : null}
      <Illus x={FX + 760} y={FY + 290} t="illustration" at="10.7s" d={14} />
      <TBox x={100} y={760} w={760} h={110} at="24.0s">
        <Typed x={18} y={10} t="verus abs.rs" at="24.0s" cmd s={22} rate={0.5} />
        <RLine x={18} y={44} v={1} e={0} at="25.0s" s={22} />
      </TBox>
    </>
  );
};

// ---------------------------------------------------------------- F09 Your turn: a slightly wrong label
/** S3-3 (pause 1): the wrong label on abs_diff; its corner tears away, the forgotten a < b branch; the
    question and the ring; then the results line and a green underline under false. */
export const F09: React.FC = () => {
  const S = useS();
  const tear = S.ease('10.1s', 20);
  const LX = 100, LY = 250, LW = 1180, s = 26;
  const LH = s * 1.45 * 3 + s * 0.9;
  const piece = `M${LW - 230},${LH - 22} l30,-14 l26,10 l34,-16 l30,12 l40,-10 l36,8 l34,-6 V${LH - 10} Q${LW},${LH} ${LW - 10},${LH} H${LW - 230} Z`;
  return (
    <>
      <H color={C.amber}>Your turn: a slightly wrong label</H>
      <CornerMap stage={STAGE} />
      <OLabel x={LX} y={LY} w={LW} s={s} lines={['pub assume_specification[ u64::abs_diff ](a: u64, b: u64) -> (r: u64)', '    ensures', '        r == a - b;']} />
      <div style={{position: 'absolute', left: LX + 38 + 8 * s * 0.6 - 6, top: LY + s * 0.45 + 2 * s * 1.45 + 2, width: 11 * s * 0.6 + 12, height: s * 1.3, borderRadius: 6, background: rgba(C.gold, 0.25), border: `2px solid ${C.gold}`}} />
      {/* the torn corner */}
      {tear > 0 ? (
        <svg style={{position: 'absolute', left: LX, top: LY, overflow: 'visible'}} width={LW} height={300}>
          <g transform={`translate(${tear * 70} ${tear * 60}) rotate(${tear * 8} ${LW - 100} ${LH})`}>
            <path d={piece} fill={rgba(C.gold, 0.12)} stroke={C.gold} strokeWidth={3} />
            <text x={LW - 190} y={LH - 16} fill={C.gold} fontFamily="JetBrains Mono" fontSize={24} fontWeight={700}>a &lt; b</text>
          </g>
          <path d={piece} fill={C.bg} stroke={rgba(M.tr, 0.7)} strokeWidth={2} strokeDasharray="6 5" opacity={tear} />
        </svg>
      ) : null}
      <In at="10.1s" d={14} x={LX + LW + 90} y={LY + LH + 40} w={260}><span style={txt(28, 800, C.gold)}>forgot: a &lt; b</span></In>
      <CodeCard x={LX} y={LY + 210} w={700} s={s} gut lines={[{t: 'fn main() {', m: 'e'}, {t: '    let d = 3u64.abs_diff(5);', m: 'e'}, {t: '    assert(false);', m: 'p'}, {t: '}', m: 'e'}]}
        marks={[{at: '26.4s', line: 3, a: 11, b: 16, c: C.green}]} />
      <In at="s1" x={100} y={720} w={1400}>
        <div style={txt(38, 800, C.amber)}>The label forgot the case a &lt; b.</div>
        <div style={{...txt(38, 800, C.text), marginTop: 8}}>Does <span style={mono(36, C.teal, 700)}>assert(false)</span> verify?</div>
      </In>
      <Ring x={1760} y={160} />
      <TBox x={860} y={510} w={700} h={110} at="s2">
        <Typed x={18} y={10} t="verus abs.rs" at="s2" cmd s={22} rate={0.4} />
        <RLine x={18} y={44} v={1} e={0} at="22.2s" s={22} />
      </TBox>
      <In at="26.4s" x={860} y={636} w={700}><span style={txt(32, 800, C.green)}>Verus proved false.</span></In>
    </>
  );
};

// ---------------------------------------------------------------- F10 Why false became provable
/** S3-4: on the int line, a - b lands at -2, off the u64 platform; the marker r falls off its end into a
    dashed circle; a fan of consequences; e == 1000 slides into main and verifies; the run prints 2. */
export const F10: React.FC = () => {
  const S = useS();
  const U = 72, X = (v: number) => 640 + v * U, LY = 420;
  const drop = S.ease('9.5s', 18), off = S.ease('13.8s', 22);
  const rX = X(-2), rY = lerp(lerp(250, LY - 40, drop), LY + 90, off);
  const fan = S.ease('20.7s', 16);
  const CIR = {x: X(-2), y: LY + 104};
  const st = [{t: 'false', x: 160}, {t: '1 == 2', x: 380}, {t: 'e == 1000', x: 620}];
  const SY = 690;
  const mainX = 1110, mainY = 500, s = 24;
  const slide = S.ease('32.2s', 22);
  const tgt = {x: colX(mainX, s, 11, true) - 10, y: lineY(mainY, s, 5) - 4};
  return (
    <>
      <H color={M.tr}>Why false became provable</H>
      <CornerMap stage={STAGE} />
      <Svg>
        <line x1={X(-6)} y1={LY} x2={X(7)} y2={LY} stroke={M.sp} strokeWidth={3} />
        <rect x={X(0) - 4} y={LY - 30} width={X(7) - X(0) + 4} height={22} rx={4} fill={rgba(M.ex, 0.85)} />
        <line x1={X(0) - 4} y1={LY - 8} x2={X(0) - 4} y2={LY} stroke={M.ex} strokeWidth={4} />
        {[-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7].map(v => <line key={v} x1={X(v)} y1={LY - 8} x2={X(v)} y2={LY + 8} stroke={C.dim} strokeWidth={2} />)}
        {[-2, 0, 3, 5].map(v => <text key={v} x={X(v)} y={LY + 40} fill={C.dim} fontFamily="JetBrains Mono" fontSize={24} textAnchor="middle">{v}</text>)}
        <text x={X(-6)} y={LY - 16} fill={M.sp} fontFamily="JetBrains Mono" fontSize={24} fontWeight={700}>int</text>
        <text x={X(5.6)} y={LY + 40} fill={M.ex} fontFamily="JetBrains Mono" fontSize={24} fontWeight={700}>u64: 0 and up</text>
        {S.on('6.0s') ? <circle cx={X(3)} cy={LY - 40} r={10} fill={C.text} opacity={S.lin('6.0s', 8)} /> : null}
        {S.on('6.6s') ? <circle cx={X(5)} cy={LY - 40} r={10} fill={C.text} opacity={S.lin('6.6s', 8)} /> : null}
        {S.on('6.0s') ? <text x={X(3)} y={LY - 60} fill={C.text} fontFamily="JetBrains Mono" fontSize={26} fontWeight={700} textAnchor="middle" opacity={S.lin('6.0s', 8)}>a</text> : null}
        {S.on('6.6s') ? <text x={X(5)} y={LY - 60} fill={C.text} fontFamily="JetBrains Mono" fontSize={26} fontWeight={700} textAnchor="middle" opacity={S.lin('6.6s', 8)}>b</text> : null}
        {S.on('7.7s') ? <><circle cx={X(-2)} cy={LY} r={10} fill={M.sp} opacity={S.lin('7.7s', 8)} /><text x={X(-2)} y={LY - 24} fill={M.sp} fontFamily="JetBrains Mono" fontSize={26} fontWeight={700} textAnchor="middle" opacity={S.lin('7.7s', 8)}>a - b = -2</text></> : null}
        {/* the marker r */}
        {S.on('9.5s') ? (
          <g transform={`translate(${rX} ${rY})`}>
            <path d="M0,22 L-16,-6 H16 Z" fill={M.tr} />
            <text x={0} y={-12} fill={M.tr} fontFamily="JetBrains Mono" fontSize={28} fontWeight={700} textAnchor="middle">r</text>
          </g>
        ) : null}
        {S.on('13.8s', 16) ? <circle cx={CIR.x} cy={CIR.y} r={50} fill="none" stroke={M.tr} strokeWidth={3.5} strokeDasharray="9 7" opacity={S.lin('13.8s', 10, 16)} /> : null}
        {fan > 0 ? st.map((t, i) => <Arrow key={i} x1={CIR.x} y1={CIR.y + 50} x2={t.x + 80} y2={SY - 6} at="20.7s" d={i * 4} color={rgba(M.tr, 0.9)} w={3} />) : null}
      </Svg>
      <In at="13.8s" d={18} x={CIR.x + 66} y={CIR.y - 20} w={260}><span style={mono(28, M.tr, 700)}>r == -2 ?</span></In>
      <In at="13.8s" d={18} x={CIR.x + 66} y={CIR.y + 20} w={360}><span style={txt(24, 600, C.dim)}>no u64 is -2</span></In>
      {st.map((t, i) => {
        if (!S.on('20.7s', 10 + i * 4)) return null;
        const lit = i === 0 && S.on('22.1s');
        const moving = i === 2 && S.on('32.2s');
        const x = moving ? lerp(t.x, tgt.x, slide) : t.x, y = moving ? lerp(SY, tgt.y, slide) : SY;
        return <div key={i} style={{position: 'absolute', left: x, top: y, padding: '4px 14px', borderRadius: 10, opacity: moving ? 1 - clamp01((slide - 0.85) / 0.15) : S.lin('20.7s', 8, 10 + i * 4), background: lit ? rgba(M.tr, 0.3) : C.panel, border: `2px solid ${lit ? M.tr : C.line}`, ...mono(28, lit ? C.text : '#c9ced8', 700)}}>{t.t}</div>;
      })}
      <CodeCard x={mainX} y={mainY} w={600} s={s} gut at="s2" lines={[{t: 'fn main() {', m: 'e'}, {t: '    let d = 5u64.abs_diff(3);', m: 'e'}, {t: '    assert(d == 2);', m: 'p'}, {t: '    let e = 3u64.abs_diff(5);', m: 'e'}, {t: '    assert(e == 1000);', m: 'p'}, {t: '}', m: 'e'}]} />
      <Mark x={mainX + 610} y={lineY(mainY, s, 3) - 8} kind="ok" s={44} at="28.1s" />
      <Mark x={mainX + 610} y={lineY(mainY, s, 5) - 8} kind="ok" s={44} at="33.0s" />
      <TBox x={100} y={780} w={900} h={110} at="s3">
        <Typed x={18} y={10} t="verus abs.rs --compile && ./abs" at="s3" cmd s={22} rate={0.4} />
        <Typed x={18} y={44} t="3.abs_diff(5) = 2" at="35.5s" s={22} c={C.gold} w={700} />
      </TBox>
      <Illus x={100} y={260} t="illustration" />
      <Band at="s4" c={M.tr} y={920}>A wrong trusted spec doesn’t fail loudly. It makes wrong things provable.</Band>
    </>
  );
};
