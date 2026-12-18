// The mutex.
import React from 'react';
import {irisWipe} from '@remotion/effects/iris-wipe';
import {scanlines} from '@remotion/effects/scanlines';
import {tint} from '@remotion/effects/tint';
import {C, FONT, H, Svg, Ring, Arrow, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, termGeom} from '../rustkit';
import {Fx, Lab, Illus, Badge, Question, useGapDim, useAfterGap} from '../motifs';
import {RunMark, TermTabs, TH} from '../marks';
import {V, Tx, mono, lerp, smooth, seg, cl01, mix, dk, Seed, Jar, Keeper, walker, onFig, Wall, Room, roomPts, KeyOnCord, KeyShape, Cord, Plate, PLATE, Pt, CodeBox, MLine} from '../world';
import {MUTEX_NEW, E0369_HEAD, LOCK_LINES, MUTEX, MUTEX_OUT, LOCKED_OUT, POISON_PANIC, POISON_ERR, POISON_PE} from '../code';

/** The key snapping home from p0: eased with one overshoot, then a few small swings. */
const homeKey = (f: number, f0: number, p0: Pt, hook: Pt): {p: Pt; rot: number} => {
  const t = (f - f0) / 14;
  if (t <= 0) return {p: p0, rot: 0};
  const e = t >= 1.6 ? 1 : 1 - Math.exp(-4.2 * t) * Math.cos(4.6 * t);
  return {p: [lerp(p0[0], hook[0], e), lerp(p0[1], hook[1], e)], rot: 24 * Math.exp(-1.6 * t) * Math.sin(t * 7)};
};

// ------------------------------------------------------------------ S0201 The data is inside
export const S0201: React.FC = () => {
  const S = useS();
  const f = S.f, FL = 900, RS = 1.42, RX = 1020;
  const R = roomPts(RX, FL, RS);
  const drop = S.on('new', 10) ? S.sp('new', 10, {damping: 12, stiffness: 160}) : 0;
  const shut = seg(f, S.at('new', 34), S.at('new', 52));
  const mOn = S.on('m') ? S.sp('m') : 0, tOn = S.on('holds') ? S.sp('holds') : 0;
  // the thrown seed: an arc to the glass, a tick, then down to the floor
  const a = S.at('add'), hitF = a + 20;
  const g: Pt = [R.glass[0] - 10, R.glass[1] + 10];
  let sx = 0, sy = 0, sr = 0;
  if (f >= a) {
    if (f < hitF) { const t = (f - a) / 20; sx = lerp(260, g[0], t); sy = lerp(760, g[1], t) - Math.sin(t * Math.PI) * 220; sr = t * 540; }
    else { const t = cl01((f - hitF) / 22); sx = g[0] - 160 * t; sy = g[1] + (FL - 16 - g[1]) * t * t; sr = 540 + t * 300; if (t >= 1) { const u = Math.min(1, (f - hitF - 22) / 10); sy = FL - 16 - Math.sin(u * Math.PI) * 14 * (1 - u); } }
  }
  const tick = f >= hitF && f < hitF + 10 ? 1 - (f - hitF) / 10 : 0;
  const jarAt = <g transform={`translate(0,${(1 - drop) * -420})`} opacity={drop > 0 ? 1 : 0}><Jar x={0} y={0} label="5" /></g>;
  return (<>
    <Svg>
      <Wall y={FL} />
      <Room x={RX} y={FL} s={RS} open={1 - shut} lit={0.6} jar={jarAt} />
      <KeyOnCord hook={R.hook} key0={R.hook} s={RS} />
      {/* the name on the door, not on the jar */}
      {mOn > 0 ? <g transform={`translate(${RX + 110 * RS},${FL - 150 * RS}) scale(${0.6 + 0.4 * mOn})`} opacity={Math.min(1, mOn * 1.5)}><Tx x={0} y={0} s={86} m c="#2d3440">m</Tx></g> : null}
      {f >= a ? <Seed x={sx} y={sy} rot={sr} s={1.8} /> : null}
      {f >= a ? <g transform={`translate(${sx},${sy - 40})`}><Tx x={0} y={0} s={38} m c={C.gold}>+ 1</Tx></g> : null}
      {tick > 0 ? <g transform={`translate(${g[0]},${g[1]})`} opacity={tick}>{[0, 60, 120, 180, 240, 300].map(d => <line key={d} x1={0} y1={0} x2={0} y2={-38 - 20 * (1 - tick)} stroke="#fff" strokeWidth={4} strokeLinecap="round" transform={`rotate(${d}) translate(0,-14)`} />)}</g> : null}
    </Svg>
    {tOn > 0 ? <div style={{position: 'absolute', left: RX + 110 * RS - 120, top: FL - 150 * RS + 40, width: 240, textAlign: 'center', opacity: Math.min(1, tOn * 1.5), transform: `scale(${0.7 + 0.3 * tOn})`}}><Badge t="Mutex<i32>" s={28} style={{background: '#14211f'}} /></div> : null}
    <H at="one" color={C.teal}>The data is inside</H>
    <RustCard x={100} y={250} s={40} at="new" code={MUTEX_NEW} />
    {S.on('holds') ? <Lab x={104} y={372} s={30} o={S.ease('holds', 14)}>type of <span style={{fontFamily: mono, color: C.text}}>m</span>: <span style={{fontFamily: mono, color: C.teal}}>Mutex&lt;i32&gt;</span>, a mutex that holds a number</Lab> : null}
    {S.on('first') ? <Lab x={104} y={424} s={30} c={C.green} o={S.ease('first', 14)}>rule 1, take the lock first: the type checks it</Lab> : null}
    <CompilerMessage text={E0369_HEAD} x={100} y={924} s={24} at="type" card />
    {S.on('type') ? <><Illus x={100} y={872} t="for example" o={S.ease('type', 12, 8)} /><Illus x={290} y={872} t="output trimmed" o={S.ease('type', 12, 8)} /></> : null}
  </>);
};

