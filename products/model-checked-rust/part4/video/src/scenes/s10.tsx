// Scenes for section 10: Concrete playback (S10-1 four bytes as four faders, S10-2 halve-and-double as a shift,
// S10-3 a test sliding into the file and its fingerprint, S10-4 playback that must match the recording).
import React from 'react';
import {vibrance} from '@remotion/effects/vibrance';
import {contourLines} from '@remotion/effects/contour-lines';
import {C, FONT, MONO, rgba, useS, In, Svg, rnd} from '../kit';
import {CodeCard, Stamp, Mark, paintRust} from '../kani';
import {Fx, Illus} from '../fx';
import {Shell, Mono, Cloud, Transport, Lamp, Note, LockIcon, HARNESS, mix, clamp01, mixHex} from '../motifs';

type K = string | number;

/** Plain code lines at a fixed pitch; each line fades in on its own key, so nothing below it moves. */
const Lines: React.FC<{lines: {t: string; at?: K; d?: number; c?: string}[]; s: number; lh: number; hl?: (i: number) => number; pad?: number}> = ({lines, s, lh, hl, pad = 20}) => {
  const S = useS();
  return (
    <>
      {lines.map((ln, i) => {
        const o = ln.at === undefined ? 1 : S.on(ln.at, ln.d || 0) ? S.lin(ln.at, 10, ln.d || 0) : 0;
        const h = hl ? hl(i) : 0;
        return (
          <div key={i} style={{position: 'relative', height: lh, opacity: o, background: h > 0 ? rgba(C.gold, 0.16 * h) : undefined}}>
            {h > 0 ? <div style={{position: 'absolute', left: 0, top: 0, width: 5, height: '100%', background: rgba(C.gold, h)}} /> : null}
            <div style={{fontFamily: MONO, fontSize: s, lineHeight: `${lh}px`, whiteSpace: 'pre', color: ln.c || C.text, paddingLeft: pad}}>{ln.c ? ln.t || ' ' : paintRust(ln.t || ' ', 'L' + i)}</div>
          </div>
        );
      })}
    </>
  );
};

// ---------------------------------------------------------------- S10-1 · The input, as a test
const T26 = [
  '/// Test generated for harness `check_estimate_size`',
  '///',
  '/// Check for `assertion`: "Oh no, a failing corner case!"',
  '',
  '#[test]',
  'fn kani_concrete_playback_check_estimate_size_6323293968261416923() {',
  '    let concrete_vals: Vec<Vec<u8>> = vec![',
  '        // 1023',
  '        vec![255, 3, 0, 0],',
  '    ];',
  '    kani::concrete_playback_run(concrete_vals, check_estimate_size);',
  '}',
];
const T26AT = ['17.04s', '17.04s', '17.60s', '15.20s', '15.20s', '17.04s', '20.80s', '20.80s', '20.80s', '20.80s', '20.80s', '17.04s'];
const P26 = {x: 100, y: 560, w: 1060, s: 24, lh: 33.6, pad: 14};
const p26line = (i: number) => P26.y + 2 + P26.pad + (i - 1) * P26.lh; // top of 1-based line i
const p26col = (c: number) => P26.x + 2 + 20 + c * P26.s * 0.6; // 0-based column
const BYTES = [255, 3, 0, 0];
const WEIGHTS = ['×1', '×256', '×65,536', '×16,777,216'];

const TestPanel26: React.FC<{landed: number}> = ({landed}) => {
  const S = useS();
  const w = (a: K, b: K) => (S.on(a) && !S.on(b) ? S.lin(a, 8) : 0);
  const hl = (i: number) => {
    const l = i + 1;
    if (l === 1 || l === 6) return w('17.04s', '17.60s');
    if (l === 3) return w('17.60s', '20.80s');
    if (l >= 7 && l <= 10) return w('20.80s', '23.44s');
    if (l === 9) return 0;
    return 0;
  };
  const lines = T26.map((t, i) => ({t, at: T26AT[i], d: i === 10 ? 4 : 0, c: i === 7 && landed > 0 ? mixHex('#7f8796', C.red, landed) : undefined}));
  return (
    <div style={{boxSizing: 'border-box', width: P26.w, borderRadius: 16, background: '#111318', border: `2px solid ${C.line}`, padding: `${P26.pad}px 0`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}}>
      <Lines lines={lines} s={P26.s} lh={P26.lh} hl={hl} />
    </div>
  );
};

