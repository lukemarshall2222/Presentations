// Scenes for section 4: Move
import React from 'react';
import {colorCorrection} from '@remotion/effects/color-correction';
import {tint} from '@remotion/effects/tint';
import {regionBlur} from '@remotion/effects/region-blur';
import {C, FONT, MONO, Svg, Arrow, useS, rgba, interpolate, CL, Ring} from '../kit';
import {monoStack} from '../palette';
import {rustGeom, TerminalCard, LH} from '../rustkit';
import {Lab, useFade, Illus, Fx, Code, Under, Entry, Heap, HELLO, ptrAt, Mo, Tick, KeyRing, Brace, RustcCard, msgW, msgH, cellX, entryH, STRING_ROWS} from '../motifs';

const clamp1 = (v: number) => Math.max(-1, Math.min(1, v));

// ------------------------------------------------------------------ F11 Integers are copied
const IntBox: React.FC<{x: number; y: number; name: string; o: number}> = ({x, y, name, o}) => (
  o <= 0 ? null :
  <div style={{position: 'absolute', left: x, top: y, width: 300, height: 230, opacity: o, transform: `scale(${0.9 + 0.1 * o})`, borderRadius: 16, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `3px solid ${C.gold}`}}>
    <div style={{height: 62, borderBottom: `2px solid ${rgba(C.gold, 0.6)}`, background: rgba(C.gold, 0.18), borderRadius: '13px 13px 0 0', display: 'flex', alignItems: 'center', paddingLeft: 24, fontFamily: monoStack(MONO), fontSize: 40, fontWeight: 700, color: C.gold}}>{name}</div>
  </div>
);
export const F11: React.FC = () => {
  const S = useS();
  const F = useFade();
  const BX = [760, 1260], BY = 330;
  const five = S.sp('6.96s', 0, {damping: 13});
  const tw = S.ease('8.4s', 52);
  const vx = (i: number) => BX[i] + 150 - 26, vy = BY + 100;
  return (<>
    <Code x={140} y={340} s={48} at="4.32s" code={'let x = 5;\nlet y = x;'} />
    <IntBox x={BX[0]} y={BY} name="x" o={F('6.56s')} />
    <IntBox x={BX[1]} y={BY} name="y" o={F('8.4s')} />
    {S.on('6.96s') ? <div style={{position: 'absolute', left: vx(0), top: interpolate(five, [0, 1], [BY - 120, vy]), opacity: Math.min(1, five * 2), fontFamily: monoStack(MONO), fontSize: 96, fontWeight: 700, color: C.gold}}>5</div> : null}
    {S.on('8.4s') ? <div style={{position: 'absolute', left: interpolate(tw, [0, 1], [vx(0), vx(1)]), top: vy - Math.sin(Math.PI * tw) * 150, fontFamily: monoStack(MONO), fontSize: 96, fontWeight: 700, color: C.gold, opacity: Math.min(1, S.lin('8.4s', 6) + 0.3)}}>5</div> : null}
    {['x = 5', 'y = 5'].map((t, i) => <Lab key={i} x={BX[i]} y={BY + 250} w={300} center s={40} mono c={C.text} wt={700} o={S.lin('11.44s', 10, i * 5)}>{t}</Lab>)}
    {S.on('16.08s') ? <Svg>
      {BX.map((x, i) => <path key={i} d={`M ${x} ${BY + 320} v 14 H ${x + 300} v -14`} fill="none" stroke={C.gold} strokeWidth={4} opacity={S.lin('16.08s', 10, i * 4)} />)}
    </Svg> : null}
    {BX.map((x, i) => <Lab key={i} x={x} y={BY + 346} w={300} center s={30} c={C.gold} wt={700} o={S.lin('16.08s', 10, i * 4)}>4 bytes</Lab>)}
    {S.on('14.08s') ? <div style={{position: 'absolute', left: BX[0] - 20, top: BY + 420, width: BX[1] + 340 - BX[0], height: 6, borderRadius: 3, background: C.gold, opacity: F('14.08s')}} /> : null}
    <Lab x={BX[0] - 20} y={BY + 444} s={38} c={C.gold} wt={800} o={F('14.08s')}>both on the stack</Lab>
    <Lab x={BX[0] - 20} y={BY + 520} s={34} c={C.dim} wt={600} o={F('18.76s')}>4 bytes, copied</Lab>
  </>);
};