// ------------------------------------------------------------------ S0202 Ask for the lock
export const S0202: React.FC = () => {
  const S = useS();
  const f = S.f, FL = 1010, RS = 2.0, RX = 500;
  const R = roomPts(RX, FL, RS);
  const L0 = S.at('lock');
  // the key leaves its plate, goes to the keyhole and turns
  const go = seg(f, L0, L0 + 22), turn = seg(f, L0 + 24, L0 + 38);
  const kh: Pt = [R.keyhole[0] - 4, R.keyhole[1] - 130 * 0.8];
  const kp: Pt = [lerp(R.hook[0], kh[0], go), lerp(R.hook[1], kh[1], go) - Math.sin(go * Math.PI) * 60];
  const iris = interpolate(f, [L0 + 40, L0 + 92], [0, 2300], {...CL, easing: (t: number) => t * t * (3 - 2 * t)});
  const inView = f >= L0 + 40;
  const six = S.on('six') ? S.ease('six', 16) : 0;
  const named = S.on('guard') ? S.sp('guard') : 0;
  const g = rustGeom(1250, 236, 26);
  // inside: the hand, the key, the cord back out through the door behind us
  const hk: Pt = [1060, 720];
  return (<>
    {inView ? <Svg>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#4a3522" />
      <radialGradient id="warmIn" cx="0.42" cy="0.4" r="0.7"><stop offset="0" stopColor="#f2c582" stopOpacity={0.55} /><stop offset="1" stopColor="#2a1c10" stopOpacity={0.2} /></radialGradient>
      <rect x={-60} y={-60} width={2040} height={1200} fill="url(#warmIn)" />
      {Array.from({length: 9}, (_, i) => <rect key={i} x={-60 + i * 250} y={-60} width={4} height={900} fill="#3a2818" opacity={0.6} />)}
      <rect x={-60} y={840} width={2040} height={300} fill="#3a2a1b" />
      <rect x={160} y={700} width={1000} height={30} rx={5} fill={V.wood} /><rect x={160} y={726} width={1000} height={12} fill={V.woodD} />
      <Jar x={620} y={700} s={2.5} label={six > 0.5 ? '6' : '5'} ls={46} />
      {six > 0 && six < 1 ? <g transform={`translate(620,${700 - 182 * 2.5}) scale(2.5)`} opacity={Math.sin(six * Math.PI)}><rect x={-46} y={0} width={92} height={66} rx={5} fill="#fff" opacity={0.5} /></g> : null}
      <Cord pts={[[-80, 1160], [hk[0] - 20, hk[1] + 6]]} rest={200} s={1.6} />
      <g transform={`translate(${hk[0]},${hk[1]}) rotate(-62) scale(1.6)`}><KeyShape /></g>
      {named > 0 ? <g transform={`translate(${hk[0] + 40},${hk[1] - 120}) scale(${0.6 + 0.4 * named})`} opacity={Math.min(1, named * 1.5)}><rect x={-64} y={-30} width={128} height={60} rx={10} fill="#101216" stroke={C.gold} strokeWidth={4} /><Tx x={0} y={12} s={36} m c={C.gold}>num</Tx><line x1={-20} y1={30} x2={-40} y2={92} stroke={C.gold} strokeWidth={3} /></g> : null}
      {/* the glove and sleeve holding it */}
      <path d="M1980,1140 L1300,820 L1250,900 L1960,1200 Z" fill={dk(C.text, 0.12)} />
      <path d="M1300,820 L1250,900" stroke="#d9d2c4" strokeWidth={30} strokeLinecap="round" />
      <ellipse cx={1180} cy={820} rx={74} ry={56} fill={V.glove} transform="rotate(-25,1180,820)" />
      <ellipse cx={1132} cy={770} rx={30} ry={20} fill={V.glove} transform="rotate(-50,1132,770)" />
    </Svg> : null}
    <Fx w={1920} h={1080} effects={[irisWipe({center: [R.keyhole[0] / 1920, R.keyhole[1] / 1080], points: 40, outerRadius: iris, feather: 8})]}>
      <Svg>
        <rect x={-60} y={-60} width={2040} height={1200} fill={V.wall} />
        <Wall y={FL} />
        <Room x={RX} y={FL} s={RS} jar={<Jar x={0} y={0} label="5" />} />
        <KeyOnCord hook={R.hook} key0={kp} rot={turn * -90} s={RS * 0.8} ks={RS * 0.8} hideKey={false} />
      </Svg>
    </Fx>
    <H at="door" color={C.teal}>Ask for the lock</H>
    <RustCard x={1250} y={236} s={26} at="door" code={LOCK_LINES} w={600} hl={[{line: 0, at: 'lock', from: 14, to: 29, color: C.gold}, {line: 1, at: 'six', from: 0, to: 9, color: C.gold}]} />
    {S.on('waits') ? <Lab x={1254} y={360} s={28} w={600} o={S.ease('waits', 14)}>if another thread has it, <span style={{fontFamily: mono, color: C.blue}}>lock</span> waits</Lab> : null}
    {S.on('guard') ? <Lab x={1254} y={410} s={28} w={600} c={C.text} o={S.ease('guard', 14)}>it gives back a guard, <span style={{fontFamily: mono, color: C.gold}}>num</span></Lab> : null}
    {S.on('ref') ? <Lab x={1254} y={460} s={28} w={600} c={C.text} o={S.ease('ref', 14)}>used like <span style={{fontFamily: mono, color: C.teal}}>&amp;mut i32</span></Lab> : null}
    {S.on('ref') ? <Svg><Arrow x1={1010} y1={640} x2={760} y2={560} at="ref" d={6} color={C.gold} w={5} bend={-40} /></Svg> : null}
  </>);
};

