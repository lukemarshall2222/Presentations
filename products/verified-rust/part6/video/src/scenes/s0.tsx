// Scenes for section 0: Cold open
import React from 'react';
import {shatter} from '@remotion/effects/shatter';
import {C, M, In, H, Svg, Arrow, rgba, useS} from '../kit';
import {CodeCard, Term, Mark} from '../verus';
import {Fx, Illus} from '../fx';
import {Tx, KeyCard, KeyGlyph, MiniKey, CellBox, Roll, Msg, ResLine, codeY, codeX, lerp, clamp01, along, mono, txt, ip, TEAL, BLUE} from '../motifs';

// ---------------------------------------------------------------- F01 It compiles. It runs.
const F01_CODE = [
  'fn main() {',
  '    let p: *mut u64 = Box::into_raw(Box::new(5));',
  '    unsafe {',
  '        *p = 17;',
  '        let x = *p;',
  '        drop(Box::from_raw(p));   // free',
  '        let y = *p;               // read after free',
  '        println!("{} {}", x, y);',
  '    }',
  '}',
];
/** Animation S0-1: a heap cell on an address strip, written, read, shattered by free; the pointer stays pinned
    to the empty address and pulls out a "?" that each build answers differently. */
export const F01: React.FC = () => {
  const S = useS();
  const SX = 1000, SY = 540, SLOT = 200; // strip
  const cx = SX + 2 * SLOT + 10, cy = 420; // cell box top-left
  const drop = S.sp('3.8s', 0, {damping: 12});
  const freed = S.on('12.8s');
  const shT = (S.f - S.at('12.8s')) / 30;
  const shatterOn = freed && shT < 2.1;
  const val17 = S.ease('9.0s', 14);
  const pin = S.on('14.8s') ? Math.sin(clamp01((S.f - S.at('14.8s')) / 24) * Math.PI) : 0;
  const tug = S.on('17.5s') ? S.ease('17.5s', 26) : 0;
  const tugShake = S.on('17.5s') && !S.on('17.5s', 12) ? Math.sin(S.f * 1.7) * 6 : 0;
  // the "?" and what it becomes
  const flipStart = S.at('30.6s');
  let q: string = '?';
  if (S.on('21.8s')) q = '0';
  if (S.on('24.6s')) q = '2';
  if (S.f >= flipStart) { const k = Math.floor((S.f - flipStart) / 6); q = k < 4 ? ['0', '2', '0', '2'][k] : '?'; }
  const qPos = along([[cx + 80, cy + 55], [1420, 330], [1560, 300]], tug);
  const writeP = S.on('9.0s') ? S.ease('9.0s', 18) : 0;
  const w17 = along([[1110, 300], [cx + 80, cy + 55]], writeP);
  const readP = S.on('11.0s') ? S.ease('11.0s', 18) : 0;
  const r17 = along([[cx + 80, cy + 55], [1300, 300]], readP);
  return (
    <>
      <H color={M.ex}>It compiles. It runs.</H>
      <CodeCard x={100} y={260} w={860} s={25} plain lines={F01_CODE}
        hl={[{at: '3.8s', a: 2, b: 2, until: 's1'}, {at: '9.0s', a: 4, b: 4, until: '11.0s'}, {at: '11.0s', a: 5, b: 5, until: '12.8s'}, {at: '12.8s', a: 6, b: 6, until: '17.5s'}, {at: '17.5s', a: 7, b: 7, until: 's3'}]} />
      {/* the strip of heap addresses */}
      <In at="3.0s" x={0} y={0} from="fade">
        <Svg>
          <line x1={SX} y1={SY} x2={SX + 4 * SLOT} y2={SY} stroke={C.line} strokeWidth={4} />
          {[0, 1, 2, 3, 4].map(i => <line key={i} x1={SX + i * SLOT} y1={SY - 12} x2={SX + i * SLOT} y2={SY + 12} stroke={C.dim} strokeWidth={3} />)}
        </Svg>
        {['0x2a30', '0x2a38', '0x2a40', '0x2a48'].map((a, i) => <Tx key={a} x={SX + i * SLOT + 50} y={SY + 14} s={24} mn c={i === 2 ? C.text : C.dim}>{a}</Tx>)}
        <Tx x={SX} y={SY + 50} s={24} c={C.dim}>heap</Tx>
        <Illus x={SX + 600} y={SY + 56} />
      </In>
      {/* p, x, y */}
      <In at="5.0s" x={1060} y={270} from="pop"><div style={{...mono(30, BLUE, 700), border: `3px solid ${BLUE}`, borderRadius: 999, padding: '4px 22px', background: rgba(BLUE, 0.14)}}>p</div></In>
      <Svg>
        <Arrow x1={1110} y1={330} x2={cx + 80} y2={cy - 6} at="5.0s" color={BLUE} w={pin ? 5 + 4 * pin : 5} bend={-40} dur={16} />
      </Svg>
      {S.on('11.0s') ? <Tx x={1270} y={262} s={30} mn c={C.dim}>x =</Tx> : null}
      {S.on('11.0s') && readP >= 1 ? <Tx x={1340} y={262} s={30} mn w={700}>17</Tx> : null}
      {S.on('17.5s') ? <Tx x={1470} y={262} s={30} mn c={C.dim}>y =</Tx> : null}
      {/* the cell before free */}
      {!freed ? (
        <div style={{position: 'absolute', left: 0, top: (1 - drop) * -260, opacity: S.on('3.8s') ? 1 : 0}}>
          <CellBox x={cx} y={cy} w={180} h={110} v={<span style={{position: 'relative', display: 'inline-block', width: 80, height: 56}}>
            <span style={{position: 'absolute', left: 8 + val17 * 90, top: 0, opacity: 1 - val17}}>5</span>
            <span style={{position: 'absolute', left: -6, top: 0, opacity: writeP >= 1 ? 1 : 0}}>17</span>
          </span>} />
        </div>
      ) : null}
      {S.on('9.0s') && writeP < 1 ? <Tx x={w17[0] - 30} y={w17[1] - 26} s={44} mn w={700} c={C.gold}>17</Tx> : null}
      {S.on('11.0s') && readP < 1 ? <Tx x={r17[0] - 30} y={r17[1] - 26} s={40} mn w={700} c={C.gold}>17</Tx> : null}
      {/* free: the cell shatters (shatter, the video's only one) */}
      {shatterOn ? (
        <Fx x={cx - 60} y={cy - 20} w={300} h={300} effects={[shatter({time: Math.max(0, shT) * 0.9, pattern: 'glass', repetitions: 7, strength: 1.6, gravity: 7, viscosity: 0.25, rotationSpeed: 0.3, radius: 0.45, center: [0.5, 0.25], seed: 5})]}>
          <CellBox x={60} y={20} w={180} h={110} v="17" />
        </Fx>
      ) : null}
      {freed && !shatterOn ? (
        <Svg>
          {[[0, 0, 30], [44, 10, -20], [92, 4, 50], [130, 14, -10], [20, 26, 70], [70, 30, -40]].map(([dx, dy, a], i) => (
            <polygon key={i} points="0,0 34,6 22,26" transform={`translate(${cx + dx},${SY + 70 + dy}) rotate(${a})`} fill={rgba(BLUE, 0.25)} stroke={BLUE} strokeWidth={2.5} opacity={ip(shT, [2.1, 2.5], [0, 0.85])} />
          ))}
        </Svg>
      ) : null}
      {freed ? <div style={{position: 'absolute', left: cx + tugShake, top: cy, width: 180, height: 110, borderRadius: 14, border: `3px dashed ${rgba(C.dim, 0.5)}`}} /> : null}
      {/* the "?" pulled out of freed memory */}
      {S.on('17.5s') ? <Tx x={qPos[0] - 20} y={qPos[1] - 28} s={52} mn w={700} c={M.bad}>{tug >= 1 ? q : '?'}</Tx> : null}
      {/* compiles, runs: two builds */}
      <In at="19.0s" x={100} y={690} from="fade"><div style={{display: 'flex', alignItems: 'center', gap: 14, ...txt(28, 600, C.dim)}}><span style={{color: M.ok, fontWeight: 800}}>✓</span> compiles with no warning</div></In>
      <Term x={990} y={710} w={400} s={22} title="release build" at="s3" rows={[{t: 'rustc -O main.rs', cmd: true, at: 's3'}, {t: './main', cmd: true, at: '20.2s'}, {t: '17 0', at: '21.8s', c: C.text}]} />
      <Term x={1420} y={710} w={400} s={22} title="debug build" at="s3" d={6} rows={[{t: 'rustc main.rs', cmd: true, at: '19.2s'}, {t: './main', cmd: true, at: '23.0s'}, {t: '17 2', at: '24.6s', c: C.text}]} />
    </>
  );
};

