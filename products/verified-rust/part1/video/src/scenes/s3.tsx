// Scenes for section 3: assert, assume, compile
import React from 'react';
import {exposure} from '@remotion/effects/exposure';
import {C, M, FONT, MONO, In, H, Svg, Arrow, rgba, useS, rnd} from '../kit';
import {CodeCard, Term, Results, Mark, Z3, Contract, Padlock} from '../verus';
import {Fx} from '../fx';
import {Ill, Lbl, IntLine, mkScale, lerp, clamp01, LineGlow, lineTop} from '../motifs';

// ---------------------------------------------------------------- F11 assert and assert!
const TY = 640, SX = 900;
export const F11: React.FC = () => {
  const S = useS();
  const fan = S.ease('10.7s', 20);
  const tlO = 1 - S.lin('s3', 12);
  const chip = S.lin('24.4s', S.at('26.5s') - S.at('24.4s') + 6);
  const probeX = 1500;
  const stack = S.ease('28.4s', 22);
  return (
    <>
      <H color={C.teal}>assert and assert!</H>
      {tlO > 0 ? (
        <Svg style={{opacity: tlO}}>
          <line x1={120} y1={TY} x2={1800} y2={TY} stroke={C.line} strokeWidth={4} />
          <line x1={SX} y1={420} x2={SX} y2={860} stroke={C.text} strokeWidth={4} />
          <text x={SX - 14} y={892} fill={C.text} fontFamily={FONT} fontWeight={700} fontSize={28} textAnchor="end">program starts</text>
          <text x={140} y={TY + 44} fill={C.dim} fontFamily={FONT} fontSize={26}>before it runs</text>
          <text x={1790} y={TY + 44} fill={C.dim} fontFamily={FONT} fontSize={26} textAnchor="end">while it runs</text>
          {fan > 0 ? Array.from({length: 14}, (_, i) => {
            const y = lerp(TY, 440 + i * 30, fan);
            return <line key={i} x1={SX} y1={TY} x2={SX + 880 * fan} y2={y} stroke={rgba(C.text, S.on('s2') ? 0.08 : 0.22)} strokeWidth={2.5} />;
          }) : null}
          {fan > 0 && !S.on('15.8s') ? <polygon points={`${640},${380} ${SX + 880 * fan},${440} ${SX + 880 * fan},${830} ${640},${430}`} fill={rgba(M.pf, 0.16 * fan * (1 - S.lin('14.6s', 20)))} /> : null}
          {S.on('s2') ? <line x1={SX} y1={TY} x2={1800} y2={TY} stroke={M.ex} strokeWidth={5} opacity={S.lin('s2', 10)} /> : null}
          {S.on('22.2s') ? <g opacity={S.lin('22.2s', 10)}><polygon points={`${probeX},${TY - 26} ${probeX + 18},${TY} ${probeX},${TY + 26} ${probeX - 18},${TY}`} fill={S.on('26.5s') ? M.ok : M.ex} /></g> : null}
        </Svg>
      ) : null}
      <Lbl x={1280} y={440} s={26} c={C.text} at="10.7s" out="s2">every possible run</Lbl>
      <Lbl x={140} y={460} s={26} c={M.pf} w={700} at="15.8s" out="s3">proved, then erased</Lbl>
      {S.on('24.4s') && !S.on('s3') ? <div style={{position: 'absolute', left: lerp(SX + 10, probeX + 90, chip), top: TY - 66, padding: '4px 12px', borderRadius: 10, background: rgba(M.ex, 0.25), border: `2px solid ${M.ex}`, fontFamily: MONO, fontSize: 26, color: C.text}}>x = 1</div> : null}
      <Lbl x={probeX - 80} y={TY + 70} s={26} c={M.ex} w={700} at="22.2s" out="s3">checked when the line runs</Lbl>
      {/* the two cards: before the start line, and on the run */}
      <CodeCard at="s1" x={lerp(140, 380, stack)} y={lerp(280, 330, stack)} w={560} s={30} gut out={S.on('s3') ? undefined : '15.8s'} lines={[{t: 'let x: u8 = 1;', m: 'e'}, {t: 'assert(x == 1);', m: 'p'}]} />
      {S.on('s3') ? <CodeCard at="s3" x={380} y={330} w={560} s={30} gut lines={[{t: 'let x: u8 = 1;', m: 'e'}, {t: 'assert(x == 1);', m: 'p'}]} /> : null}
      <CodeCard at="s2" x={lerp(1220, 380, stack)} y={lerp(280, 520, stack)} w={560} s={30} gut lines={[{t: 'let x: u8 = 1;', m: 'e'}, {t: 'assert!(x == 1);', m: 'e'}]} />
      <Z3 at="28.4s" d={10} x={980} y={300} s={0.55} />
      {S.on('28.4s', 10) ? <Svg><polygon points={`${1060},${560} ${1080},${590} ${1060},${620} ${1040},${590}`} fill={M.ex} opacity={S.lin('28.4s', 10, 10)} /></Svg> : null}
      <Lbl x={1160} y={360} s={32} c={M.pf} w={700} at="31.6s">a proof obligation</Lbl>
      <Lbl x={1160} y={570} s={32} c={M.ex} w={700} at="33.6s">a test that runs every time</Lbl>
      <Lbl x={380} y={740} s={28} c={C.dim} at="28.4s">both allowed, side by side</Lbl>
      <Ill x={1500} y={TY + 120} at="s1" out="s3" />
    </>
  );
};