// ------------------------------------------------------------------ S0203 It gives itself back
export const S0203: React.FC = () => {
  const S = useS();
  const f = S.f, FL = 880, RS = 1.2, RX = 1180, ks = 0.95;
  const R = roomPts(RX, FL, RS);
  const s = 28, CX = 100, CY = 210, g = rustGeom(CX, CY, s);
  const br = S.at('brace');
  // the keeper stands inside the open door, holding the key; on the brace the hand opens and the cord takes it home
  const inHand: Pt = [RX + 150 * RS, FL - 236 * RS];
  const k = f < br + 8 ? {p: inHand, rot: -40} : homeKey(f, br + 8, inHand, R.hook);
  const handOpen = seg(f, br + 4, br + 10);
  const steps = [{at: 0, line: 3}, {at: 26, line: 6}, {at: 62, line: 7}, {at: br, line: 8, move: 9}, {at: 'print', line: 10, move: 9}];
  const glow = S.on('release') ? S.ease('release', 12) * (1 - 0.5 * S.lin('print', 20)) : 0;
  const inside = <Keeper x={150} y={-12} s={ks / RS * 0.9} flip color={C.text} dim={0.12} hand={[lerp(-64, -40, handOpen), lerp(-236, -200, handOpen)]} />;
  return (<>
    <Svg>
      <Wall y={FL} />
      <Room x={RX} y={FL} s={RS} open={1} lit={1} jar={<Jar x={0} y={0} label="6" />} inside={inside} plate={false} />
      <g transform={`translate(${RX},${FL}) scale(${RS})`}><Plate x={300} y={-250} glow={glow} /></g>
      <Cord pts={[[R.hook[0] + PLATE.reelDx * RS, R.hook[1] + PLATE.reelDy * RS], k.p]} rest={150 * RS} s={RS} />
      <g transform={`translate(${k.p[0]},${k.p[1]}) rotate(${k.rot}) scale(${RS})`}><KeyShape name={f < br + 8 ? 'num' : undefined} /></g>
    </Svg>
    <H at="now" color={C.teal}>It gives itself back</H>
    <RustCard x={CX} y={CY} s={s} at="now" code={MUTEX} w={760} hl={[{line: 5, at: 'brace', from: 4, to: 5, color: C.gold}, {line: 8, at: 'brace', from: 4, to: 5, color: C.gold}]}>
      <RunMark geom={rustGeom(0, 0, s)} steps={steps} color={TH.main} />
    </RustCard>
    {S.on('no') ? <Lab x={CX + 784} y={g.lineTop(8) + 4} s={28} c={C.dim} o={S.ease('no', 12) * (1 - S.lin('drop', 10))}>no unlock line</Lab> : null}
    {S.on('drop') ? <Lab x={CX + 784} y={g.lineTop(8) + 4} s={28} c={C.gold} o={S.ease('drop', 12)}><span style={{fontFamily: mono}}>num</span> dropped here</Lab> : null}
    {S.on('release') ? <Lab x={R.hook[0] - 80} y={R.hook[1] - 110} s={30} c={C.gold} o={S.ease('release', 12)}>lock released</Lab> : null}
    <TerminalCard x={CX} y={800} s={26} at="print" cmdAt={S.at('print', -50)} cmd="cargo run" lines={[{t: MUTEX_OUT, at: 'print', d: 10}]} />
    {S.on('six') ? <Svg><rect x={CX + 32 + MUTEX_OUT.indexOf('6') * 15.6 - 8} y={termGeom(CX, 800, 26).lineTop(1) + 2} width={15.6 + 16} height={35} rx={7} fill="none" stroke={C.gold} strokeWidth={3.5} opacity={S.ease('six', 10)} /></Svg> : null}
  </>);
};