// ------------------------------------------------------------------ F12 Assigning a String copies three parts
export const F12: React.FC = () => {
  const S = useS();
  const F = useFade();
  const EX = 120, E1 = 380, E2 = 670;
  const HX = 960, HY = 470, cell = 90, gap = 10;
  const GY = 650;
  const p1 = ptrAt(EX, E1);
  const peel = S.ease('8.52s', 22), drop = S.ease('12.72s', 18);
  const dx = EX + 60 * peel * (1 - drop), dy = interpolate(drop, [0, 1], [E1 + 40 * peel, E2]), rot = -4 * peel * (1 - drop);
  const p2 = ptrAt(EX, E2);
  const glow = [S.on('10.16s') ? 1 - 0.6 * S.lin('10.96s', 8) : 0, S.on('10.96s') ? 1 - 0.6 * S.lin('11.84s', 8) : 0, S.on('11.84s') ? 1 - 0.6 * S.lin('12.72s', 8) : 0].map(v => v * (1 - S.lin('13.52s', 12)));
  const fl = S.on('4.88s') && !S.on('5.44s', 6) ? (Math.floor((S.f - S.at('4.88s')) / 3) % 2 ? 0.35 : 0.8) : 0;
  const ghostBack = F('16s');
  const pulse = S.on('18.64s') ? Math.max(0, Math.sin(Math.min(Math.PI * 2, (S.f - S.at('18.64s')) / 4))) : 0;
  // plot
  const PX = 1580, PY = 640, PW = 240, PH = 240;
  const climb = S.ease('22.96s', Math.max(4, S.at('24.72s') - S.at('22.96s')));
  return (<>
    <Code x={EX} y={170} s={34} at="1.52s" code={'let s1 = String::from("hello");\nlet s2 = s1;'} hl={[{line: 1, at: '6.4s', color: C.gold}]} />
    <Entry x={EX} y={E1} name="s1" o={F('1.52s')} />
    <Illus x={EX} y={E1 - 46} at="1.52s" />
    <Heap x={HX} y={HY} chars={HELLO} cell={cell} gap={gap} o={F('1.52s')} />
    <Svg><Arrow x1={p1.x} y1={p1.y} x2={HX - 8} y2={HY + 30} at="1.52s" d={6} color={C.blue} w={5} /></Svg>
    {fl > 0 ? <Heap x={HX} y={GY} chars={HELLO} cell={cell} gap={gap} o={fl} dashed /> : null}
    {/* the label copied */}
    {S.on('8.52s') ? <Entry x={dx} y={dy} name={S.on('13.52s') ? 's2' : <span style={{color: C.dim}}>copy</span>} o={S.ease('8.52s', 8)} glow={glow}
      style={{transform: `rotate(${rot}deg)`, boxShadow: peel > 0 && drop < 1 ? '0 30px 50px rgba(0,0,0,0.6)' : undefined}} /> : null}
    {/* the bytes are not copied */}
    {ghostBack > 0 ? <>
      <Heap x={HX} y={GY} chars={HELLO} cell={cell} gap={gap} o={0.6 * ghostBack} dashed />
      <Svg><line x1={HX - 14} y1={GY + cell + 10} x2={HX + 5 * (cell + gap) + 4} y2={GY - 10} stroke={C.red} strokeWidth={5} opacity={ghostBack} /></Svg>
      <Tick x={HX + 5 * (cell + gap) + 10} y={GY + 16} at="16s" cross s={60} />
      <Lab x={HX} y={GY + cell + 24} s={32} c={C.red} wt={700} o={ghostBack}>the bytes are not copied</Lab>
    </> : null}
    {S.on('16.88s') ? <Svg><Arrow x1={p2.x} y1={p2.y} x2={HX + 20} y2={HY + cell + 8} at="16.88s" color={C.blue} w={5} bend={20} /></Svg> : null}
    {pulse > 0 ? <Svg>
      <circle cx={HX - 8} cy={HY + 30} r={10 + 16 * pulse} fill="none" stroke={C.blue} strokeWidth={3} opacity={pulse} />
      <circle cx={HX + 20} cy={HY + cell + 8} r={10 + 16 * pulse} fill="none" stroke={C.blue} strokeWidth={3} opacity={pulse} />
    </Svg> : null}
    {/* copy time grows with length */}
    {S.on('19.92s') ? <>
      <Svg>
        <g opacity={F('19.92s')}>
          <line x1={PX} y1={PY + PH} x2={PX + PW} y2={PY + PH} stroke={C.dim} strokeWidth={3} />
          <line x1={PX} y1={PY + PH} x2={PX} y2={PY} stroke={C.dim} strokeWidth={3} />
          {climb > 0 ? <line x1={PX} y1={PY + PH} x2={PX + PW * climb} y2={PY + PH - PH * climb} stroke={C.red} strokeWidth={5} strokeLinecap="round" /> : null}
        </g>
      </Svg>
      <Lab x={PX} y={PY + PH + 10} s={24} c={C.dim} o={F('19.92s')}>text length →</Lab>
      <Lab x={PX - 14} y={PY - 40} s={24} c={C.dim} o={F('19.92s')}>↑ time to copy</Lab>
      <Illus x={PX} y={PY + PH + 48} at="19.92s" />
    </> : null}
  </>);
};

