// Scenes for section 1: The idea, on the smallest example
import React from 'react';
import {pixelDissolve} from '@remotion/effects/pixel-dissolve';
import {C, FONT, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Fx, Illus} from '../fx';
import {Code, geo, Mark, Lab, Cap, Y22, FTITLE, txt, clamp01, lerp, MONOF, paintFstar, PathDraw, Check, Strike} from '../motifs';

const RUST = [
  'fn ref_incr(x: &mut i32) {',
  '    *x = *x + 1;',
  '}',
  '',
  'fn test_incr() {',
  '    let mut y = 0i32;',
  '    ref_incr(&mut y);',
  '    assert!(y == 1);',
  '}',
];
const FW1 = 'let ref_incr_fwd (x : i32): result i32 =';
const FW2a = '  match i32_add x 1 with ', FW2b = '| Fail -> Fail', FW2c = ' | Return x0 -> Return x0';

// ---------------------------------------------------------------- S1-1 · References become values
export const F04: React.FC = () => {
  const S = useS();
  const RX = 100, RY = 250, rs = 28;
  const g = geo(RX, RY, rs);
  const FX = 740, FY = 250, fs = 26;
  const g2 = geo(FX, FY, fs);
  const testLit = S.on('8.24s') && !S.on('s1');
  const part = S.on('32.00s') ? S.ease('32.00s', 16) : 0;
  // the lifted parameter: x: &mut i32 → x: i32, then over F*'s (x : i32)
  const ts = 40, cw = ts * 0.6;
  const lift = S.ease('s2', 16);
  const d0 = S.at('22.96s'), d1 = S.at('24.40s');
  const dis = clamp01((S.f - d0) / (d1 - d0));
  const close = S.ease('24.40s', 12);
  const slide = S.ease('24.80s', 36);
  const homeX = g.col(12), homeY = g.line(1);
  const midX = 330, midY = 760;
  const endX = g2.col(17) + 10, endY = 470;
  const tx = lerp(lerp(homeX, midX, lift), endX, slide), ty = lerp(lerp(homeY, midY, lift), endY, slide);
  const tsz = lerp(rs, ts, lift);
  const line2 = (
    <span>{paintFstar(FW2a)}
      <span style={{position: 'relative', top: part * 10}}>{paintFstar(FW2b)}</span>
      <span style={{position: 'relative', top: -part * 10}}>{paintFstar(FW2c)}</span>
    </span>
  );
  const failX = g2.col(FW2a.length + 2);
  return (
    <>
      <H at="0.4s" color={C.orange}>References become values</H>
      <In at="2.16s" x={0} y={0} from="fade">
        <Code x={RX} y={RY} w={560} s={rs} lang="rust" title="Rust" lines={RUST.map((t, i) => ({t, o: testLit && i < 4 ? 0.4 : 1}))} />
      </In>
      {S.on('3.52s') ? <Mark g={g} line={1} a={15} b={23} c={C.orange} kind="under" o={S.lin('3.52s', 10)} /> : null}
      {S.on('10.80s') ? <Mark g={g} line={7} a={13} b={19} c={C.orange} kind="ring" o={S.lin('10.80s', 10) * (1 - S.lin('s1', 10))} /> : null}
      {S.on('14.08s') ? <Mark g={g} line={8} a={4} b={20} c={C.gold} kind="hl" o={S.lin('14.08s', 10) * (1 - S.lin('s1', 10))} /> : null}
      {/* the F* card */}
      <In at="15.60s" x={0} y={0} from="fade">
        <Code x={FX} y={FY} w={1080} s={fs} lang="fstar" title={FTITLE} chip={<Y22 />} lines={[FW1, {t: FW2a + FW2b + FW2c, node: line2}]} />
      </In>
      {S.on('18.68s') ? <Mark g={g2} line={1} a={17} b={26} c={C.slate} kind="fill" o={S.lin('18.68s', 10)} /> : null}
      {S.on('20.56s') ? <Mark g={g2} line={2} a={8} b={19} c={C.gold} kind="fill" o={S.lin('20.56s', 10) * (1 - S.lin('s2', 10))} /> : null}
      {S.on('32.00s') ? <Mark g={g2} line={2} a={2} b={24} c={C.gold} kind="under" o={S.lin('32.00s', 10)} /> : null}
      {/* the lifted parameter */}
      {S.on('s2') ? (
        <div style={{position: 'absolute', left: tx, top: ty, height: tsz * 1.45, display: 'flex', alignItems: 'center', fontFamily: MONOF, fontSize: tsz, fontWeight: 700, whiteSpace: 'pre', color: C.text, filter: `drop-shadow(0 10px 20px rgba(0,0,0,0.5))`}}>
          <span style={{color: C.text}}>x: </span>
          {!S.on('24.40s') ? (
            <span style={{position: 'relative', display: 'inline-block', width: 5 * tsz * 0.6, height: tsz * 1.45}}>
              <Fx w={5 * tsz * 0.6 + 2} h={tsz * 1.45} effects={S.f >= d0 ? [pixelDissolve({progress: dis, columns: 14, rows: 6, seed: 7, feather: 0.15})] : []}>
                <div style={{position: 'absolute', left: 0, top: 0, lineHeight: `${tsz * 1.45}px`, fontFamily: MONOF, fontSize: tsz, fontWeight: 700, color: C.orange, whiteSpace: 'pre'}}>&amp;mut </div>
              </Fx>
            </span>
          ) : <span style={{display: 'inline-block', width: 5 * tsz * 0.6 * (1 - close)}} />}
          <span style={{color: S.on('24.40s') ? C.slate : C.text}}>i32</span>
        </div>
      ) : null}
      {S.on('s2') ? <div style={{position: 'absolute', left: tx - 18, top: ty - 6, width: (S.on('24.40s') ? 6 + 5 * (1 - close) : 11) * cw * (tsz / ts) + 36, height: tsz * 1.45 + 12, borderRadius: 14, border: `2px solid ${rgba(C.slate, 0.6)}`, background: rgba(C.panel2, 0.4), zIndex: -1}} /> : null}
      <Cap at="28.24s" x={endX - 20} y={endY + 76} c={C.text} s={30}>unique, so the value is enough</Cap>
      {/* s3: the checked addition */}
      {S.on('34.72s') ? <>
        <Mark g={g2} line={2} a={FW2a.length + 2} b={FW2a.length + 6} c={C.red} kind="ring" o={S.lin('34.72s', 10)} />
        <In at="34.72s" x={failX - 30} y={g2.line(2) + g2.lh + 22} from="down">
          <span style={{...txt(26, 800, C.red), background: rgba(C.red, 0.14), border: `2px solid ${rgba(C.red, 0.7)}`, borderRadius: 999, padding: '3px 14px'}}>overflow</span>
        </In>
      </> : null}
      <In at="39.24s" x={failX + 150} y={g2.line(2) + g2.lh + 22} from="fade">
        <span style={{...txt(26, 700, C.dim), border: `2px solid ${rgba(C.dim, 0.5)}`, borderRadius: 999, padding: '3px 14px'}}>a second property</span>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S1-2 · The test, translated, and run
const RT = ['fn test_incr() {', '    let mut y = 0i32;', '    ref_incr(&mut y);', '    assert!(y == 1);', '}'];
const FT = [
  'let test_incr : result unit =',
  '  match ref_incr_fwd 0 with',
  '  | Fail -> Fail',
  '  | Return y -> if not (y = 1) then Fail else Return ()',
];
const STEPS = ['test_incr', '⇒ match Return 1 with …', '⇒ if not (1 = 1) then Fail else Return ()', '⇒ Return ()'];
export const F05: React.FC = () => {
  const S = useS();
  const RX = 100, RY = 250, rs = 28;
  const g = geo(RX, RY, rs);
  const FX = 820, FY = 250, fs = 26;
  const g2 = geo(FX, FY, fs);
  const rEnd = (i: number) => g.col(RT[i - 1].length) + 10;
  const thread = (a: number, b: number, p: number, c: string) => {
    const x1 = rEnd(a), y1 = g.line(a) + g.lh / 2, x2 = FX - 6, y2 = g2.line(b) + g2.lh / 2;
    return <PathDraw d={`M${x1},${y1} C${x1 + 90},${y1} ${x2 - 90},${y2} ${x2},${y2}`} p={p} c={C.slate} w={3} />;
  };
  const fray = S.on('8.96s') ? S.lin('8.96s', S.at('11.12s') - S.at('8.96s')) : 0;
  const evalK = '22.08s';
  const stepOn = (i: number) => S.on(evalK, i * 18);
  return (
    <>
      <H at="0.3s" color={C.violet}>The test, translated, and run</H>
      <In at="0.64s" x={0} y={0} from="fade">
        <Code x={RX} y={RY} w={560} s={rs} lang="rust" title="Rust" lines={RT} o={0.55} />
        <Code x={FX} y={FY} w={1000} s={fs} lang="fstar" title={FTITLE} chip={<Y22 />} lines={FT} />
      </In>
      {S.on('4.56s') ? <Mark g={g2} line={2} a={21} b={22} c={C.amber} kind="ring" o={S.lin('4.56s', 10)} /> : null}
      {S.on('7.84s') ? <Mark g={g2} line={4} a={11} b={12} c={C.amber} kind="ring" o={S.lin('7.84s', 10)} /> : null}
      <Svg>
        {S.on('7.84s') ? <PathDraw d={`M${g2.col(21.5)},${g2.line(2) + g2.lh - 2} C${g2.col(21.5) + 160},${g2.line(3) + 30} ${g2.col(11.5) + 160},${g2.line(4) - 30} ${g2.col(12) + 10},${g2.line(4) + 10}`} p={S.ease('7.84s', 14)} c={C.amber} w={3} /> : null}
        {S.on('s1') ? thread(3, 2, S.ease('s1', 16), C.slate) : null}
        {S.on('s1') ? thread(4, 4, S.ease('s1', 16, 6), C.slate) : null}
        {/* the borrow's thread: from &mut y, it finds nothing and frays */}
        {S.on('8.96s') ? (() => {
          const x1 = g.col(13) + 20, y1 = g.line(3) + g.lh, grow = S.ease('8.96s', 16);
          return <g opacity={1 - clamp01((fray - 0.55) / 0.45)}>
            {[0, 1, 2, 3].map(k => <PathDraw key={k} d={`M${x1},${y1} C${x1 + 60},${y1 + 60} ${x1 + 180},${y1 + 40} ${x1 + 240 + k * 12},${y1 + 70 + (k - 1.5) * 26 * fray}`} p={grow} c={C.orange} w={2.5} dash={fray > 0.3 && k > 0 ? '6 8' : undefined} />)}
          </g>;
        })() : null}
      </Svg>
      <Cap at="14.80s" x={100} y={560} s={30} w={640}>the reference was an implementation detail</Cap>
      {/* s2: run it */}
      <In at="18.56s" x={FX} y={FY + 230} from="up">
        <div style={{fontFamily: MONOF, fontSize: 26, whiteSpace: 'pre', padding: '10px 22px', borderRadius: 12, background: '#0d1328', border: `2px solid ${rgba(C.violet, 0.45)}`}}>{paintFstar('let _ = assert (test_incr = Return ())')}</div>
      </In>
      {S.on(evalK) ? (
        <div style={{position: 'absolute', left: FX, top: FY + 330, width: 1000, opacity: S.lin(evalK, 10)}}>
          <div style={{position: 'relative', height: 34}}><Illus x={0} y={0} t="evaluation, sketch" /></div>
          {STEPS.map((t, i) => stepOn(i) ? (
            <div key={i} style={{fontFamily: MONOF, fontSize: 30, whiteSpace: 'pre', marginTop: 10, opacity: S.lin(evalK, 8, i * 18) * (stepOn(i + 1) ? 0.5 : 1)}}>{paintFstar(t)}</div>
          ) : null)}
        </div>
      ) : null}
      <In at="23.60s" x={FX + 700} y={FY + 330} from="fade">
        <span style={{position: 'relative', ...txt(26, 700, C.dim), border: `2px solid ${rgba(C.dim, 0.5)}`, borderRadius: 999, padding: '4px 16px'}}>SMT solver<Strike p={S.lin('23.60s', 12, 8)} /></span>
      </In>
      {S.on('26.32s') ? <Check x={FX} y={FY + 650} s={50} p={S.lin('26.32s', 12)} /> : null}
      <In at="26.32s" x={FX + 70} y={FY + 648} from="fade"><div style={{...txt(38, 800, C.green)}}>an executable translation</div></In>
      <In at="28.76s" x={FX + 70} y={FY + 704} from="fade"><div style={{...txt(30, 600, C.dim)}}>not a logical encoding</div></In>
    </>
  );
};