// ------------------------------------------------------------------ S0204 Looking in while it's locked (pause)
export const S0204: React.FC = () => {
  const S = useS();
  const f = S.f, s = 28, CX = 100, CY = 210, lh = s * 1.5;
  const dim = useGapDim(0.1), after = useAfterGap();
  const lift = seg(f, S.at('take', 10), S.at('take', 34)), close = seg(f, S.at('take', 34), S.at('take', 62));
  const L = MUTEX.split('\n');
  // rows before and after: the braces (5, 8) go; 6, 7 move up one and left four columns; 9.. move up two
  const lines: MLine[] = L.map((t, i) => {
    if (i === 5 || i === 8) return {t, row: i, lift: lift * 50, o: 1 - lift, key: 'l' + i};
    if (i === 6 || i === 7) return {t, row: i - close, dx: -4 * close, key: 'l' + i};
    if (i > 8) return {t, row: i - 2 * close, key: 'l' + i};
    return {t, row: i, key: 'l' + i};
  });
  const rows = 12 - 2 * close;
  const g = rustGeom(CX, CY, s);
  // after the ring: the corridor monitor, the printed line, the bracket
  const mon = S.on('locked') ? S.ease('locked', 18) : 0;
  const MX = 1190, MY = 236, MW = 640, MH = 440;
  const br = S.on('long') ? S.ease('long', 22) : 0;
  return (<>
    <H at="take" color={C.teal}>Looking in while it's locked</H>
    <CodeBox x={CX} y={CY} s={s} w={760} rows={rows} lines={lines} />
    {close > 0.5 ? <Illus x={CX + 784} y={CY + 8} t="for example" o={close} /> : null}
    <Question at="q" x={CX} y={760} w={1180}>Now <span style={{fontFamily: mono, color: C.gold}}>num</span> is still alive when we print the mutex.<br />What does it print for the data?</Question>
    <Ring x={1620} y={840} />
    <div style={{opacity: after}}>
      <TerminalCard x={CX} y={800} s={24} at="not" cmd="" lines={[{t: LOCKED_OUT, at: 'locked', d: 0}]} />
      {S.on('long') ? <Svg>
        <path d={`M${CX + 772},${g.lineTop(5) + 4} h22 V${g.lineTop(5) + 4 + (lh * 5 - 8) * br} h-22`} fill="none" stroke={C.gold} strokeWidth={5} strokeLinejoin="round" />
      </Svg> : null}
      {S.on('long', 14) ? <Lab x={CX + 808} y={g.lineTop(6)} s={28} c={C.gold} w={230} o={S.ease('long', 14, 14)}>the lock is held while <span style={{fontFamily: mono}}>num</span> lives</Lab> : null}
    </div>
    {mon > 0 ? <div style={{position: 'absolute', left: MX, top: MY, opacity: mon}}>
      {/* the monitor's housing */}
      <div style={{position: 'absolute', left: -30, top: -30, width: MW + 60, height: MH + 90, borderRadius: 26, background: 'linear-gradient(180deg,#3b414c,#262a31)', boxShadow: '0 24px 50px rgba(0,0,0,.55)'}} />
      <div style={{position: 'absolute', left: MW / 2 - 40, top: -110, width: 80, height: 84, background: '#2a2f37'}} />
      <div style={{position: 'absolute', left: MW - 40, top: MH + 22, width: 18, height: 18, borderRadius: 9, background: C.red, opacity: 0.5 + 0.5 * Math.cos(f / 6)}} />
      <Fx w={MW} h={MH} effects={[scanlines({amount: 0.45, spacing: 5, thickness: 2, offset: f * 0.6})]} style={{borderRadius: 16}}>
        <svg width={MW} height={MH} viewBox={`0 0 ${MW} ${MH}`}>
          <rect width={MW} height={MH} fill="#6d7276" />
          <g transform="translate(150,412) scale(0.9)" style={{filter: 'grayscale(1)'}}>
            <rect x={-200} y={-460} width={800} height={460} fill="#5a5f64" /><rect x={-200} y={0} width={800} height={60} fill="#46494d" />
            <Room x={0} y={0} s={1} jar={<g opacity={0} />} glass={false} plate />
            <Cord pts={[[300 + PLATE.reelDx, -100], [214, -6]]} rest={150} />
          </g>
          {/* the glass is fogged: no jar to be seen */}
          <rect x={0} y={MH - 64} width={MW} height={64} fill="#2c3034" />
          <text x={MW / 2} y={MH - 20} fontFamily={mono} fontSize={30} fontWeight={700} fill="#e8ece8" textAnchor="middle">data: "&lt;locked&gt;"</text>
          {S.on('key') ? <circle cx={150 + 300 * 0.9} cy={412 - 250 * 0.9 + 10} r={70} fill="none" stroke="#fff" strokeWidth={4} strokeDasharray="10 8" opacity={S.ease('key', 10)} /> : null}
        </svg>
      </Fx>
      <div style={{position: 'absolute', left: 0, top: MH + 22, fontFamily: FONT, fontSize: 22, fontWeight: 700, letterSpacing: 2, color: '#a6adb8'}}>CORRIDOR CAMERA</div>
    </div> : null}
  </>);
};

