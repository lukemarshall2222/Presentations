// Scenes for section 6: While loops and invariants
import React from 'react';
import {curves} from '@remotion/effects/curves';
import {lines as linesFx} from '@remotion/effects/lines';
import {C, MONO, rgba, useS, H, Svg, Ring} from '../kit';
import {CodeCard, Z3, Ln} from '../verus';
import {Fx, Illus} from '../fx';
import {Strip, Abs, txt, mono, lerp, cl01, Track, trackPt, Car, Flag, Tally, Ask, MBox, colX, lineY} from '../motifs';

export const LOOP: Ln[] = [
  {t: 'fn loop_triangle(n: u32) -> (sum: u32)', m: 'e'},
  {t: '    requires', m: 's'},
  {t: '        triangle(n as nat) <= u32::MAX,', m: 's'},
  {t: '    ensures', m: 's'},
  {t: '        sum == triangle(n as nat),', m: 's'},
  {t: '{', m: 'e'},
  {t: '    let mut sum: u32 = 0;', m: 'e'},
  {t: '    let mut idx: u32 = 0;', m: 'e'},
  {t: '    while idx < n', m: 'e'},
  {t: '        invariant', m: 's'},
  {t: '            idx <= n,', m: 's'},
  {t: '            sum == triangle(idx as nat),', m: 's'},
  {t: '            triangle(n as nat) <= u32::MAX,', m: 's'},
  {t: '        decreases n - idx,', m: 's'},
  {t: '    {', m: 'e'},
  {t: '        idx = idx + 1;', m: 'e'},
  {t: '        assert(sum + idx <= u32::MAX) by {', m: 'p'},
  {t: '            triangle_is_monotonic(idx as nat, n as nat);', m: 'p'},
  {t: '        }', m: 'p'},
  {t: '        sum = sum + idx;', m: 'e'},
  {t: '    }', m: 'e'},
  {t: '    sum', m: 'e'},
  {t: '}', m: 'e'},
];
const LX = 100, LY = 236, LS = 22, LW = 780;
const ly = (i: number) => lineY(LY, LS, i);

const Bib: React.FC<{x: number; y: number; n: number; o?: number; c?: string}> = ({x, y, n, o = 1, c = C.gold}) => (
  o <= 0 ? null : <div style={{position: 'absolute', left: x, top: y, width: 40, height: 40, borderRadius: 20, background: c, opacity: o, display: 'flex', alignItems: 'center', justifyContent: 'center', ...mono(24, C.bg, 700)}}>{n}</div>
);

