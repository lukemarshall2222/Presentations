// Part 3, a first proof: slides 6-10-1, 6-10-2, 6-10-3, 6-11-1, 6-11-2, 6-12-1 and 6-13-1.
import React from 'react';
import {fisheye} from '@remotion/effects/fisheye';
import {linearProgressivePixelate} from '@remotion/effects/linear-progressive-pixelate';
import {C, FONT, MONO, rgba, useS, In, T, Svg, Arrow, Ring, Num} from '../kit';
import {CodeCard, Term, Stamp, TimeChip, paintRust} from '../kani';
import {Fx} from '../fx';
import {Parser, PARSE_FIXED, ByteBox, Fan, FIELD, Cap, mix, interpolate, CL} from '../motifs';
import {HARNESS} from './a';

const lineY = (y: number, s: number, i: number, title = true) => y + 2 + (title ? s * 0.72 * 1.25 + s * 0.68 + 1 : 0) + s * 0.5 + s * 1.45 * (i + 0.5);

// ---------------------------------------------------------------- 6-10-1 · The recipe (pause beat 1)
export const S0301: React.FC = () => {
  const S = useS();
  const X = 860, Y = 290, s = 25;
  const steps: [string, string, number[]][] = [['r1', '1 · every input', [2, 3, 4]], ['r2', '2 · call it', [5]], ['r3', '3 · claim nothing (yet)', [6]]];
  const lines = [
    {t: HARNESS[0], m: 'h' as const}, {t: HARNESS[1], m: 'h' as const},
    {t: HARNESS[2], m: 'h' as const, at: 'r1'}, {t: HARNESS[3], m: 'h' as const, at: S.at('r1') + 5}, {t: HARNESS[4], m: 'h' as const, at: S.at('r1') + 10},
    {t: HARNESS[5], m: 'h' as const, at: 'r2'},
    {t: '    // assert!(…)  nothing yet', m: '' as const, at: 'r3', c: rgba(C.dim, 0.8)},
    {t: HARNESS[6], m: 'h' as const},
  ];
  return (
    <>
      <CodeCard x={X} y={Y} w={960} s={s} gut title="harness" lines={lines} />
      {steps.map(([k, t, ls], i) => (
        <React.Fragment key={k}>
          <In at={k} x={110} y={260 + i * 150} w={520} from="left">
            <div style={{fontFamily: FONT, fontSize: 36, fontWeight: 800, color: C.teal, background: rgba(C.teal, 0.12), border: `3px solid ${C.teal}`, borderRadius: 16, padding: '18px 26px'}}>{t}</div>
          </In>
          <Svg>
            {ls.map((li, j) => {
              const visIdx = li; // all earlier lines are shown by then
              return <Arrow key={j} x1={640} y1={300 + i * 150} x2={X - 6} y2={lineY(Y, s, visIdx)} at={k} d={8 + j * 3} color={rgba(C.teal, 0.7)} w={3} head={false} bend={i === 2 ? -20 : 0} />;
            })}
          </Svg>
        </React.Fragment>
      ))}
      {S.on('r3') ? <div style={{position: 'absolute', left: X + 70, top: lineY(Y, s, 6) - 22, width: 700, height: 44, border: `2px dashed ${rgba(C.dim, 0.6)}`, borderRadius: 8, opacity: S.lin('r3', 10)}} /> : null}
      <In at="q" x={110} y={780} w={1700} from="up">
        <div style={{textAlign: 'center', fontFamily: FONT, fontSize: 48, fontWeight: 800, color: C.text}}>This harness asserts nothing. <span style={{color: C.amber}}>Will Kani report anything, and why?</span></div>
      </In>
      <Ring x={1760} y={150} />
    </>
  );
};

