// A search, part three: every answer in order (pause); 1,024 choices bulging, pruned, and twenty left green; twenty lines printed.
import React from 'react';
import {barrelDistortion} from '@remotion/effects/barrel-distortion';
import {C, FONT, MONO, H, Svg, useS, rgba, interpolate, CL, Ring} from '../kit';
import {LeanCard, leanGeom, Info, paintLean} from '../lean';
import {Fx, Illus, Lab, Question, useGapDim} from '../motifs';
import {Chip, Tx, lerp, smooth, cl01, mix} from '../world';
import {EVAL_FROMBIND, OUT_FROMBIND, ADDSTO, PRINTLIST, EVAL_ALL, EVAL_TAKE3, OUT_TWENTY, OUT_TAKE3} from '../code';

// ------------------------------------------------------------------ S0306 Every answer, every time (pause)
export const S0306: React.FC = () => {
  const S = useS();
  const dim = useGapDim(0.16);
  const ins = [1, 2, 3];
  const outs = ins.map(x => [x * 10, x * 10 + 1]);
  const IX = [560, 960, 1360], IY = 560, OY = 690, FY = 850;
  const flat = outs.flat();
  const each = S.on('each') ? 1 : 0;
  const keep = S.on('keeps') ? smooth(S.lin('keeps', 26)) : 0;
  return (<>
    <H color={C.gold}>Every answer, every time</H>
    <LeanCard x={110} y={260} s={26} w={1460} lines={[EVAL_FROMBIND]} at="q" />
    <Illus x={1590} y={274} t="for example" o={S.ease('q', 10)} />
    <div style={{opacity: dim}}>
      <Info x={110} y={370} w={560} lines={[OUT_FROMBIND]} at="a" />
    </div>
    {each ? ins.map((x, i) => { const p = S.sp('each', i * 6); return <Chip key={i} x={IX[i]} y={IY - (1 - p) * 30} t={String(x)} s={40} o={Math.min(1, p * 1.5)} />; }) : null}
    {each ? <Svg>{ins.map((_, i) => [0, 1].map(j => {
      const d = 18 + i * 16 + j * 5;
      if (!S.on('each', d) || keep > 0) return null;
      const p = S.ease('each', 10, d);
      return <line key={`${i}${j}`} x1={IX[i]} y1={IY + 34} x2={IX[i] + (j ? 54 : -54)} y2={OY - 32} stroke={C.blue} strokeWidth={3} opacity={p * 0.8} />;
    }))}</Svg> : null}
    {each ? <Lab x={IX[0] - 330} y={IY - 20} s={26} c={C.blue} mono o={S.ease('each', 12, 12) * (1 - keep)}>{'fun x => …'}</Lab> : null}
    {each ? outs.map((o, i) => o.map((v, j) => {
      const d = 18 + i * 16 + j * 5;
      if (!S.on('each', d)) return null;
      const p = S.sp('each', d);
      const k = i * 2 + j;
      const x0 = IX[i] + (j ? 54 : -54), x1 = 960 + (k - 2.5) * 150;
      return <Chip key={`${i}${j}`} x={lerp(x0, x1, keep)} y={lerp(OY, FY, keep) - (1 - p) * 20} t={String(v)} s={34} o={Math.min(1, p * 1.5)} />;
    })) : null}
    {keep > 0 ? <Lab x={960 - 450} y={FY + 50} w={900} center s={26} c={C.dim} wt={600} o={keep}>all of 1's first, then 2's, then 3's</Lab> : null}
    <Question at="q" x={110} y={760} w={1100}>Which answers come out, and in what order?</Question>
    <Ring x={1720} y={560} r={66} />
  </>);
};

// ------------------------------------------------------------------ S0307 Adding up to fifteen
const AC = {x: 70, y: 236, s: 24};
const NUMS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const CELL = 15, GAPC = 3, FX = 1110, FY = 376, FS = 32 * (CELL + GAPC);
const sumOf = (i: number) => NUMS.reduce((a, n, k) => a + ((i >> k) & 1 ? n : 0), 0);
export const S0307: React.FC = () => {
  const S = useS();
  const L = ADDSTO.split('\n');
  const w = Math.max(...L.map(l => l.length)) * AC.s * 0.6 + 52;
  const field = S.ease('here', 18, 6);
  const dark = S.on('big') ? S.ease('big', 30) : 0;
  const bulge = S.on('two') ? interpolate(S.f, [S.at('two'), S.at('two', 24), S.at('with', 4), S.at('with', 34)], [0, 1, 1, 0], {...CL, easing: (t: number) => t * t * (3 - 2 * t)}) : 0;
  const green = S.on('front') ? S.lin('front', 30) : 0;
  const cells: React.ReactNode[] = [];
  let ng = 0;
  for (let i = 0; i < 1024; i++) {
    const col = i & 31, row = i >> 5;
    const sum = sumOf(i);
    const over = sum > 15, hit = sum === 15;
    // dark: regions where a number larger than what's left would be needed; the darkening sweeps left to right
    const dk = over ? cl01(dark * 1.6 - col / 32 * 0.6) : 0;
    let g = 0;
    if (hit) { g = cl01(green * 24 - ng); ng++; }
    const base = mix('#3b4352', '#14161b', dk);
    cells.push(<rect key={i} x={col * (CELL + GAPC)} y={row * (CELL + GAPC)} width={CELL} height={CELL} rx={3} fill={g > 0 ? mix(base, C.green, g) : base} />);
  }
  return (<>
    <H color={C.gold}>Adding up to fifteen</H>
    <LeanCard x={AC.x} y={AC.y} s={AC.s} w={w} lines={L} at="here" hl={[{at: 'empty', a: 2, b: 6, c: C.gold}, {at: 'big', a: 8, b: 9, c: C.gold}, {at: 'two', a: 10, b: 13, c: C.gold}, {at: 'without', a: 11, b: 11, c: C.gold}, {at: 'with', a: 12, b: 13, c: C.gold}]} />
    {/* the numbers, each in or out */}
    {field > 0 ? NUMS.map((n, k) => {
      const x = 1000 + k * 82, lit = k === 0 && S.on('first') && !S.on('two') ? S.ease('first', 10) : 0;
      return (
        <div key={n} style={{position: 'absolute', left: x, top: 250, width: 76, height: 92, opacity: field, borderRadius: 10, overflow: 'hidden', border: `2px solid ${lit ? C.gold : rgba(C.gold, 0.6)}`, boxShadow: lit ? `0 0 18px ${rgba(C.gold, 0.7)}` : '0 6px 14px rgba(0,0,0,0.4)'}}>
          <div style={{height: 52, background: rgba(C.gold, 0.18), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 30, color: C.gold}}>{n}</div>
          <div style={{height: 40, display: 'flex', fontFamily: FONT, fontSize: 20, fontWeight: 700}}>
            <div style={{flex: 1, background: rgba(C.green, 0.25), color: C.green, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>in</div>
            <div style={{flex: 1, background: rgba(C.slate, 0.18), color: C.slate, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>out</div>
          </div>
        </div>
      );
    }) : null}
    {field > 0 ? <Fx x={FX - 40} y={FY - 40} w={FS + 80} h={FS + 80} effects={bulge > 0 ? [barrelDistortion({amount: 0.42 * bulge})] : []}>
      <svg width={FS + 80} height={FS + 80} style={{position: 'absolute', left: 0, top: 0, opacity: field}}><g transform="translate(40,40)">{cells}</g></svg>
    </Fx> : null}
    {field > 0 ? <Lab x={FX + FS + 30} y={FY} w={150} s={24} c={C.dim} wt={600} o={field}>1,024 ways to choose</Lab> : null}
    {dark > 0 ? <Lab x={FX + FS + 30} y={FY + 120} w={150} s={24} c={C.slate} wt={600} o={dark}>too big: dark</Lab> : null}
    {bulge > 0 ? <Lab x={FX + FS + 30} y={FY + 230} w={150} s={24} c={C.gold} wt={600} o={bulge}>each number doubles the choices</Lab> : null}
    {green > 0 ? <Lab x={FX + FS + 30} y={FY + 400} w={150} s={26} c={C.green} wt={700} o={cl01(green * 2)}>20 add up to 15</Lab> : null}
    <Illus x={FX} y={FY + FS + 4} t="illustration" o={field} />
    {S.on('empty') && !S.on('first') ? <Lab x={AC.x} y={750} s={26} c={C.gold} wt={700} o={S.ease('empty', 10)} w={600}>goal 0: one answer, []</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0308 Twenty ways
export const S0308: React.FC = () => {
  const S = useS();
  const T = OUT_TWENTY.split('\n');
  const t0 = S.at('ask', 14), t1 = S.at('last', 10);
  const n = S.f < t0 ? 0 : Math.min(20, 1 + Math.floor((S.f - t0) / Math.max(1, (t1 - t0) / 19)));
  const OY = 600, LH = 36, CX = [150, 520];
  const tk = S.on('take') ? S.f - S.at('take') : -1;
  const n3 = tk < 0 ? 0 : Math.min(3, 1 + Math.floor(tk / 8));
  return (<>
    <H color={C.gold}>Twenty ways</H>
    <LeanCard x={100} y={240} s={24} w={700} lines={PRINTLIST.split('\n')} at="helper" />
    <LeanCard x={100} y={466} s={22} w={1100} lines={[EVAL_ALL]} at="ask" />
    {/* the twenty lines, down the left column then the right */}
    {S.on('ask') ? <div style={{position: 'absolute', left: 100, top: OY - 34, width: 800, height: 10 * LH + 70, borderRadius: 14, border: `2px solid ${rgba(C.teal, 0.8)}`, background: rgba(C.teal, 0.07), opacity: S.ease('ask', 10)}}>
      <div style={{position: 'absolute', left: 22, top: 6, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.teal}}>Lean says</div>
    </div> : null}
    {T.map((t, i) => i < n ? <div key={i} style={{position: 'absolute', left: CX[i < 10 ? 0 : 1], top: OY + (i % 10) * LH, fontFamily: MONO, fontSize: 26, lineHeight: `${LH}px`, color: C.text, whiteSpace: 'pre'}}>{paintLean(t, i)}</div> : null)}
    {n > 0 ? <div style={{position: 'absolute', left: 950, top: 600, width: 200, textAlign: 'center'}}>
      <div style={{fontFamily: MONO, fontSize: 110, fontWeight: 700, color: C.gold, lineHeight: 1}}>{n}</div>
      <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim, marginTop: 8}}>answers</div>
    </div> : null}
    {/* take 3: printing again from the start, stopping after three */}
    {S.on('lazy') ? <div style={{position: 'absolute', left: 1240, top: 600, width: 590, opacity: S.ease('lazy', 12)}}>
      <Lab x={0} y={-50} s={24} c={C.dim} wt={600}>computed only on demand</Lab>
      {T.slice(0, 10).map((t, i) => i < n3
        ? <div key={i} style={{position: 'absolute', left: 0, top: i * LH, fontFamily: MONO, fontSize: 26, lineHeight: `${LH}px`, color: C.text, whiteSpace: 'pre'}}>{paintLean(t, 'k' + i)}</div>
        : <div key={i} style={{position: 'absolute', left: 0, top: i * LH + 6, width: 60 + t.length * 13, height: LH - 12, borderRadius: 6, border: `2px dashed ${rgba(C.slate, 0.35)}`}} />)}
      <Illus x={0} y={10 * LH + 10} t="illustration" />
    </div> : null}
    <LeanCard x={840} y={240} s={22} w={800} lines={[EVAL_TAKE3]} at="take" />
    <Illus x={1660} y={250} t="for example" o={S.ease('take', 10)} />
    <Info x={840} y={318} w={480} lines={[OUT_TAKE3]} at="take" d={26} s={24} />
  </>);
};