// ------------------------------------------------------------------ F13 Your turn: what goes wrong?
export const F13: React.FC = () => {
  const S = useS();
  const F = useFade();
  const EX = 140, E1 = 220, E2 = 520;
  const HX = 760, HY = 430, cell = 90, gap = 10;
  const RW = 5 * (cell + gap) - gap;
  const p1 = ptrAt(EX, E1), p2 = ptrAt(EX, E2);
  const ans = S.on('19.95s');
  const t0 = S.at('23.71s'), t1 = S.at('25.7s');
  const env = S.f >= t0 && S.f < t1 ? Math.min(interpolate(S.f, [t0, t0 + 8], [0, 1], CL), interpolate(S.f, [t1 - 8, t1], [1, 0], CL)) : 0;
  const k = S.f / 3;
  const cc = colorCorrection({
    exposure: 0.8 * env, contrast: 1 + 1.2 * env, shadows: clamp1(0.6 * env), highlights: clamp1(-0.5 * env),
    temperature: clamp1(0.95 * env * Math.sin(k)), tint: clamp1(-0.95 * env * Math.cos(k * 0.7)), saturation: 1 + 2.6 * env,
  });
  const heapRow = <Heap x={0} y={20} chars={HELLO} cell={cell} gap={gap} />;
  const outline = S.ease('26.11s', 10);
  const qLine = (k: string, t: React.ReactNode) => <div style={{opacity: S.on(k) ? S.ease(k, 10) : 0}}>{t}</div>;
  return (<>
    <Entry x={EX} y={E1} name="s1" o={F('0s')} />
    <Entry x={EX} y={E2} name="s2" o={F('0s')} />
    <Fx x={HX - 20} y={HY - 20} w={RW + 40} h={cell + 40} effects={env > 0 ? [cc] : []}>
      <div style={{position: 'absolute', left: 20, top: 0}}>{heapRow}</div>
    </Fx>
    {outline > 0 ? <div style={{position: 'absolute', left: HX - 16, top: HY - 16, width: RW + 32, height: cell + 32, borderRadius: 16, border: `4px solid ${C.red}`, opacity: outline, boxShadow: `0 0 24px ${rgba(C.red, 0.5)}`}} /> : null}
    <Svg>
      <Arrow x1={p1.x} y1={p1.y} x2={HX - 8} y2={HY + 30} at="0s" d={4} color={C.blue} w={5} />
      <Arrow x1={p2.x} y1={p2.y} x2={HX - 8} y2={HY + cell - 20} at="0s" d={4} color={C.blue} w={5} />
      <Arrow x1={EX + 200} y1={E1 - 6} x2={HX + 140} y2={HY - 14} at="16.03s" color={C.red} w={6} bend={-60} />
      <Arrow x1={EX + 200} y1={E2 + entryH(3) + 8} x2={HX + 160} y2={HY + cell + 14} at="17.47s" color={C.red} w={6} bend={60} />
    </Svg>
    <Lab x={HX - 40} y={E1 - 70} s={34} mono c={C.red} wt={700} o={F('16.03s')}>free!</Lab>
    <Lab x={HX - 40} y={E2 + entryH(3) + 30} s={34} mono c={C.red} wt={700} o={F('17.47s')}>free!</Lab>
    <Brace x={EX + 120} y={E2 + entryH(3) + 40} s={110} o={F('2.8s')} />
    <Lab x={EX + 200} y={E2 + entryH(3) + 90} s={28} c={C.dim} o={F('2.8s')}>the same closing brace</Lab>
    {/* question, then answer */}
    {!ans && S.on('7.04s') ? <div style={{position: 'absolute', left: 1300, top: 420, width: 500, opacity: F('7.04s') * (1 - S.lin('19.95s', 8)), padding: '26px 32px', boxSizing: 'border-box', borderRadius: 20,
      background: rgba(C.gold, 0.1), border: `2.5px solid ${rgba(C.gold, 0.75)}`, fontFamily: FONT, fontSize: 38, fontWeight: 700, color: C.text, lineHeight: 1.35}}>
      {qLine('7.04s', 'Both reach the closing brace.')}
      {qLine('9.04s', 'If Rust did nothing special,')}
      {qLine('10.84s', <span style={{color: C.gold}}>what goes wrong?</span>)}
    </div> : null}
    {ans ? <div style={{position: 'absolute', left: 1300, top: 420, width: 500, opacity: S.ease('19.95s', 12), padding: '26px 32px', boxSizing: 'border-box', borderRadius: 20,
      background: rgba(C.red, 0.1), border: `2.5px solid ${rgba(C.red, 0.75)}`, fontFamily: FONT, fontSize: 38, fontWeight: 700, color: C.text, lineHeight: 1.35}}>
      the same memory, freed twice: <span style={{color: C.red}}>a double free</span>
    </div> : null}
    <Lab x={1300} y={700} w={500} s={30} c={C.red} wt={600} o={F('23.71s')}>corrupted memory, security holes</Lab>
    <Ring x={1760} y={190} />
  </>);
};