/** Animation S6-1: numbered bibs and a substitution board swap tail_triangle's pieces for the loop's. */
export const F16: React.FC = () => {
  const S = useS();
  const keys = ['10.4s', '13.6s', '15.8s', '18.9s'];
  const boardK = ['8.7s', '13.6s', '15.8s', '18.9s'];
  const bk = boardK.reduce((a, k, i) => (S.on(k) ? i : a), -1);
  const dark = S.on('23.5s');
  const boardTxt = bk < 0 ? '' : bk === 2 ? '3 · no change' : `OUT ${bk + 1} · IN ${bk + 1}`;
  const pieces: {y: number; lines: string[]}[] = [
    {y: 250, lines: ['requires', '    idx <= n,', '    *old(sum) == triangle(idx as nat),', '    triangle(n as nat) <= u32::MAX,']},
    {y: 450, lines: ['decreases n - idx,']},
    {y: 540, lines: ['assert(*sum + idx <= u32::MAX) by {', '    triangle_is_monotonic(', '        idx as nat, n as nat);', '}']},
    {y: 740, lines: ['tail_triangle(n, idx, sum);']},
  ];
  const bibAt: [number, number][] = [[10, 13], [14, 14], [17, 19], [21, 21]];
  const arc = S.ease('18.9s', 18);
  const y9 = ly(9) + 16, y21 = ly(21) + 16;
  return (
    <>
      <H color={C.blue}>From recursion to loop</H>
      <CodeCard x={LX} y={LY} w={LW} s={LS} gut lines={LOOP}
        marks={[{at: '4.4s', line: 9, a: 4, b: 17, c: C.blue}]}
        hl={[{at: '10.4s', a: 10, b: 13, c: C.teal, until: '11.6s'}, {at: '13.6s', a: 14, b: 14, c: C.teal, until: '14.7s'}, {at: '15.8s', a: 17, b: 19, c: C.teal, until: '17.1s'}]} />
      {bibAt.map(([a, b], i) => <Bib key={i} x={LX + LW + 14} y={(ly(a) + ly(b) + 32) / 2 - 20} n={i + 1} o={S.lin(keys[i], 10, 4)} />)}
      <Svg>
        {arc > 0 ? <path d={`M${LX + 130},${y21} L${LX + LW + 70},${y21} L${LX + LW + 70},${y9} L${LX + 300},${y9}`} fill="none" stroke={C.gold} strokeWidth={4} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - arc} markerEnd="" /> : null}
        {arc > 0.95 ? <path d={`M${LX + 300},${y9} l16,-9 l0,18 Z`} fill={C.gold} /> : null}
      </Svg>
      {S.on('s1') ? (
        <>
          {/* the substitution board */}
          <div style={{position: 'absolute', left: 1010, top: lerp(700, 380, S.ease('s1', 18)), width: 250, opacity: S.lin('s1', 10)}}>
            <div style={{boxSizing: 'border-box', height: 120, borderRadius: 14, background: '#0b0c10', border: `4px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 8}}>
              <span style={{...mono(30, dark ? '#333' : C.amber, 700), textShadow: dark ? undefined : `0 0 12px ${C.amber}`, textAlign: 'center', whiteSpace: 'normal'}}>{dark ? '' : boardTxt}</span>
            </div>
            <div style={{width: 12, height: 160, background: C.slate, margin: '0 auto'}} />
          </div>
          <Illus x={1010} y={700} t="bibs, board: illustration" at="s1" />
          {pieces.map((pc, i) => {
            const go = S.ease(keys[i], 18);
            return (
              <div key={i} style={{position: 'absolute', left: 1300 - go * 120, top: pc.y, opacity: (S.lin('s1', 10, i * 3)) * (1 - go), display: 'flex', gap: 10}}>
                <Bib x={-50} y={6} n={i + 1} c={C.gold} />
                <div style={{boxSizing: 'border-box', padding: '6px 14px', borderRadius: 10, border: `2px solid ${rgba(C.blue, 0.6)}`, background: '#111318'}}>
                  {pc.lines.map((l, j) => <div key={j} style={mono(22, C.text, 500)}>{l}</div>)}
                </div>
              </div>
            );
          })}
          <Abs x={1300} y={210} o={S.lin('s1', 10) * (1 - S.lin('23.5s', 10))}><span style={txt(24, 700, C.dim)}>tail_triangle's pieces</span></Abs>
        </>
      ) : null}
      {S.on('23.5s') ? <Abs x={1180} y={620} w={640} o={S.lin('23.5s', 10)}><span style={txt(32, 700, C.text)}>A loop is a tail-recursive function in disguise.</span></Abs> : null}
      <Strip x={1180} w={640} items={[{at: '30.6s', results: [5, 0]}]} />
    </>
  );
};

/** Animation S6-2: the loop as a track with a checkpoint flag; a tally of checks. */
export const F17: React.FC = () => {
  const S = useS();
  const cx = 720, cy = 600, rx = 500, ry = 220;
  const draw = S.ease('3.7s', 24);
  const flagO = S.lin('4.3s', 8);
  const ban = S.ease('7.3s', 14);
  const less = S.on('24.4s') && !S.on('s4');
  const p4 = S.on('s4');
  // laps
  let laps = 0, carT = 0, plate = '';
  const carOn = S.on('s2');
  if (S.on('11.6s')) plate = 'idx = 0';
  if (S.on('16.5s') && !S.on('s3')) { const l = cl01((S.f - S.at('16.5s')) / 42) * 10; laps = l; carT = l; plate = `idx = ${Math.floor(l + 0.001)}`; }
  if (S.on('s3') && !p4) { const l = 9 + S.ease('27.6s', 20); laps = l; carT = l; plate = `idx = ${Math.floor(l + 0.001)}`; }
  if (p4) { laps = 0; carT = 0; plate = 'n = 0'; }
  const tallyN = !S.on('15.0s') ? 0 : p4 ? 1 : Math.min(11, 1 + Math.floor(laps + 0.001));
  const tCol = (i: number) => (S.on('s3') && !p4 && i === 10 && S.on('27.6s', 20)) ? C.red : (p4 && S.on('33.0s')) ? C.red : C.text;
  const [px, py] = trackPt(cx, cy, rx, ry, carT % 1 + 0.0001);
  const [qx, qy] = trackPt(cx, cy, rx, ry, (carT % 1) + 0.01);
  const ang = Math.atan2(qy - py, qx - px) * 180 / Math.PI;
  const inv = [less ? 'idx < n,' : 'idx <= n,', 'sum == triangle(idx as nat),', 'triangle(n as nat) <= u32::MAX,'];
  return (
    <>
      <H color={C.blue}>Every time round</H>
      <Svg>
        {S.on('3.7s') ? <Track cx={cx} cy={cy} rx={rx} ry={ry} draw={draw} /> : null}
        {S.on('4.3s') ? <Flag x={cx} y={cy - ry - 23} h={150} o={flagO} /> : null}
        {carOn && plate ? <Car x={px} y={py} ang={ang} plate={plate} /> : null}
        {tallyN > 0 ? <Tally x={1340} y={420} n={tallyN} cols={tCol} /> : null}
      </Svg>
      {ban > 0 ? (
        <div style={{position: 'absolute', left: cx + 50, top: cy - ry - 170, transform: `scaleX(${ban})`, transformOrigin: 'left', padding: '8px 16px', borderRadius: 8, background: rgba(C.teal, 0.16), border: `2px solid ${C.teal}`}}>
          {inv.map((t, i) => <div key={i} style={{...mono(24, i === 0 && less ? C.red : C.text, 600), background: i === 0 && less ? rgba(C.red, 0.15) : undefined}}>{t}</div>)}
        </div>
      ) : null}
      {S.on('15.0s') ? <Abs x={1340} y={360} o={S.lin('15.0s', 10)}><span style={txt(26, 700, C.dim)}>checks</span></Abs> : null}
      {S.on('17.9s') && !p4 ? <Abs x={1340} y={500} w={480} o={S.lin('17.9s', 10)}><span style={txt(30, 700, C.text)}>eleven checks for ten laps</span><div style={txt(24, 600, C.dim)}>before the first lap, and after every lap</div></Abs> : null}
      {S.on('s2') && !p4 ? <Abs x={1340} y={650} o={S.lin('s2', 10)}><span style={mono(28, C.text, 600)}>n = 10</span></Abs> : null}
      <Illus x={1340} y={720} t="track, car, tally: illustration" at="3.7s" />
      <Strip w={1000} items={[
        {at: '27.9s', until: 's4', err: 'invariant not satisfied at end of loop body', src: '            idx < n,', caret: [12, 7]},
        {at: '33.0s', err: 'invariant not satisfied before loop', src: '            idx < n,', caret: [12, 7], results: [3, 2]},
      ]} />
    </>
  );
};

/** A number wheel: shows a, rolling to b as p goes 0 → 1. */
const Wheel: React.FC<{a: React.ReactNode; b: React.ReactNode; p: number; c?: string; w?: number}> = ({a, b, p, c = C.text, w = 110}) => (
  <span style={{display: 'inline-block', position: 'relative', width: w, height: 66, verticalAlign: 'middle', overflow: 'hidden', borderRadius: 10, background: '#0b0c10', border: `2px solid ${C.slate}`}}>
    <span style={{position: 'absolute', left: 0, right: 0, top: 4 - p * 66, textAlign: 'center', ...mono(44, c, 700)}}>{a}</span>
    <span style={{position: 'absolute', left: 0, right: 0, top: 70 - p * 66, textAlign: 'center', ...mono(44, c, 700)}}>{b}</span>
  </span>
);

/** Animation S6-3: a live readout fills three duty slots; tone curves for too weak and too strong. */
export const F18: React.FC = () => {
  const S = useS();
  const z = S.on('6.5s');
  const ex = S.on('s2');
  // idx wheel
  let idxA: string = '·', idxB: string = '·', idxP = 0, sumA: string = '·', sumB: string = '·', sumP = 0, rA: string = '·', rB = '·', rP = 0;
  if (z) { idxA = '·'; idxB = '0'; idxP = S.ease('6.5s', 10); sumA = '·'; sumB = '0'; sumP = idxP; }
  if (S.on('8.8s')) { rA = '·'; rB = '0'; rP = S.ease('8.8s', 10); }
  if (ex) { idxA = '3'; idxB = '4'; idxP = S.ease('12.0s', 12); sumA = '6'; sumB = '10'; sumP = S.ease('14.3s', 12); rA = '6'; rB = '10'; rP = S.ease('15.8s', 12); }
  const p3 = S.on('s3');
  if (p3) { idxA = '4'; idxB = 'n'; idxP = S.ease('26.0s', 12); sumA = '10'; sumB = 'sum'; sumP = idxP; }
  const up = S.ease('27.4s', 18);
  const slot = (i: number, t: string, k: string) => {
    const f = S.lin(k, 10);
    return (
      <div key={i} style={{position: 'absolute', left: 160 + i * 560, top: 470, width: 480, height: 90, boxSizing: 'border-box', borderRadius: 14, border: `3px ${f > 0.5 ? 'solid' : 'dashed'} ${f > 0.5 ? C.green : C.slate}`, background: rgba(C.green, 0.18 * f), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14}}>
        <span style={txt(32, 800, f > 0.5 ? C.text : C.dim)}>{t}</span>
        {f > 0.5 ? <span style={txt(34, 800, C.green)}>✓</span> : null}
      </div>
    );
  };
  const fuse = S.ease('24.0s', 14), gather = S.ease('22.0s', 16);
  // the two tone-curve panels
  const weakOn = S.on('31.1s'), strongOn = S.on('34.6s');
  const wP = S.ease('31.1s', 30), sP = S.ease('34.6s', 30);
  const wFx = weakOn && !S.on('31.1s', 48), sFx = strongOn && !S.on('34.6s', 48);
  const panel = (x: number, label: string, mid: string, on: boolean, fx: boolean, eff: any, css: string, msg: string, msgAt: string, o: number) => (
    <div style={{position: 'absolute', left: x, top: 640, opacity: o}}>
      <div style={{...txt(28, 800, C.text), marginBottom: 8}}>{label}</div>
      <Fx y={44} w={760} h={190} effects={fx ? [eff] : []} style={{filter: on && !fx ? css : undefined}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: 'linear-gradient(135deg, #2a3350, #1b1f27 60%, #2b2540)', border: `3px solid ${C.blue}`, padding: '14px 20px', boxSizing: 'border-box'}}>
          <div style={mono(28, '#d6a8e8', 700)}>while <span style={{color: C.text}}>idx {'<'} n</span></div>
          <div style={mono(28, C.teal, 700)}>{'    invariant'}</div>
          <div style={mono(28, C.gold, 700)}>{'        ' + mid}</div>
        </div>
      </Fx>
      {S.on(msgAt) ? <div style={{position: 'absolute', left: 0, top: 246, whiteSpace: 'nowrap', opacity: S.lin(msgAt, 8), ...mono(24, C.red, 700)}}>{msg}</div> : null}
    </div>
  );
  return (
    <>
      <H color={C.blue}>Three duties</H>
      <div style={{position: 'absolute', left: 0, width: 1920, top: lerp(260, 230, up), display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 14, opacity: 1 - 0.5 * S.lin('28.8s', 10)}}>
        <Wheel a={sumA} b={sumB} p={sumP} c={C.blue} w={130} />
        <span style={mono(44, C.text, 700)}>==</span>
        <span style={mono(44, C.violet, 700)}>triangle(</span>
        <Wheel a={idxA} b={idxB} p={idxP} c={C.blue} />
        <span style={mono(44, C.violet, 700)}>)</span>
        {!p3 ? <><span style={mono(44, C.dim, 700)}>=</span><Wheel a={rA} b={rB} p={rP} c={C.violet} /></> : null}
      </div>
      {up > 0 ? <Abs x={1240} y={340} o={up}><span style={mono(28, C.teal, 700)}>ensures </span><span style={mono(28, C.text, 600)}>sum == triangle(n as nat)</span></Abs> : null}
      {ex && !p3 ? <Abs x={160} y={360} o={S.lin('s2', 10)}><span style={txt(26, 600, C.dim)}>for example, mid-loop: </span><span style={mono(26, C.text, 600)}>idx = 3, sum = 6</span></Abs> : null}
      {p3 && fuse < 1 ? (
        <>
          <Abs x={lerp(160, 560, gather)} y={370} o={1 - fuse}><span style={mono(30, C.text, 600)}>idx {'<='} n</span></Abs>
          <Abs x={lerp(1200, 780, gather)} y={370} o={(1 - fuse) * S.lin('22.0s', 8)}><span style={mono(30, C.text, 600)}>!(idx {'<'} n)</span></Abs>
        </>
      ) : null}
      {fuse > 0 ? <Abs x={640} y={370} o={fuse * (1 - S.lin('28.8s', 10))}><span style={mono(34, C.gold, 700)}>idx == n</span></Abs> : null}
      {slot(0, 'entry', '8.8s')}{slot(1, 'lap', '15.8s')}{slot(2, 'exit', '27.4s')}
      {S.on('s4') ? (
        <>
          {panel(100, 'Too weak', 'true,', weakOn, wFx, curves({points: [[0, lerp(0, 0.48, wP)], [1, lerp(1, 0.52, wP)]], interpolation: 'linear', amount: 1}), 'grayscale(1) contrast(0.25) brightness(1.3)', 'postcondition not satisfied', '33.4s', S.lin('s4', 10))}
          {panel(1000, 'Too strong', 'false,', strongOn, sFx, curves({points: [[0, 0], [lerp(0.5, 0.95, sP), lerp(0.5, 0.03, sP)], [1, lerp(1, 0.12, sP)]], interpolation: 'linear', amount: 1}), 'brightness(0.22)', 'invariant not satisfied before loop', '37.4s', S.lin('34.4s', 10))}
        </>
      ) : null}
    </>
  );
};

/** Animation S6-4 (pause 2): the third invariant comes out; a pin in n; the fact finds an empty socket. */
export const F19: React.FC = () => {
  const S = useS();
  const lines = LOOP.map((l, i) => (i === 12 ? {...(l as object), t: '', c: C.text} : l)) as Ln[];
  const lift = S.ease('1.5s', 24);
  const pin = S.ease('9.8s', 10);
  const nCol = '    while idx < n'.length - 1;
  const fact = S.ease('23.5s', 54);
  const sock = S.lin('26.5s', 10);
  const g13 = ly(13);
  return (
    <>
      <H color={C.blue}>Your turn: say it again?</H>
      <CodeCard x={LX} y={LY} w={LW} s={LS} gut lines={S.on('1.5s') ? lines : LOOP}
        hl={[{at: '6.4s', a: 3, b: 3, c: C.gold, until: 's2'}, {at: '23.5s', a: 18, b: 18, c: C.teal}]}
        marks={[{at: '19.5s', line: 17, a: 15, b: 36}]} />
      {S.on('1.5s') && lift < 1 ? <Abs x={colX(LX, LS, 12)} y={g13 - lift * 60} o={1 - lift}><span style={mono(22, C.text, 500)}>triangle(n as nat) {'<='} u32::MAX,</span></Abs> : null}
      {pin > 0 ? (
        <>
          <Svg>
            <g opacity={pin} transform={`translate(${colX(LX, LS, nCol) + 7} ${ly(9) - 26 * (1 - pin)})`}>
              <line x1={0} y1={-34} x2={0} y2={4} stroke={C.text} strokeWidth={3} />
              <circle cx={0} cy={-40} r={10} fill={C.red} />
            </g>
          </Svg>
          <Abs x={colX(LX, LS, 20)} y={ly(9)} o={pin}><span style={txt(24, 700, C.gold)}>constant</span></Abs>
        </>
      ) : null}
      {sock > 0 ? <div style={{position: 'absolute', left: colX(LX, LS, 12) - 4, top: g13 + 2, width: 420, height: 28, borderRadius: 6, border: `3px dashed ${C.gold}`, opacity: sock}} /> : null}
      {fact > 0 ? (
        <MBox x={lerp(colX(LX, LS, 22), colX(LX, LS, 12) + 440, cl01(fact * 2 - 1))}
          y={lerp(lerp(ly(18), ly(16), cl01(fact * 2)), g13 - 4, cl01(fact * 2 - 1))} c={C.teal} s={22} t="triangle(idx) <= triangle(n)" o={S.lin('23.5s', 8)} />
      ) : null}
      {S.on('26.5s') ? <Abs x={960} y={540} w={800} o={S.lin('26.5s', 10)}><span style={txt(28, 700, C.text)}>Inside the loop, nothing says <span style={{fontFamily: MONO, color: C.gold}}>triangle(n)</span> fits.</span></Abs> : null}
      <Illus x={1300} y={430} t="pin, socket: illustration" at="9.8s" />
      <Ask at="s2" out="s3" x={960} y={860} w={860}>The function already requires this. Does the loop still verify?</Ask>
      <Ring x={1760} y={160} />
      <Strip x={960} w={860} items={[{at: '19.5s', err: 'assertion failed', src: '        assert(sum + idx <= u32::MAX) by {', caret: [15, 21], label: 'assertion failed', results: [4, 1]}]} />
    </>
  );
};

/** Animation S6-5: the loop sealed behind a hatched wall; only invariants pass its slots; a door opens. */
export const F20: React.FC = () => {
  const S = useS();
  const BX = 280, BY = 480, BW = 1120, BH = 380, WT = 34;
  const seal = S.ease('6.0s', 16);
  const fxOn = S.on('6.0s') && !S.on('6.0s', 60);
  const slots: [number, number][] = [[BX + 20, 165], [BX + 195, 415], [BX + 620, 465]];
  const slip3 = S.on('19.7s');
  const door = S.ease('26.6s', 20);
  const wallT = WT * (0.4 + 0.6 * seal);
  const hatch = `repeating-linear-gradient(45deg, ${C.slate} 0 6px, #1b1f27 6px 16px)`;
  const walls = (fill: string) => {
    const segs: React.ReactNode[] = [];
    // top wall with gaps for open slots
    let x0 = BX;
    const open = [true, true, slip3 && S.lin('19.7s', 8) > 0.5];
    slots.forEach(([sx, sw], i) => { if (open[i] && S.on('8.6s')) { segs.push(<div key={'t' + i} style={{position: 'absolute', left: x0 - BX, top: 0, width: sx - x0, height: wallT, background: fill}} />); x0 = sx + sw; } });
    segs.push(<div key="tl" style={{position: 'absolute', left: x0 - BX, top: 0, width: BX + BW - x0, height: wallT, background: fill}} />);
    segs.push(<div key="b" style={{position: 'absolute', left: 0, top: BH - wallT, width: BW, height: wallT, background: fill}} />);
    segs.push(<div key="r" style={{position: 'absolute', left: BW - wallT, top: 0, width: wallT, height: BH, background: fill}} />);
    segs.push(<div key="l1" style={{position: 'absolute', left: 0, top: 0, width: wallT, height: 150, background: fill}} />);
    segs.push(<div key="l2" style={{position: 'absolute', left: 0, top: 270, width: wallT, height: BH - 270, background: fill}} />);
    return segs;
  };
  const slipY = (k: string) => lerp(400, BY + 90, S.ease(k, 18));
  const inv = ['idx <= n,', 'sum == triangle(idx as nat),', 'triangle(n as nat) <= u32::MAX,'];
  const reqY = lerp(306, BY - 44, S.ease('13.5s', 16));
  const q = S.ease('15.4s', 30);
  return (
    <>
      <H color={C.blue}>Loop isolation</H>
      {S.on('23.4s') ? <Abs x={100} y={228} o={S.lin('23.4s', 10)}><span style={mono(26, C.dim, 700)}>#[verifier::loop_isolation(false)]</span></Abs> : null}
      <div style={{position: 'absolute', left: 100, top: 280, width: 1340, height: 640, borderRadius: 22, border: `3px dashed ${rgba(C.blue, 0.7)}`}} />
      <Abs x={124} y={292}><span style={mono(28, C.blue, 700)}>loop_triangle</span></Abs>
      <Abs x={740} y={296} style={{padding: '4px 14px', borderRadius: 10, background: rgba(C.violet, 0.15), border: `2px solid ${C.violet}`}}><span style={mono(24, C.violet, 700)}>requires </span><span style={mono(24, C.text, 600)}>triangle(n as nat) {'<='} u32::MAX</span></Abs>
      {/* the wall: lines effect while sealing, then a plain hatch */}
      <Fx x={BX} y={BY} w={BW} h={BH} effects={fxOn ? [linesFx({colors: ['#9aa3b5', '#2a2f3a'], thickness: 6, gap: 10, angle: 45, offset: (S.f - S.at('6.0s')) * 3, maskToSourceAlpha: true})] : []}>
        {walls(fxOn ? '#1b1f27' : seal > 0 ? hatch : '#3a404d')}
      </Fx>
      {door > 0 || S.on('6.0s') ? <div style={{position: 'absolute', left: BX, top: BY + 150, width: wallT, height: 120, background: fxOn ? '#3a404d' : hatch, transformOrigin: 'top left', transform: `rotate(${door * 70}deg)`, border: door > 0 ? `2px solid ${C.gold}` : undefined, boxSizing: 'border-box'}} /> : null}
      <Abs x={BX + 60} y={BY + 250}><span style={mono(28, C.text, 600)}>while idx {'<'} n {'{ … }'}</span></Abs>
      {/* invariant slips */}
      {[0, 1].map(i => S.on('8.6s') ? <MBox key={i} x={slots[i][0] + 6} y={slipY('8.6s')} w={slots[i][1] - 12} c={C.teal} s={22} t={inv[i]} o={S.lin('8.6s', 8, i * 4)} /> : null)}
      {S.on('11.2s') && !slip3 ? <MBox x={slots[2][0] + 6} y={reqY} w={slots[2][1] - 12} c={C.violet} s={22} t={inv[2]} o={S.lin('11.2s', 10)} /> : null}
      {S.on('13.5s') && !slip3 ? <Abs x={BX + 1010} y={BY - 76} o={S.lin('13.5s', 10, 10)}><span style={txt(24, 700, C.violet)}>no slot</span></Abs> : null}
      {slip3 ? <MBox x={slots[2][0] + 6} y={slipY('19.9s')} w={slots[2][1] - 12} c={C.teal} s={22} t={inv[2]} /> : null}
      <Z3 x={1480} y={430} s={0.9} />
      {S.on('15.4s') && q < 1 ? <MBox x={lerp(BX + 700, 1560, q)} y={lerp(BY + 250, 380, q)} c={C.slate} s={22} t="question" o={1 - S.lin('15.4s', 6, 24)} /> : null}
      {S.on('16.2s') ? <Abs x={1480} y={670} w={400} o={S.lin('16.2s', 10)}><span style={txt(26, 600, C.dim)}>each question stays small</span></Abs> : null}
      <Illus x={1480} y={830} t="wall, slips, door: illustration" at="6.0s" />
      <Strip w={600} items={[{at: '21.8s', ok: 'verified'}]} />
    </>
  );
};
