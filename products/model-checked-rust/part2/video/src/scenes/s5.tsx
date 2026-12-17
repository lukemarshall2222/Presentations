// Scenes for section 5: Out of bounds (S5-1, S5-2, S5-3, S5-4)
import React from 'react';
import {chromaticAberration} from '@remotion/effects/chromatic-aberration';
import {C, M, FONT, MONO, rgba, useS, In, H, Svg, Arrow, rnd} from '../kit';
import {CodeCard, Term, CBMC, Stamp} from '../kani';
import {Fx, Illus} from '../fx';
import {Pin, Readout, entry, sumRow, verRow, Cap, txt, lerp, clamp01, hatch, mo, gridBg, bell} from '../motifs';

const GW_HEAD = '/// Wrap "too-large" indexes back into a valid range for the array';
const GW = (last: string) => [
  {t: GW_HEAD, c: C.dim}, {t: 'fn get_wrapped(i: usize, a: &[u32]) -> u32 {', m: 'c' as const}, {t: '    if a.len() == 0 {', m: 'c' as const},
  {t: '        return 0;', m: 'c' as const}, {t: '    }', m: 'c' as const}, {t: last, m: 'c' as const}, {t: '}', m: 'c' as const},
];
const SAFE = '    return a[i % a.len() + 1];';
const UNSAFE = '    return unsafe { *a.as_ptr().add(i % a.len() + 1) };';