export const F26: React.FC = () => {
  const S = useS();
  const replay = S.on('0.80s') ? S.ease('0.80s', 12) : 0;
  // the one red value: lifts out of the cloud, later drops onto the // 1023 comment
  const CL0 = {x: 760, y: 170, w: 400, h: 190};
  const ri = 23;
  const r0 = {x: CL0.x + rnd('c26x' + ri) * CL0.w, y: CL0.y + rnd('c26y' + ri) * CL0.h};
  const lift = S.on('7.28s') ? S.ease('7.28s', 16) : 0;
  const drop = S.on('36.96s') ? S.ease('36.96s', 20, 8) : 0;
  const r1 = {x: r0.x + 40, y: 140};
  const r2 = {x: p26col(15) + 18, y: p26line(8) + P26.lh / 2};
  const rx = drop > 0 ? mix(r1.x, r2.x, drop) : mix(r0.x, r1.x, lift);
  const ry = drop > 0 ? mix(r1.y, r2.y, drop) - 120 * Math.sin(Math.PI * drop) : mix(r0.y, r1.y, lift);
  const landed = drop >= 1 ? S.lin('36.96s', 8, 28) : 0;
  // the faders
  const C0 = {x: 1210, y: 560, w: 610, h: 430};
  const cx = (i: number) => C0.x + 85 + i * 147;
  const TOP = 660, BOT = 850;
  const con = S.on('23.44s') ? S.ease('23.44s', 16) : 0;
  const fly = S.on('23.44s') ? S.ease('23.44s', 18) : 0;
  const setAt = ['28.72s', '30.08s', '30.64s', '31.04s'];
  const lvl = (i: number) => {
    const v0 = 0.35 + 0.3 * rnd('fd' + i);
    const p = S.on(setAt[i]) ? S.ease(setAt[i], 14) : 0;
    return mix(v0, BYTES[i] === 0 ? 0 : Math.max(0.06, BYTES[i] / 255), p);
  };
  const wts = (i: number) => (S.on('34.72s', i * 4) ? S.lin('34.72s', 10, i * 4) : 0);
  const sum = S.on('36.96s') ? S.lin('36.96s', 10) : 0;
  const sum2 = S.on('36.96s', 14) ? S.lin('36.96s', 10, 14) : 0;
  // vibrance: the generated test, muted, swells to full colour (38.88 → 41.48 s), then settles back to neutral and leaves
  const v1 = S.on('38.88s') ? S.lin('38.88s', S.at('41.48s') - S.at('38.88s')) : 0;
  const v2 = S.on('41.48s') ? S.lin('41.48s', 10) : 0;
  const winOn = S.on('38.88s') && !(S.on('41.48s') && v2 >= 1);
  const amount = Math.max(-1, Math.min(1, v2 > 0 ? 0.4 * (1 - v2) : -0.5 + 0.9 * v1));
  const muted = !S.on('38.88s');
  const ph = T26.length * P26.lh + 2 * P26.pad + 4;
  return (
    <>
      <div style={{position: 'absolute', left: 1572, top: 40}}><Transport x={0} y={0} sc={0.5} r={replay} /></div>
      <CodeCard x={100} y={150} w={560} s={26} title="refresher.rs" at="3.36s" lines={HARNESS.map(t => ({t, m: 'h' as const}))} />
      <Stamp x={100} y={430} ok={false} at="3.36s" s={28} />
      {S.on('5.20s') ? <Svg><Cloud x={CL0.x} y={CL0.y} w={CL0.w} h={CL0.h} n={70} p={S.lin('5.20s', 20)} seed="c26" r={6} /></Svg> : null}
      {S.on('7.28s') ? (
        <Svg>
          <circle cx={rx} cy={ry} r={11 * Math.min(1, S.lin('7.28s', 6))} fill={C.red} />
          {drop < 1 ? <circle cx={rx} cy={ry} r={20} fill="none" stroke={rgba(C.red, 0.6)} strokeWidth={3} /> : null}
        </Svg>
      ) : null}
      <Shell x={760} y={400} s={24} at="9.68s" parts={[
        {t: 'kani refresher.rs ', at: '9.68s'},
        {t: '-Z concrete-playback', at: '9.68s', d: 15, c: C.orange, lock: true},
        {t: ' --concrete-playback=', at: '9.68s', d: 32},
        {t: 'print', at: '9.68s', d: 50, hl: '13.12s', hc: C.gold},
      ]} />
      {/* the printed test */}
      {S.on('s2') ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('s2', 8)}}>
          <Fx x={P26.x} y={P26.y} w={P26.w} h={ph} effects={winOn ? [vibrance({amount})] : []} style={{filter: muted ? 'saturate(0.25) brightness(0.92)' : undefined}}>
            <TestPanel26 landed={landed} />
          </Fx>
        </div>
      ) : null}
      {/* four bytes as four faders */}
      {fly > 0 && fly < 1 ? <Mono x={mix(p26col(8), C0.x + 160, fly)} y={mix(p26line(9), C0.y - 46, fly)} s={24} c={C.gold} w={700} style={{opacity: 1 - fly * 0.8}}>vec![255, 3, 0, 0]</Mono> : null}
      {con > 0 ? (
        <div style={{position: 'absolute', left: C0.x, top: C0.y, width: C0.w, height: C0.h, opacity: con, transform: `scale(${0.85 + 0.15 * con})`, transformOrigin: 'top left'}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: 'linear-gradient(180deg, #2f3540, #23272f)', border: `2px solid ${rgba(C.slate, 0.6)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}} />
        </div>
      ) : null}
      {con > 0 ? <Illus x={C0.x + C0.w - 170} y={C0.y - 44} /> : null}
      {con > 0 ? BYTES.map((b, i) => {
        const v = lvl(i);
        const ky = mix(BOT, TOP, v);
        const set = S.on(setAt[i]) ? S.lin(setAt[i], 8) : 0;
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: cx(i) - 4, top: TOP, width: 8, height: BOT - TOP, borderRadius: 4, background: '#0b0c10', opacity: con}} />
            {[0, 0.25, 0.5, 0.75, 1].map((q, j) => <div key={j} style={{position: 'absolute', left: cx(i) + 14, top: mix(BOT, TOP, q) - 1, width: 14, height: 2, background: rgba(C.slate, 0.6), opacity: con}} />)}
            <div style={{position: 'absolute', left: cx(i) - 30, top: ky - 12, width: 60, height: 24, borderRadius: 6, background: set > 0 ? mixHex('#5a606c', C.gold, set) : '#5a606c', border: `2px solid ${rgba(C.text, 0.4)}`, opacity: con}} />
            <div style={{position: 'absolute', left: cx(i) - 70, width: 140, top: C0.y + 26, textAlign: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: set > 0 ? C.gold : C.dim, opacity: con * (0.4 + 0.6 * set)}}>{set > 0 ? String(b) : '·'}</div>
            <div style={{position: 'absolute', left: cx(i) - 75, width: 150, top: BOT + 20, textAlign: 'center', fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.teal, opacity: wts(i)}}>{WEIGHTS[i]}</div>
          </React.Fragment>
        );
      }) : null}
      {sum > 0 ? (
        <div style={{position: 'absolute', left: C0.x, width: C0.w, top: C0.y + C0.h - 62, textAlign: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, opacity: sum}}>
          255 + 768 <span style={{color: C.red, opacity: sum2}}>= 1023</span>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S10-2 · Reading the values
const H27 = (x: number, y: number) => ({col: (c: number) => x + 2 + 28 * 0.8 + c * 28 * 0.6, line: (l: number) => y + 2 + 14 + (l - 1) * 28 * 1.45, lh: 28 * 1.45});
/** A row of bit cells; p1 shifts it one place right (the lowest bit drops off, a 0 enters on top), p2 shifts it back (a 0 returns at the bottom). */
const BitRow: React.FC<{x: number; y: number; bits: string; p1: number; p2: number; o?: number; P?: number}> = ({x, y, bits, p1, p2, o = 1, P = 52}) => {
  const n = bits.length;
  const shift = p1 - p2;
  const cell = (key: string, b: string, slot: number, op: number, dy = 0, col?: string) => op <= 0.01 ? null : (
    <div key={key} style={{position: 'absolute', left: x + slot * P, top: y + dy, width: P - 6, height: 56, boxSizing: 'border-box', borderRadius: 8, border: `2px solid ${col || (b === '1' ? rgba(C.blue, 0.8) : rgba(C.slate, 0.6))}`, background: col ? rgba(col, 0.18) : b === '1' ? rgba(C.blue, 0.16) : '#1a1d24', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: col || (b === '1' ? C.text : C.dim), textAlign: 'center', lineHeight: '52px', opacity: op * o}}>{b}</div>
  );
  return (
    <>
      {bits.split('').map((b, i) => i === n - 1 ? cell('o' + i, b, i + shift, 1 - p1, 44 * p1) : cell('o' + i, b, i + shift, 1))}
      {cell('top', '0', -1 + shift, p1 * (1 - p2))}
      {cell('ret', '0', n - 1 + shift, p2, 0, C.amber)}
      {/* group gaps every four bits */}
    </>
  );
};
export const F27: React.FC = () => {
  const S = useS();
  const HX = 100, HY = 150;
  const G = H27(HX, HY);
  const boxes = S.on('10.64s') ? S.lin('10.64s', 10, 10) : 0;
  const A1 = S.on('20.40s') ? S.ease('20.40s', 10) : 0, A2 = S.on('20.40s', 14) ? S.ease('20.40s', 10, 14) : 0;
  const copy = S.on('26.76s') ? S.ease('26.76s', 8) : 0;
  const B1 = S.on('26.76s', 6) ? S.ease('26.76s', 10, 6) : 0, B2 = S.on('27.56s') ? S.ease('27.56s', 10) : 0;
  const X0 = 330;
  const bx = (l: number) => ({x: G.col(12) - 3, y: G.line(l) - 1, w: 14 * 28 * 0.6 + 6, h: G.lh + 2});
  return (
    <>
      <CodeCard x={HX} y={HY} w={760} s={28} lines={[
        '#[cfg(kani)]', '#[kani::proof]', 'fn proof_harness() {',
        {t: '    let a: u8 = kani::any();', at: '5.04s'},
        {t: '    let b: u16 = kani::any();', at: '7.04s'},
        {t: '    assert!(a / 2 * 2 == a &&', at: '10.64s'},
        {t: '            b / 2 * 2 == b);', at: '10.64s'},
        '}',
      ]} hl={[{at: '34.48s', a: 5, b: 5, c: C.red}]} marks={[{at: '34.48s', line: 5, a: 8, b: 9, c: C.red}]} />
      {boxes > 0 ? [6, 7].map(l => {
        const b = bx(l);
        const col = l === 6 ? (S.on('22.00s') ? C.green : C.slate) : (S.on('32.64s') ? C.red : C.slate);
        return <div key={l} style={{position: 'absolute', left: b.x, top: b.y, width: b.w, height: b.h, boxSizing: 'border-box', border: `3px solid ${col}`, borderRadius: 8, opacity: boxes}} />;
      }) : null}
      <Mark x={G.col(30)} y={G.line(6) - 4} s={44} kind="ok" at="22.00s" />
      <Mark x={G.col(30)} y={G.line(7) - 2} s={44} kind="bad" at="32.64s" />
      {/* the printed values */}
      <CodeCard x={960} y={150} w={760} s={26} at="s1" lines={[
        'let concrete_vals: Vec<Vec<u8>> = vec![',
        {t: '    // 254', at: '13.84s'},
        {t: '    vec![254],', at: '13.84s'},
        {t: '    // 65535', at: '15.52s'},
        {t: '    vec![255, 255],', at: '15.52s'},
        '];',
      ]} />
      <Note x={1260} y={226} at="13.84s" d={8} s={24} c={C.blue} mono>a: u8</Note>
      <Note x={1340} y={302} at="15.52s" d={8} s={24} c={C.blue} mono>b: u16</Note>
      {/* 254: halve and double */}
      {S.on('s2') ? <Mono x={100} y={596} s={34} c={C.text} w={700} style={{opacity: S.lin('s2', 10)}}>254</Mono> : null}
      {S.on('s2') ? <BitRow x={X0} y={590} bits="11111110" p1={A1} p2={A2} o={S.lin('s2', 10)} /> : null}
      {A1 > 0 ? <Mono x={X0 + 9 * 52 + 20} y={548} s={24} c={C.dim} style={{opacity: A1 * (1 - A2)}}>a / 2</Mono> : null}
      {A2 > 0 ? <Mono x={X0 + 9 * 52 + 20} y={548} s={24} c={C.dim} style={{opacity: A2}}>a / 2 * 2</Mono> : null}
      {S.on('22.00s') ? <Mono x={X0 + 9 * 52 + 20} y={600} s={30} c={C.green} w={700} style={{opacity: S.lin('22.00s', 10)}}>= 254</Mono> : null}
      {/* 65535: the lowest 1 drops off */}
      {S.on('s3') ? <Mono x={100} y={736} s={34} c={C.text} w={700} style={{opacity: S.lin('s3', 10)}}>65535</Mono> : null}
      {S.on('s3') ? <BitRow x={X0} y={730} bits="1111111111111111" p1={0} p2={0} o={S.lin('s3', 10)} /> : null}
      {copy > 0 ? <BitRow x={X0} y={mix(730, 860, copy)} bits="1111111111111111" p1={B1} p2={B2} o={copy} /> : null}
      {B1 > 0 ? <Mono x={X0 + 16 * 52 + 20} y={872} s={24} c={C.dim} style={{opacity: B1 * (1 - B2)}}>b / 2</Mono> : null}
      {B2 > 0 ? <Mono x={X0 + 16 * 52 + 20} y={872} s={24} c={C.dim} style={{opacity: B2 * (1 - (S.on('30.56s') ? S.lin('30.56s', 8) : 0))}}>b / 2 * 2</Mono> : null}
      {S.on('30.56s') ? <Mono x={100} y={866} s={34} c={C.amber} w={700} style={{opacity: S.lin('30.56s', 10)}}>65534</Mono> : null}
      {S.on('30.56s') ? <Mono x={128} y={796} s={34} c={C.red} w={800} style={{opacity: S.lin('30.56s', 10, 6)}}>!=</Mono> : null}
      {S.on('s2') ? <Illus x={1600} y={960} /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S10-3 · Into your source, and run it
const FILE28 = [
  '#[cfg(kani)]', '#[kani::proof]', 'fn proof_harness() {', '    let a: u8 = kani::any();', '    let b: u16 = kani::any();',
  '    assert!(a / 2 * 2 == a &&', '            b / 2 * 2 == b);', '}', '',
  '/// Test generated for harness `proof_harness`', '///', '/// Check for `assertion`: "assertion failed: a / 2 * 2 == a && b / 2 * 2 == b"', '',
  '#[test]', 'fn kani_concrete_playback_proof_harness_1932303812715308806() {', '    let concrete_vals: Vec<Vec<u8>> = vec![',
  '        // 254', '        vec![254],', '        // 65535', '        vec![255, 255],', '    ];',
  '    kani::concrete_playback_run(concrete_vals, proof_harness);', '}',
];
const TESTNAME = 'kani_concrete_playback_proof_harness_1932303812715308806';
// the hash at the end of the test name, mod 1000 (the shader adds seed × 0.137 to pixel coordinates in f32, so a u32-sized seed flattens the field)
const SEED28 = 806; // 1932303812715308806 mod 1000
const Print: React.FC<{c: string}> = ({c}) => (
  <Fx w={220} h={280} effects={[contourLines({lineColor: c, lineWidth: 2, spacing: 10, scale: 110, complexity: 0.7, smoothness: 0.6, seed: SEED28, offsetX: 0, offsetY: 0, opacity: 1, maskToSourceAlpha: true})]}>
    <div style={{position: 'absolute', left: 24, top: 12, width: 172, height: 256, borderRadius: '50%', background: '#101216'}} />
  </Fx>
);
export const F28: React.FC = () => {
  const S = useS();
  const s = 24, lh = s * 1.45, gut = s * 0.6 * 3 + 30;
  const FX = 100, FW = 1010;
  const ins = S.on('6.88s') ? S.ease('6.88s', 16) : 0;
  const fold = S.on('s3') ? S.ease('s3', 16) : 0;
  const FY = mix(330, 140, ins);
  const termO = 1 - (S.on('6.88s') ? S.lin('6.88s', 10) : 0);
  const rowH = (l: number) => (l <= 8 ? lh : lh * (l === 12 ? 2 : 1) * ins * (1 - fold));
  const top = (l: number) => {
    let y = FY + 2 + s * 0.5;
    for (let k = 1; k < l; k++) y += rowH(k);
    return y;
  };
  const panelH = FILE28.reduce((a, _, i) => a + rowH(i + 1), 0) + lh * fold + s + 4;
  const lit6 = S.on('26.80s') ? S.lin('26.80s', 8) : 0;
  const step = S.on('35.92s') ? S.ease('35.92s', 10) : 0;
  const bp = S.on('31.28s') ? S.ease('31.28s', 12) : 0;
  const cmd = S.on('2.24s') ? 'inplace' : 'print';
  const cmdP = S.on('2.24s') ? S.lin('2.24s', 8) : 1;
  // fingerprints: on only from 11.28 s until the right side clears at s3
  const fpIn = S.on('11.28s') ? S.ease('11.28s', 10) : 0;
  const fp2 = S.on('11.28s', 10) ? S.ease('11.28s', 10, 10) : 0;
  const over = S.on('12.32s') ? S.ease('12.32s', 14) : 0;
  const gone2 = S.on('12.96s') ? S.lin('12.96s', 14) : 0;
  const clear = S.on('s3') ? S.lin('s3', 10) : 0;
  const fpOn = fpIn > 0 && clear < 1;
  const PX1 = 1310, PX2 = 1590, PY = 340;
  const pb = 'cargo kani playback -Z concrete-playback -- ' + TESTNAME;
  const pbN = S.on('16.16s') ? Math.round(pb.length * S.lin('16.16s', 40)) : 0;
  const out = [
    {t: '     Running unittests src/lib.rs (…)', at: '23.36s', d: 0},
    {t: '', at: '23.36s', d: 0},
    {t: 'running 1 test', at: '23.36s', d: 4},
    {t: `test ${TESTNAME} ... `, at: '25.12s', d: 0, fail: true},
    {t: '…', at: '25.12s', d: 6},
    {t: "thread '…' panicked at src/lib.rs:6:5:", at: '26.80s', d: 0, c: C.red},
    {t: 'assertion failed: a / 2 * 2 == a && b / 2 * 2 == b', at: '26.80s', d: 4},
    {t: '…', at: '26.80s', d: 8},
    {t: 'test result: FAILED. 0 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s', at: '26.80s', d: 14, res: true},
  ];
  return (
    <>
      {/* the command, print retyped as inplace, and its INFO lines */}
      {termO > 0 ? (
        <div style={{position: 'absolute', left: 100, top: 140, width: 1720, opacity: termO}}>
          <div style={{borderRadius: 14, background: '#0b0c10', border: `2px solid ${C.line}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)', overflow: 'hidden'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 8, padding: '6px 14px', background: C.panel, borderBottom: `1px solid ${C.line}`}}>
              {[C.red, C.amber, C.green].map((c, i) => <div key={i} style={{width: 10, height: 10, borderRadius: 99, background: rgba(c, 0.7)}} />)}
              <div style={{fontFamily: MONO, fontSize: 15, color: C.dim, marginLeft: 8}}>terminal</div>
            </div>
            <div style={{padding: '10px 17px'}}>
              <div style={{fontFamily: MONO, fontSize: 24, lineHeight: 1.45, whiteSpace: 'pre', color: C.text, display: 'flex', alignItems: 'center'}}>
                <span style={{color: C.green}}>$ </span><span style={{color: C.text}}>cargo kani </span><span style={{color: C.orange}}>-Z concrete-playback</span>
                <span style={{display: 'inline-block', position: 'relative', width: 26, height: 24}}><LockIcon s={22} /></span>
                <span style={{color: C.text}}> --concrete-playback=</span>
                <span style={{color: S.on('2.24s') ? C.gold : C.text, background: S.on('2.24s') ? rgba(C.gold, 0.2) : undefined, borderRadius: 4}}>{cmd.slice(0, Math.round(cmd.length * cmdP))}</span>
              </div>
              {S.on('6.00s') ? <div style={{fontFamily: MONO, fontSize: 22, lineHeight: 1.45, whiteSpace: 'pre', color: '#c9ced8', opacity: S.lin('6.00s', 6)}}>INFO: Now modifying the source code to include the concrete playback unit test:</div> : null}
              {S.on('6.00s', 4) ? <div style={{fontFamily: MONO, fontSize: 22, lineHeight: 1.45, whiteSpace: 'pre', color: '#c9ced8', opacity: S.lin('6.00s', 6, 4)}}>{`  - ${TESTNAME}.`}</div> : null}
            </div>
          </div>
        </div>
      ) : null}
      {/* src/lib.rs */}
      {S.on('s1') ? (
        <div style={{position: 'absolute', left: FX, top: FY, width: FW, height: panelH, boxSizing: 'border-box', borderRadius: 14, background: '#111318', border: `2px solid ${C.line}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)', overflow: 'hidden', opacity: S.lin('s1', 10)}}>
          <div style={{position: 'absolute', right: 14, top: 8, fontFamily: MONO, fontSize: 20, color: C.dim}}>src/lib.rs</div>
        </div>
      ) : null}
      {S.on('s1') ? FILE28.map((t, i) => {
        const l = i + 1, h = rowH(l);
        if (h < 0.5) return null;
        const y = top(l);
        const isNew = l > 8;
        const hl = l === 6 ? Math.max(lit6, step) : 0;
        return (
          <div key={i} style={{position: 'absolute', left: FX + 2, top: y, width: FW - 4, height: h, overflow: 'hidden', opacity: S.lin('s1', 10) * (isNew ? ins * (1 - fold) : 1), transform: isNew ? `translateX(${(1 - ins) * -60}px)` : undefined, background: hl > 0 ? rgba(step > 0 ? C.gold : C.red, 0.16 * hl) : isNew ? rgba(C.green, 0.07) : undefined}}>
            <div style={{display: 'flex', alignItems: 'flex-start', minHeight: lh}}>
              <div style={{flexShrink: 0, width: gut - 16, textAlign: 'right', paddingRight: 16, fontFamily: MONO, fontSize: s * 0.85, lineHeight: `${lh}px`, color: rgba(C.dim, 0.7)}}>{l}</div>
              <div style={{fontFamily: MONO, fontSize: s, lineHeight: `${lh}px`, whiteSpace: l === 12 ? 'pre-wrap' : 'pre', width: FW - gut - 30, color: C.text}}>{paintRust(t || ' ', 'f' + i)}</div>
            </div>
          </div>
        );
      }) : null}
      {fold > 0 ? <div style={{position: 'absolute', left: FX + gut, top: top(9) + 4, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, opacity: fold}}>⋯ the test, 15 lines (folded)</div> : null}
      {S.on('6.88s') ? (
        <div style={{position: 'absolute', left: 1170, top: 150, opacity: S.lin('6.88s', 10, 8) * (1 - clear), fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.text, padding: '4px 12px', borderRadius: 8, border: `2px solid ${rgba(C.green, 0.6)}`, background: '#16201b', whiteSpace: 'pre'}}>
          src/lib.rs | 15 <span style={{color: C.green}}>+++++++++++++++</span>
        </div>
      ) : null}
      {/* commit first; the undo arrow over the new lines */}
      <Note x={1170} y={214} at="8.16s" out="s3" s={28} c={C.slate}>commit first</Note>
      {S.on('10.00s') ? (
        <Svg style={{opacity: 0.6 * S.lin('10.00s', 10) * (1 - clear)}}>
          <path d={`M${FX + FW + 6},${top(23) + lh / 2} C${FX + FW + 80},${top(23)} ${FX + FW + 80},${top(9) + lh} ${FX + FW + 14},${top(9) + lh / 2}`} fill="none" stroke={C.slate} strokeWidth={4} strokeDasharray="10 8" />
          <path d={`M${FX + FW + 30},${top(9) + lh / 2 - 14} L${FX + FW + 12},${top(9) + lh / 2} L${FX + FW + 32},${top(9) + lh / 2 + 12}`} fill="none" stroke={C.slate} strokeWidth={4} />
        </Svg>
      ) : null}
      {S.on('10.00s') ? <div style={{position: 'absolute', left: FX + FW + 70, top: (top(9) + top(23)) / 2 - 16, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.slate, opacity: 0.8 * S.lin('10.00s', 10) * (1 - clear)}}>undo</div> : null}
      {/* fingerprints: contourLines, seeded from the hash */}
      {fpOn ? (
        <>
          <div style={{position: 'absolute', left: PX1, top: PY, opacity: fpIn * (1 - clear)}}><Print c={C.teal} /></div>
          <div style={{position: 'absolute', left: mix(PX2, PX1, over), top: PY, opacity: fp2 * (1 - 0.45 * over) * (1 - gone2) * (1 - clear)}}><Print c={C.gold} /></div>
        </>
      ) : null}
      {fpIn > 0 && clear < 1 ? <div style={{position: 'absolute', left: PX1 - 30, width: 280, top: PY - 44, textAlign: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.teal, opacity: fpIn * (1 - clear)}}>run 1</div> : null}
      {fp2 > 0 && clear < 1 ? <div style={{position: 'absolute', left: mix(PX2, PX1, over) - 30, width: 280, top: PY - 44 + 30 * over, textAlign: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.gold, opacity: fp2 * (1 - over) * (1 - clear)}}>run 2</div> : null}
      {fpIn > 0 && clear < 1 ? <Mono x={PX1 - 60} y={PY + 296} s={22} c={C.dim} style={{opacity: fpIn * (1 - clear)}}>…_1932303812715308806</Mono> : null}
      {S.on('12.96s') && clear < 1 ? <Note x={1300} y={700} at="12.96s" s={28} c={C.slate}>identical test, not added</Note> : null}
      {fpIn > 0 && clear < 1 ? <div style={{position: 'absolute', left: 1640, top: 790, opacity: fpIn * (1 - clear)}}><Illus x={0} y={0} /></div> : null}
      {/* playback */}
      {S.on('16.16s') ? (
        <div style={{position: 'absolute', left: 100, top: 520, width: 1720, opacity: S.lin('16.16s', 8)}}>
          <div style={{borderRadius: 14, background: '#0b0c10', border: `2px solid ${C.line}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)', overflow: 'hidden'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 8, padding: '6px 14px', background: C.panel, borderBottom: `1px solid ${C.line}`}}>
              {[C.red, C.amber, C.green].map((c, i) => <div key={i} style={{width: 10, height: 10, borderRadius: 99, background: rgba(c, 0.7)}} />)}
              <div style={{fontFamily: MONO, fontSize: 15, color: C.dim, marginLeft: 8}}>terminal</div>
            </div>
            <div style={{padding: '10px 17px'}}>
              <div style={{fontFamily: MONO, fontSize: 22, lineHeight: 1.45, whiteSpace: 'pre', color: C.text, display: 'flex', alignItems: 'center'}}>
                <span style={{color: C.green}}>$ </span>
                <span style={{color: C.text}}>{pb.slice(0, Math.min(pbN, 20))}</span>
                <span style={{color: C.orange}}>{pb.slice(20, Math.max(20, Math.min(pbN, 40)))}</span>
                {pbN >= 40 ? <span style={{display: 'inline-block', position: 'relative', width: 26, height: 22}}><LockIcon s={20} /></span> : null}
                <span style={{color: C.text}}>{pb.slice(40, Math.max(40, pbN))}</span>
              </div>
              {out.map((r, i) => S.on(r.at, r.d) ? (
                <div key={i} style={{fontFamily: MONO, fontSize: 22, lineHeight: 1.45, whiteSpace: 'pre', color: r.c || '#c9ced8', opacity: S.lin(r.at, 6, r.d)}}>
                  {r.res ? <><span style={{color: '#c9ced8'}}>test result: </span><span style={{color: C.red, fontWeight: 700}}>FAILED</span><span style={{color: '#c9ced8'}}>{r.t.slice(19)}</span></> : r.t || ' '}
                  {r.fail ? <span style={{color: C.red, fontWeight: 700}}>FAILED</span> : null}
                </div>
              ) : <div key={i} style={{height: 22 * 1.45}} />)}
            </div>
          </div>
        </div>
      ) : null}
      {/* breakpoint, debuggers, a step */}
      {bp > 0 ? <div style={{position: 'absolute', left: FX + 10, top: mix(top(6) - 60, top(6) + lh / 2 - 9, bp), width: 18, height: 18, borderRadius: 99, background: C.red, boxShadow: `0 0 12px ${C.red}`, opacity: Math.min(1, bp * 2)}} /> : null}
      <Note x={1200} y={200} at="32.40s" s={28} c={C.text} mono>rust-gdb</Note>
      <Note x={1200} y={290} at="34.24s" s={28} c={C.text} mono>lldb</Note>
      {S.on('32.40s') ? <Mono x={1200} y={380} s={24} c={C.dim} style={{opacity: S.lin('32.40s', 10)}}>breakpoint at src/lib.rs:6</Mono> : null}
      {step > 0 ? (
        <Svg>
          <polygon points={`${FX + gut + 8},${mix(top(5), top(6), step) + 7} ${FX + gut + 8},${mix(top(5), top(6), step) + lh - 7} ${FX + gut + 28},${mix(top(5), top(6), step) + lh / 2}`} fill={C.gold} />
        </Svg>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S10-4 · Covers, and the limits
const ROSE = '#ff8fb8';
export const F29: React.FC = () => {
  const S = useS();
  const path = S.on('1.68s') ? S.ease('1.68s', 20) : 0;
  const clear2 = S.on('s3') ? S.lin('s3', 10) : 0;
  const tapeIn = S.on('14.80s') ? S.ease('14.80s', 22) : 0;
  const sel = S.on('16.64s') ? S.ease('16.64s', 12) : 0;
  const tag = S.on('17.52s') ? S.sp('17.52s', 0, {damping: 12, stiffness: 200}) : 0;
  const s2o = 1 - clear2;
  const L4 = {x: 100 + 2 + 20.8 + 58 * 15.6, y: 150 + 2 + 13 + 3 * 37.7 + 19};
  const DX = 760, DY = 690;
  return (
    <>
      <CodeCard x={100} y={150} w={960} s={26} lines={[
        {t: '#[kani::proof]', m: 'h'}, {t: 'fn find_corner() {', m: 'h'}, {t: '    let x: u32 = kani::any();', m: 'h'},
        {t: '    kani::cover!(x > 1022 && x < 1024, "the corner case");', c: ROSE}, {t: '}', m: 'h'},
      ]} />
      <Svg>
        <Cloud x={1200} y={170} w={500} h={180} n={70} seed="c29" r={6} />
        {path > 0 ? <path d={`M1200,260 C1130,260 ${L4.x + 120},${L4.y} ${L4.x + 6},${L4.y}`} fill="none" stroke={ROSE} strokeWidth={4} strokeDasharray="1000" strokeDashoffset={1000 * (1 - path)} /> : null}
        {path > 0 ? <circle cx={1200} cy={260} r={9} fill={ROSE} /> : null}
      </Svg>
      {S.on('6.36s') ? <Mono x={100} y={392} s={26} c="#c9ced8" style={{opacity: S.lin('6.36s', 8)}}> - Status: <span style={{color: C.green, fontWeight: 700}}>SATISFIED</span></Mono> : null}
      <Mark x={440} y={382} s={44} kind="ok" at="6.36s" />
      <CodeCard x={100} y={460} w={660} s={24} at="8.96s" lines={[
        '/// Check for `cover`: "the corner case"', {t: '…', c: C.dim}, '        // 1023', '        vec![255, 3, 0, 0],',
      ]} hl={[{at: '8.96s', a: 3, b: 4, c: ROSE, until: 's2'}]} />
      {/* one test for each failing check (for example) */}
      {S.on('12.16s') ? [0, 1].map(i => {
        const x = 860 + i * 380, d = i * 6;
        const drop = S.on('12.16s', d + 6) ? S.ease('12.16s', 14, d + 6) : 0;
        return (
          <div key={i} style={{opacity: S.lin('12.16s', 8, d) * s2o}}>
            <div style={{position: 'absolute', left: x, top: 400, padding: '6px 14px', borderRadius: 10, border: `2px solid ${rgba(C.red, 0.7)}`, background: rgba(C.red, 0.1), fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.red}}>✗ failing check {i + 1}</div>
            <div style={{position: 'absolute', left: x, top: mix(420, 470, drop), opacity: drop, width: 300, boxSizing: 'border-box', padding: '10px 16px', borderRadius: 12, background: '#111318', border: `2px solid ${C.line}`}}>
              <div style={{fontFamily: MONO, fontSize: 24, color: C.text}}>#[test]</div>
              <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim}}>its own test</div>
            </div>
          </div>
        );
      }) : null}
      {S.on('12.16s') ? <div style={{opacity: s2o}}><Illus x={1620} y={402} t="for example" /></div> : null}
      {/* playback must match the recording */}
      {S.on('14.80s') ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('14.80s', 8) * s2o}}>
          <div style={{position: 'absolute', left: DX, top: DY, width: 900, height: 290, boxSizing: 'border-box', borderRadius: 18, background: 'linear-gradient(180deg, #2f3540, #23272f)', border: `2px solid ${rgba(C.slate, 0.6)}`}} />
          <div style={{position: 'absolute', left: DX + 30, top: DY + 30, width: 470, height: 170, boxSizing: 'border-box', borderRadius: 12, background: '#0b0c10', border: `2px solid ${C.line}`}} />
          <div style={{position: 'absolute', left: DX + 30, top: DY + 214, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, whiteSpace: 'nowrap'}}>playback deck</div>
          {/* the selector */}
          <div style={{position: 'absolute', left: DX + 540, top: DY + 30, width: 220, boxSizing: 'border-box', padding: '8px 0', borderRadius: 10, background: '#0b0c10', border: `2px solid ${sel > 0.5 ? C.green : C.line}`, textAlign: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: sel > 0.5 ? C.green : C.dim}}>{sel > 0.5 ? '0.68.0' : '?.??.?'}</div>
          <svg style={{position: 'absolute', left: DX + 590, top: DY + 100, overflow: 'visible'}} width={60} height={60}>
            <circle cx={30} cy={30} r={28} fill="#3d434f" stroke={C.slate} strokeWidth={3} />
            <line x1={30} y1={30} x2={30 + 22 * Math.sin((-60 + 150 * sel) * Math.PI / 180)} y2={30 - 22 * Math.cos((-60 + 150 * sel) * Math.PI / 180)} stroke={C.text} strokeWidth={5} strokeLinecap="round" />
          </svg>
          <Lamp x={DX + 720} y={DY + 130} r={16} on={sel} />
          <div style={{position: 'absolute', left: DX + 540, top: DY + 176, width: 330, height: 60, boxSizing: 'border-box', borderRadius: 10, border: `2px dashed ${rgba(C.slate, 0.7)}`}} />
        </div>
      ) : null}
      {S.on('14.80s') ? (
        <div style={{position: 'absolute', left: mix(100, DX + 40, tapeIn), top: DY + 40, width: 450, height: 150, boxSizing: 'border-box', borderRadius: 12, background: '#3a3f4a', border: `3px solid ${C.slate}`, opacity: S.lin('14.80s', 8) * s2o, padding: '14px 18px'}}>
          <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.text}}>recorded with</div>
          <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.gold}}>Kani 0.68.0</div>
          <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim}}>· these options</div>
        </div>
      ) : null}
      {tag > 0 ? (
        <div style={{position: 'absolute', left: DX + 548, top: mix(DY + 120, DY + 184, Math.min(1, tag)), padding: '4px 14px', borderRadius: 8, background: rgba(C.teal, 0.18), border: `2px solid ${C.teal}`, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.teal, opacity: Math.min(1, tag * 1.5) * s2o}}>these options ✓</div>
      ) : null}
      {S.on('14.80s') ? <div style={{opacity: s2o}}><Illus x={1690} y={DY + 250} /></div> : null}
      {/* autoharness: no playback; write the harness yourself */}
      {S.on('19.68s') ? <Mono x={100} y={700} s={26} c={C.red} w={700} style={{opacity: S.lin('19.68s', 8)}}>error: The autoharness subcommand does not support concrete playback</Mono> : null}
      <CodeCard x={100} y={770} w={600} s={24} at="24.76s" from="left" border={C.teal} gut lines={HARNESS.map(t => ({t, m: 'h' as const}))} />
      {S.on('26.08s') ? (
        <>
          <Lamp x={760} y={870} r={22} on={S.lin('26.08s', 8)} />
          <svg style={{position: 'absolute', left: 800, top: 850}} width={40} height={40}><polygon points="6,4 6,36 36,20" fill={C.green} opacity={S.lin('26.08s', 8)} /></svg>
        </>
      ) : null}
    </>
  );
};
void clamp01; void T26AT;