// ---------------------------------------------------------------- F12 assume: the evil twin
export const F12: React.FC = () => {
  const S = useS();
  const X = 100, Y = 340, W = 820, s = 30;
  const yA = lineTop(Y, s, 3);                 // the top of the line below assume(false)
  const up = S.ease('16.3s', 18), down = S.ease('18.5s', 18);
  const stops = 5 * up * (1 - down);
  const fxOn = S.on('16.3s') && !S.on('18.5s', 20);
  const card = (
    <CodeCard at="s1" x={X} y={Y} w={W} s={s} gut lines={[
      {t: 'fn main() {', m: 'e'},
      {t: '    assume(false);', m: 't', at: '4.0s'},
      {t: '    assert(2 + 2 == 5); // succeeds', m: 'p', at: '6.6s'},
      {t: '}', m: 'e'},
    ]} />
  );
  const lower = (
    <>
      {card}
      <Mark at="9.0s" x={X + W - 70} y={lineTop(Y, s, 3) - 2} s={48} />
      <In at="9.0s" x={X} y={Y + 230} w={W}><Results v={1} e={0} s={28} /></In>
    </>
  );
  const flash = (k: number, t: string, x: number, y: number) => {
    const a = S.at('16.3s', 10 + k * 9);
    const o = S.f >= a ? Math.max(0, 1 - (S.f - a) / 10) : 0;
    return o > 0 ? <div key={k} style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: 34, fontWeight: 700, color: '#888', opacity: o}}>{t}</div> : null;
  };
  // proof chain (illustration)
  const steps = ['fact 1', 'fact 2', '', 'goal'];
  const fill = S.ease('25.5s', 14);
  const solid = S.on('30.9s');
  const sw = S.ease('37.0s', 8);
  return (
    <>
      <H color={C.orange}>assume: the evil twin</H>
      <In at={0} x={100} y={250} w={700}>
        <div style={{display: 'flex', gap: 20, alignItems: 'center'}}>
          <span style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: M.pf, border: `2px solid ${M.pf}`, borderRadius: 10, padding: '4px 16px'}}>assert</span>
          {S.on('2.4s') ? <span style={{position: 'relative', fontFamily: MONO, fontSize: 32, fontWeight: 700, color: M.tr, border: `2px solid ${M.tr}`, borderRadius: 10, padding: '4px 16px 4px 52px', opacity: S.lin('2.4s', 10)}}><Padlock x={10} y={4} s={32} />assume</span> : null}
        </div>
      </In>
      {fxOn ? (
        <>
          <div style={{position: 'absolute', inset: 0, clipPath: `inset(0 0 ${1080 - yA}px 0)`}}>{lower}</div>
          <Fx x={0} y={yA} w={1920} h={1010 - yA} effects={stops > 0.01 ? [exposure({stops})] : []}>
            <div style={{position: 'absolute', left: 60, top: 0, width: 1800, height: 1010 - yA, background: rgba('#3a404d', Math.min(1, 3 * up) * (1 - down)), borderRadius: 20}} />
            <div style={{position: 'absolute', left: 0, top: -yA, width: 1920, height: 1080}}>{lower}</div>
            {flash(0, '1 == 2', 1100, 60)}
            {flash(1, 'x < x', 1400, 200)}
            {flash(2, 'false', 1150, 320)}
          </Fx>
        </>
      ) : lower}
      {S.on('16.3s') && !S.on('18.5s') ? <Lbl x={1100} y={yA + 380} s={26} c={'#2a2d35'} w={700}>for example: anything would pass</Lbl> : null}
      <LineGlow x={X} y={Y} w={W} s={s} line={2} at="21.4s" c={M.tr} />
      <Lbl x={X + W + 30} y={lineTop(Y, s, 2)} s={28} c={M.tr} w={700} at="21.4s">not checked</Lbl>
      <Lbl x={1000} y={250} s={30} c={C.text} width={820} at="17.6s">An assert can never make a proof unsound; an assume easily can.</Lbl>
      {/* the chain of proof steps (illustration) */}
      {S.on('s3') ? (
        <div style={{position: 'absolute', left: 260, top: 760, display: 'flex', alignItems: 'center', gap: 0, opacity: S.lin('s3', 12)}}>
          {steps.map((t, i) => {
            const isGap = i === 2;
            const lit = i === 3 && S.on('29.4s');
            const bc = isGap ? (solid ? M.pf : fill > 0 ? M.tr : C.line) : lit ? M.ok : M.pf;
            return (
              <React.Fragment key={i}>
                {i > 0 ? <div style={{width: 70, height: 4, background: C.line}} /> : null}
                <div style={{width: 220, height: 90, boxSizing: 'border-box', borderRadius: 14, border: `3px ${isGap && !solid ? 'dashed' : 'solid'} ${bc}`, background: rgba(bc, isGap ? 0.12 * fill : lit ? 0.25 : 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: isGap ? MONO : FONT, fontSize: 28, fontWeight: 700, color: bc, opacity: isGap ? Math.max(0.4, fill) : 1}}>
                  {isGap ? (solid ? 'proved' : fill > 0 ? 'assume' : '?') : t}
                </div>
              </React.Fragment>
            );
          })}
        </div>
      ) : null}
      <Lbl x={260} y={700} s={26} c={C.dim} at="s3">a proof under construction</Lbl>
      <Ill x={680} y={702} at="s3" />
      <Lbl x={260} y={870} s={26} c={M.tr} at="25.5s" out="30.9s">if I had this fact, would the rest go through?</Lbl>
      <In at="33.3s" x={1300} y={880} w={520}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <div style={{width: 76, height: 40, borderRadius: 20, background: sw > 0.5 ? M.ok : C.line, position: 'relative'}}>
            <div style={{position: 'absolute', left: 4 + 36 * sw, top: 4, width: 32, height: 32, borderRadius: 16, background: C.text}} />
          </div>
          <span style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text}}>reject leftover assumes</span>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- F13 Where trust begins