// ------------------------------------------------------------------ F14 A move
export const F14: React.FC = () => {
  const S = useS();
  const F = useFade();
  const EX = 220, E1 = 230, E2 = 540;
  const HX = 760, HY = 440, cell = 84, gap = 10;
  const RW = 5 * (cell + gap) - gap;
  const p1 = ptrAt(EX, E1), p2 = ptrAt(EX, E2);
  const t0 = S.at('5.8s'), t1 = S.at('8.4s');
  const inT = S.f >= t0 && S.f < t1;
  const amt = inT ? Math.min(0.85, interpolate(S.f, [t0, t0 + 30], [0, 0.85], CL)) : 0;
  const dead = S.f >= t1 ? 1 : 0;
  const swing = S.ease('4.52s', 30);
  const ringX = EX - 40, ringY = interpolate(swing, [0, 1], [E1 + 20, E2 + 20]);
  const rot = S.on('4.52s') ? Math.sin(swing * Math.PI) * 28 + (1 - swing) * 0 + Math.sin((S.f - S.at('4.52s')) / 4) * 10 * Math.max(0, 1 - (S.f - S.at('4.52s')) / 60) : 0;
  const s1Group = (ox: number, oy: number, arrowCol: string) => (
    <div style={{position: 'absolute', left: -ox, top: -oy, width: 1920, height: 1080}}>
      <Entry x={EX} y={E1} name="s1" o={F('1.76s')} dead={dead} />
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={p1.x} y1={p1.y} x2={HX - 24} y2={HY + 24} stroke={arrowCol} strokeWidth={5} strokeLinecap="round" opacity={F('1.76s')} />
        <polygon points={`${HX - 8},${HY + 30} ${HX - 30},${HY + 14} ${HX - 26},${HY + 36}`} fill={arrowCol} opacity={F('1.76s')} />
      </svg>
    </div>
  );
  const rowDim = S.ease('15.2s', 14);
  const cardO = F('s2');
  const strike = S.ease('23.04s', 12);
  return (<>
    {inT ? <Fx x={180} y={200} w={1000} h={360} effects={[tint({color: '#6b4652', amount: amt})]}>{s1Group(180, 200, C.blue)}</Fx>
      : <div style={{position: 'absolute', left: 0, top: 0}}>{s1Group(0, 0, dead ? rgba(C.slate, 0.6) : C.blue)}</div>}
    <Entry x={EX} y={E2} name="s2" o={F('1.76s')} ok={S.on('11.04s') ? S.ease('11.04s', 12) : 0} />
    <Heap x={HX} y={HY} chars={HELLO} cell={cell} gap={gap} o={F('1.76s')} dim={rowDim} />
    <Svg>
      <Arrow x1={p2.x} y1={p2.y} x2={HX - 8} y2={HY + cell - 20} at="1.76s" d={4} color={C.blue} w={5} />
      <Arrow x1={EX + ENTRY_W_} y1={E2 + entryH(3) - 20} x2={HX + 2 * (cell + gap) + cell / 2} y2={HY + cell + 10} at="14s" color={C.green} w={6} bend={60} />
    </Svg>
    <Lab x={HX + 70} y={E2 + entryH(3) - 4} s={34} mono c={C.green} wt={700} o={F('14s')}>drop</Lab>
    <Lab x={HX} y={HY - 60} s={32} c={C.slate} wt={700} o={F('15.2s')}>freed once</Lab>
    {S.on('2.8s') ? <KeyRing x={ringX} y={ringY} rot={rot} s={1.25} o={F('2.8s')} /> : null}
    {S.on('2.8s') ? <Illus x={40} y={E2 + entryH(3) + 30} t="illustration: the keys" at="2.8s" /> : null}
    <Lab x={EX + 360} y={E1 - 2} s={32} c={C.red} wt={800} o={F('7.8s')}>no longer valid</Lab>
    <Brace x={EX + 120} y={E2 + entryH(3) + 80} s={100} o={F('8.8s')} />
    {/* the violet card */}
    {cardO > 0 ? <div style={{position: 'absolute', left: 1300, top: 230, width: 520, height: 400, opacity: cardO, padding: '28px 34px', boxSizing: 'border-box', borderRadius: 20,
      background: rgba(C.violet, 0.08), border: `2.5px solid ${rgba(C.violet, 0.7)}`, borderTop: `6px solid ${C.violet}`, fontFamily: FONT, color: C.text}}>
      <div style={{fontSize: 36, fontWeight: 700, opacity: F('19.96s'), lineHeight: 1.35}}>copy the parts</div>
      <div style={{fontSize: 36, fontWeight: 700, opacity: F('19.96s'), lineHeight: 1.35, color: S.on('23.04s') ? C.dim : C.text, position: 'relative', display: 'inline-block'}}>
        = a shallow copy?
        {strike > 0 ? <div style={{position: 'absolute', left: 0, top: 26, height: 4, width: `${100 * strike}%`, background: C.red}} /> : null}
      </div>
      <div style={{fontSize: 36, fontWeight: 700, opacity: F('23.04s'), lineHeight: 1.35, marginTop: 10}}>+ stop using the old name</div>
      <div style={{fontSize: 76, fontWeight: 800, color: C.violet, opacity: F('25.28s'), transform: `scale(${0.8 + 0.2 * F('25.28s')})`, transformOrigin: 'left center', marginTop: 18}}>= a move</div>
    </div> : null}
    <Lab x={1300} y={680} w={520} s={32} c={C.dim} wt={600} o={F('31.12s')}>Rust never deep-copies on its own</Lab>
    <Lab x={1300} y={740} w={520} s={32} c={C.gold} wt={700} o={F('35.12s')}>so automatic copies are cheap</Lab>
  </>);
};
const ENTRY_W_ = 340;

