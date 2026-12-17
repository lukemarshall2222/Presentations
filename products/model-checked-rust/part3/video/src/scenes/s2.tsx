// Scenes for section 2: Every value of a type (S2-1 … S2-4).
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, T, H, Svg, Arrow, Chip, rnd, Ring} from '../kit';
import {CodeCard, Term, Stamp, Mark, ErrBlock} from '../kani';
import {Illus} from '../fx';
import {Tx, Cap, Strike, Mould, Trough, lerp, ly, lx, clamp01, mo} from '../motifs';

// ---------------------------------------------------------------- S2-1 · Where any() comes from
export const F04: React.FC = () => {
  const S = useS();
  const s = 22, TX = 80, TY = 240;
  const label = S.on('14.0s') ? 'u32' : 'Self';
  const fills = [0, 1, 2, 3].map(i => S.ease('21.4s', 10, i * 9));
  const shades = [0.35, 0.5, 0.65, 0.8];
  const rack = [
    {k: '31.0s', t: 'u8 … i128'}, {k: '31.0s', t: 'bool', d: 5}, {k: '31.0s', t: 'char', d: 10},
    {k: '34.7s', t: '[T; N]'}, {k: '35.2s', t: '(A, B)'}, {k: '36.0s', t: 'Option<T>'}, {k: '36.8s', t: 'NonZeroU8 …'},
  ];
  return (
    <>
      <H color={C.violet} at={0}>Where {mo('any()', C.violet)} comes from</H>
      <CodeCard x={TX} y={TY} w={1130} s={s} gut at="3.3s" lines={[
        'pub trait Arbitrary', 'where', '    Self: Sized,', '{', '    fn any() -> Self;',
        '    fn any_array<const MAX_ARRAY_LENGTH: usize>() -> [Self; MAX_ARRAY_LENGTH] {',
        '        [(); MAX_ARRAY_LENGTH].map(|_| Self::any())', '    }', '}',
      ].map(t => ({t, m: 'k'}))}
        hl={[{at: '7.2s', a: 5, b: 5, c: C.violet, until: 's2'}, {at: '19.4s', a: 6, b: 7, c: C.violet, until: 's3'}]}
        marks={[{at: '4.0s', line: 1, a: 10, b: 19, c: C.violet}]} />
      {/* a mould per type */}
      <In at="9.7s" x={1300} y={240} from="pop"><Mould x={0} y={0} w={280} h={190} fill={S.ease('10.6s', 22)} label={label} ls={36} /></In>
      <Illus at="9.7s" x={1600} y={250} />
      <Tx at="10.6s" d={10} x={1272} y={446} s={28} c={C.violet} wt={700}>every value of the type</Tx>
      <In at="14.0s" x={1250} y={510} from="left"><Chip color={C.violet} mono size={26}>let x: u32 = kani::any();</Chip></In>
      <Svg><Arrow x1={1660} y1={530} x2={1590} y2={360} bend={-50} at="16.0s" color={C.violet} w={4} /></Svg>
      {/* the gang mould */}
      <In at="19.4s" x={80} y={600} w={1000} h={190} from="left">
        <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: 'linear-gradient(180deg, #4a5160, #353b47)', border: `3px solid ${C.slate}`}} />
        {[0, 1, 2, 3].map(i => (
          <div key={i} style={{position: 'absolute', left: 40 + i * 235, top: 30, width: 210, height: 130, borderRadius: 10, background: '#101217', border: `2px solid ${rgba(C.slate, 0.7)}`, overflow: 'hidden'}}>
            <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${fills[i] * 100}%`, background: rgba(C.violet, shades[i])}} />
            <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 800, color: C.text}}>u8</div>
          </div>
        ))}
      </In>
      <Illus at="19.4s" x={880} y={560} />
      <Tx at="21.4s" out="s3" x={1100} y={660} s={26} c={C.violet} wt={700}>N independent</Tx>
      <Tx at="21.4s" out="s3" x={1100} y={696} s={26} c={C.violet} wt={700}>{mo('any()', C.violet)} values</Tx>
      <In at="19.4s" out="27.2s" x={80} y={810}><Chip color={C.slate} mono size={26}>{'let z: [u8; 4] = <u8 as kani::Arbitrary>::any_array::<4>();'}</Chip></In>
      <In at="27.2s" d={6} x={80} y={810} from="pop"><Chip color={C.violet} mono size={26}>{'let z: [u8; 4] = kani::any();'}</Chip></In>
      <In at="27.2s" d={14} x={600} y={812} from="left"><Chip color={C.green} size={26}>same job, no import</Chip></In>
      {/* the pegboard rack */}
      <In at="s3" x={1240} y={590} w={620} h={360} from="right">
        <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: '#2a2f39', border: `3px solid ${C.slate}`, backgroundImage: `radial-gradient(${rgba('#000000', 0.55)} 3.5px, transparent 4.5px)`, backgroundSize: '34px 34px'}} />
      </In>
      <Illus at="s3" x={1650} y={958} />
      {rack.map((r, i) => {
        const col = i % 2, row = Math.floor(i / 2);
        const x = 1265 + col * 300, y = 612 + row * 84;
        if (!S.on(r.k, r.d || 0)) return null;
        const p = S.sp(r.k, r.d || 0);
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y - (1 - p) * 30, opacity: Math.min(1, p * 2), width: 270, height: 66}}>
            <div style={{position: 'absolute', left: 129, top: -8, width: 12, height: 12, borderRadius: 6, background: C.slate}} />
            <div style={{position: 'absolute', left: 0, top: 6, width: 270, height: 60, borderRadius: 10, background: 'linear-gradient(180deg, #4a5160, #353b47)', border: `2px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <div style={{padding: '2px 14px', borderRadius: 8, background: rgba(C.violet, 0.45), fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{r.t}</div>
            </div>
          </div>
        );
      })}
      <Cap at="38.8s" x={80} y={900} w={1120} c={C.violet}>a type gets {mo('any()', C.violet)} when Kani can hold every value it could take</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S2-2 · Three inputs at once
const PL = [{x: 960, lab: 'x: u32', k: '17.9s'}, {x: 1270, lab: 'y: bool', k: '20.2s'}, {x: 1580, lab: 'z: [char; 10]', k: '22.7s'}];
const PY0 = 320, PH = 560, LINE = 600;
export const F05: React.FC = () => {
  const S = useS();
  const face = S.ease('35.4s', 26);
  const xs = Array.from({length: 18}, (_, i) => 34 + i * 28); // x plate holes (local y)
  const target = [xs[7], 260, 40 + 3 * 50 + 19];
  const holeR = (k: string) => S.on(k) ? C.red : undefined;
  const steps = S.on('33.2s') ? Math.min(3, Math.floor((S.f - S.at('33.2s')) / 9)) : -1;
  const beam = S.ease('41.8s', 10, 6);
  return (
    <>
      <H color={C.violet} at={0}>Three inputs at once</H>
      <CodeCard x={80} y={230} w={780} s={24} gut lines={[
        'fn my_function(x: u32, y: bool, z: [char; 10]) {', '    if y && x == 7 {', "        assert!(z[3] != 'Q');", '    }', '}',
      ].map(t => ({t, m: 'c'}))} marks={[{at: '9.6s', line: 3, a: 16, b: 27, c: C.gold}, {at: '13.0s', line: 2, a: 7, b: 18, c: C.gold}]} />
      <CodeCard x={80} y={450} w={780} s={24} gut lines={[
        {t: '#[kani::proof]', m: 'h'}, {t: 'fn verify_function() {', m: 'h'}, {t: '    let x: u32 = kani::any();', m: 'k'},
        {t: '    let y: bool = kani::any();', m: 'k'}, {t: '    let z: [char; 10] = kani::any();', m: 'k'}, {t: '    my_function(x, y, z);', m: 'h'}, {t: '}', m: 'h'},
      ]} hl={[{at: '14.0s', a: 3, b: 5, c: C.violet, until: 's2'}]} />
      <Term x={80} y={750} w={780} s={22} at="28.8s" rows={[
        {t: 'Check 7: my_function.assertion.2'}, {t: '         - Status: FAILURE', c: C.red},
        {t: `         - Description: "assertion failed: z[3] != 'Q'"`}, {t: '…', c: C.dim}, {t: ' ** 1 of 265 failed (7 unreachable)', c: C.red},
      ]} />
      {/* the three perforated templates */}
      <Illus at="17.9s" x={1640} y={200} />
      {PL.map((p, i) => {
        if (!S.on(p.k)) return null;
        const sp = S.sp(p.k);
        const ry = lerp(52, 0, face), dy = lerp(0, LINE - (PY0 + target[i]), face);
        return (
          <React.Fragment key={i}>
            <Tx at={p.k} x={p.x} y={PY0 - 66} s={26} mono wt={700} c={C.violet}>{p.lab}</Tx>
            <div style={{position: 'absolute', left: p.x, top: PY0, width: 220, height: PH, perspective: 900, opacity: Math.min(1, sp * 1.6)}}>
              <div style={{position: 'absolute', inset: 0, transform: `translateY(${dy}px) rotateY(${ry}deg) translateY(${(1 - sp) * 40}px)`, transformOrigin: '50% 50%', borderRadius: 14, background: 'linear-gradient(180deg, #4a5160, #353b47)', border: `3px solid ${C.slate}`}}>
                {i === 0 ? <>
                  {xs.map((y, j) => <div key={j} style={{position: 'absolute', left: 92, top: y - 9, width: 18, height: 18, borderRadius: 9, background: j === 7 && holeR('40.1s') ? C.red : '#0d0f13', border: `2px solid ${rgba(C.violet, 0.6)}`}} />)}
                  <div style={{position: 'absolute', left: 120, top: 18, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.text}}>0</div>
                  <div style={{position: 'absolute', left: 120, top: xs[7] - 15, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.red, opacity: S.lin('40.1s', 8)}}>7</div>
                  <div style={{position: 'absolute', left: 10, right: 10, top: PH - 44, textAlign: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.text}}>4 294 967 295</div>
                </> : i === 1 ? <>
                  {[['true', 260, '39.0s'], ['false', 440, '']].map(([t, y, k]) => (
                    <React.Fragment key={t as string}>
                      <div style={{position: 'absolute', left: 30, top: (y as number) - 22, width: 44, height: 44, borderRadius: 22, background: k && holeR(k as string) ? C.red : '#0d0f13', border: `3px solid ${rgba(C.violet, 0.7)}`}} />
                      <div style={{position: 'absolute', left: 88, top: (y as number) - 18, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: k && holeR(k as string) ? C.red : C.text}}>{t}</div>
                    </React.Fragment>
                  ))}
                </> : <>
                  {Array.from({length: 10}, (_, j) => {
                    const y = 40 + j * 50;
                    const q = j === 3 && S.on('41.8s');
                    const cloud = S.lin('26.0s', 12, j * 2);
                    return (
                      <div key={j} style={{position: 'absolute', left: 20, top: y, width: 180, height: 38, borderRadius: 8, background: q ? rgba(C.red, 0.3) : '#0d0f13', border: `2px solid ${q ? C.red : rgba(C.violet, 0.6)}`}}>
                        <div style={{position: 'absolute', left: 8, top: 4, fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.dim}}>[{j}]</div>
                        {q ? <div style={{position: 'absolute', left: 90, top: 1, fontFamily: MONO, fontSize: 28, fontWeight: 800, color: C.red}}>'Q'</div>
                          : Array.from({length: 7}, (_, d) => {
                            const ph = (S.f / 9 + rnd(`z${j}${d}`) * 6.28 + j * 1.7);
                            const moving = S.on('26.0s') && !S.on('35.4s');
                            const px = 62 + rnd(`zx${j}${d}`) * 100 + (moving ? Math.sin(ph) * 6 : 0), py = 8 + rnd(`zy${j}${d}`) * 20;
                            return <div key={d} style={{position: 'absolute', left: px, top: py, width: 8, height: 8, borderRadius: 4, background: C.violet, opacity: cloud}} />;
                          })}
                      </div>
                    );
                  })}
                </>}
              </div>
            </div>
          </React.Fragment>
        );
      })}
      {/* one at a time: a grey pointer steps along the x plate, then is struck through */}
      {steps >= 0 && !S.on('35.4s') ? (
        <>
          <div style={{position: 'absolute', left: 900, top: PY0 + xs[Math.min(2, steps)] - 14, fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.dim}}>▶</div>
          <Tx at="33.2s" x={980} y={PY0 - 112} s={24} c={C.dim}>one at a time?</Tx>
          {steps >= 3 ? <div style={{position: 'absolute', left: 890, top: PY0 + xs[2] - 22, width: 50, height: 50, fontFamily: FONT, fontSize: 48, fontWeight: 800, color: C.red}}>✗</div> : null}
        </>
      ) : null}
      {beam > 0 ? <div style={{position: 'absolute', left: 930, top: LINE - 4, width: 920 * beam, height: 8, borderRadius: 4, background: C.red, boxShadow: `0 0 20px ${C.red}`, opacity: 0.9}} /> : null}
      <Tx at="35.4s" x={980} y={214} s={28} c={C.red} wt={700}>the one combination that breaks it</Tx>
    </>
  );
};

// ---------------------------------------------------------------- S2-3 · Pause: a char that isn't?
const R0 = 140, R1 = 1780, RYY = 370, RHH = 64;
const VX = {zero: 140, d800: 420, dfff: 560, top: 760};
export const F06: React.FC = () => {
  const S = useS();
  const stretch = S.ease('4.7s', 22);
  const tape1 = S.ease('9.4s', 14), tape2 = S.ease('12.4s', 28);
  const pour = S.ease('30.2s', 40);
  const pourX = lerp(R0, R1, pour);
  const seg = (a: number, b: number) => Math.max(0, Math.min(b, pourX) - a);
  const hatch = `repeating-linear-gradient(45deg, ${rgba(C.slate, 0.95)} 0 10px, #2a2f39 10px 20px)`;
  return (
    <>
      <H color={C.violet} at={0}>A char that isn't?</H>
      {/* the char cell stretches into a 32-bit steel rule */}
      {S.on('3.5s') ? (
        <div style={{position: 'absolute', left: R0, top: RYY, width: lerp(110, R1 - R0, stretch), height: RHH, borderRadius: 8, background: 'linear-gradient(180deg, #b9c0cc, #7d8696)', border: `2px solid ${C.slate}`, opacity: S.lin('3.5s', 8), overflow: 'hidden'}}>
          {stretch < 0.3 ? <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 800, color: C.bg}}>char</div> : null}
          {Array.from({length: 33}, (_, i) => <div key={i} style={{position: 'absolute', left: i * (R1 - R0) / 32, top: 0, width: 2, height: i % 4 === 0 ? 26 : 14, background: rgba('#16181d', 0.6 * stretch)}} />)}
        </div>
      ) : null}
      {stretch > 0.95 ? (
        <>
          <Tx at="4.7s" d={14} x={R0 - 10} y={RYY + RHH + 10} s={26} mono c={C.text}>0</Tx>
          <Tx at="4.7s" d={14} x={R1 - 180} y={RYY + RHH + 10} s={26} mono c={C.text}>0xFFFFFFFF</Tx>
          <Tx at="4.7s" d={14} x={R0} y={RYY - 100} s={26} c={C.dim}>a char is stored in 32 bits</Tx>
          <Tx at="4.7s" d={14} x={1200} y={RYY - 46} s={24} c={C.dim} wt={700} style={{letterSpacing: 2, textTransform: 'uppercase'}}>not to scale</Tx>
        </>
      ) : null}
      {/* pour on the bare steel only */}
      {pour > 0 ? <>
        <div style={{position: 'absolute', left: VX.zero, top: RYY + 10, width: seg(VX.zero, VX.d800), height: RHH - 20, borderRadius: 6, background: rgba(C.violet, 0.85)}} />
        <div style={{position: 'absolute', left: VX.dfff, top: RYY + 10, width: seg(VX.dfff, VX.top), height: RHH - 20, borderRadius: 6, background: rgba(C.violet, 0.85)}} />
      </> : null}
      {/* masking tape over what isn't a char */}
      {tape1 > 0 ? <div style={{position: 'absolute', left: VX.d800, top: RYY - 6, width: (VX.dfff - VX.d800) * tape1, height: RHH + 12, background: hatch, border: `2px solid ${C.slate}`, borderRadius: 4, boxSizing: 'border-box'}} /> : null}
      {tape2 > 0 ? <div style={{position: 'absolute', left: VX.top, top: RYY - 6, width: (R1 - VX.top) * tape2, height: RHH + 12, background: hatch, border: `2px solid ${C.slate}`, borderRadius: 4, boxSizing: 'border-box'}} /> : null}
      <Tx at="9.4s" x={VX.d800 - 50} y={RYY - 52} s={24} mono c={C.text}>0xD800 … 0xDFFF</Tx>
      <In at="10.6s" x={VX.d800 + 8} y={RYY + 14}><div style={{background: C.bg, padding: '2px 8px', borderRadius: 6, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.text}}>surrogates</div></In>
      <Tx at="12.4s" x={VX.top - 60} y={RYY + RHH + 10} s={26} mono c={C.text}>0x10FFFF</Tx>
      <Illus at="9.4s" x={R1 - 190} y={RYY + RHH + 54} />
      <Cap at="14.8s" x={1060} y={RYY + RHH + 100} c={C.slate} s={28}>most bit patterns aren't a {mo('char')}</Cap>
      {/* the harness */}
      <CodeCard x={140} y={570} w={660} s={26} gut at="s2" lines={[
        {t: '#[kani::proof]', m: 'h'}, {t: 'fn char_is_always_valid() {', m: 'h'}, {t: '    let c: char = kani::any();', m: 'k'},
        {t: '    let n = c as u32;', m: 'h'}, {t: '    assert!(n <= 0x10FFFF);', m: 'h'}, {t: '    assert!(n < 0xD800 || n > 0xDFFF);', m: 'h'}, {t: '}', m: 'h'},
      ]} hl={[{at: '18.8s', a: 4, b: 4, c: C.teal, until: '20.6s'}, {at: '20.6s', a: 5, b: 6, c: C.teal, until: 's4'}]} />
      {/* each assert joined to its strip of tape by a thin elbow line, clear of the code and the question */}
      <Svg>
        {[{k: '20.6s', d: `M${lx(140, 26, 24)},${ly(570, 26, 4) + 19} H870 V${RYY + RHH + 8}`}, {k: '20.6s', d: `M140,${ly(570, 26, 5) + 19} H112 V520 H490 V${RYY + RHH + 8}`}].map((p, i) => {
          const q = S.ease(p.k, 16, i * 6);
          return q > 0 ? <path key={i} d={p.d} fill="none" stroke={C.teal} strokeWidth={3} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - q} /> : null;
        })}
      </Svg>
      <In at="22.3s" x={900} y={620} w={640}>
        <div style={{border: `3px solid ${C.amber}`, borderRadius: 16, background: rgba(C.amber, 0.1), padding: '18px 24px', fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.amber, lineHeight: 1.3}}>
          Can {mo('kani::any()', C.amber)} hand back a {mo('char', C.amber)} that's in the gap, or above {mo('0x10FFFF', C.amber)}?
        </div>
      </In>
      <Ring x={1760} y={160} />
      <Stamp x={900} y={820} ok at="32.0s" s={30} rot={0} sum=" ** 0 of 69 failed (2 unreachable)" />
      <Cap at="35.5s" x={900} y={935} c={C.violet} s={28}>only values legal for the type, as in safe Rust</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S2-4 · Valid values, and where it stops