// ---------------------------------------------------------------- 6-10-2 · Checks you didn't write
export const S0302: React.FC = () => {
  const S = useS();
  const X = 520, Y = 180, s = 22;
  // the check sites in the first version of parse (card lines, 1-based): indexes, the from_be_bytes indexes, the addition, the slice
  const sites = [{l: 6, t: 'index'}, {l: 10, t: 'index'}, {l: 11, t: 'index ×2'}, {l: 12, t: 'add'}, {l: 12, t: 'slice', red: true}];
  return (
    <>
      <Stamp x={1430} y={200} ok={false} at="stamp" sum=" ** 1 of 53 failed" s={30} />
      <Parser x={X} y={Y} w={920} s={s} at={0} />
      {sites.map((st, i) => {
        if (!S.on('marks', i * 6)) return null;
        const p = S.sp('marks', i * 6);
        const green = S.on('marks', 50 + i * 8) && !st.red;
        const red = st.red && S.on('red');
        const col = red ? C.red : green ? C.green : C.amber;
        const dup = sites.slice(0, i).filter(o => o.l === st.l).length;
        const x = X - 54 - dup * 40, y = lineY(Y, s, st.l - 1) - 16;
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, transform: `scale(${p})`}}>
            <div style={{width: 32, height: 32, borderRadius: 16, background: rgba(col, 0.2), border: `3px solid ${col}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 18, fontWeight: 800, color: col}}>{red ? '✗' : green ? '✓' : '?'}</div>
          </div>
        );
      })}
      <In at="marks" x={110} y={300} w={300} from="left">
        <T s={26} w={700} c={C.dim}>checks Kani makes on its own</T>
        <div style={{fontFamily: MONO, fontSize: 110, fontWeight: 700, color: C.amber, lineHeight: 1.1}}><Num at="marks" to={53} dp={0} dur={50} /></div>
        <T s={26} w={700} c={C.dim}>in this run</T>
        <T s={30} w={800} c={C.text} style={{marginTop: 18}}>you wrote: 0</T>
      </In>
      <In at="red" d={10} x={1440} y={460} w={420} from="up">
        <div style={{background: rgba(C.red, 0.1), border: `3px solid ${C.red}`, borderRadius: 14, padding: '14px 20px', fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text}}>one buffer lies about its length: the slice reads past the end</div>
      </In>
      <Cap at="marks" d={70} y={930} s={32}>every index, every sum, every slice: assertions Kani writes for you</Cap>
    </>
  );
};

// ---------------------------------------------------------------- 6-10-3 · Read the counterexample, then fix it
export const S0303: React.FC = () => {
  const S = useS();
  const red = [0x01, 0xff, 0x00, 0x05, 0xff, 0xff, 0xff, 0xff];
  const B = 118, G = 16, SX = 120, SY = 230, FX = 60, FW = 1600, FH = 220;
  const cx = (i: number) => SX + i * (B + G) + B / 2;
  // the lens travels field by field
  const pts: [string, number][] = [['v', cx(0)], ['f', cx(1)], ['len', (cx(2) + cx(3)) / 2], ['body', (cx(4) + cx(7)) / 2 + 60]];
  let lx = pts[0][1];
  pts.forEach(([k, x], i) => { if (i > 0) lx = mix(lx, x, S.ease(k, 16)); });
  const on = S.lin('v', 10) * (1 - S.lin('fix', 14));
  const labels: [string, string, number, string][] = [['v', 'version 1', cx(0), FIELD[0]], ['f', 'flags 255', cx(1), FIELD[1]], ['len', 'length 5', (cx(2) + cx(3)) / 2, FIELD[2]], ['body', 'only 4 bytes', (cx(4) + cx(7)) / 2, C.red]];
  const lines = [
    {t: '    let flags = buf[1];', m: 'c' as const},
    {t: '    let body_len = u16::from_be_bytes([buf[2], buf[3]]) as usize;', m: 'c' as const},
    {t: '    if buf.len() - 4 < body_len {', m: 'c' as const, at: 'fix'},
    {t: '        return None;', m: 'c' as const, at: S.at('fix') + 4},
    {t: '    }', m: 'c' as const, at: S.at('fix') + 8},
    {t: '    let body = &buf[4..4 + body_len];', m: 'c' as const},
  ];
  return (
    <>
      <Fx x={FX} y={SY - 30} w={FW} h={FH} effects={on > 0.02 ? [fisheye({center: [(lx - FX) / FW, 0.5], radius: 0.16, fieldOfView: 1.6 * on, zoom: 1 + 0.35 * on} as any)] : []}>
        <div style={{position: 'absolute', left: SX - FX, top: 30, display: 'flex', gap: G}}>
          {red.map((b, i) => <ByteBox key={i} b={b} i={i} s={B} c={i >= 4 ? C.slate : undefined} />)}
          <ByteBox b={null} s={B} ghost />
        </div>
      </Fx>
      {labels.map(([k, t, x, c]) => (
        <In key={k} at={k} d={6} x={x - 150} y={SY + B + 22} w={300} from="fade"><T s={30} w={800} c={c} center>{t}</T></In>
      ))}
      <CodeCard x={330} y={500} w={1260} s={24} gut title="src/lib.rs · parse (excerpt)" lines={lines} at="fix" hl={[{at: S.at('fix') + 10, a: 3, b: 5, c: C.green}]} />
      <In at="fix" d={24} x={1060} y={455} w={700} from="fade">
        <span style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.gold, background: rgba(C.gold, 0.14), border: `2px solid ${C.gold}`, borderRadius: 8, padding: '3px 12px'}}>buf.len() - 4: safe, length ≥ 4 checked above</span>
      </In>
      <Svg><Arrow x1={cx(7)} y1={SY + B + 70} x2={1300} y2={lineY(500, 24, 3)} at="again" color={C.red} w={5} bend={-60} /></Svg>
      <In at="again" d={10} x={1330} y={lineY(500, 24, 3) - 20} from="fade"><T s={26} w={800} c={C.green}>turned back</T></In>
      <Stamp x={330} y={830} ok at="again" d={16} sum=" ** 0 of 55 failed" s={28} />
      <TimeChip x={900} y={860} t="a couple of minutes' work" at="again" d={28} />
    </>
  );
};

// ---------------------------------------------------------------- shared: the fixed parser, line by line, with coverage
type Cov = {l: number; a: number; b: number};
const COV_ROWS = ['8:1 - 9:21', '10:16 - 10:20', '11:5 - 13:20', '13:24 - 13:36', '14:16 - 14:20', '15:5 - 18:32', '19:16 - 19:20', '20:5 - 22:20', '22:24 - 22:41', '22:45 - 22:58', '23:16 - 23:20', '24:5 - 25:54', '26:1 - 26:2'];
const UNC: Cov[] = [{l: 13, a: 24, b: 36}, {l: 14, a: 16, b: 20}, {l: 22, a: 24, b: 41}, {l: 22, a: 45, b: 58}, {l: 23, a: 16, b: 20}];
const rowLines = (r: string) => { const m = /^(\d+):\d+ - (\d+):/.exec(r)!; return [+m[1], +m[2]]; };
/** The fixed parse, file lines 7–26, drawn row by row so regions can be washed or pixelated. */
const CovPanel: React.FC<{x: number; y: number; s: number; wash?: (l: number) => number; pix?: (k: number) => number}> = ({x, y, s, wash, pix}) => {
  const lh = s * 1.45, cw = s * 0.6, padL = s * 3.2;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 880, borderRadius: 16, background: '#111318', border: `2px solid ${C.line}`, overflow: 'hidden', paddingBottom: 10}}>
      <div style={{fontFamily: MONO, fontSize: s * 0.75, fontWeight: 700, color: C.dim, padding: `${s * 0.34}px ${s * 0.8}px`, borderBottom: `1px solid ${C.line}`, background: C.panel}}>src/lib.rs</div>
      {PARSE_FIXED.map((t, i) => {
        const L = i + 7;
        const w = wash ? wash(L) : 0;
        const spans = UNC.map((u, k) => ({...u, k})).filter(u => u.l === L);
        let shown = t;
        if (pix) spans.forEach(u => { if (pix(u.k) > 0.02) shown = shown.slice(0, u.a - 1) + ' '.repeat(u.b - u.a) + shown.slice(u.b - 1); });
        return (
          <div key={i} style={{position: 'relative', height: lh, background: rgba(C.green, 0.14 * w)}}>
            <div style={{position: 'absolute', left: 6, width: s * 2.2, textAlign: 'right', fontFamily: MONO, fontSize: s * 0.8, lineHeight: `${lh}px`, color: rgba(C.dim, 0.6)}}>{L}</div>
            <div style={{position: 'absolute', left: padL, fontFamily: MONO, fontSize: s, lineHeight: `${lh}px`, whiteSpace: 'pre', color: i === 0 ? C.dim : C.text}}>{i === 0 ? shown : paintRust(shown, i)}</div>
            {pix ? spans.map(u => {
              const p = pix(u.k);
              if (p <= 0.02) return null;
              const w2 = (u.b - u.a) * cw + 8;
              return (
                <div key={u.k} style={{position: 'absolute', left: padL + (u.a - 1) * cw - 4, top: 0}}>
                  <Fx x={0} y={0} w={w2} h={lh} effects={[linearProgressivePixelate({start: [0, 0.5], end: [1, 0.5], startBlockSize: Math.max(1, 1 + 5 * p), endBlockSize: Math.max(1, 1 + 13 * p)})]}>
                    <div style={{position: 'absolute', left: 0, top: 0, width: w2, height: lh, background: rgba(C.red, 0.18 * p)}} />
                    <div style={{position: 'absolute', left: 4, top: 0, fontFamily: MONO, fontSize: s, lineHeight: `${lh}px`, whiteSpace: 'pre', color: C.text}}>{t.slice(u.a - 1, u.b - 1)}</div>
                  </Fx>
                </div>
              );
            }) : null}
          </div>
        );
      })}
    </div>
  );
};

// ---------------------------------------------------------------- 6-11-1 · Coverage (pause beat 2)
const HARN_COV = (assumeAt?: string) => [
  {t: '#[kani::proof]', m: 'h' as const}, {t: 'fn parse_any_buffer() {', m: 'h' as const},
  {t: '    let bytes: [u8; 8] = kani::any();', m: 'h' as const}, {t: '    let len: usize = kani::any_where(|n| *n <= 8);', m: 'h' as const},
  {t: '    let buf = &bytes[..len];', m: 'h' as const},
  ...(assumeAt ? [{t: '    kani::assume(buf.first() == Some(&1));', m: 'h' as const, at: assumeAt}] : []),
  {t: '    let _ = parse(buf);', m: 'h' as const}, {t: '}', m: 'h' as const},
];
export const S0304: React.FC = () => {
  const S = useS();
  const t0 = S.at('cov');
  const washOf = (L: number) => {
    let w = 0;
    COV_ROWS.forEach((r, i) => { const [a, b] = rowLines(r); if (L >= a && L <= b) w = Math.max(w, S.lin(t0 + 8 + i * 5, 8)); });
    return w;
  };
  return (
    <>
      <Stamp x={100} y={150} ok at={0} s={24} sum=" ** 0 of 55 failed" rot={0} />
      <CovPanel x={100} y={250} s={19} wash={washOf} />
      <Term x={1020} y={250} w={800} s={17} at="cov" title="cargo kani --coverage -Z source-coverage" rows={[
        {t: 'Source-based code coverage results:', c: C.text},
        {t: 'src/lib.rs (parse)', c: C.dim},
        ...COV_ROWS.map((r, i) => ({t: ` * ${r} COVERED`, c: C.green, at: t0 + 8 + i * 5})),
      ]} />
      <CodeCard x={1020} y={690} w={620} s={16} gut title="harness" lines={HARN_COV('assume')} at="assume" d={-12} />
      <In at="assume" d={10} x={1560} y={660} from="fade"><span style={{fontFamily: FONT, fontSize: 22, fontWeight: 800, color: C.bg, background: C.gold, borderRadius: 6, padding: '2px 10px'}}>for now</span></In>
      <Fan x={1660} y={695} at="assume" n={9} s={13} rows={9} colW={0} step={1} keep={b => b[0] === 1} drop="narrow" />
      <In at="q" x={100} y={950} w={1720} from="up">
        <div style={{textAlign: 'center', fontFamily: FONT, fontSize: 42, fontWeight: 800, color: C.text}}>It still verifies. <span style={{color: C.amber}}>What will coverage show?</span></div>
      </In>
      <Ring x={1760} y={150} />
    </>
  );
};

// ---------------------------------------------------------------- 6-11-2 · Green, and silent about half the parser
export const S0305: React.FC = () => {
  const S = useS();
  const t0 = S.at('unc');
  const pix = (k: number) => S.ease('unc', 26, 14 + k * 8);
  const covIdx = new Set([3, 4, 8, 9, 10]);
  return (
    <>
      <Stamp x={100} y={150} ok at={0} s={24} sum=" ** 0 of 99 failed" rot={0} />
      <CovPanel x={100} y={250} s={19} pix={pix} />
      <Term x={1020} y={250} w={800} s={17} at={0} title="with kani::assume(first byte == 1)" rows={[
        {t: 'src/lib.rs (parse)', c: C.dim},
        ...COV_ROWS.map((r, i) => covIdx.has(i) ? {t: ` * ${r} UNCOVERED`, c: C.red, at: t0 + [3, 4, 8, 9, 10].indexOf(i) * 8} : {t: ` * ${r} COVERED`, c: rgba(C.green, 0.6)}),
      ]} />
      <Cap at="green" y={665} x={1020} w={800} s={30}>an assume is a promise the proof never checks</Cap>
      <In at="aside" x={1020} y={740} w={800} from="up">
        <div style={{borderRadius: 14, border: `2px solid ${C.line}`, background: '#111318', padding: '14px 20px'}}>
          <T s={22} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>a first draft of the harness</T>
          <div style={{fontFamily: MONO, fontSize: 21, marginTop: 8, color: C.text, whiteSpace: 'pre'}}>{paintRust('    let buf: [u8; 8] = kani::any();', 'a')}</div>
          <div style={{fontFamily: MONO, fontSize: 21, color: C.red, marginTop: 6}}> * 10:16 - 10:20 UNCOVERED</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 6}}>
            <div style={{fontFamily: MONO, fontSize: 21, color: C.text, whiteSpace: 'pre'}}>{'10 |         return '}</div>
            <Fx x={0} y={0} w={90} h={30} style={{position: 'relative'}} effects={S.on('aside', 20) ? [linearProgressivePixelate({start: [0, 0.5], end: [1, 0.5], startBlockSize: Math.max(1, 1 + 4 * S.ease('aside', 20, 20)), endBlockSize: Math.max(1, 1 + 10 * S.ease('aside', 20, 20))})] : []}>
              <div style={{fontFamily: MONO, fontSize: 21, color: C.text, lineHeight: '30px'}}>None;</div>
            </Fx>
            <T s={22} w={600} c={C.dim}>an 8-byte array is never shorter than 4</T>
          </div>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- 6-12-1 · Start at one
export const S0306: React.FC = () => {
  const S = useS();
  const five = S.on('five', 8);
  const B = 110, G = 14, SX = 140, SY = 640;
  const w1 = B + 12, w5 = 4 * (B + G) + 70;
  const bw = mix(w1, w5, S.ease('five', 24, 8));
  const flag = S.on('flag') ? S.lin('flag', 10) * (1 - S.lin('five', 10, 8)) : 0;
  const harn = [
    {t: '#[kani::proof]', m: 'h' as const},
    {t: `#[kani::unwind(${five ? 5 : 1})]`, m: 'h' as const, at: 'one'},
    {t: 'fn checksum_any_body() {', m: 'h' as const},
    {t: '    // … any buffer of up to 8 bytes …', m: '' as const, c: C.dim},
    {t: '    if let Some((_, body)) = parse(buf) {', m: 'h' as const},
    {t: '        let _ = checksum(body);', m: 'h' as const},
    {t: '    }', m: 'h' as const}, {t: '}', m: 'h' as const},
  ];
  return (
    <>
      <CodeCard x={100} y={170} w={760} s={23} gut title="the body goes on to a checksum" at="loop" lines={[
        'pub fn checksum(body: &[u8]) -> u8 {', '    let mut sum: u8 = 0;', '    for b in body {', '        sum = sum.wrapping_add(*b);', '    }', '    sum', '}',
      ].map(t => ({t, m: 'c' as const}))} hl={[{at: 'loop', a: 3, b: 5}]} />
      <CodeCard x={960} y={170} w={860} s={23} gut title="harness" lines={harn} at="loop" d={8} marks={S.on('one') ? [{at: five ? S.at('five') + 8 : S.at('one'), line: 2, a: 15, b: 16, c: C.gold}] : []} />
      <In at="loop" d={14} x={SX} y={SY + B + 58} from="fade"><T s={26} w={700} c={C.dim}>the body: at most 4 bytes</T></In>
      {[0, 1, 2, 3].map(i => <In key={i} at="loop" d={16 + i * 2} x={SX + i * (B + G)} y={SY}><ByteBox b={[0x10, 0x20, 0x30, 0x40][i]} i={9} s={B} c={C.blue} /></In>)}
      {S.on('one') ? (
        <div style={{position: 'absolute', left: SX - 6, top: SY - 18, width: bw, height: B + 36, border: `6px solid ${C.gold}`, borderRadius: 14, boxSizing: 'border-box', opacity: S.lin('one', 10), transform: `translateY(${(1 - S.sp('one')) * -60}px)`}}>
          <div style={{position: 'absolute', left: -6, top: -44, whiteSpace: 'nowrap', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.gold}}>{five ? '4 turns + exit = 5' : 'unwind 1'}</div>
        </div>
      ) : null}
      {flag > 0 ? (
        <div style={{position: 'absolute', left: SX + w1 + 4, top: SY - 110, opacity: flag}}>
          <svg width={60} height={120}><line x1={6} y1={10} x2={6} y2={118} stroke={C.red} strokeWidth={5} /><path d="M8 12 L52 26 L8 40 Z" fill={C.red} /></svg>
          <div style={{position: 'absolute', left: 64, top: 0, width: 640, fontFamily: MONO, fontSize: 22, color: C.red}}>unwinding assertion loop 0<br /><span style={{color: C.dim}}>src/lib.rs:30:5 · could still go round</span></div>
        </div>
      ) : null}
      <Stamp x={900} y={640} ok={false} at="flag" out={S.at('five') + 8} s={26} sum=" ** 1 of 119 failed (118 undetermined)" />
      <TimeChip x={900} y={760} t="under a second" at="flag" d={6} out={S.at('five') + 8} c={C.red} />
      <Stamp x={900} y={640} ok at="five" d={30} s={26} sum=" ** 0 of 119 failed (1 unreachable)" />
      <TimeChip x={900} y={760} t="about half a second" at="five" d={36} c={C.green} />
      <Cap at="five" d={70} y={900} s={32}>a fast red answer is a harness you can build on</Cap>
    </>
  );
};

// ---------------------------------------------------------------- 6-13-1 · Then say what should be true
export const S0307: React.FC = () => {
  const S = useS();
  const X = 100, Y = 170, s = 24;
  const harn = [
    {t: '#[kani::proof]', m: 'h' as const}, {t: 'fn parse_any_buffer() {', m: 'h' as const},
    {t: '    let bytes: [u8; 8] = kani::any();', m: 'h' as const}, {t: '    let len: usize = kani::any_where(|n| *n <= 8);', m: 'h' as const},
    {t: '    let buf = &bytes[..len];', m: 'h' as const}, {t: '    if let Some((h, body)) = parse(buf) {', m: 'h' as const},
    {t: '        assert!(body.len() == h.body_len);', m: 'h' as const, at: 'a1'},
    {t: '        assert!(4 + h.body_len <= buf.len());', m: 'h' as const, at: 'a2'},
    {t: '        assert!(h.version == 1 || h.version == 2);', m: 'h' as const, at: 'a3'},
    {t: '    }', m: 'h' as const}, {t: '}', m: 'h' as const},
  ];
  const C1 = C.gold, C2 = C.violet;
  const marks = [
    {at: S.at('a1') + 10, line: 7, a: 16, b: 26, c: C1}, {at: S.at('a1') + 22, line: 7, a: 30, b: 40, c: C2},
    {at: S.at('a2') + 10, line: 8, a: 16, b: 30, c: C1}, {at: S.at('a2') + 22, line: 8, a: 34, b: 43, c: C2},
    {at: S.at('a3') + 10, line: 9, a: 16, b: 48, c: C1},
  ];
  const sent: [string, React.ReactNode][] = [
    ['a1', <><span style={{color: C1}}>the body</span> is exactly as long as <span style={{color: C2}}>the header says</span></>],
    ['a2', <><span style={{color: C1}}>it</span> fits in <span style={{color: C2}}>the buffer</span></>],
    ['a3', <><span style={{color: C1}}>only versions 1 and 2</span> get through</>],
  ];
  const lift = S.ease('next', 34, 10);
  return (
    <>
      <CodeCard x={X} y={Y} w={1000} s={s} gut title="harness" lines={harn} marks={marks} />
      {sent.map(([k, t], i) => {
        const y0 = lineY(Y, s, 6 + i) - 26;
        const x1 = 1290, y1 = 720 + i * 46;
        return (
          <In key={k} at={k} d={14} x={mix(1150, x1, lift)} y={mix(y0 - 40 + i * 30, y1, lift)} w={700} from="right">
            <div style={{fontFamily: lift > 0.5 ? MONO : FONT, fontSize: mix(32, 18, lift), fontWeight: 700, color: lift > 0.5 ? rgba(C.text, 0.8) : C.text, fontStyle: lift > 0.5 ? undefined : 'italic', border: lift > 0.5 ? `2px dashed ${rgba(C.blue, 0.7)}` : undefined, borderRadius: 8, padding: lift > 0.5 ? '2px 10px' : 0}}>
              {lift > 0.5 ? ['debug_assert!(body.len() == body_len);', 'debug_assert!(4 + body_len <= buf.len());', 'debug_assert!(version == 1 || version == 2);'][i] : t}
            </div>
          </In>
        );
      })}
      <Stamp x={120} y={640} ok at="green" s={30} sum=" ** 0 of 61 failed" />
      <In at="green" d={10} x={120} y={780} w={900} from="fade"><T s={30} w={700}>for every buffer of up to 8 bytes</T></In>
      {S.on('next') ? (
        <div style={{position: 'absolute', left: 1220, top: 650, width: 660, height: 260, borderRadius: 16, border: `2px solid ${rgba(C.blue, 0.6)}`, background: rgba(C.blue, 0.06), opacity: S.lin('next', 12)}}>
          <div style={{fontFamily: MONO, fontSize: 20, color: C.blue, padding: '10px 16px'}}>{'pub fn parse(buf: &[u8]) -> … {'}</div>
          <div style={{position: 'absolute', left: 16, bottom: 10, fontFamily: MONO, fontSize: 20, color: C.blue}}>{'    Some((Header { … }, body))'}</div>
        </div>
      ) : null}
      <In at="next" d={20} x={1220} y={612} from="fade"><T s={20} w={700} c={C.dim}>next step (a sketch)</T></In>
      <Cap at="next" d={46} y={940} s={30}>inside the parser, every harness that calls it checks them</Cap>
    </>
  );
};