// ---------------------------------------------------------------- F02 The same bug, caught
const F02_CODE = [
  'fn main() {',
  '    let (p, Tracked(mut perm)) = PPtr::<u64>::new(5);',
  '    p.write(Tracked(&mut perm), 17);',
  '    let x = p.read(Tracked(&perm));',
  '    let v = p.into_inner(Tracked(perm)); // free',
  '    let y = p.read(Tracked(&perm));      // read after free',
  '}',
];
/** Animation S0-2: the tuple splits into the pointer and the key card; the key's trail through the code; the
    borrow error's labels laid along that trail; then data and permission as two parallel lines. */
export const F02: React.FC = () => {
  const S = useS();
  const X = 100, Y = 260, s = 24;
  const ly = (i: number) => codeY(Y, s, i);
  const cx = (col: number) => codeX(X, s, col);
  const split = S.ease('8.5s', 26);
  const into = S.ease('19.4s', 22);
  const trail = S.ease('19.4s', 22, 6);
  const sep = S.ease('42.2s', 20);
  const right = 1 - S.lin('42.0s', 10);
  // key card position: drops from line 2's `perm` to its spot, later slides into line 5
  const home: [number, number] = [1060, 800];
  const kp = along([[cx(20), ly(2) - 20], home], split);
  const kIn = along([home, [cx(33), ly(5) - 20]], into);
  const kx = into > 0 ? kIn[0] : kp[0], ky = into > 0 ? kIn[1] : kp[1];
  const held = S.on('16.0s') ? S.ease('16.0s', 14) : 0;
  const grey = S.lin('19.4s', 16, 10);
  const pp = along([[cx(9), ly(2) - 20], [1080, 640]], split);
  return (
    <>
      <H color={M.pf}>The same bug, caught</H>
      <CodeCard x={X} y={Y} w={920} s={s} gut lines={F02_CODE.map((t, i) => ({t, m: i === 0 || i === 6 ? '' : 'e', out: i === 5 ? '33.8s' : undefined}))}
        hl={[{at: '8.5s', a: 2, b: 2, until: '15.3s'}, {at: '16.0s', a: 3, b: 3, until: '17.9s'}, {at: '19.4s', a: 5, b: 5, until: '24.7s'}, {at: '24.7s', a: 6, b: 6, c: M.bad, until: '33.8s'}]} />
      {/* key glyphs at each line that touches the memory */}
      {[3, 4, 5, 6].map((i, k) => S.on('15.3s', k * 4) && !(i === 6 && S.on('33.8s')) ? (
        <div key={i} style={{position: 'absolute', left: 46, top: ly(i) - 13, opacity: S.lin('15.3s', 8, k * 4)}}><KeyGlyph s={26} hollow={i === 6 && S.on('24.7s')} dashed={i === 6 && S.on('24.7s')} c={i === 6 && S.on('24.7s') ? C.dim : TEAL} /></div>
      ) : null)}
      {/* the trail the key took: line 2 to line 5, and a stub that stops short of line 6 */}
      <Svg>
        {trail > 0 ? <path d={`M${cx(22)},${ly(2) + 12} C${cx(22)},${ly(4)} ${cx(35)},${ly(4)} ${cx(35)},${ly(5) - 12}`} fill="none" stroke={TEAL} strokeWidth={4} strokeDasharray="600" strokeDashoffset={600 * (1 - trail)} opacity={(1 - S.lin('33.8s', 10)) * (1 - sep)} /> : null}
        {S.on('28.6s') ? <path d={`M${cx(35)},${ly(5) + 12} L${cx(31)},${ly(5) + 22}`} stroke={TEAL} strokeWidth={4} strokeDasharray="4 6" opacity={1 - S.lin('33.8s', 10)} /> : null}
      </Svg>
      {/* the error's three labels, laid along the trail */}
      {[[2, '- move occurs: `perm` is a PointsTo<u64>, not Copy', C.blue, '28.6s'], [5, '---- value moved here', C.blue, '29.2s'], [6, '^^^^^ value borrowed here after move', M.bad, '29.8s']].map(([i, t, c, at]) => S.on(at as string) && !S.on('33.8s', 8) ? (
        <Tx key={i as number} x={1050} y={ly(i as number) - 16} s={24} mn w={700} c={c as string} o={S.lin(at as string, 8) * (1 - S.lin('33.8s', 8))}>{t as string}</Tx>
      ) : null)}
      <Msg x={100} y={560} at="28.6s" out="33.8s" w={920} t={<>borrow of moved value: `perm`</>} kind="error" sub={['  --> 21_pptr_uaf.rs:10:28']} />
      {/* right: pointer, heap cell, key card */}
      <div style={{opacity: right}}>
        {split > 0 && split < 1 ? <Tx x={pp[0]} y={pp[1]} s={28} mn w={700} c={BLUE}>p</Tx> : null}
        {split >= 1 ? <div style={{position: 'absolute', left: 1060, top: 620, ...mono(30, BLUE, 700), border: `3px solid ${BLUE}`, borderRadius: 999, padding: '4px 22px', background: rgba(BLUE, 0.14)}}>p</div> : null}
        <Svg><Arrow x1={1140} y1={648} x2={1494} y2={650} at="8.5s" d={20} color={BLUE} w={5} bend={-30} /></Svg>
        {S.on('8.5s', 20) ? <CellBox x={1500} y={600} w={170} h={100} c={grey > 0 ? C.slate : BLUE} o={1 - 0.5 * grey} v={<Roll a="5" b="17" p={held} h={56} />} plate="heap" /> : null}
        {split > 0.2 && into < 1 ? <KeyCard x={kx} y={ky} w={440} sc={into > 0 ? 1 - 0.7 * into : 0.5 + 0.5 * split} o={into > 0 ? 1 - into : split} type="PointsTo<u64>" holds={<Roll a="5" b="17" p={held} />} /> : null}
      </div>
      {/* verified, runs */}
      <ResLine x={100} y={540} at="35.2s" v={1} e={0} />
      <Term x={100} y={600} w={480} s={24} title="compiled" at="36.4s" rows={[{t: './main', cmd: true, at: '36.4s'}, {t: '17 17', at: '37.6s', c: C.text}]} />
      <In at="38.4s" x={620} y={620} from="fade"><Tx x={0} y={0} s={28} c={C.dim} width={400}>no run-time checks</Tx></In>
      {/* data and permission, side by side */}
      {sep > 0 ? (
        <>
          <Svg>
            <path d={`M1060,${lerp(640, 720, sep)} Q1300,${lerp(600, 720, sep)} 1800,${720}`} stroke={BLUE} strokeWidth={6} fill="none" opacity={sep} />
            <path d={`M1060,${lerp(860, 800, sep)} Q1300,${lerp(900, 800, sep)} 1800,800`} stroke={TEAL} strokeWidth={6} fill="none" opacity={sep} />
          </Svg>
          <Tx x={1060} y={660} s={28} w={700} c={BLUE} o={sep}>data</Tx>
          <Tx x={1060} y={812} s={28} w={700} c={TEAL} o={sep}>permission</Tx>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- F03 Title card
/** Animation S0-3: three type names over sketches with no owner marks; teal ink rises through them and a key
    appears beside each, tied to the memory it opens; the title settles. */
export const F03: React.FC = () => {
  const S = useS();
  const ink = S.ease('12.6s', 22);
  const cols = [380, 960, 1540];
  const keys = [[cols[0] + 70, 560], [cols[1] + 70, 560], [cols[2] + 90, 560]];
  return (
    <>
      {/* 1: &Cell<u64> — a cell with two & arrows into it */}
      <In at="s1" x={cols[0] - 240} y={250} w={480} from="up"><Tx x={0} y={0} s={46} mn w={700} c={BLUE} width={480} center>&amp;Cell&lt;u64&gt;</Tx></In>
      <In at="s2" x={cols[1] - 240} y={250} w={480} from="up"><Tx x={0} y={0} s={46} mn w={700} c={BLUE} width={480} center>*mut u64</Tx></In>
      <In at="s3" x={cols[2] - 240} y={250} w={480} from="up"><Tx x={0} y={0} s={46} mn w={700} c={BLUE} width={480} center>Arc&lt;AtomicU64&gt;</Tx></In>
      <Svg>
        <Arrow x1={cols[0] - 170} y1={370} x2={cols[0] - 60} y2={440} at="s1" d={6} color={BLUE} />
        <Arrow x1={cols[0] - 170} y1={560} x2={cols[0] - 60} y2={500} at="s1" d={10} color={BLUE} />
        <Arrow x1={cols[1] - 190} y1={420} x2={cols[1] - 60} y2={460} at="s2" d={6} color={BLUE} bend={-20} />
        {S.on('s3') ? (
          <g opacity={S.lin('s3', 12)}>
            <line x1={cols[2] - 220} y1={360} x2={cols[2] - 220} y2={600} stroke={C.slate} strokeWidth={4} strokeDasharray="8 8" />
            <line x1={cols[2] + 220} y1={360} x2={cols[2] + 220} y2={600} stroke={C.slate} strokeWidth={4} strokeDasharray="8 8" />
          </g>
        ) : null}
        <Arrow x1={cols[2] - 210} y1={420} x2={cols[2] - 70} y2={460} at="s3" d={6} color={BLUE} />
        <Arrow x1={cols[2] + 210} y1={420} x2={cols[2] + 70} y2={460} at="s3" d={10} color={BLUE} />
        {/* the ties from each key to its memory */}
        {ink > 0.4 ? keys.map(([x, y], i) => <line key={i} x1={x + 40} y1={y} x2={cols[i]} y2={510} stroke={TEAL} strokeWidth={4} strokeDasharray="6 6" opacity={ip(ink, [0.4, 1], [0, 1])} />) : null}
      </Svg>
      {S.on('s1') ? <CellBox x={cols[0] - 60} y={410} w={130} h={100} v="5" o={S.lin('s1', 10)} /> : null}
      {S.on('s2') ? <CellBox x={cols[1] - 60} y={410} w={130} h={100} v="17" o={S.lin('s2', 10)} /> : null}
      {S.on('s3') ? <CellBox x={cols[2] - 65} y={410} w={130} h={100} v="0" o={S.lin('s3', 10)} /> : null}
      {S.on('s3') ? <>
        <Tx x={cols[2] - 290} y={610} s={24} c={C.dim} o={S.lin('s3', 12)}>thread 1</Tx>
        <Tx x={cols[2] + 170} y={610} s={24} c={C.dim} o={S.lin('s3', 12)}>thread 2</Tx>
      </> : null}
      {S.on('s1') ? <Illus x={100} y={960} at="s1" /> : null}
      {/* teal ink rising, and the keys it reveals */}
      {ink > 0 ? (
        <>
          <div style={{position: 'absolute', left: 120, right: 120, top: lerp(700, 340, ink), height: 420 * (1 - ink) + 30, background: `linear-gradient(180deg, ${rgba(TEAL, 0.25)}, ${rgba(TEAL, 0)})`, opacity: 1 - ink}} />
          {keys.map(([x, y], i) => (
            <div key={i} style={{position: 'absolute', left: x, top: y, width: 130, height: 70, clipPath: `inset(${(1 - ink) * 100}% 0 0 0)`}}><MiniKey x={0} y={0} /></div>
          ))}
        </>
      ) : null}
      <In at="s4" d={4} x={160} y={740} w={1600} from="up">
        <div style={{textAlign: 'center', ...txt(96, 800, C.text)}}>Ownership You Can&rsquo;t See</div>
        <div style={{textAlign: 'center', ...txt(34, 500, C.dim), marginTop: 10}}>Verus makes it visible again</div>
      </In>
    </>
  );
};