export const F13: React.FC = () => {
  const S = useS();
  const att = '#[verifier::external_body]';
  const typed = Math.round(att.length * S.lin('6.6s', 22));
  const skip = S.on('10.4s');
  const codeO = 1 - S.lin('s3', 12);
  const travel = S.ease('15.3s', 26);
  const B = lerp(1240, 1640, S.ease('34.8s', 14));
  const bd = S.ease('24.8s', 22);
  return (
    <>
      <H color={C.orange}>Where trust begins</H>
      {codeO > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: codeO}}>
          {S.on('6.6s') ? <div style={{position: 'absolute', left: 100, top: 240, fontFamily: MONO, fontSize: 28, color: C.dim}}>{att.slice(0, typed)}</div> : null}
          <Contract x={100} y={290} w={820} s={26} sig="fn print_two_digit_number(i: i8)" req={[{t: '-99 <= i < 100,', hl: '15.3s'}]} />
          <CodeCard x={100} y={530} w={820} s={26} gut lines={[
            {t: '{', m: skip ? 't' : 'e', c: skip ? M.tr : undefined},
            {t: '    println!("The answer is {}", i);', m: skip ? 't' : 'e', at: '3.9s', c: skip ? M.tr : undefined},
            {t: '}', m: skip ? 't' : 'e', c: skip ? M.tr : undefined},
          ]} title="body" />
          {skip ? <Padlock x={850} y={540} s={44} /> : null}
          <Lbl x={100} y={720} s={26} c={M.tr} at="11.6s">the body is your responsibility</Lbl>
          <CodeCard x={1000} y={290} w={820} s={26} gut lines={[{t: 'fn main() {', m: 'e'}, {t: '    let n = octuple(10);', m: 'e'}, {t: '    assert(n == 80);', m: 'p'}, {t: '    print_two_digit_number(n);', m: 'e'}, {t: '}', m: 'e'}]} />
          <Contract x={1000} y={560} w={820} s={26} sig="fn octuple(x1: i8) -> (x8: i8)" req={[{t: '-16 <= x1 < 16,'}]} ens={[{t: 'x8 == 8 * x1,', hl: '22.3s'}]} />
          {S.on('15.3s') ? <div style={{position: 'absolute', left: lerp(1100, 700, travel), top: lerp(lineTop(290, 26, 4) - 4, 348, travel), padding: '2px 12px', borderRadius: 10, background: C.amber, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.bg}}>n = 80</div> : null}
          {S.on('18.8s') ? (
            <Svg style={{opacity: S.lin('18.8s', 10)}}>
              {(() => { const sx = mkScale(160, 700, -120, 120); return (<>
                <IntLine x={160} y={860} w={700} min={-120} max={120} ticks={[-99, 0, 99]} />
                <rect x={sx(-99)} y={846} width={sx(99) - sx(-99)} height={28} rx={8} fill={rgba(M.sp, 0.3)} stroke={M.sp} strokeWidth={3} />
                <circle cx={sx(80)} cy={860} r={13} fill={C.amber} />
                <text x={sx(80)} y={830} fill={C.amber} fontFamily={MONO} fontWeight={700} fontSize={26} textAnchor="middle">80</text>
              </>); })()}
            </Svg>
          ) : null}
          <Svg><Arrow at="22.3s" x1={1060} y1={700} x2={860} y2={790} color={M.ok} w={3} bend={-30} /></Svg>
          <Lbl x={1000} y={790} s={26} c={M.ok} at="22.3s">octuple's ensures guarantees it</Lbl>
        </div>
      ) : null}
      {/* the map of the program (illustration) */}
      {S.on('s3') ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('s3', 12)}}>
          <div style={{position: 'absolute', left: 100, top: 260, width: 1720, height: 680, borderRadius: 24, border: `2px solid ${C.line}`, overflow: 'hidden'}}>
            <div style={{position: 'absolute', left: 0, top: 0, width: B - 100, height: '100%', background: rgba(M.pf, 0.1 * bd)}} />
            <div style={{position: 'absolute', left: B - 100, top: 0, right: 0, height: '100%', background: rgba(M.tr, 0.14 * bd)}} />
            {[
              ['main', 60, 60, 360, 200], ['octuple · contract', 480, 60, 420, 120], ['octuple · body', 480, 220, 420, 180],
              ['print_two_digit_number · contract', 60, 320, 380, 160], ['more functions', 60, 520, 840, 110], ['…', 960, 440, 160, 190],
            ].map(([t, x, y, w, h]: any) => <div key={t} style={{position: 'absolute', left: x * (B - 100) / 1140, top: y, width: w * (B - 100) / 1140, height: h, boxSizing: 'border-box', borderRadius: 12, border: `2px solid ${M.pf}`, background: rgba(M.pf, 0.12), fontFamily: MONO, fontSize: 24, color: C.text, padding: 12}}>{t}</div>)}
            <div style={{position: 'absolute', left: B - 100 + 20, top: 60, width: Math.max(60, 1820 - B - 40), height: 260, boxSizing: 'border-box', borderRadius: 12, border: `2px solid ${M.tr}`, background: rgba(M.tr, 0.18), fontFamily: MONO, fontSize: 24, color: C.text, padding: 12, overflow: 'hidden', whiteSpace: 'nowrap'}}>{B < 1500 ? 'print body' : ''}</div>
            <div style={{position: 'absolute', left: B - 100 + 20, top: 360, width: Math.max(60, 1820 - B - 40), height: 160, boxSizing: 'border-box', borderRadius: 12, border: `2px dashed ${M.tr}`, fontFamily: MONO, fontSize: 24, color: M.tr, padding: 12, overflow: 'hidden', whiteSpace: 'nowrap'}}>{B < 1500 ? 'any assume' : ''}</div>
            <svg width={1720} height={680} style={{position: 'absolute', left: 0, top: 0}}>
              <path d={`M${B - 100},0 C${B - 60},170 ${B - 140},340 ${B - 100},510 S${B - 80},680 ${B - 100},680`} fill="none" stroke={C.text} strokeWidth={5} strokeDasharray="2000" strokeDashoffset={2000 * (1 - bd)} />
            </svg>
          </div>
          <Lbl x={110} y={960} s={30} c={M.pf} w={700} at="24.8s">checked by Verus</Lbl>
          <Lbl x={Math.min(B - 40, 1500)} y={960} s={30} c={M.tr} w={700} at="24.8s">taken on trust</Lbl>
          <Ill x={1660} y={220} at="s3" />
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- F14 Compile, and the ghosts vanish
export const F14: React.FC = () => {
  const S = useS();
  const sink = S.ease('14.2s', 30) * 0.25 + S.ease('22.5s', 22) * 0.75;
  const goneO = 1 - S.lin('22.5s', 22, 6);
  const flick = S.on('27.8s') && !S.on('27.8s', 16) ? 0.35 * Math.abs(Math.sin((S.f - S.at('27.8s')) / 2.5)) : 0;
  const out = S.on('s3');
  return (
    <>
      <H color={C.blue}>Compile, and the ghosts vanish</H>
      {!out ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 950, overflow: 'hidden'}}>
          <div style={{position: 'absolute', inset: 0, transform: `translateY(${sink * 700}px)`, opacity: goneO}}>
            <CodeCard x={100} y={250} w={820} s={26} gut lines={[
              {t: 'fn octuple(x1: i8) -> (x8: i8)', m: 'e'},
              {t: '    requires', m: 's', out: '18.2s'}, {t: '        -16 <= x1 < 16,', m: 's', out: '18.2s'},
              {t: '    ensures', m: 's', out: '19.6s'}, {t: '        x8 == 8 * x1,', m: 's', out: '19.6s'},
              {t: '{', m: 'e'}, {t: '    let x2 = x1 + x1;', m: 'e'}, {t: '    let x4 = x2 + x2;', m: 'e'}, {t: '    x4 + x4', m: 'e'}, {t: '}', m: 'e'},
            ]} />
            <CodeCard x={1000} y={250} w={820} s={26} gut lines={[{t: 'fn main() {', m: 'e'}, {t: '    let n = octuple(10);', m: 'e'}, {t: '    assert(n == 80);', m: 'p', out: '20.7s'}, {t: '    print_two_digit_number(n);', m: 'e'}, {t: '}', m: 'e'}]} />
            <CodeCard x={1000} y={490} w={820} s={26} gut lines={[
              {t: '#[verifier::external_body]', c: C.dim}, {t: 'fn print_two_digit_number(i: i8)', m: 't'},
              {t: '    requires', m: 's', out: '18.2s'}, {t: '        -99 <= i < 100,', m: 's', out: '18.2s'},
              {t: '{', m: 't'}, {t: '    println!("The answer is {}", i);', m: 't'}, {t: '}', m: 't'},
            ]} />
            <Padlock x={1760} y={500} s={40} />
          </div>
        </div>
      ) : null}
      <Mark at="7.6s" out="14.2s" x={850} y={262} s={44} />
      <Mark at="7.6s" d={6} out="14.2s" x={1750} y={262} s={44} />
      <Lbl x={1440} y={500} s={26} c={C.dim} at="11.0s" out="13.5s">not counted</Lbl>
      <Term at="1.7s" out="13.8s" x={100} y={700} w={820} s={24} rows={[
        {t: 'verus octuple.rs --compile', cmd: true, at: '2.2s'},
        {t: 'verification results:: 2 verified, 0 errors', c: M.ok, at: '7.6s'},
      ]} />
      <In at="5.7s" out="13.8s" x={100} y={860} w={820}><div style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: M.ok}}>verified: {S.on('7.6s', 6) ? 2 : S.on('7.6s') ? 1 : 0}</div></In>
      {/* the compiler intake (illustration) */}
      <In at="s2" out="23.5s" x={100} y={950} w={1720} from="down">
        <div style={{height: 50, borderRadius: 25, background: '#0b0c10', border: `3px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.slate}}>compiler</div>
      </In>
      <Ill x={100} y={900} at="s2" out="23.5s" />
      <Lbl x={1100} y={900} s={26} c={M.sp} at="18.2s" out="22.5s">ghost lines never reach the compiler</Lbl>
      {/* what came out */}
      {out ? (
        <>
          <CodeCard at="s3" x={100} y={250} w={820} s={26} gut lines={[{t: 'fn octuple(x1: i8) -> (x8: i8)', m: 'e'}, {t: '{', m: 'e'}, {t: '    let x2 = x1 + x1;', m: 'e'}, {t: '    let x4 = x2 + x2;', m: 'e'}, {t: '    x4 + x4', m: 'e'}, {t: '}', m: 'e'}]} />
          <CodeCard at="s3" x={1000} y={250} w={820} s={26} gut lines={[{t: 'fn main() {', m: 'e'}, {t: '    let n = octuple(10);', m: 'e'}, {t: '    print_two_digit_number(n);', m: 'e'}, {t: '}', m: 'e'}]} />
          {flick > 0 ? (
            <div style={{position: 'absolute', left: 1000, top: 480, opacity: flick, fontFamily: MONO, fontSize: 26, lineHeight: 1.45}}>
              <div style={{color: M.sp}}>requires -16 &lt;= x1 &lt; 16,</div>
              <div style={{color: M.sp}}>ensures x8 == 8 * x1,</div>
              <div style={{color: M.pf}}>assert(n == 80);</div>
            </div>
          ) : null}
          <Term at="24.7s" d={-8} x={100} y={640} w={820} s={26} rows={[{t: './octuple', cmd: true, at: S.at('24.7s', -8)}, {t: 'The answer is 80', at: '25.4s', c: C.text}]} />
          <Lbl x={1000} y={640} s={30} c={M.ex} w={700} width={820} at="30.4s">What's left, in blue, is the Rust you'd have written anyway.</Lbl>
          <In at="35.0s" x={1000} y={760} w={600}><div style={{display: 'inline-block', borderRadius: 10, border: `2px solid ${M.ok}`, background: rgba(M.ok, 0.12), padding: '8px 18px', fontFamily: FONT, fontSize: 28, fontWeight: 700, color: M.ok}}>no run-time checks added</div></In>
        </>
      ) : null}
    </>
  );
};