// ------------------------------------------------------------------ S0205 Why the unwrap?
export const S0205: React.FC = () => {
  const S = useS();
  const f = S.f, FL = 900, RS = 1.32, RX = 200, ks = 0.95;
  const R = roomPts(RX, FL, RS);
  const W = 220 * RS, Hh = 380 * RS, DX = RX, DY = FL - Hh;
  const p0 = S.at('panic');
  const fall = seg(f, p0 + 10, p0 + 40), trayDrop = cl01((f - p0) / 16);
  const inHand: Pt = [RX + 150 * RS, FL - 236 * RS];
  const k = f < p0 + 14 ? {p: inHand, rot: -40} : homeKey(f, p0 + 14, inHand, R.hook);
  const poison = S.on('marked') ? 0.36 * S.ease('marked', 26) : 0;
  // blue: comes to the plate on "returns an error", takes the guard, and holds up the bag
  const e0 = S.at('err');
  const bW = walker(f, [[e0 - 50, 2080], [e0, R.hook[0] + 170]], ks);
  const bag = S.on('err', 10) ? S.sp('err', 10) : 0, clear = S.on('inside') ? S.ease('inside', 18) : 0;
  const bagAt = onFig(bW.x, FL, ks, [-128, -300], true);
  return (<>
    <Svg>
      <Wall y={FL} />
    </Svg>
    {/* the room behind the doorway, tinted once the mutex is poisoned */}
    <Fx x={DX} y={DY} w={W} h={Hh} effects={[tint({color: '#b9c24a', amount: poison})]}>
      <svg width={W} height={Hh} viewBox={`0 ${-380} 220 380`} preserveAspectRatio="none">
        <rect x={0} y={-380} width={220} height={380} fill="#5a4026" />
        <rect x={0} y={-380} width={220} height={380} fill="#f6c77e" opacity={0.35} />
        <path d="M0,0 L40,-40 L180,-40 L220,0 Z" fill="#3a2a1b" />
        <rect x={34} y={-152} width={152} height={12} fill={V.woodD} />
        <Jar x={110} y={-152} label="5" />
        {/* the keeper who panics: drops the tray and falls out of the picture */}
        {fall < 1 ? <g transform={`translate(${150 + fall * 30},${-12 + fall * fall * 300}) rotate(${fall * 70})`}>
          <Keeper x={0} y={0} s={ks / RS * 0.9} flip color={C.orange} dim={0.1} hand={f < p0 + 14 ? [-64, -236] : [-120, -330]} hand2={[-150, -300]} />
        </g> : null}
        {trayDrop < 1 ? <g transform={`translate(${90 - trayDrop * 20},${-150 + trayDrop * trayDrop * 160}) rotate(${trayDrop * -30})`}><rect x={-46} y={-8} width={92} height={10} rx={3} fill="#8b95a3" />{[0, 1, 2, 3, 4].map(i => <ellipse key={i} cx={-30 + i * 15} cy={-12 - trayDrop * (10 + i * 7)} rx={6} ry={3.5} fill={V.seed} />)}</g> : null}
        {f >= p0 + 14 ? [0, 1, 2, 3, 4, 5, 6].map(i => <ellipse key={i} cx={40 + i * 22} cy={-8 - (i % 2) * 4} rx={6} ry={3.5} fill={V.seed} transform={`rotate(${i * 40},${40 + i * 22},-8)`} />) : null}
      </svg>
    </Fx>
    <Svg>
      <Room x={RX} y={FL} s={RS} open={1} hollow plate={false} />
      <g transform={`translate(${RX},${FL}) scale(${RS})`}><Plate x={300} y={-250} /></g>
      {f < e0 + 10 ? <>
        <Cord pts={[[R.hook[0] + PLATE.reelDx * RS, R.hook[1] + PLATE.reelDy * RS], k.p]} rest={150 * RS} s={RS} />
        <g transform={`translate(${k.p[0]},${k.p[1]}) rotate(${k.rot}) scale(${RS})`}><KeyShape /></g>
      </> : null}
      {poison > 0 ? <g transform={`translate(${RX + 110 * RS},${DY - 40})`} opacity={S.ease('marked', 14)}><rect x={-120} y={-26} width={240} height={52} rx={10} fill="#b9c24a" /><Tx x={0} y={11} s={30} c="#1d2108" w={800}>POISONED</Tx></g> : null}
      {f >= e0 - 50 ? <Keeper x={bW.x} y={FL} s={ks} flip color={C.blue} walk={bW.walk} hand={bag > 0 ? [-128, -300] : undefined} /> : null}
      {f >= e0 + 10 ? <g transform={`translate(${bagAt[0]},${bagAt[1]}) scale(${(0.6 + 0.4 * bag) * 0.8})`} opacity={Math.min(1, bag * 1.5)}>
        {/* the guard in a sealed bag marked Err, with the 5 inside */}
        <rect x={-110} y={-20} width={220} height={260} rx={22} fill="#dfe9ef" opacity={0.22} stroke="#e8f1f6" strokeWidth={3} />
        <rect x={-110} y={-20} width={220} height={30} rx={8} fill={C.red} opacity={0.9} />
        <Tx x={0} y={2} s={24} m c="#fff">Err</Tx>
        <g transform="translate(-20,40) rotate(-14) scale(0.9)"><KeyShape /></g>
        <g transform="translate(50,150) rotate(8)"><rect x={-34} y={-30} width={68} height={60} rx={5} fill={V.paper} /><Tx x={0} y={16} s={44} m c={V.ink}>5</Tx></g>
        <rect x={-108} y={10} width={216} height={228} rx={20} fill="#c7d3da" opacity={0.55 * (1 - clear)} />
      </g> : null}
    </Svg>
    <H at="what" color={C.teal}>Why the unwrap?</H>
    <RustCard x={1080} y={226} s={24} at="what" code={POISON_PANIC} w={680} hl={[{line: 2, at: 'panic', color: C.red}]} />
    <Illus x={1080} y={190} t="for example" />
    {S.on('panic', 12) ? <Lab x={RX + 20} y={DY - 130} s={30} c={C.red} o={S.ease('panic', 12, 12)}>a thread panicked holding the lock</Lab> : null}
    <TerminalCard x={890} y={830} s={22} at="err" d={14} cmd="" w={970} lines={[{t: POISON_ERR, at: 'err', d: 24}, {t: POISON_PE, at: 'too'}]} />
  </>);
};
