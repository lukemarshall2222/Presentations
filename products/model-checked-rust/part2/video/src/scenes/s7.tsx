// Scenes for section 7: Loops and unwinding (S7-1 … S7-6)
import React from 'react';
import {C, M, FONT, MONO, rgba, useS, In, H, Svg, Arrow, Ring} from '../kit';
import {CodeCard, Term, CBMC, Stamp, TimeChip, Mark} from '../kani';
import {Illus} from '../fx';
import {Pin, Readout, entry, sumRow, verRow, Cap, Cairn, Waymarks, Tent, txt, lerp, clamp01, hatch, mo, gridBg, bell} from '../motifs';

const INIT = [
  'fn initialize_prefix(length: usize, buffer: &mut [u8]) {', '    // Let\'s just ignore invalid calls', '    if length > buffer.len() {', '        return;', '    }', '',
  '    for i in 0..=length {', '        buffer[i] = 0;', '    }', '}',
];

/** One footprint (illustration). */
const Foot: React.FC<{x: number; y: number; o?: number; c?: string; flip?: boolean; s?: number}> = ({x, y, o = 1, c = C.text, flip, s = 1}) => (
  <svg style={{position: 'absolute', left: x - 14 * s, top: y - 22 * s, opacity: o, overflow: 'visible', transform: flip ? 'scaleX(-1)' : undefined}} width={28 * s} height={44 * s} viewBox="0 0 28 44">
    <ellipse cx={14} cy={28} rx={9} ry={14} fill={c} />
    {[[6, 8, 3.2], [12, 5, 3.4], [18, 6, 3], [23, 10, 2.6]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={c} />)}
  </svg>
);