// the array row
const AX = 520, AY = 700, BW = 110, PITCH = 120;
const Cell: React.FC<{i: number; x?: number; y?: number; c?: string; dashed?: boolean; red?: number; label?: React.ReactNode; o?: number; w?: number}> = ({i, x, y = AY, c = C.blue, dashed, red = 0, label, o = 1, w = BW}) => (
  <div style={{position: 'absolute', left: x ?? AX + i * PITCH, top: y, width: w, height: 90, opacity: o, boxSizing: 'border-box', borderRadius: 12, border: `3px ${dashed ? 'dashed' : 'solid'} ${red ? C.red : c}`, background: red ? rgba(C.red, 0.25 * red) : rgba(c, dashed ? 0.03 : 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(28, 700, dashed ? C.dim : C.text, true)}}>{label ?? `a[${i}]`}</div>
);
const Rail: React.FC<{x: number; y: number; p: number; o?: number; glow?: number}> = ({x, y, p, o = 1, glow = 0}) => p > 0 ? (
  <div style={{position: 'absolute', left: x - 6, top: y - 20, width: 12, height: 130 * p, borderRadius: 6, background: `repeating-linear-gradient(0deg, ${C.gold} 0 14px, #3a3020 14px 28px)`, opacity: o, boxShadow: glow ? `0 0 ${24 * glow}px ${C.gold}` : undefined}} />
) : null;
const Marker: React.FC<{x: number; y: number; o?: number; c?: string}> = ({x, y, o = 1, c = C.gold}) => (
  <svg style={{position: 'absolute', left: x - 18, top: y - 28, opacity: o, overflow: 'visible'}} width={36} height={30}><path d="M2,2 L34,2 L18,28 Z" fill={c} stroke={C.bg} strokeWidth={2} /></svg>
);

// ---------------------------------------------------------------- S5-1 · The wrap that overshoots
export const F12: React.FC = () => {
  const S = useS();
  const refold = S.on('15.92s');
  const n = refold ? 15 : 14;
  const strip = S.ease('8.08s', 16);
  const fold = S.ease('8.64s', 36);
  const SY = 560;
  const hop = S.ease('15.92s', 18, 14);
  const red = S.lin('18.08s', 8);
  const rail = S.ease('19.76s', 12);
  return (
    <>
      <H color={C.blue}>The wrap that overshoots</H>
      <CodeCard x={100} y={220} w={920} s={22} gut lines={GW(SAFE)} marks={[{at: '10.96s', line: 6, a: 24, b: 27, c: C.gold}]} hl={[{at: '10.96s', a: 6, b: 6, c: C.gold}]} />
      {[0, 1, 2, 3, 4].map(i => <Cell key={i} i={i} />)}
      {S.on('15.92s') ? <Cell i={5} dashed red={red} label="a[5]?" o={S.lin('15.92s', 10)} /> : null}
      <Rail x={AX + 5 * PITCH - 5} y={AY} p={rail} />
      {/* the index strip, folded in panels five boxes wide */}
      {strip > 0 ? Array.from({length: n}, (_, k) => {
        const layer = Math.floor(k / 5), pos = k % 5;
        const q = layer === 0 ? 1 : layer === 1 ? clamp01(fold * 2) : clamp01(fold * 2 - 0.6);
        const qq = refold && k === 14 ? 1 : q;
        const x0 = AX + k * PITCH, x1 = AX + pos * PITCH;
        const x = lerp(x0, x1, qq), y = SY - layer * 18 * qq;
        const last = k === n - 1;
        const appear = clamp01(strip * n * 0.9 - k * 0.6 + 1);
        if (k === 14 && !S.on('15.92s')) return null;
        return <div key={k} style={{position: 'absolute', left: x, top: y, width: BW, height: 64, borderRadius: 10, boxSizing: 'border-box', border: `2.5px solid ${last ? C.gold : C.violet}`, background: last ? '#4a3d22' : '#2f2a45', opacity: appear * (k === 14 ? S.lin('15.92s', 8) : 1), zIndex: k, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(24, 600, last ? C.gold : rgba(C.text, 0.7), true), transform: `perspective(600px) rotateY(${Math.sin(Math.PI * qq) * (layer % 2 ? 60 : 0)}deg)`}}>{k}</div>;
      }) : null}
      <In at="8.08s" x={100} y={SY + 12} from="fade"><div style={{...txt(32, 700, C.violet, true)}}>{refold ? 'i = 14' : 'i = 13'}</div></In>
      {S.on('9.80s') ? <div style={{position: 'absolute', left: 100, top: SY + 62, ...txt(28, 700, C.gold, true), opacity: S.lin('9.80s', 10)}}>{refold ? '14 % 5 = 4' : '13 % 5 = 3'}</div> : null}
      <Illus x={100} y={SY - 44} at="8.08s" t="for example" />
      {/* the bracket: remainder 0 … len − 1 */}
      {S.on('13.36s') ? (
        <div style={{position: 'absolute', left: AX, top: AY + 104, width: 5 * PITCH - 10, opacity: S.lin('13.36s', 10)}}>
          <div style={{height: 14, borderLeft: `3px solid ${C.text}`, borderRight: `3px solid ${C.text}`, borderBottom: `3px solid ${C.text}`, borderRadius: '0 0 6px 6px'}} />
          <div style={{textAlign: 'center', marginTop: 8, ...txt(30, 700, C.text)}}>remainder: 0 … len − 1</div>
        </div>
      ) : null}
      {/* the hop: + 1 past the end */}
      {S.on('15.92s', 14) ? (() => {
        const x = lerp(AX + 4 * PITCH + BW / 2, AX + 5 * PITCH + BW / 2, hop), y = AY - 6 - bell(hop) * 70;
        return <>
          <Marker x={x} y={y} c={hop >= 1 ? C.red : C.gold} />
          <div style={{position: 'absolute', left: AX + 5 * PITCH + BW + 16, top: AY - 70, ...txt(30, 800, C.gold, true), opacity: hop}}>+ 1</div>
        </>;
      })() : null}
      {/* the test trips over it */}
      <Term x={100} y={880} w={860} s={24} at="24.96s" title="cargo test" rows={[{t: 'test bounds_check::tests::doesnt_crash ... FAILED', c: M.bad}, {t: 'index out of bounds: the len is 1 but the index is 1', c: M.bad}]} />
      {S.on('27.04s') ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('27.04s', 10)}}>
          <Cell i={0} x={1220} y={900} />
          <Cell i={1} x={1360} y={900} dashed red={1} label="[1]" />
          <Rail x={1347} y={900} p={1} />
          <Marker x={1415} y={894} c={C.red} />
          <div style={{position: 'absolute', left: 1500, top: 930, ...txt(26, 600, C.dim)}}>len 1, index 1</div>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S5-2 · Remove the guard rail
export const F13: React.FC = () => {
  const S = useS();
  const railGlow = S.lin('0.96s', 10) * (1 - S.lin('4.40s', 10));
  const railGone = S.ease('4.40s', 16);
  const hop = S.ease('8.08s', 18);
  const PX = AX + 5 * PITCH - 10;
  // the token: picked up at the patch, carried back into the caller's lines
  const tk = S.ease('18.40s', 30);
  const run = S.ease('21.76s', 40);
  const CX = 1180, CY = 830;
  const tokX = S.on('21.76s') ? CX + 560 : lerp(PX + 140, CX + 560, tk);
  const tokY = S.on('21.76s') ? lerp(CY + 58, CY + 58 + 2 * 40, run) : lerp(AY + 30, CY + 58, tk);
  const fx = S.on('18.40s') && !S.on('24.24s', 4);
  const amt = Math.max(0, Math.min(16, 16 * S.ease('18.40s', 14) * (1 - S.ease('22.60s', 48))));
  return (
    <>
      <H color={C.red}>Remove the guard rail</H>
      <CodeCard x={100} y={220} w={920} s={22} gut lines={[...GW(SAFE).slice(0, 5), {t: SAFE, m: 'c', out: '2.64s'}, {t: UNSAFE, m: 'c', at: '2.64s'}, {t: '}', m: 'c'}]} />
      <In at="2.64s" x={880} y={220 + 16 + 6 * 31.9} from="pop"><div style={{...txt(22, 800, C.orange), padding: '2px 10px', border: `2px solid ${C.orange}`, borderRadius: 8, background: rgba(C.orange, 0.12)}}>unsafe</div></In>
      {[0, 1, 2, 3, 4].map(i => <Cell key={i} i={i} />)}
      <Rail x={AX + 5 * PITCH - 5} y={AY} p={1} o={1 - railGone} glow={railGlow} />
      {/* someone else's memory */}
      <div style={{position: 'absolute', left: PX + 10, top: AY - 10, width: 330, height: 110, borderRadius: 12, background: `${hatch(C.slate, 0.35, 14)}, ${rgba('#2a2d35', 0.7)}`, border: `2px dashed ${C.slate}`}} />
      <In at="10.08s" x={PX + 360} y={AY + 30} from="fade"><div style={{...txt(28, 700, C.slate)}}>someone else's memory</div></In>
      {S.on('8.08s') ? <Marker x={lerp(AX + 4 * PITCH + BW / 2, PX + 140, hop)} y={AY - 6 - bell(hop) * 70} c={C.gold} /> : null}
      {/* the test passes */}
      <Term x={100} y={880} w={860} s={24} at="13.92s" title="cargo test" rows={[{t: 'test bounds_check::tests::doesnt_crash ... ok', c: M.ok}]} />
      {/* the caller carries on */}
      <In at="18.40s" x={CX} y={CY} w={660}>
        <div style={{borderRadius: 14, background: '#111318', border: `2px solid ${C.line}`, padding: '12px 20px'}}>
          {['let v = get_wrapped(i, &a);', 'let total = sum + v;', 'report(total);'].map((l, i) => (
            <div key={i} style={{...txt(26, 500, C.text, true), lineHeight: '40px', opacity: i === 0 || run > i * 0.45 ? 1 : 0.35}}>{l}</div>
          ))}
        </div>
      </In>
      <Illus x={CX + 480} y={CY - 44} at="18.40s" />
      {S.on('18.40s') ? (
        <Fx x={AX} y={AY - 60} w={1400} h={460} effects={fx && amt > 0.01 ? [chromaticAberration({amount: amt, angle: 20})] : []}>
          <div style={{position: 'absolute', left: tokX - AX - 26, top: tokY - (AY - 60) - 26, width: 52, height: 52, borderRadius: 26, background: rgba(C.text, 0.92), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(36, 900, C.bg, true)}}>?</div>
        </Fx>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S5-3 · Kani on the unsafe version
const SHX = 1000, SHY = 250, SHW = 820, SHH = 420;
const Sheet2D: React.FC<{w?: number; h?: number; x?: number; y?: number; xAxis?: number; yAxis?: number; green?: number; labels?: boolean; s?: number}> = ({x = SHX, y = SHY, w = SHW, h = SHH, xAxis = 1, yAxis = 1, green = 0, labels = true, s = 1}) => {
  const cord = 0.12;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
      <div style={{position: 'absolute', left: 0, top: h * (1 - yAxis), width: w * xAxis, height: Math.max(14, h * yAxis), borderRadius: 10, border: `2.5px solid ${rgba(C.violet, 0.7)}`, background: rgba(C.violet, 0.3), ...gridBg(w / 24, h / 10, rgba(C.violet, 0.3)), boxSizing: 'border-box', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: w * cord, top: 0, width: w * (1 - cord), height: '100%', background: `${hatch(C.slate, 0.35, 12)}, ${rgba('#22252c', 0.85)}`}} />
        {green > 0 ? <div style={{position: 'absolute', left: 0, top: 0, width: w * cord, height: '100%', background: rgba(C.green, 0.55 * green)}} /> : null}
      </div>
      {xAxis > 0.9 ? <div style={{position: 'absolute', left: w * cord - 3, top: h * (1 - yAxis) - 10, width: 6, height: Math.max(14, h * yAxis) + 20, background: C.gold}} /> : null}
      {labels ? <>
        <div style={{position: 'absolute', left: 0, top: h + 10, ...txt(24 * s, 600, C.dim, true)}}>size →</div>
        <div style={{position: 'absolute', left: w * cord - 30, top: h + 10, ...txt(24 * s, 700, C.gold, true)}}>4096</div>
        {yAxis > 0.5 ? <div style={{position: 'absolute', left: 0, top: -40, ...txt(22 * s, 600, C.dim, true)}}>index ↑ 0 … 18,446,744,073,709,551,615</div> : null}
      </> : null}
    </div>
  );
};
export const F14: React.FC = () => {
  const S = useS();
  const flow = S.ease('s1', 18) * (1 - S.ease('s2', 14));
  const fresh = S.ease('s3', 16);
  const pinX = SHX + 30, pinY = SHY + 160;
  const scatter = S.ease('36.16s', 20);
  const settle = S.ease('38.96s', 26);
  const ter = S.lin('38.96s', 12);
  const unr = S.lin('43.20s', 10);
  // territories on the fresh sheet
  const VEC = {x: 120, y: 260, w: 1240, h: 640}, GWT = {x: 1400, y: 260, w: 420, h: 640}, POCK = {x: 1000, y: 700, w: 320, h: 170};
  const dotTarget = (i: number): [number, number] => {
    if (i < 7) return [POCK.x + 40 + (i % 4) * 75, POCK.y + 70 + Math.floor(i / 4) * 60];
    if (i < 19) return [GWT.x + 50 + rnd('g' + i) * (GWT.w - 100), GWT.y + 120 + rnd('h' + i) * (GWT.h - 180)];
    let x, y; do { x = VEC.x + 40 + rnd('v' + i) * (VEC.w - 80); y = VEC.y + 90 + rnd('w' + i) * (VEC.h - 130); i += 1000; } while (x > POCK.x - 20 && y > POCK.y - 20);
    return [x, y];
  };
  return (
    <>
      <H color={C.teal}>Kani on the unsafe version</H>
      <div style={{opacity: 1 - fresh}}>
        <CodeCard x={100} y={240} w={820} s={24} gut lines={[
          {t: '#[kani::proof]', m: 'h'}, {t: 'fn bound_check() {', m: 'h'}, {t: '    let size: usize = kani::any();', m: 'k', at: '4.24s'}, {t: '    kani::assume(size < 4096);', m: 'h', at: '4.84s'},
          {t: '    let index: usize = kani::any();', m: 'k', at: '8.48s'}, {t: '    let array: Vec<u32> = vec![0; size];', m: 'c', at: '9.60s'}, {t: '    get_wrapped(index, &array);', m: 'c', at: '11.12s'}, {t: '}', m: 'h'},
        ]} />
        {S.on('4.24s') ? <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: '1430px 720px', transform: `scale(${1 - 0.85 * flow})`, opacity: S.lin('4.24s', 10) * (1 - 0.9 * flow)}}>
          <Sheet2D xAxis={1} yAxis={S.on('8.48s') ? S.ease('8.48s', 16) : 0.04} />
        </div> : null}
        <CBMC x={1300} y={720} s={0.9} at="s1" out="s2" busy={['s1', '14.00s']} />
        <Readout x={100} y={600} w={980} s={20} at="14.00s" out="s2" rows={[...entry(256, 'bounds_check::get_wrapped.pointer_dereference.5', false, 'dereference failure: pointer outside object bounds'), {t: '...', c: C.dim}, sumRow(1, 355, '(7 unreachable)'), verRow(false)]} />
        <Cap at="18.64s" out="s2" y={900} x={100} w={1100} s={34} left>every pointer read is a check, crash or not</Cap>
        {S.on('24.72s') ? <Pin x={pinX} y={pinY} p={S.sp('24.72s')} flag={S.on('26.24s') ? 'size = 27, index = 6809442636584189951' : 'size = 27'} fs={26} /> : null}
        {S.on('28.40s') ? (
          <div style={{position: 'absolute', left: 120, top: 620}}>
            <div style={{...txt(32, 600, C.text, true), opacity: S.lin('28.40s', 10)}}>6809442636584189951 % 27 = <span style={{color: C.gold}}>26</span></div>
            {S.on('31.20s') ? <div style={{...txt(32, 600, C.text, true), marginTop: 10, paddingLeft: 474, opacity: S.lin('31.20s', 10)}}>+ 1 = <span style={{color: C.red}}>27</span></div> : null}
          </div>
        ) : null}
        {S.on('34.00s') ? (
          <div style={{position: 'absolute', left: 120, top: 800, display: 'flex', opacity: S.lin('34.00s', 10)}}>
            {Array.from({length: 28}, (_, i) => <div key={i} style={{width: 30, height: 44, boxSizing: 'border-box', border: `2px ${i === 27 ? 'dashed' : 'solid'} ${i === 27 ? C.red : C.blue}`, marginLeft: i ? 3 : 0, borderRadius: 4, background: i === 27 ? rgba(C.red, 0.2) : rgba(C.blue, 0.12)}} />)}
            <Marker x={27 * 33 + 15} y={-4} c={C.red} />
            <div style={{position: 'absolute', left: 0, top: 54, ...txt(24, 600, C.dim)}}>27 elements · index 27 is one past the end</div>
          </div>
        ) : null}
      </div>
      {/* the territory map of where the checks live */}
      {S.on('s3') ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: fresh}}>
          <div style={{position: 'absolute', left: 100, top: 240, width: 1740, height: 680, borderRadius: 12, border: `2.5px solid ${rgba(C.violet, 0.6)}`, background: rgba(C.violet, 0.05)}} />
          {ter > 0 ? <>
            <div style={{position: 'absolute', left: VEC.x, top: VEC.y, width: VEC.w, height: VEC.h, borderRadius: 14, border: `3px dashed ${rgba(C.blue, 0.8)}`, opacity: ter}} />
            <div style={{position: 'absolute', left: GWT.x, top: GWT.y, width: GWT.w, height: GWT.h, borderRadius: 14, border: `3px dashed ${rgba(C.teal, 0.8)}`, opacity: ter}} />
            <div style={{position: 'absolute', left: VEC.x + 24, top: VEC.y + 14, opacity: ter}}><span style={{...txt(34, 800, C.blue, true)}}>Vec</span><span style={{...txt(26, 600, C.dim)}}>  allocation, vec!</span>{S.on('40.64s') ? <span style={{...txt(28, 700, C.text), opacity: S.lin('40.64s', 10)}}>  · library code, checked too</span> : null}</div>
            <div style={{position: 'absolute', left: GWT.x + 24, top: GWT.y + 14, ...txt(30, 800, C.teal, true), opacity: ter}}>get_wrapped</div>
          </> : null}
          {unr > 0 ? <div style={{position: 'absolute', left: POCK.x, top: POCK.y, width: POCK.w, height: POCK.h, borderRadius: 10, border: `3px solid ${C.amber}`, background: rgba(C.amber, 0.06), opacity: unr}}>
            {S.on('46.00s') ? <div style={{position: 'absolute', left: 12, top: 6, ...txt(26, 800, C.amber), opacity: S.lin('46.00s', 8)}}>unreachable</div> : null}
          </div> : null}
          {S.on('36.16s') ? Array.from({length: 355}, (_, i) => {
            const sx = 140 + rnd('sx' + i) * 1660, sy = 270 + rnd('sy' + i) * 620;
            const [tx, ty] = dotTarget(i);
            const x = lerp(sx, tx, settle), y = lerp(sy, ty, settle);
            const amber = i < 7 && unr > 0;
            const o = clamp01(scatter * 355 / 40 - i / 40 + 1);
            return amber ? <div key={i} style={{position: 'absolute', left: x - 18, top: y - 18, width: 36, height: 36, borderRadius: 18, background: rgba(C.amber, 0.2), border: `2.5px solid ${C.amber}`, ...txt(22, 900, C.amber), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>?</div>
              : <div key={i} style={{position: 'absolute', left: x - 6, top: y - 6, width: 12, height: 12, borderRadius: 6, background: i < 19 ? C.teal : C.blue, opacity: o * 0.9}} />;
          }) : null}
          <div style={{position: 'absolute', left: 100, top: 940, ...txt(30, 700, C.text)}}><span style={{fontFamily: MONO}}>355</span> checks · <span style={{fontFamily: MONO, color: C.amber}}>7</span> unreachable</div>
          <Illus x={1620} y={940} at="s3" />
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S5-4 · Fix it, and both verify
export const F15: React.FC = () => {
  const S = useS();
  const del = S.ease('15.20s', 26);
  const sides = [
    {x: 100, name: 'safe', line: 'return a[i % a.len() + 1];', fixed: 'return a[i % a.len()];', at: 21, flag: 'index out of bounds: the length is less than or equal to the given index', k: '4.96s', sum: ' ** 0 of 350 failed (7 unreachable)'},
    {x: 1000, name: 'unsafe', line: 'return unsafe { *a.as_ptr().add(i % a.len() + 1) };', fixed: 'return unsafe { *a.as_ptr().add(i % a.len()) };', at: 44, flag: 'dereference failure: pointer outside object bounds', k: '8.16s', sum: ' ** 0 of 354 failed (7 unreachable)'},
  ];
  const s = 22, cw = s * 0.6;
  const CY = 270;
  const tok = (sd: typeof sides[0]): [number, number] => [sd.x + 2 + s * 0.8 + sd.at * cw + 1.5 * cw, CY + 2 + s * 0.5 + s * 1.45 / 2];
  const green = S.ease('18.72s', 16);
  return (
    <>
      <H color={C.green}>Fix it, and both verify</H>
      {sides.map((sd, i) => (
        <React.Fragment key={i}>
          <In at="1.60s" d={i * 4} x={sd.x} y={CY - 48} from="fade"><div style={{...txt(30, 800, i ? C.orange : C.blue)}}>{sd.name}</div></In>
          <In at="1.60s" d={i * 4} x={sd.x} y={CY} w={820}>
            <div style={{borderRadius: 14, background: '#111318', border: `2px solid ${C.line}`, padding: `${s * 0.5}px ${s * 0.8}px`, ...txt(s, 500, C.text, true), whiteSpace: 'pre', lineHeight: `${s * 1.45}px`}}>
              {S.on('15.20s') ? <>{sd.line.slice(0, sd.at)}<span style={{opacity: 0}}>{'+ 1'}</span>{sd.line.slice(sd.at + 3)}</> : sd.line}
            </div>
          </In>
          {S.on('16.40s') ? <div style={{position: 'absolute', left: sd.x, top: CY, width: 820, opacity: S.lin('16.40s', 8)}}><div style={{borderRadius: 14, background: '#111318', border: `2px solid ${C.green}`, padding: `${s * 0.5}px ${s * 0.8}px`, ...txt(s, 500, C.text, true), whiteSpace: 'pre', lineHeight: `${s * 1.45}px`}}>{sd.fixed}</div></div> : null}
          <In at="1.60s" d={6 + i * 4} x={sd.x + 60} y={400} from="fade"><Sheet2D x={0} y={0} w={700} h={260} green={green} labels={false} /></In>
          {S.on('1.60s') ? <div style={{position: 'absolute', left: sd.x + 60, top: 670, ...txt(24, 600, green ? C.green : C.dim), opacity: S.lin('1.60s', 10)}}>{S.on('21.44s') ? 'every size up to 4095' : 'size →'}</div> : null}
          {S.on('1.60s') ? <div style={{position: 'absolute', left: sd.x + 20, top: 660, transformOrigin: '0 0', transform: 'rotate(-90deg)', ...txt(24, 600, S.on('23.04s') ? C.green : C.dim)}}>{S.on('23.04s') ? <>every {mo('usize')}</> : 'index →'}</div> : null}
          {!S.on('15.20s') || del < 1 ? <div style={{opacity: 1 - del}}><Pin x={sd.x + 90} y={520 + del * 600} p={S.sp('1.60s', 8 + i * 4)} /></div> : null}
          {S.on(sd.k) && !S.on('15.20s') ? (
            <div style={{position: 'absolute', left: sd.x, top: 720, width: 820, padding: '10px 16px', boxSizing: 'border-box', borderRadius: 10, border: `2.5px solid ${C.red}`, background: rgba('#0b0c10', 0.9), ...txt(24, 600, C.text, true), whiteSpace: 'normal', opacity: S.lin(sd.k, 10)}}>{sd.flag}</div>
          ) : null}
          {S.on('17.12s') ? (
            <div style={{position: 'absolute', left: sd.x, top: 720, width: 820, padding: '10px 16px', boxSizing: 'border-box', borderRadius: 10, border: `2px solid ${C.line}`, background: '#0b0c10', opacity: S.lin('17.12s', 10)}}>
              <div style={{...txt(24, 700, M.ok, true), whiteSpace: 'pre'}}>{sd.sum}</div>
              <div style={{...txt(24, 700, M.ok, true)}}>VERIFICATION:- SUCCESSFUL</div>
            </div>
          ) : null}
        </React.Fragment>
      ))}
      {/* one find, two descriptions: a thread through both + 1 */}
      {S.on('11.68s') && del < 1 ? (() => {
        const [ax, ay] = tok(sides[0]), [bx, by] = tok(sides[1]);
        const dy = del * 700;
        const p = S.ease('11.68s', 16);
        const pin0 = [sides[0].x + 90, 470 + dy], pin1 = [sides[1].x + 90, 470 + dy];
        const path = `M${pin0[0]},${pin0[1]} Q${ax - 40},${ay + 120 + dy} ${ax},${ay + 14 + dy} Q${(ax + bx) / 2},${ay + 110 + dy} ${bx},${by + 14 + dy} Q${bx + 40},${by + 120 + dy} ${pin1[0]},${pin1[1]}`;
        return <Svg><path d={path} fill="none" stroke={C.red} strokeWidth={4} strokeDasharray="2400" strokeDashoffset={2400 * (1 - p)} opacity={1 - del} /></Svg>;
      })() : null}
      {sides.map((sd, i) => {
        if (!S.on('11.68s') || del >= 1) return null;
        const [x, y] = tok(sd);
        return <div key={i} style={{position: 'absolute', left: x - 1.5 * cw - 4, top: y - 16 + del * 700, padding: '0 4px', borderRadius: 6, background: rgba(C.red, 0.3), border: `2px solid ${C.red}`, ...txt(s, 700, C.text, true), whiteSpace: 'pre', opacity: 1 - del}}>+ 1</div>;
      })}
      <Illus x={1660} y={150} at="1.60s" />
    </>
  );
};