// ------------------------------------------------------------------ F15 Using a moved value
const E0382 = `error[E0382]: borrow of moved value: \`s1\`
2 |     let s1 = String::from("hello");
  |         -- move occurs because \`s1\` has type \`String\`, which does not implement the \`Copy\` trait
3 |     let s2 = s1;
  |              -- value moved here
5 |     println!("{s1}, world!");
  |                ^^ value borrowed here after move`;
export const F15: React.FC = () => {
  const S = useS();
  const X = 110, Y = 150, s = 34;
  const g = rustGeom(X, Y, s);
  const MX = 110, MY = 450, ms = 27;
  const W = msgW(E0382, ms), Hm = msgH(E0382, ms), lh = ms * LH;
  const t0 = S.at('11.92s'), t1 = S.at('22s');
  const inFx = S.f >= t0 && S.f < t1;
  const rad = inFx ? Math.min(interpolate(S.f, [t0, t0 + 8], [0, 9], CL), interpolate(S.f, [t1 - 9, t1], [9, 0], CL)) : 0;
  const win = (a: number, b: number) => [22 + a * lh - 6, 22 + (b + 1) * lh + 6];
  const keys: [string, number, number][] = [['11.92s', 0, 0], ['14.16s', 1, 2], ['18.88s', 3, 4], ['21.04s', 5, 6]];
  let [wt, wb] = win(0, 0);
  for (let i = 1; i < keys.length; i++) {
    if (S.on(keys[i][0])) {
      const p = S.ease(keys[i][0], 10);
      const [pt, pb] = win(keys[i - 1][1], keys[i - 1][2]), [nt, nb] = win(keys[i][1], keys[i][2]);
      wt = interpolate(p, [0, 1], [pt, nt]); wb = interpolate(p, [0, 1], [pb, nb]);
    }
  }
  const effects = inFx && rad > 0 ? [
    regionBlur({topLeft: [-0.05, -0.05], bottomRight: [1.05, Math.max(-0.04, wt / Hm)], blurRadius: rad, feather: 8}),
    regionBlur({topLeft: [-0.05, Math.min(1.04, wb / Hm)], bottomRight: [1.05, 1.05], blurRadius: rad, feather: 8}),
  ] : [];
  const HY = MY + Hm + 36;
  return (<>
    <Code x={X} y={Y} s={s} at="0.52s" code={'let s1 = String::from("hello");\nlet s2 = s1;\n\nprintln!("{s1}, world!");'} />
    <Under g={g} line={3} from={10} to={14} at="2.48s" c={C.red} w={5} />
    {S.on('4.76s') ? <Fx x={MX} y={MY} w={W} h={Hm} effects={effects}>
      <RustcCard text={E0382} x={0} y={0} s={ms} at="4.76s" lineAt={['6s', '6.9s', '7.3s', '8s', '8.4s', '9.1s', '9.5s']} />
    </Fx> : null}
    {inFx ? <div style={{position: 'absolute', left: MX - 8, top: MY + wt, width: W + 16, height: wb - wt, borderRadius: 10, border: `2.5px solid ${rgba(C.gold, 0.8)}`, opacity: Math.min(1, rad / 4)}} /> : null}
    <RustcCard text={'help: consider cloning the value if the performance cost is acceptable'} x={MX} y={HY} s={28} at="23.76s" />
    <Code x={MX + 1290} y={HY} s={28} at="27.84s" code={'let s2 = s1.clone();'} />
    <Under g={rustGeom(MX + 1290, HY, 28)} line={0} from={11} to={19} at="27.84s" d={6} c={C.green} w={4} />
  </>);
};