// the buffer of ten (S7-1, S7-5)
const Buffer: React.FC<{x: number; y: number; pitch?: number; bw?: number; zeros?: number; o?: number}> = ({x, y, pitch = 125, bw = 110, zeros = 0, o = 1}) => (
  <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
    {Array.from({length: 10}, (_, i) => (
      <div key={i} style={{position: 'absolute', left: x + i * pitch, top: y, width: bw, height: bw * 0.8, boxSizing: 'border-box', borderRadius: 10, border: `3px solid ${C.blue}`, background: rgba(C.blue, i < zeros ? 0.28 : 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(bw * 0.36, 700, i < zeros ? C.text : C.dim, true)}}>
        {i < zeros ? '0' : '1'}
        <div style={{position: 'absolute', top: -30, left: 0, right: 0, textAlign: 'center', ...txt(20, 500, C.dim, true)}}>{i}</div>
      </div>
    ))}
  </div>
);

// ---------------------------------------------------------------- S7-1 · The off-by-one
export const F20: React.FC = () => {
  const S = useS();
  const BX = 200, BY = 760, P = 125;
  // step times: box 0, 1, 2 on the words, then quicker to box 9 by "nine."
  const stepAt = (i: number) => i === 0 ? S.at('11.20s') : i === 1 ? S.at('11.84s') : i === 2 ? S.at('12.32s') : i <= 9 ? S.at('12.32s') + Math.round((i - 2) * (S.at('13.72s') - S.at('12.32s')) / 7) : S.at('14.80s');
  const zeros = Array.from({length: 10}, (_, i) => S.f >= stepAt(i)).filter(Boolean).length;
  const splash = S.ease('14.80s', 14);
  return (
    <>
      <H color={C.blue}>The off-by-one</H>
      <CodeCard x={100} y={240} w={880} s={24} gut at="2.64s" lines={INIT.map((t, i) => ({t, m: i === 1 || t === '' ? '' : 'c', c: i === 1 ? C.dim : undefined}))}
        hl={[{at: '5.12s', a: 3, b: 5, c: C.blue, until: 's1'}]} marks={[{at: '16.60s', line: 7, a: 16, b: 17, c: C.gold}]} />
      <In at="2.64s" d={6} x={0} y={0} from="fade"><Buffer x={BX} y={BY} zeros={zeros} /></In>
      <In at="8.56s" x={BX} y={BY - 90} from="left"><div style={{...txt(30, 700, C.gold, true), padding: '2px 12px', borderRadius: 8, border: `2px solid ${C.gold}`, background: rgba(C.gold, 0.1)}}>length = 10</div></In>
      {Array.from({length: 11}, (_, i) => {
        if (S.f < stepAt(i)) return null;
        const x = BX + i * P + 55, y = BY + 120 + (i % 2 ? 18 : 0);
        const last = i === 10;
        return (
          <React.Fragment key={i}>
            <Foot x={x} y={y} c={last ? C.red : rgba(C.text, 0.75)} flip={i % 2 === 1} o={S.lin(stepAt(i), 4)} />
            {S.on('18.56s') ? <div style={{position: 'absolute', left: x - 30, width: 60, top: y + 28, textAlign: 'center', ...txt(24, 700, last ? C.red : C.dim, true), opacity: S.lin('18.56s', 8, i)}}>{i + 1}</div> : null}
          </React.Fragment>
        );
      })}
      {splash > 0 ? <>
        <div style={{position: 'absolute', left: BX + 10 * P + 55 - 60 * splash, top: BY + 125 - 60 * splash, width: 120 * splash, height: 120 * splash, borderRadius: '50%', border: `4px solid ${C.red}`, opacity: 1 - 0.6 * splash}} />
        <div style={{position: 'absolute', left: BX + 10 * P, top: BY, width: 110, height: 88, borderRadius: 10, border: `3px dashed ${C.red}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(24, 700, C.red), opacity: splash}}>past end</div>
      </> : null}
      <Illus x={1640} y={BY - 90} at="s1" />
      <Cap at="23.20s" y={480} x={1020} w={800} s={34} left>only the last pass, with the largest length</Cap>
    </>
  );
};

// ---------------------------------------------------------------- the map sheets (S7-2, S7-3, S7-4)
const MapSheet: React.FC<{x: number; y: number; w?: number; h?: number; t?: string; o?: number; q?: number; children?: React.ReactNode; edge?: string}> = ({x, y, w = 200, h = 150, t = 'buffer[i] = 0;', o = 1, q = 0, children, edge}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, borderRadius: 6, background: '#e9e1cc', border: `2px solid ${edge || '#b8ab8a'}`, boxSizing: 'border-box', ...gridBg(w / 6, h / 5, 'rgba(120,100,60,0.25)'), boxShadow: '0 8px 20px rgba(0,0,0,0.4)'}}>
    {t ? <div style={{position: 'absolute', left: 0, right: 0, top: h / 2 - 16, textAlign: 'center', ...txt(Math.min(22, w / 9), 700, '#2a2d35', true)}}>{t}</div> : null}
    {children}
  </div>
);

// ---------------------------------------------------------------- S7-2 · A loop Kani can't finish
export const F21: React.FC = () => {
  const S = useS();
  const SW = 210, GAP = 8, SY = 700;
  const copiesAt = S.at('12.96s');
  // sheet k is laid at: first on "copies", second on "once", then about every 1.2 s, faster from "symbolic,"
  const sym = S.at('21.32s');
  const layAt = (k: number) => k === 0 ? copiesAt : k === 1 ? S.at('14.56s') : k === 2 ? S.at('14.56s') + 24 : k < 7 ? S.at('14.56s') + 24 + (k - 2) * 40 : sym + (k - 7) * 6;
  let n = 0; while (n < 400 && S.f >= layAt(n)) n++;
  const pan = S.on('21.32s') ? Math.max(0, (S.f - sym) * (SW + GAP) / 6 - 300) : 0;
  const counter = S.on('24.08s') ? Math.round(lerp(4600, 7400, S.lin('24.08s', 200))) : 0;
  const logs = S.on('21.32s') ? Math.min(30, Math.floor((S.f - sym) / 5) + 1) : 0;
  return (
    <>
      <H color={C.amber}>A loop Kani can't finish</H>
      <CodeCard x={100} y={230} w={880} s={23} gut lines={[
        {t: '#[cfg(kani)]', m: 'h'}, {t: ''}, {t: '#[kani::proof]', m: 'h'}, {t: 'fn check_initialize_prefix() {', m: 'h'},
        {t: '    const LIMIT: usize = 10;', m: 'h', at: '2.36s'}, {t: '    let mut buffer: [u8; LIMIT] = [1; LIMIT];', m: 'h', at: '3.84s'},
        {t: '    let length = kani::any();', m: 'k', at: '6.44s'}, {t: '    kani::assume(length <= LIMIT);', m: 'h', at: '6.44s'},
        {t: '    initialize_prefix(length, &mut buffer);', m: 'c', at: '7.76s'}, {t: '}', m: 'h'},
      ]} />
      {S.on('10.00s') ? <div style={{position: 'absolute', left: 125, top: 230 + 2 + 11.5 + 33.35 + 3, width: 400, height: 28, borderRadius: 6, border: `2.5px dashed ${C.gold}`, opacity: S.lin('10.00s', 8)}} /> : null}
      {S.on('10.00s') ? <div style={{position: 'absolute', left: 540, top: 230 + 44, ...txt(22, 700, C.gold), opacity: S.lin('10.00s', 8)}}>← no bound yet</div> : null}
      <CBMC x={1120} y={240} s={0.9} at="s1" sat={<span style={{color: C.dim}}>SAT</span>} busy={['12.96s', S.dur]} />
      {S.on('17.12s') ? <div style={{position: 'absolute', left: 1120 + 234 * 0.78 + 8, top: 240 + 14 + 180 * 0.4, ...txt(22, 700, C.dim), opacity: S.lin('17.12s', 8)}}>← waiting</div> : null}
      <In at="11.80s" x={1440} y={250} from="fade">
        <div style={{position: 'relative', padding: '8px 16px', borderRadius: 10, border: `2px solid ${C.blue}`, background: rgba(C.blue, 0.1), ...txt(24, 700, C.text, true)}}>▶ run the loop
          <div style={{position: 'absolute', left: -6, right: -6, top: '50%', height: 4, background: C.red, transform: 'rotate(-8deg)'}} />
        </div>
      </In>
      <TimeChip x={1120} y={530} t="four minutes" at="27.60s" pending s={28} />
      {S.on('29.04s') ? <div style={{position: 'absolute', left: 1430, top: 520, width: 400, height: 60, borderRadius: 10, border: `3px dashed ${C.dim}`, opacity: S.lin('29.04s', 8), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(24, 600, C.dim)}}>no verdict</div> : null}
      {/* sheets laid edge to edge, the camera panning along them */}
      <div style={{position: 'absolute', left: 100, top: 0, width: 1720, height: 1080, overflow: 'hidden'}}>
        {Array.from({length: n}, (_, k) => {
          const x = k * (SW + GAP) - pan;
          if (x > 1720 || x < -SW) return null;
          const q = clamp01((S.f - layAt(k)) / 8);
          return <MapSheet key={k} x={x} y={SY - (1 - q) * 40} w={SW} h={150} o={q} />;
        })}
      </div>
      {S.on('12.96s') ? <Svg><Arrow x1={1240} y1={500} x2={200} y2={690} at="12.96s" color={rgba(C.text, 0.4)} w={3} bend={-60} dur={12} dash /></Svg> : null}
      {counter ? <div style={{position: 'absolute', left: 1400, top: 640, ...txt(30, 700, C.text)}}>sheet <span style={{fontFamily: MONO, color: C.amber}}>{counter.toLocaleString('en-US')}</span></div> : null}
      {logs > 0 ? (
        <div style={{position: 'absolute', left: 100, top: 880, width: 1720, height: 120, overflow: 'hidden', borderRadius: 12, background: '#0b0c10', border: `2px solid ${C.line}`, padding: '8px 18px', boxSizing: 'border-box'}}>
          <div style={{transform: `translateY(${-Math.max(0, logs - 3) * 34}px)`}}>
            {Array.from({length: logs}, (_, i) => <div key={i} style={{...txt(22, 500, '#c9ced8', true), lineHeight: '34px'}}>Unwinding loop …initialize_prefix.0 iteration …</div>)}
          </div>
        </div>
      ) : null}
      <Illus x={1640} y={640} at="24.08s" />
    </>
  );
};

// ---------------------------------------------------------------- S7-3 · The unwind bound
export const F22: React.FC = () => {
  const S = useS();
  const SX = 200, SY = 520, SW = 560, SH = 360;
  const cut = S.ease('9.52s', 14);
  const cairnC = S.on('17.92s') ? C.red : C.gold;
  const path = S.ease('17.92s', 20);
  const ripple = S.lin('25.12s', 26);
  return (
    <>
      <H color={C.gold}>The unwind bound</H>
      <CodeCard x={100} y={240} w={640} s={24} gut lines={[
        {t: '#[kani::unwind(1)]', m: 'h', at: '2.72s'}, {t: '#[kani::proof]', m: 'h'}, {t: 'fn check_initialize_prefix() {', m: 'h'}, {t: '    …', c: C.dim}, {t: '}', m: 'h'},
      ]} hl={[{at: '2.72s', a: 1, b: 1, c: C.gold}]} />
      <In at="6.56s" x={460} y={250} from="left"><div style={{...txt(26, 700, C.gold), padding: '2px 12px', borderRadius: 8, border: `2px solid ${C.gold}`, background: rgba(C.gold, 0.12)}}>deliberately too low</div></In>
      {S.on('8.80s') ? (
        <MapSheet x={SX} y={SY} w={SW} h={SH} t="" o={S.lin('8.80s', 10)}>
          {Array.from({length: 51}, (_, i) => {
            const c = i % 9, r = Math.floor(i / 9);
            const q = clamp01(ripple * 60 - (c + r) * 3);
            return q > 0 ? <div key={i} style={{position: 'absolute', left: 8 + c * 60, top: 10 + r * 58, width: 50, height: 48, borderRadius: 6, background: rgba(C.amber, 0.35 * q), border: `2px solid ${rgba(C.amber, q)}`, ...txt(26, 900, '#5a4210'), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>?</div> : null;
          })}
          <div style={{position: 'absolute', left: 16, top: SH / 2 - 18, ...txt(26, 700, '#2a2d35', true), opacity: 1 - ripple}}>buffer[i] = 0;</div>
        </MapSheet>
      ) : null}
      {cut > 0 ? <div style={{position: 'absolute', left: SX + SW - 3, top: SY - 20, width: 6, height: (SH + 40) * cut, background: C.gold, borderRadius: 3}} /> : null}
      {S.on('11.52s') ? <Cairn x={SX + SW} y={SY + SH + 24} b={S.ease('11.52s', 24)} c={cairnC} s={1.3} /> : null}
      {S.on('14.52s') ? <div style={{position: 'absolute', left: SX + SW + 50, top: SY + SH - 46, width: 330, ...txt(26, 700, cairnC), whiteSpace: 'normal', opacity: S.lin('14.52s', 10)}}>unwinding assertion: no path needs another pass</div> : null}
      {path > 0 ? <Svg><line x1={SX + 20} y1={SY + SH / 2 + 40} x2={lerp(SX + 20, SX + SW + 260, path)} y2={SY + SH / 2 + 40} stroke={C.red} strokeWidth={6} strokeDasharray="16 10" /></Svg> : null}
      <Readout x={800} y={240} w={1040} s={22} at="17.92s" rows={[
        ...entry(52, 'initialize_prefix.unwind.0', false, 'unwinding assertion loop 0', undefined, 'src/lib.rs:11:5 in function initialize_prefix'),
        {t: '...', c: C.dim}, sumRow(1, 52, '(51 undetermined)', '25.12s'), verRow(false, '25.12s'),
      ]} />
      <Cap at="22.40s" y={560} x={980} w={860} s={34} left>one copy is not the whole loop</Cap>
      {/* a three-symbol key */}
      {[['28.40s', 'ok', 'not passed'], ['29.36s', 'bad', 'not failed'], ['30.80s', 'q', 'not checked']].map(([k, kind, t], i) => S.on(k) ? (
        <div key={i} style={{position: 'absolute', left: 980 + i * 290, top: 930, display: 'flex', alignItems: 'center', gap: 14, opacity: S.lin(k, 8)}}>
          <div style={{position: 'relative', width: 54, height: 54}}><Mark x={0} y={0} s={54} kind={kind as any} at={k} />{kind !== 'q' ? <div style={{position: 'absolute', left: -4, top: 24, width: 62, height: 5, background: C.text, transform: 'rotate(-30deg)'}} /> : null}</div>
          <span style={{...txt(28, 700, kind === 'q' ? C.amber : C.text)}}>{t}</span>
        </div>
      ) : null)}
      <Illus x={SX} y={SY + SH + 40} at="8.80s" />
    </>
  );
};

// ---------------------------------------------------------------- S7-4 · Raise it
export const F23: React.FC = () => {
  const S = useS();
  const SW = 118, GAP = 6, SX = 100, SY = 570, SH = 150;
  const slip = S.ease('3.44s', 22);
  const slip2 = S.ease('11.36s', 18);
  const n = S.on('11.36s') ? 11 : S.on('8.24s') ? 10 : 0;
  const cairnX = SX + n * (SW + GAP) - GAP / 2;
  const cairnC = S.on('13.20s') ? C.green : S.on('9.60s') ? C.red : C.gold;
  const attrX = 100 + 2 + 26.4 + 15 * 14.4, attrY = 240 + 2 + 12 + 2;
  return (
    <>
      <H color={C.gold}>Raise it</H>
      <CodeCard x={100} y={240} w={640} s={24} gut lines={[
        {t: '#[kani::unwind(1)]', m: 'h', dim: '3.44s'}, {t: '#[kani::proof]', m: 'h'}, {t: 'fn check_initialize_prefix() {', m: 'h'}, {t: '    …', c: C.dim}, {t: '}', m: 'h'},
      ]} />
      <Term x={800} y={240} w={1040} s={22} at="1.92s" rows={[{t: `cargo kani --harness check_initialize_prefix --unwind ${S.on('11.36s') ? '11' : '10'}`, cmd: true, at: '1.92s'}]} />
      {/* the amendment slips */}
      {S.on('3.44s') ? (
        <div style={{position: 'absolute', left: lerp(800 + 30 + 54 * 13.2, attrX - 6, slip), top: lerp(296, attrY, slip) - bell(slip) * 60, transform: `rotate(${lerp(-12, -4, slip)}deg)`, padding: '0 8px', background: '#f3efe6', borderRadius: 3, boxShadow: '0 4px 10px rgba(0,0,0,0.5)', ...txt(24, 800, '#23262d', true), lineHeight: '30px'}}>10</div>
      ) : null}
      {S.on('11.36s') ? (
        <div style={{position: 'absolute', left: lerp(800 + 30 + 54 * 13.2, attrX - 4, slip2), top: lerp(296, attrY + 2, slip2) - bell(slip2) * 60, transform: `rotate(${lerp(10, 3, slip2)}deg)`, padding: '0 8px', background: '#fffaf0', borderRadius: 3, boxShadow: '0 4px 10px rgba(0,0,0,0.5)', ...txt(24, 800, '#23262d', true), lineHeight: '30px'}}>11</div>
      ) : null}
      {/* the initialize_prefix loop, file lines 11 to 13 */}
      <In at="s1" x={800} y={350} w={700}>
        <div style={{display: 'flex', borderRadius: 14, background: '#111318', border: `2px solid ${C.line}`, padding: '10px 0'}}>
          <div style={{width: 60, textAlign: 'right', paddingRight: 14}}>{[11, 12, 13].map(n => <div key={n} style={{...txt(24, 500, C.dim, true), lineHeight: '36px'}}>{n}</div>)}</div>
          <div>{['    for i in 0..=length {', '        buffer[i] = 0;', '    }'].map((t, i) => (
            <div key={i} style={{...txt(24, 500, C.blue, true), whiteSpace: 'pre', lineHeight: '36px', position: 'relative'}}>{t}
              {i === 1 && S.on('18.00s') ? <div style={{position: 'absolute', left: 8 * 14.4, top: 31, width: 14 * 14.4 * S.ease('18.00s', 10), height: 4, background: C.red}} /> : null}
            </div>
          ))}</div>
        </div>
      </In>
      {/* the sheets */}
      {Array.from({length: n}, (_, k) => <MapSheet key={k} x={SX + k * (SW + GAP)} y={SY} w={SW} h={SH} t="" o={k === 10 ? S.lin('11.36s', 8) : S.lin('8.24s', 6, k)} edge={k === 10 ? C.gold : undefined} />)}
      {n ? <Cairn x={cairnX} y={SY + SH + 26} c={cairnC} s={1.1} /> : null}
      {S.on('9.60s') && !S.on('11.36s') ? <Svg><line x1={SX + 20} y1={SY + 100} x2={lerp(SX + 20, cairnX + 160, S.ease('9.60s', 16))} y2={SY + 100} stroke={C.red} strokeWidth={5} strokeDasharray="14 9" /></Svg> : null}
      {S.on('9.60s') && !S.on('11.36s') ? <div style={{position: 'absolute', left: cairnX + 30, top: SY + SH + 10, ...txt(24, 700, C.red, true), opacity: S.lin('9.60s', 10, 10)}}>unwinding assertion loop 0</div> : null}
      {S.on('13.20s') ? <div style={{position: 'absolute', left: cairnX + 40, top: SY + SH - 10, ...txt(24, 700, C.green), opacity: S.lin('13.20s', 8)}}>no path crosses</div> : null}
      {S.on('14.24s') ? <Pin x={SX + 10 * (SW + GAP) + SW / 2} y={SY + SH / 2} p={S.sp('14.24s')} flag={S.on('25.92s') ? 'the real bug' : undefined} fs={26} /> : null}
      {S.on('21.92s') ? <div style={{position: 'absolute', left: SX + 10 * (SW + GAP) - 60, top: SY - 44, ...txt(24, 700, C.gold), opacity: S.lin('21.92s', 8)}}>pass 11 ({mo('i = 10')})</div> : null}
      <Readout x={100} y={800} w={1240} s={22} at="14.24s" rows={[sumRow(1, 52), {t: 'Failed Checks: index out of bounds: the length is less than or equal to the given index'}, {t: ' File: "src/lib.rs", line 12, in initialize_prefix'}]} />
      <Illus x={1660} y={SY + SH + 30} at="8.24s" />
    </>
  );
};

// ---------------------------------------------------------------- S7-5 · Pause: how high to unwind
export const F24: React.FC = () => {
  const S = useS();
  const eqOut = S.ease('0.32s', 14);
  const BX = 900, BY = 250, P = 62;
  const ten = S.lin('5.20s', 10);
  return (
    <>
      <H color={C.gold}>Pause: how high to unwind</H>
      <In at={0} x={100} y={240} w={720}>
        <div style={{borderRadius: 14, background: '#111318', border: `2px solid ${C.line}`, padding: '12px 22px'}}>
          <div style={{...txt(26, 500, C.text, true), whiteSpace: 'pre', lineHeight: '40px'}}>
            <span style={{color: '#d6a8e8'}}>for</span> i <span style={{color: '#d6a8e8'}}>in</span> 0..<span style={{display: 'inline-block', width: 15.6 * (1 - eqOut), overflow: 'hidden', verticalAlign: 'bottom', transform: `translateY(${-eqOut * 30}px)`, opacity: 1 - eqOut, color: C.gold}}>=</span>length {'{'}
          </div>
          <div style={{...txt(26, 500, C.text, true), whiteSpace: 'pre', lineHeight: '40px'}}>{'    buffer[i] = 0;'}</div>
          <div style={{...txt(26, 500, C.text, true), whiteSpace: 'pre', lineHeight: '40px'}}>{'}'}</div>
        </div>
      </In>
      <CodeCard x={100} y={440} w={560} s={24} gut lines={[
        {t: S.on('26.58s') ? '#[kani::unwind(11)]' : S.on('7.60s') ? '#[kani::unwind(10)]' : '#[kani::unwind(…)]', m: 'h'}, {t: '#[kani::proof]', m: 'h'}, {t: 'fn check_initialize_prefix() { … }', m: 'h'},
      ]} hl={[{at: '7.60s', a: 1, b: 1, c: C.gold, until: '14.88s'}, {at: '26.58s', a: 1, b: 1, c: C.green, until: 's4'}]} />
      {/* the footprints of the fixed loop: ten, none past the end */}
      {ten > 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: ten}}>
        {Array.from({length: 10}, (_, i) => <div key={i} style={{position: 'absolute', left: BX + i * P, top: BY, width: 54, height: 44, borderRadius: 6, border: `2px solid ${C.blue}`, background: rgba(C.blue, 0.25), ...txt(22, 700, C.text, true), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>0</div>)}
        {Array.from({length: 10}, (_, i) => <Foot key={'f' + i} x={BX + i * P + 27} y={BY + 80 + (i % 2 ? 10 : 0)} c={rgba(C.text, 0.7)} flip={i % 2 === 1} s={0.7} />)}
        <div style={{position: 'absolute', left: BX + 10 * P + 4, top: BY - 6, width: 4, height: 110, background: C.dim}} />
        <div style={{position: 'absolute', left: BX, top: BY + 118, ...txt(24, 600, C.dim)}}>at most 10 passes, none past the end</div>
      </div> : null}
      <In at="14.88s" x={700} y={440} w={820} from="fade">
        <div style={{padding: '16px 24px', borderRadius: 16, border: `3px solid ${C.amber}`, background: rgba(C.amber, 0.1), ...txt(32, 700, C.text), whiteSpace: 'normal'}}>The loop now runs at most 10 times. With {mo('unwind(10)')}, what does Kani report?</div>
      </In>
      <Ring x={1760} y={160} />
      <Readout x={100} y={640} w={900} s={22} at="s2" out="26.58s" rows={[{t: 'Failed Checks: unwinding assertion loop 0', c: M.bad, at: '19.46s'}, sumRow(1, 37, '(36 undetermined)', '22.54s')]} />
      <Readout x={100} y={640} w={900} s={22} at="27.54s" rows={[sumRow(0, 37, '(1 unreachable)'), verRow(true)]} />
      {/* waymarkers: ten sections, eleven posts */}
      {S.on('30.02s') ? (
        <div style={{opacity: S.lin('30.02s', 10)}}>
          <Waymarks x={220} y={900} w={1300} n={10} p={S.on('32.10s') ? S.lin('32.10s', 36) * 10 : 0} lastLit={S.lin('33.38s', 10)} first="test: go on?" sign={S.on('36.26s') ? 'loop over' : undefined} />
        </div>
      ) : null}
      {S.on('32.10s') ? <div style={{position: 'absolute', left: 100, top: 912, ...txt(24, 600, C.dim), opacity: S.lin('32.10s', 10)}}>passes</div> : null}
      <Cap at="38.66s" y={680} x={1060} w={760} s={40} c={C.gold}>unwind = most passes + 1</Cap>
      <Illus x={1640} y={960} at="30.02s" />
    </>
  );
};

// ---------------------------------------------------------------- S7-6 · Where a bound can come from
export const F25: React.FC = () => {
  const S = useS();
  const TX = [700, 1000, 1330, 1680], TY = 660;
  const names = ['check_a', 'check_b', 'check_initialize_prefix', 'check_d'];
  const NB = {x: 100, y: 260, w: 470, h: 440};
  const stops = S.on('31.68s');
  return (
    <>
      <H color={C.gold}>Where a bound can come from</H>
      {/* the camp */}
      {TX.map((x, i) => (
        <React.Fragment key={i}>
          <In at={0} d={i * 3} x={0} y={0} from="fade"><Tent x={x} y={TY} c={C.teal} w={160} /></In>
          <In at={0} d={i * 3 + 4} x={x - 200} y={TY + 14} w={400} from="fade"><div style={{textAlign: 'center', ...txt(i === 2 ? 22 : 24, 700, C.teal, true)}}>{names[i]}</div></In>
          {stops && i !== 2 ? <div style={{position: 'absolute', left: x + 30, top: TY - 170, opacity: S.lin('31.68s', 8)}}>
            <svg width={30} height={64}><line x1={3} y1={2} x2={3} y2={62} stroke={C.text} strokeWidth={3} /><path d="M4,3 L28,10 L4,18 Z" fill={C.red} /></svg>
          </div> : null}
        </React.Fragment>
      ))}
      {stops ? <div style={{position: 'absolute', left: 620, top: TY - 230, ...txt(24, 700, C.red), opacity: S.lin('31.68s', 8)}}>unwinding assertion</div> : null}
      <Illus x={1680} y={150} />
      {/* the pennant */}
      {S.on('3.44s') ? (
        <div style={{position: 'absolute', left: TX[2] - 3, top: TY - 210, opacity: S.lin('3.44s', 8)}}>
          <div style={{width: 5, height: 110, background: C.text}} />
          <div style={{position: 'absolute', left: 5, top: 110 * (1 - S.ease('3.44s', 18)) * 0.6, padding: '4px 12px', borderRadius: '0 10px 10px 0', background: C.gold, ...txt(22, 800, C.bg, true)}}>#[kani::unwind(11)]</div>
        </div>
      ) : null}
      <In at="5.28s" x={TX[2] - 160} y={TY - 268} w={320} from="fade"><div style={{textAlign: 'center', ...txt(26, 700, C.gold)}}>lives with the harness</div></In>
      {/* the noticeboard */}
      <In at="7.48s" x={NB.x} y={NB.y} w={NB.w} h={NB.h} from="left">
        <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: '#5b4632', border: '4px solid #3d2e20'}} />
        <div style={{position: 'absolute', left: 20, top: 16, right: 20, padding: '10px 14px', background: '#f3efe6', borderRadius: 4, ...txt(26, 800, '#23262d', true)}}>--default-unwind 11</div>
        {S.on('27.08s') ? <div style={{position: 'absolute', left: 14, right: 14, top: 150, padding: '10px 12px', background: '#fffaf0', borderRadius: 4, opacity: S.lin('27.08s', 8), transform: `rotate(${-2 + 2 * S.ease('27.08s', 12)}deg)`}}>
          <div style={{...txt(20, 700, '#5a5f6a')}}>Cargo.toml</div>
          <div style={{...txt(22, 600, '#23262d', true)}}>[workspace.metadata.kani.flags]</div>
          <div style={{...txt(22, 600, '#23262d', true)}}>default-unwind = "1"</div>
        </div> : null}
      </In>
      <Svg>
        {TX.map((x, i) => {
          const k = '9.68s';
          if (!S.on(k)) return null;
          const p = S.ease(k, 16, i * 3);
          const stop = i === 2 && S.on('13.84s');
          const ex = stop ? x - 30 : x;
          const ey = stop ? TY - 200 : TY - 60;
          return <line key={i} x1={NB.x + NB.w} y1={NB.y + 50} x2={lerp(NB.x + NB.w, ex, p)} y2={lerp(NB.y + 50, ey, p)} stroke={C.gold} strokeWidth={3} strokeDasharray="10 8" opacity={0.85} />;
        })}
        {S.on('18.40s') ? <line x1={760} y1={830} x2={lerp(760, TX[2], S.ease('18.40s', 16))} y2={lerp(830, TY + 40, S.ease('18.40s', 16))} stroke={C.gold} strokeWidth={5} /> : null}
      </Svg>
      {S.on('13.84s') ? <div style={{position: 'absolute', left: TX[2] - 290, top: TY - 140, ...txt(22, 700, C.gold), opacity: S.lin('13.84s', 8)}}>attribute wins</div> : null}
      <Term x={100} y={830} w={1240} s={22} at="15.92s" rows={[
        {t: S.on('18.40s') ? 'cargo kani --unwind 11 --harness check_initialize_prefix' : 'cargo kani --unwind 11', cmd: true, at: '15.92s'},
        {t: 'error: the following required arguments were not provided: --harness <HARNESS_FILTER>', c: M.bad, at: '17.84s', out: '18.40s'},
      ]} />
      <In at="21.28s" x={1380} y={860} from="left"><div style={{...txt(28, 700, C.gold), padding: '4px 14px', borderRadius: 8, border: `2px solid ${C.gold}`, background: rgba(C.gold, 0.1)}}>while you experiment</div></In>
      <Cap at="33.68s" y={960} x={1380} w={460} s={30} left>until it states a real bound</Cap>
    </>
  );
};