export const F07: React.FC = () => {
  const S = useS();
  const GX = 110, GY = 300, cs = 20, cg = 2;
  const plugIn = S.ease('5.4s', 14);
  const glint = S.on('14.0s') ? Math.sin(Math.PI * clamp01((S.f - S.at('14.0s')) / 16)) : 0;
  const pan = Math.max(0, (Math.min(S.f, S.at('32.2s')) - S.at('26.7s'))) * 7;
  const stop = S.ease('32.2s', 12);
  return (
    <>
      <H color={C.violet} at={0}>Valid values, and where it stops</H>
      {/* a byte mould with a plug in cavity 0 */}
      <In at="s1" out="19.6s" x={0} y={0} from="fade">
        <Tx at="s1" x={GX} y={GY - 52} s={30} mono wt={700} c={C.violet}>NonZeroU8</Tx>
        <div style={{position: 'absolute', left: GX - 12, top: GY - 12, width: 16 * (cs + cg) + 22, height: 16 * (cs + cg) + 22, borderRadius: 12, background: 'linear-gradient(180deg, #4a5160, #353b47)', border: `3px solid ${C.slate}`}} />
        {Array.from({length: 256}, (_, i) => {
          const f = i === 0 ? 0 : S.lin('7.0s', 4, Math.floor(i / 16));
          return <div key={i} style={{position: 'absolute', left: GX + (i % 16) * (cs + cg), top: GY + Math.floor(i / 16) * (cs + cg), width: cs, height: cs, borderRadius: 3, background: f > 0 ? rgba(C.violet, 0.8 * f) : '#101217', border: `1px solid ${rgba(C.slate, 0.4)}`}} />;
        })}
        {plugIn > 0 ? <div style={{position: 'absolute', left: GX - 2, top: GY - 2 - (1 - plugIn) * 60, width: cs + 4, height: cs + 4, borderRadius: 4, background: C.slate, border: `2px solid #dfe3ea`, boxShadow: glint > 0 ? `0 0 ${30 * glint}px ${rgba('#ffffff', glint)}` : undefined}} /> : null}
        <Tx at="5.4s" x={GX} y={GY + 16 * (cs + cg) + 66} s={28} c={C.text} wt={700}>cavity 0 is plugged: never zero</Tx>
        <Illus x={GX} y={GY + 16 * (cs + cg) + 24} />
      </In>
      <CodeCard x={720} y={250} w={640} s={24} gut at="s2" out="19.6s" lines={[
        {t: 'use std::num::NonZeroU8;', m: 'c'}, {t: '', m: ''}, {t: '#[kani::proof]', m: 'h'}, {t: 'fn nonzero_is_never_zero() {', m: 'h'},
        {t: '    let n: NonZeroU8 = kani::any();', m: 'k'}, {t: '    let q = 200 / n.get();', m: 'h'}, {t: '    assert!(q <= 200);', m: 'h'}, {t: '}', m: 'h'},
      ]} marks={[{at: '9.4s', line: 6, a: 12, b: 25, c: C.gold}]} />
      <Mark x={1160} y={ly(250, 24, 5) - 6} s={46} kind="ok" at="12.3s" out="19.6s" />
      <Stamp x={1400} y={300} ok at="12.3s" out="19.6s" s={24} rot={0} sum=" ** 0 of 10 failed (1 unreachable)" />
      <Tx at="12.3s" d={6} out="19.6s" x={1400} y={420} s={26} c={C.green} wt={700}>divide-by-zero check: SUCCESS</Tx>
      {/* where it stops */}
      <CodeCard x={110} y={260} w={700} s={28} gut at="19.8s" lines={[{t: '    let v: Vec<u8> = kani::any();', m: 'k'}]} />
      <ErrBlock x={110} y={360} w={1500} s={24} at="22.1s" msg="the trait bound `std::vec::Vec<u8>: kani::Arbitrary` is not satisfied" />
      <Tx at="22.1s" d={8} x={110} y={448} s={28} c={C.dim}>{mo('Vec')} doesn't implement {mo('Arbitrary', C.violet)}</Tx>
      {/* the trough with no end wall */}
      {S.on('25.7s') ? (
        <In at="25.7s" x={0} y={0} from="left">
          <Trough x={0} y={640} w={1920} s={84} pan={pan} pour={pan + 900} stopAt={27} stopO={stop} />
        </In>
      ) : null}
      <Illus at="25.7s" x={110} y={560} />
      <Tx at="26.7s" x={110} y={790} s={28} c={C.dim}>any length: no end wall in sight</Tx>
      <Cap at="32.2s" x={1160} y={790} c={C.gold}>give it a bound</Cap>
    </>
  );
};
void T; void Strike;