// ------------------------------------------------------------------ F16 Assigning drops the old value
export const F16: React.FC = () => {
  const S = useS();
  const F = useFade();
  const X = 100, Y = 170, s = 32;
  const g = rustGeom(X, Y, s);
  const EX = 100, EY = 520;
  const HX = 600, H1 = 530, H2 = 690, cell = 72, gap = 8;
  const p = ptrAt(EX, EY);
  const sw = S.ease('7.76s', 16);
  const four = S.on('7.76s', 8);
  const mk = S.on('11.44s') ? S.ease('11.44s', 12) : 0;
  const mkY = interpolate(mk, [0, 1], [g.lineY(0), g.lineY(1)]);
  const helloDim = S.ease('12.36s', 12);
  const cardBottom = Y + 2 * 22 + 4 * s * LH;
  return (<>
    <Code x={X} y={Y} s={s} at="3.92s" code={'let mut s = String::from("hello");\ns = String::from("ahoy");\n\nprintln!("{s}, world!");'} />
    {mk > 0 ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <polygon points={`${X + 8},${mkY - 12} ${X + 26},${mkY} ${X + 8},${mkY + 12}`} fill={C.gold} opacity={Math.min(1, mk * 3)} />
    </svg> : null}
    <Entry x={EX} y={EY} name="s" o={F('4.88s')} rows={[['ptr', '•'], ['len', four ? '4' : '5'], ['capacity', four ? '4' : '5']]} />
    <Heap x={HX} y={H1} chars={HELLO} cell={cell} gap={gap} o={F('4.88s')} dim={helloDim} />
    <Heap x={HX} y={H2} chars={['a', 'h', 'o', 'y']} cell={cell} gap={gap} o={F('6.6s')} />
    {S.on('4.88s') ? <Svg>
      <Arrow x1={p.x} y1={p.y} x2={HX - 8} y2={interpolate(sw, [0, 1], [H1 + cell / 2, H2 + cell / 2])} at="4.88s" d={4} color={C.blue} w={5} />
    </Svg> : null}
    <Lab x={HX} y={H1 + cell + 10} s={28} c={C.slate} wt={700} o={F('9.76s')}>nothing points here</Lab>
    {S.on('13.24s') ? <Svg>
      <line x1={X + 735} y1={g.lineY(1)} x2={X + 770} y2={g.lineY(1)} stroke={C.red} strokeWidth={3} opacity={F('13.24s')} />
      <path d={`M ${X + 960} ${g.lineY(1) + 26} C ${X + 960} 420, ${HX + 300} 440, ${HX + 220} ${H1 - 8}`} fill="none" stroke={C.red} strokeWidth={3} strokeDasharray="8 7" opacity={F('13.24s')} />
    </Svg> : null}
    {S.on('13.24s') ? <div style={{position: 'absolute', left: X + 780, top: g.lineY(1) - 26, opacity: F('13.24s'), padding: '4px 18px', borderRadius: 10, background: rgba(C.red, 0.14), border: `2.5px solid ${C.red}`,
      fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.red, whiteSpace: 'nowrap'}}>dropped at the assignment</div> : null}
    {S.on('17.16s') ? <>
      <div style={{position: 'absolute', left: X, top: cardBottom + 12, width: 725, height: 0, borderTop: `2px dashed ${rgba(C.slate, 0.5)}`, opacity: F('17.16s')}} />
      <Lab x={X + 520} y={cardBottom + 20} s={24} c={C.dim} o={0.8 * F('17.16s')}>end of scope</Lab>
    </> : null}
    <TerminalCard x={1100} y={470} w={600} at="18.08s" cmd="" title="a type that prints when dropped" s={30}
      lines={[{t: 'before reassign', at: '19.36s'}, {t: 'drop hello', at: '20.08s', c: C.red}, {t: 'after reassign', at: '21.2s'}]} />
    <TerminalCard x={1100} y={760} w={600} at="21.92s" cmd="" title="output" s={30} lines={[{t: 'ahoy, world!', at: '23.12s'}]} />
  </>);
};
void MONO; void Mo; void cellX; void STRING_ROWS;
