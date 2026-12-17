// Scenes for section 3: Text to number (S3-1 … S3-5)
import React from 'react';
import {burlap} from '@remotion/effects/burlap';
import {pixelDissolve} from '@remotion/effects/pixel-dissolve';
import {barrelDistortion} from '@remotion/effects/barrel-distortion';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow, Ring, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, rustGeom, termGeom} from '../rustkit';
import {R, monoStack} from '../palette';
import {Fx, Illus} from '../fx';
import {Lab, Cap, Rs, Val, Tick, RingBox, Strike, Strip, Cell, CW, CG, ROSE, Meter, NEEDLE, SheetShape, NameTag, txt, lerp, clamp01, mix, WOOD} from '../motifs';

const CONV = 'let guess: u32 = guess.trim().parse().expect("Please type a number!");';
const win = (S: ReturnType<typeof useS>, a: string, b: string) => {
  const f0 = S.at(a), f1 = S.at(b);
  return {on: S.f >= f0 && S.f <= f1, p: clamp01((S.f - f0) / (f1 - f0))};
};

// ---------------------------------------------------------------- S3-1 One new line
export const F11: React.FC = () => {
  const S = useS();
  const X = 100, Y = 250, s = 30;
  const g = rustGeom(X, Y, s);
  const code = `let mut guess = String::new();\n// … read_line …\n${CONV}`;
  const steps: [string, number][] = [['3.44s', 9], ['4.60s', 16], ['7.68s', 29], ['8.48s', 37], ['9.28s', 70]];
  let shown = 0;
  for (const [k, n] of steps) if (S.on(k)) { const prev = shown; shown = lerp(prev, n, S.lin(k, 6)); }
  const BX = 1000, BY = 820;
  const oldX = 1050, newX0 = 1070, newX1 = 1440, tagY = 720;
  const step = S.ease('15.68s', 20, 8);
  const sheetDrop = S.ease('20.48s', 16);
  const bw = win(S, '20.48s', '23.12s');
  const SW = 350, SH = 150, SX = oldX - 22, SY = tagY - 50;
  return (
    <>
      <H at="1.44s" color={C.violet}>One new line</H>
      <RustCard x={X} y={Y} s={s} at="1.44s" code={code}>
        {shown < 70 ? <div style={{position: 'absolute', left: 32 + shown * g.cw, top: g.lineTop(2) - Y, right: 6, height: g.lh, background: R.code}} /> : null}
      </RustCard>
      <RingBox x={g.colX(8) - 4} y={g.lineTop(0) + 2} w={5 * g.cw + 8} h={g.lh - 4} at="12.72s" color={C.violet} />
      <RingBox x={g.colX(4) - 4} y={g.lineTop(2) + 2} w={5 * g.cw + 8} h={g.lh - 4} at="12.72s" color={C.violet} />
      {/* the bench and the two name tags */}
      {S.on('15.68s') ? <>
        <Svg><rect x={BX} y={BY} width={820} height={26} rx={6} fill={rgba(WOOD, 0.5)} stroke={rgba(WOOD, 0.9)} strokeWidth={2} opacity={S.ease('15.68s', 10)} /></Svg>
        <div style={{position: 'absolute', left: oldX, top: tagY, opacity: S.ease('15.68s', 10)}}><NameTag name="guess" ty="String" c={C.teal} /></div>
      </> : null}
      {/* the dust sheet over the old tag: burlap while it settles, then a flat sheet */}
      {S.on('20.48s') ? (
        bw.on ? (
          <Fx x={SX} y={SY} w={SW} h={SH + 40} effects={[burlap({amount: 0.75, size: 5, roughness: 0.7, seed: 2, color: '#2b2418'})]}>
            <SheetShape w={SW} h={SH} drop={sheetDrop} />
          </Fx>
        ) : <div style={{position: 'absolute', left: SX, top: SY, width: SW, height: SH + 40}}><SheetShape w={SW} h={SH} drop={1} flat /></div>
      ) : null}
      {S.on('20.48s') ? <div style={{position: 'absolute', left: oldX - 4, top: tagY - 4, width: 314, height: 78, borderRadius: 16, border: `2px dashed ${rgba(C.teal, 0.55)}`, opacity: S.ease('20.48s', 10, 14)}} /> : null}
      {S.on('15.68s') ? <div style={{position: 'absolute', left: lerp(newX0, newX1, step), top: tagY + 20 * step, opacity: S.ease('15.68s', 10, 4)}}><NameTag name="guess" ty="u32" c={C.gold} /></div> : null}
      {S.on('20.48s') ? <Illus x={SX} y={BY + 40} t="illustration" /> : null}
      <In at="20.48s" d={4} x={100} y={470} w={860} from="up">
        <div style={{borderRadius: 18, border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.1), padding: '20px 28px', ...txt(34, 600, C.text), whiteSpace: 'normal'}}>
          <span style={{color: C.violet, fontWeight: 800}}>shadowing:</span> a new variable, same name; the old one is hidden from here on
        </div>
      </In>
      <Svg><Arrow x1={SX + SW / 2} y1={SY - 8} x2={newX1 + 150} y2={tagY - 10} at="24.32s" color={C.gold} w={4} bend={-50} /></Svg>
      <Cap at="24.32s" d={6} x={1250} y={580} s={32} c={C.gold}><span style={{fontFamily: MONO, fontStyle: 'normal'}}>String ⇒ u32</span></Cap>
      <In at="28.40s" x={100} y={720} from="fade"><div style={{position: 'relative', ...txt(38, 500, C.dim, true)}}>guess_str, guess_num</div></In>
      <Strike x={96} y={746} w={490} at="30.88s" color={C.red} />
      <Cap at="30.88s" x={100} y={790} s={32} c={C.text}>no need for two names</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S3-2 trim
export const F12: React.FC = () => {
  const S = useS();
  const SX = 100, SY = 430, TW = 170;
  const cx = (i: number) => SX + TW + i * (CW + CG);
  const typed = S.on('11.92s');
  const dis = win(S, '16.16s', '17.28s');
  const gone = S.on('17.28s');
  const slide = S.ease('16.88s', 14);
  const glow = S.ease('7.52s', 12) * (1 - S.lin('11.92s', 6));
  const br = S.ease('8.88s', 10) * (1 - S.lin('11.92s', 6));
  const before: Cell[] = [{t: '', k: 'x', glow}, {t: '', k: 'x'}, {t: '', k: 'x'}, ...(S.on('5.12s') ? [{t: '\\n', k: 'n' as const, o: S.ease('5.12s', 8), glow}] : [])];
  const ws = (i: number, k: string) => S.on(k) ? S.ease(k, 8) : 0;
  const digits: Cell[] = [{t: '', k: 'x', o: 0}, {t: '', k: 'x', o: 0}, {t: '7', k: 'd', o: ws(2, '13.56s'), dx: -2 * (CW + CG) * slide}, {t: '6', k: 'd', o: ws(3, '14.20s'), dx: -2 * (CW + CG) * slide}];
  const white: Cell[] = [{t: '', k: 's', o: ws(0, '12.24s')}, {t: '', k: 's', o: ws(1, '12.24s') * (S.on('12.24s', 4) ? 1 : 0)}, {t: '', k: 'x', o: 0}, {t: '', k: 'x', o: 0}, {t: '\\n', k: 'n', o: ws(4, '14.88s')}];
  const fold = S.ease('23.16s', 10);
  const Y2 = 740;
  return (
    <>
      <H at="0.0s" color={C.blue}>trim</H>
      <RustCard x={100} y={236} s={28} at="0.0s" code={CONV} hl={[{line: 0, at: '0.64s', from: 22, to: 29, color: C.blue}]} />
      {S.on('3.20s') && !typed ? <div style={{opacity: S.ease('3.20s', 10) * (1 - S.lin('11.92s', 6))}}>
        <Strip x={SX} y={SY} cells={before} />
        {br > 0 ? <Svg>
          <path d={`M${cx(0) - 12},${SY - 6} h-12 v${CW + 12} h12`} fill="none" stroke={C.green} strokeWidth={4} opacity={br} />
          <path d={`M${cx(3) + CW + 12},${SY - 6} h12 v${CW + 12} h-12`} fill="none" stroke={C.green} strokeWidth={4} opacity={br} />
        </Svg> : null}
      </div> : null}
      <Cap at="7.52s" out="11.92s" x={SX} y={SY + CW + 24} s={32} c={C.green}>whitespace off both ends</Cap>
      {typed ? <>
        <Strip x={SX} y={SY} cells={digits} />
        {!gone ? (
          dis.on ? <Fx x={SX} y={SY - 10} w={TW + 5 * (CW + CG)} h={CW + 20} effects={[pixelDissolve({progress: dis.p, columns: 48, rows: 10, seed: 7, feather: 0.15})]}>
            <Strip x={0} y={10} cells={white} tag={false} />
          </Fx> : <Strip x={SX} y={SY} cells={white} tag={false} />
        ) : null}
      </> : null}
      <Cap at="14.88s" x={SX} y={SY + CW + 24} s={32} c={C.dim}>typed: two spaces, 76, Enter</Cap>
      {S.on('16.88s') ? <Cap at="16.88s" d={10} x={cx(2) + 40} y={SY + 14} s={40} c={C.gold}><span style={{fontFamily: MONO, fontStyle: 'normal'}}>"76"</span></Cap> : null}
      {/* Windows */}
      <Cap at="18.40s" x={SX} y={Y2 - 60} s={32} c={C.text}>on Windows, Enter adds <span style={{fontFamily: MONO, fontStyle: 'normal', color: ROSE}}>\r\n</span></Cap>
      {S.on('18.40s') ? <Strip x={SX} y={Y2} o={S.ease('18.40s', 10)} cells={[
        {t: '7', k: 'd'}, {t: '6', k: 'd'},
        {t: '\\r', k: 'r', o: S.ease('19.92s', 8), sx: 1 - fold}, {t: '\\n', k: 'n', o: S.ease('19.92s', 8, 4), sx: 1 - fold},
      ]} /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S3-3 parse, guided by a type
export const F13: React.FC = () => {
  const S = useS();
  const g = rustGeom(100, 236, 28);
  const BX = 640, BY = 404, BW = 240, BH = 112;
  const u = S.ease('9.76s', 10);
  // the travelling tag
  const TX = 1000, TY = 430, FS = 42, cw = FS * 0.6, TPX = TX + 40;
  const gx = TPX + 2.5 * cw - 44, sx = TPX + 17.5 * cw - 44;
  const slide = S.ease('26.08s', 40);
  const clip = S.ease('28.56s', 8);
  const both = S.ease('32.72s', 10);
  const tagC = mix(C.gold, C.green, both);
  const Tag = ({x, y, o = 1}: {x: number; y: number; o?: number}) => (
    <div style={{position: 'absolute', left: x, top: y, width: 88, textAlign: 'center', padding: '3px 0', borderRadius: 10, background: rgba(tagC, 0.16), border: `2.5px solid ${tagC}`, opacity: o, ...txt(28, 700, tagC, true)}}>u32</div>
  );
  return (
    <>
      <H at="0.0s" color={C.blue}>parse, guided by a type</H>
      <RustCard x={100} y={236} s={28} at="0.0s" code={CONV} hl={[{line: 0, at: '9.76s', from: 9, to: 14, color: C.gold}]}>
        <div style={{position: 'absolute', left: g.colX(29) - 100, top: g.lineTop(0) - 236 + g.lh - 5, width: 8 * g.cw * S.ease('0.24s', 10), height: 4, borderRadius: 2, background: C.blue}} />
      </RustCard>
      <RingBox x={g.colX(9) - 4} y={g.lineTop(0)} w={5 * g.cw + 8} h={g.lh} at="9.76s" color={C.gold} />
      <In at="36.40s" x={g.colX(29) - 10} y={g.lineTop(0) + g.lh + 30} from="down"><Val t="Result" color={C.teal} s={28} /></In>
      {S.on('36.40s') ? <div style={{position: 'absolute', left: g.colX(33), top: g.lineTop(0) + g.lh + 8, width: 3, height: 24, background: C.teal}} /> : null}
      {/* text to which number? */}
      {S.on('1.44s') ? <Strip x={100} y={418} o={S.ease('1.44s', 10)} cells={[{t: '7', k: 'd'}, {t: '6', k: 'd'}]} /> : null}
      <Svg><Arrow x1={466} y1={460} x2={BX - 14} y2={460} at="1.44s" d={6} color={C.dim} w={4} dash /></Svg>
      <In at="1.44s" d={8} x={BX} y={BY} w={BW} h={BH} from="pop">
        <div style={{boxSizing: 'border-box', width: '100%', height: '100%', borderRadius: 16, border: `3px ${u > 0 ? 'solid' : 'dashed'} ${mix(C.dim, C.gold, u)}`, background: rgba(C.gold, 0.1 * u), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          {S.on('6.08s') && !S.on('9.76s') ? <span style={{...txt(64, 800, C.dim, true), opacity: S.ease('6.08s', 8)}}>?</span> : null}
          {S.on('9.76s') ? <span style={{...txt(56, 800, C.gold, true), opacity: u}}>u32</span> : null}
        </div>
      </In>
      <Cap at="6.08s" out="11.92s" x={BX} y={BY + BH + 14} s={28} c={C.dim}>which number type?</Cap>
      <In at="11.92s" x={100} y={560} w={780} h={160} from="up">
        <div style={{boxSizing: 'border-box', width: '100%', height: '100%', borderRadius: 18, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.1), padding: '18px 28px', display: 'flex', alignItems: 'center', gap: 34}}>
          <div style={{...txt(70, 800, C.gold, true)}}>u32</div>
          <div>
            <div style={{...txt(34, 700, C.text)}}>unsigned, 32 bits</div>
            <div style={{...txt(32, 600, C.gold, true), marginTop: 6}}>0 to 4,294,967,295</div>
          </div>
        </div>
      </In>
      {S.on('17.64s') ? <div style={{position: 'absolute', left: 100, top: 754, display: 'flex', gap: 18, alignItems: 'center'}}>
        <span style={{...txt(30, 600, C.dim), opacity: S.ease('17.64s', 10)}}>others:</span>
        {[{t: 'i32', k: '18.40s', o: 1}, {t: 'u64', k: '19.68s', o: 1}, {t: 'i64', k: '19.68s', o: 0.45}, {t: 'u8', k: '19.68s', o: 0.45}].map((p, i) => (
          <span key={i} style={{opacity: S.ease(p.k, 10, i > 1 ? 6 : 0) * p.o}}><Val t={p.t} color={C.slate} s={32} /></span>
        ))}
      </div> : null}
      {/* the annotation travels across the comparison */}
      <In at="22.32s" x={TX} y={TY} w={820} h={120} from="right">
        <div style={{boxSizing: 'border-box', width: '100%', height: '100%', borderRadius: 18, border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.08), display: 'flex', alignItems: 'center', paddingLeft: 40, ...txt(FS, 600, C.text, true)}}>
          <Rs t="guess.cmp(&secret_number)" />
        </div>
      </In>
      {S.on('23.60s') ? <Tag x={gx} y={lerp(TY - 90, TY - 56, S.ease('23.60s', 10))} o={S.ease('23.60s', 8)} /> : null}
      {S.on('26.08s') ? <Tag x={lerp(gx, sx, slide)} y={TY - 56 - 34 * Math.sin(Math.PI * slide) * (1 - clip) + 0} /> : null}
      <Cap at="28.56s" x={TX} y={TY + 140} s={32} c={C.gold}>secret_number is a u32 too</Cap>
      <Cap at="32.72s" x={TX} y={TY + 190} s={32} c={C.green}>both sides match</Cap>
      {/* Ok or Err */}
      {S.on('40.80s') ? <>
        <In at="40.80s" x={TX} y={720} from="left"><Val t="Ok(76)" color={C.green} s={36} /></In>
        <Svg><Arrow x1={TX + 200} y1={752} x2={TX + 300} y2={752} at="40.80s" d={6} color={C.green} w={4} /></Svg>
        <In at="40.80s" d={10} x={TX + 320} y={720} from="left"><Val t="76" color={C.gold} s={36} /></In>
      </> : null}
      {S.on('43.28s') ? <>
        <In at="43.28s" x={TX} y={820} from="left"><Val t="Err(…)" color={C.red} s={36} /></In>
        <Svg><Arrow x1={TX + 200} y1={852} x2={TX + 300} y2={852} at="43.28s" d={6} color={C.red} w={4} /></Svg>
        <In at="43.28s" d={10} x={TX + 320} y={826} from="left"><div style={{...txt(32, 700, C.red)}}>stop: <Rs t={'"Please type a number!"'} /></div></In>
        <Illus x={TX} y={910} t="for example" />
      </> : null}
    </>
  );
};

// ---------------------------------------------------------------- S3-4 It runs
export const F14: React.FC = () => {
  const S = useS();
  const TX = 100, TY = 240, ts = 30;
  const tg = termGeom(TX, TY, ts);
  const ghost = S.ease('15.12s', 14) * (1 - S.ease('17.92s', 14));
  const SX = 1000, SY = 270;
  const fall = S.ease('6.96s', 16, 8);
  const merge = S.ease('8.40s', 12);
  const ang = (() => { const p = S.sp('13.28s', 0, {damping: 11}); return lerp(NEEDLE.rest, NEEDLE.greater, p); })();
  const wsC = (i: number): Cell => ({t: i === 4 ? '\\n' : '', k: i === 4 ? 'n' : 's', dy: 160 * fall * fall, o: 1 - fall});
  return (
    <>
      <H at="0.0s" color={C.green}>It runs</H>
      <TerminalCard x={TX} y={TY} s={ts} w={720} at="0.0s" title="one run" rows={8}
        lines={['Guess the number!', {t: 'The secret number is: 23', at: '2.32s'}, {t: 'Please input your guess.', at: '2.32s', d: 6}, {t: '  76', at: '4.32s', c: C.gold}, {t: 'You guessed: 76', at: '10.48s'}]}>
        {S.on('4.32s') ? <div style={{position: 'absolute', left: 32, top: tg.lineTop(4) - TY, height: tg.lh, lineHeight: `${tg.lh}px`, ...txt(ts, 700, C.dim, true), opacity: 1 - S.lin('4.32s', 10, 30)}}>··</div> : null}
        {ghost > 0.01 ? <div style={{position: 'absolute', left: 22, right: 22, top: tg.lineTop(6) - TY + 3, height: tg.lh * ghost - 6, border: `2px dashed ${rgba(C.dim, 0.6)}`, borderRadius: 8, overflow: 'hidden'}}>
          <div style={{position: 'absolute', right: 12, top: 6, ...txt(22, 600, C.dim)}}>as before</div>
        </div> : null}
        {S.on('13.28s') ? <div style={{position: 'absolute', left: 32, top: tg.lineTop(6) - TY + tg.lh * ghost, height: tg.lh, lineHeight: `${tg.lh}px`, ...txt(ts, 400, R.termText, true), opacity: S.lin('13.28s', 6)}}>Too big!</div> : null}
      </TerminalCard>
      {/* the strip: whitespace falls away, the digits close into a number */}
      {S.on('6.96s') ? <>
        <Strip x={SX} y={SY} o={S.ease('6.96s', 8)} cells={[wsC(0), wsC(1), {t: '7', k: 'd', o: 1 - merge}, {t: '6', k: 'd', o: 1 - merge}, wsC(4)]} />
        {S.on('8.40s') ? <div style={{position: 'absolute', left: SX + 170 + lerp(2, 0, merge) * (CW + CG), top: SY, width: 2 * CW + CG, height: CW, borderRadius: 12, background: C.gold, opacity: merge, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(50, 800, C.bg, true)}}>76</div> : null}
      </> : null}
      <Cap at="6.96s" d={8} x={SX} y={SY + CW + 24} s={30} c={C.dim}>trim: the whitespace drops away</Cap>
      <Cap at="8.40s" d={6} x={SX} y={SY + CW + 66} s={30} c={C.gold}>parse: one number, no cells</Cap>
      {/* the meter, small, beside Too big! */}
      {S.on('13.28s') ? <div style={{opacity: S.ease('13.28s', 8)}}>
        <Meter cx={1010} cy={760} r={100} ang={ang} labels={false} lit={2} />
      </div> : null}
      <Cap at="13.28s" d={6} x={1130} y={700} s={30} c={C.gold}>sharp</Cap>
      {/* the missing blank row */}
      <Svg><Arrow x1={900} y1={560} x2={834} y2={tg.lineTop(6) + 2} at="19.60s" color={C.green} w={4} bend={-20} /></Svg>
      <Cap at="19.60s" x={910} y={520} s={32} c={C.green}>guess holds a number now, not text</Cap>
      {S.on('20.88s') ? <div style={{position: 'absolute', left: 1500, top: 566, opacity: S.ease('20.88s', 8)}}>
        <div style={{width: 64, height: 64, borderRadius: 10, border: `2.5px solid ${ROSE}`, background: rgba(ROSE, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(28, 700, ROSE, true)}}>\n</div>
      </div> : null}
      <Strike x={1490} y={598} w={84} at="20.88s" d={4} color={C.red} th={5} />
      <Cap at="20.88s" d={4} x={1590} y={578} s={28} c={C.dim}>no newline inside</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S3-5 Your turn: what if you type -5?
const PANIC = 'Please type a number!: ParseIntError { kind: InvalidDigit }';
export const F15: React.FC = () => {
  const S = useS();
  const QX = 100, QY = 250;
  const TX = 100, TY = 620, ts = 26;
  const tg = termGeom(TX, TY, ts);
  const BXr = 860, BYr = 250, BWr = 820, BHr = 210; // effect region
  const NS = 10, SW = 62, SG = 6;
  const sx0 = BXr + (BWr - (NS * SW + (NS - 1) * SG)) / 2, sy0 = BYr + 70;
  const minus = S.ease('13.45s', 20);
  const bounce = S.on('13.45s') ? Math.sin(Math.PI * S.lin('13.45s', 14, 20)) * -16 : 0;
  const mx = lerp(QX + 60, sx0 - 60, minus), my = lerp(QY + 110, sy0 + 2, minus) + bounce;
  const red = S.ease('15.89s', 8);
  const empty = S.ease('21.65s', 10);
  const five = S.ease('22.69s', 18);
  const bw = win(S, '23.75s', '25.17s');
  const amount = bw.on ? Math.min(1, Math.max(0, 0.75 * Math.sin(Math.PI * bw.p))) : 0;
  const box = (
    <>
      <div style={{position: 'absolute', left: sx0 - 18, top: sy0 - 52, ...txt(30, 700, C.gold, true)}}>u32</div>
      <div style={{position: 'absolute', left: sx0 - 14, top: sy0 - 12, width: NS * SW + (NS - 1) * SG + 28, height: 84 + 24, borderRadius: 14, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.06)}} />
      {Array.from({length: NS}, (_, i) => (
        <div key={i} style={{position: 'absolute', left: sx0 + i * (SW + SG), top: sy0, width: SW, height: 84, borderRadius: 8, border: `2px dashed ${rgba(C.gold, 0.5)}`}} />
      ))}
      {S.on('22.69s') ? '5000000000'.split('').map((d, i) => (
        <div key={i} style={{position: 'absolute', left: sx0 + i * (SW + SG) + lerp(-260, 0, five), top: sy0, width: SW, height: 84, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: five, ...txt(50, 800, i === 0 && S.on('25.17s') ? C.red : C.gold, true)}}>{d}</div>
      )) : null}
    </>
  );
  return (
    <>
      <H at="0.32s" color={C.gold}>Your turn: what if you type -5?</H>
      <In at="0.32s" x={QX} y={QY} w={600} h={300} from="up">
        <div style={{boxSizing: 'border-box', width: '100%', height: '100%', borderRadius: 20, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.1), padding: '20px 30px'}}>
          <div style={{...txt(32, 600, C.dim)}}>you type</div>
          <div style={{...txt(120, 800, C.gold, true), lineHeight: 1.1, opacity: S.ease('2.96s', 8)}}><span style={{opacity: S.on('13.45s') ? 0.25 : 1}}>-</span>5</div>
          <div style={{...txt(40, 700, C.text), opacity: S.ease('3.36s', 8)}}>What happens?</div>
        </div>
      </In>
      <Ring x={1760} y={190} />
      <Lab x={TX} y={TY - 44} s={26} c={C.dim} o={S.ease('8.61s', 10)}>the panic message · trimmed</Lab>
      <TerminalCard x={TX} y={TY} s={ts} at="8.61s" cmd="" title="Terminal" lines={[{t: PANIC, c: C.red}]}>
        {S.on('15.89s') ? <div style={{position: 'absolute', left: tg.colX(PANIC.indexOf('InvalidDigit')) - TX, top: tg.lineTop(0) - TY + tg.lh - 4, width: 12 * tg.cw * S.ease('15.89s', 10), height: 4, background: C.red}} /> : null}
      </TerminalCard>
      {/* the u32 box: digit slots, no slot for a sign */}
      {S.on('11.09s') ? (
        <Fx x={BXr} y={BYr} w={BWr} h={BHr} effects={amount > 0 ? [barrelDistortion({amount})] : []} style={{opacity: S.ease('11.09s', 10)}}>
          <div style={{position: 'absolute', left: -BXr, top: -BYr}}>{box}</div>
        </Fx>
      ) : null}
      <Cap at="11.09s" d={6} x={sx0 - 14} y={BYr + BHr + 4} s={30} c={C.gold}>0 to 4,294,967,295 · no slot for a sign</Cap>
      <Illus x={sx0 + 520} y={BYr + 12} t="illustration" at="11.09s" />
      {S.on('13.45s') ? <div style={{position: 'absolute', left: mx, top: my, opacity: 1 - empty, ...txt(80, 800, mix(C.gold, C.red, red), true), lineHeight: 1}}>-</div> : null}
      <Cap at="15.89s" d={4} out="21.65s" x={sx0 - 80} y={BYr + BHr + 50} s={30} c={C.red}>a minus sign is an invalid digit for a u32</Cap>
      <Cap at="25.97s" x={sx0 - 14} y={BYr + BHr + 50} s={30} c={C.dim}><span style={{fontFamily: MONO, fontStyle: 'normal'}}>5000000000</span> ⇒ PosOverflow: too big for a u32</Cap>
    </>
  );
};
