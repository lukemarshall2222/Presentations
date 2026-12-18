// Send and Sync.
import React from 'react';
import {cornerPin} from '@remotion/effects/corner-pin';
import {C, FONT, H, Svg, Ring, useS, rgba} from '../kit';
import {RustCard, CompilerMessage, paintRustc} from '../rustkit';
import {Fx, Lab, Illus, Question, useGapDim, useAfterGap} from '../motifs';
import {V, Tx, mono, lerp, smooth, seg, cl01, mix, dk, lt, Jar, Keeper, Pt} from '../world';
import {E0277_RC_HEAD, ARC_REFCELL, E_ARC_HEAD, E_ARC_SYNC, E_ARC_REQ, PACKET, TAGGED, E_TAGGED, UNSAFE_SEND} from '../code';

// ------------------------------------------------------------------ shared bits
/** A jar with a wide paper label, so type names fit. Bottom-centre origin like Jar. */
export const TypeJar: React.FC<{x: number; y: number; s?: number; t: string; ls?: number; o?: number; rot?: number; lc?: string; children?: React.ReactNode}> = ({x, y, s = 1, t, ls = 28, o = 1, rot = 0, lc = V.ink, children}) => {
  const w = Math.max(84, t.length * ls * 0.6 + 22);
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
      <Jar x={0} y={0} />
      <rect x={-w / 2} y={-104} width={w} height={ls + 22} rx={5} fill={V.paper} stroke={V.paperD} strokeWidth={2} />
      <text x={0} y={-104 + 11 + ls * 0.8} fontFamily={mono} fontSize={ls} fontWeight={700} fill={lc} textAnchor="middle">{t}</text>
      {children}
    </g>
  );
};
/** Twine between two points, with a little sag. */
const Twine: React.FC<{a: Pt; b: Pt; sag?: number; o?: number}> = ({a, b, sag = 30, o = 1}) => {
  const m: Pt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + sag];
  return <g opacity={o} fill="none"><path d={`M${a[0]},${a[1]} Q${m[0]},${m[1]} ${b[0]},${b[1]}`} stroke="#6b5a3a" strokeWidth={5} /><path d={`M${a[0]},${a[1]} Q${m[0]},${m[1]} ${b[0]},${b[1]}`} stroke="#d8c493" strokeWidth={2.6} strokeDasharray="7 4" /></g>;
};
/** Keyframed position: [frame, x, y] keys, eased between. */
const kf = (f: number, keys: [number, number, number][]): Pt => {
  if (f <= keys[0][0]) return [keys[0][1], keys[0][2]];
  for (let i = 0; i + 1 < keys.length; i++) {
    const [f0, x0, y0] = keys[i], [f1, x1, y1] = keys[i + 1];
    if (f < f1) { const e = smooth((f - f0) / Math.max(1, f1 - f0)); return [lerp(x0, x1, e), lerp(y0, y1, e)]; }
  }
  const l = keys[keys.length - 1]; return [l[1], l[2]];
};
const Chip: React.FC<{t: string; ok: boolean; o: number}> = ({t, ok, o}) => (
  <div style={{display: 'inline-flex', alignItems: 'center', gap: 10, opacity: o, transform: `translateY(${(1 - o) * 10}px)`, fontFamily: mono, fontSize: 26, fontWeight: 700, color: ok ? C.green : C.red, background: rgba(ok ? C.green : C.red, 0.1), border: `2px solid ${rgba(ok ? C.green : C.red, 0.6)}`, borderRadius: 10, padding: '4px 14px', whiteSpace: 'pre'}}>
    {t}<span style={{fontFamily: FONT}}>{ok ? '✓' : '✗'}</span>
  </div>
);

// ------------------------------------------------------------------ S0501 Two words the language knows
const Tin: React.FC<{x: number; y: number; t: string; c: string}> = ({x, y, t, c}) => {
  const w = 190, h = 190;
  return (
    <g transform={`translate(${x},${y})`}>
      <ellipse cx={4} cy={4} rx={w / 2 + 6} ry={12} fill="#000" opacity={0.35} />
      <rect x={-w / 2} y={-h} width={w} height={h} fill={c} />
      <rect x={-w / 2} y={-h} width={28} height={h} fill="#fff" opacity={0.14} />
      <rect x={w / 2 - 34} y={-h} width={34} height={h} fill="#000" opacity={0.22} />
      <ellipse cx={0} cy={0} rx={w / 2} ry={12} fill={dk(c, 0.25)} />
      <ellipse cx={0} cy={-h} rx={w / 2} ry={13} fill={lt(c, 0.25)} />
      <ellipse cx={0} cy={-h} rx={w / 2 - 10} ry={8} fill={dk(c, 0.15)} />
      <rect x={-w / 2} y={-h * 0.66} width={w} height={64} fill={V.paper} />
      <rect x={w / 2 - 34} y={-h * 0.66} width={34} height={64} fill="#000" opacity={0.16} />
      <text x={-6} y={-h * 0.66 + 43} fontFamily={mono} fontSize={32} fontWeight={700} fill={V.ink} textAnchor="middle">{t}</text>
    </g>
  );
};
const Crate: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x},${y})`}>
    <ellipse cx={4} cy={4} rx={110} ry={10} fill="#000" opacity={0.35} />
    <rect x={-104} y={-170} width={208} height={170} fill={V.wood} />
    {[0, 1, 2, 3].map(i => <rect key={i} x={-104} y={-170 + i * 42.5} width={208} height={4} fill={V.woodD} />)}
    <rect x={-104} y={-170} width={18} height={170} fill={V.woodD} /><rect x={86} y={-170} width={18} height={170} fill={V.woodD} />
    <rect x={-86} y={-170} width={10} height={170} fill={V.woodL} opacity={0.5} />
    <text x={0} y={-74} fontFamily={FONT} fontSize={36} fontStyle="italic" fontWeight={800} fill="#f3e7cb" textAnchor="middle" transform="rotate(-4,0,-80)">home-made</text>
  </g>
);
const MarkTag: React.FC<{x: number; y: number; t: string; turn: number}> = ({x, y, t, turn}) => {
  const sx = Math.cos(Math.PI * turn), back = sx < 0;
  return (
    <g transform={`translate(${x},${y}) rotate(-3) scale(${Math.max(0.02, Math.abs(sx))},1)`}>
      <rect x={-124} y={-118} width={248} height={118} rx={10} fill="#000" opacity={0.3} transform="translate(8,6)" />
      <rect x={-124} y={-118} width={248} height={118} rx={10} fill={back ? V.brassD : V.brass} stroke={V.brassD} strokeWidth={4} />
      <rect x={-112} y={-110} width={224} height={16} rx={6} fill={V.brassL} opacity={back ? 0.2 : 0.55} />
      {[[-104, -100], [104, -100], [-104, -14], [104, -14]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={5} fill={dk(V.brass, 0.4)} />)}
      {back ? null : <text x={0} y={-44} fontFamily={mono} fontSize={48} fontWeight={800} fill="#3a2a0c" textAnchor="middle">{t}</text>}
    </g>
  );
};
export const S0501: React.FC = () => {
  const S = useS();
  const f = S.f;
  const SH = 500, LG = 850, X0 = 140, X1 = 1300;
  const tins: [string, string][] = [['thread', '#5f7f9a'], ['mpsc', '#7a6a9a'], ['Mutex', '#9a5f52'], ['Arc', '#5f9a7a']];
  const tx = (i: number) => X0 + 150 + i * 280;
  const out = seg(f, S.at('own', 6), S.at('own', 36)), inn = seg(f, S.at('own', 30), S.at('own', 62));
  const turn = (i: number) => S.on('none') ? seg(f, S.at('none', i * 6), S.at('none', i * 6 + 14)) - seg(f, S.at('say', 8 + i * 6), S.at('say', 22 + i * 6)) : 0;
  return (<>
    <Svg>
      <rect x={60} y={230} width={1800} height={720} rx={10} fill={V.wall} />
      {Array.from({length: 12}, (_, i) => <rect key={i} x={60 + i * 160} y={230} width={3} height={720} fill={V.wallD} opacity={0.7} />)}
      {/* upper shelf: wood on brackets */}
      <rect x={X0} y={SH} width={X1 - X0} height={22} fill={V.wood} /><rect x={X0} y={SH} width={X1 - X0} height={6} fill={V.woodL} /><rect x={X0} y={SH + 22} width={X1 - X0} height={6} fill={V.woodD} />
      {[X0 + 60, X1 - 60].map(x => <path key={x} d={`M${x},${SH + 28} L${x},${SH + 90} L${x + 14},${SH + 90} L${x + 14},${SH + 50} L${x + 60},${SH + 28} Z`} fill={V.steelD} />)}
      {tins.map(([t, c], i) => {
        const o = S.on('lib', i * 8) ? S.ease('lib', 16, i * 8) : 0;
        const dx = i === 2 ? out * 700 : 0, oo = i === 2 ? 1 - out : 1;
        return o > 0 && oo > 0 ? <g key={t} opacity={o * oo} transform={`translate(${dx},${(1 - o) * -30})`}><Tin x={tx(i)} y={SH} t={t} c={c} /></g> : null;
      })}
      {inn > 0 ? <g transform={`translate(${(1 - inn) * 900},0)`}><Crate x={tx(2)} y={SH} /></g> : null}
      {/* lower ledge: part of the wall */}
      <rect x={X0 - 20} y={LG} width={X1 - X0 + 40} height={40} fill="#4a5462" /><rect x={X0 - 20} y={LG} width={X1 - X0 + 40} height={8} fill="#6b7686" />
      <rect x={X0 - 20} y={LG + 40} width={X1 - X0 + 40} height={10} fill="#000" opacity={0.3} />
      {['Send', 'Sync'].map((t, i) => S.on('two', i * 10) ? <g key={t} opacity={S.ease('two', 14, i * 10)}><MarkTag x={X0 + 330 + i * 420} y={LG} t={t} turn={turn(i)} /></g> : null)}
    </Svg>
    <H at="lib" color={C.gold}>Two words the language knows</H>
    {S.on('lib', 20) ? <Lab x={X0} y={250} s={30} c={C.text} o={S.ease('lib', 14, 20)}>library</Lab> : null}
    {S.on('lib', 30) ? <Lab x={X0 + 150} y={256} s={24} o={S.ease('lib', 14, 30)}><span style={{fontFamily: mono}}>thread, mpsc, Mutex, Arc</span>: anyone could write these</Lab> : null}
    {S.on('two') ? <Lab x={X0} y={590} s={30} c={C.gold} o={S.ease('two', 14)}>language</Lab> : null}
    {S.on('two', 10) ? <Lab x={X0 + 180} y={596} s={24} o={S.ease('two', 14, 10)}>built in: <span style={{fontFamily: mono}}>Send, Sync</span></Lab> : null}
    {S.on('marker') ? <Lab x={1380} y={620} s={32} c={C.text} w={440} o={S.ease('marker', 14)}>marker traits</Lab> : null}
    {S.on('none') ? <Lab x={1380} y={670} s={28} c={C.dim} w={440} o={S.ease('none', 14)}>no methods: the back is blank</Lab> : null}
    {S.on('say') ? <Lab x={1380} y={750} s={28} c={C.gold} w={440} o={S.ease('say', 14)}>they say something about a type, so the compiler can check it</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0502 Send: it can move
export const S0502: React.FC = () => {
  const S = useS();
  const f = S.f, a = (k: string, d = 0) => S.at(k, d);
  const CT = 640, FLr = 860, WX0 = 900, WX1 = 1020, HT = 440, JS = 0.85;
  const neck = (p: Pt): Pt => [p[0], p[1] - 150 * JS];
  const pass = (t0: number, x0: number, xEnd: number): [number, number, number][] => [[t0, x0, CT], [t0 + 22, 960, CT], [t0 + 40, (960 + xEnd) / 2, CT - 50], [t0 + 58, xEnd, CT]];
  const i32 = kf(f, [[a('send'), -100, CT], [a('send', 36), 770, CT], ...pass(a('hand'), 770, 1610)]);
  const str = kf(f, [[a('hand', 40), -100, CT], [a('hand', 80), 620, CT], [a('almost'), 770, CT], ...pass(a('almost', 6), 770, 1450)]);
  const vec = kf(f, [[a('almost'), -100, CT], [a('almost', 30), 620, CT], [a('almost', 34), 770, CT], ...pass(a('almost', 40), 770, 1290)]);
  const rcS = kf(f, [[a('rc'), -260, CT], [a('rc', 34), 170, CT]]);
  const bump = f > a('rc', 40) && f < a('rc', 50) ? Math.sin((f - a('rc', 40)) / 10 * Math.PI) * 10 : 0;
  const rc = kf(f, [[a('rc'), -100, CT], [a('rc', 36), 780, CT], [a('raw'), 780, CT], [a('raw', 26), 330, CT]]);
  const tJ = kf(f, [[a('raw'), -100, CT], [a('raw', 30), 500, CT]]);
  const raw = kf(f, [[a('raw', 6), -100, CT], [a('raw', 40), 780, CT], [a('stopped'), 780, CT], [a('stopped', 24), 660, CT]]);
  const arcS = kf(f, [[a('arc'), -260, CT], [a('arc', 30), 800, CT]]);
  const arc = kf(f, [[a('arc'), -100, CT], [a('arc', 16), 780, CT], [a('arc', 22), 960, CT], [a('arc', 30), 1045, CT - 40], [a('arc', 36), 1130, CT]]);
  const shut = seg(f, a('rc', 32), a('rc', 40)) - seg(f, a('arc', 8), a('arc', 14));
  const on = (k: string, d = 0) => S.on(k, d);
  const jar = (p: Pt, t: string, key: string, dx = 0) => <TypeJar key={key} x={p[0] + dx} y={p[1]} s={JS} t={t} ls={30} />;
  const went = on('arc', 36), stayed = on('stopped', 24);
  return (<>
    <Svg>
      {/* two rooms and the wall between them */}
      <rect x={60} y={236} width={WX0 - 60} height={FLr - 236} fill={mix(V.wall, '#3b3a33', 0.5)} />
      <rect x={WX1} y={236} width={1860 - WX1} height={FLr - 236} fill={mix(V.wall, '#4a3424', 0.45)} />
      <rect x={60} y={FLr} width={1800} height={120} fill={V.floor} /><rect x={60} y={FLr} width={1800} height={5} fill={V.floorL} />
      <rect x={WX0} y={236} width={WX1 - WX0} height={FLr - 236} fill="#56606e" />
      <rect x={WX0} y={236} width={14} height={FLr - 236} fill="#6d7887" /><rect x={WX1 - 16} y={236} width={16} height={FLr - 236} fill="#3d4552" />
      {/* the hatch */}
      <rect x={WX0} y={HT} width={WX1 - WX0} height={CT - HT} fill="#151a21" />
      <rect x={WX0 - 10} y={HT - 12} width={WX1 - WX0 + 20} height={12} fill={V.steel} /><rect x={WX0 - 10} y={CT} width={WX1 - WX0 + 20} height={12} fill={V.steel} />
      <rect x={WX0 - 30} y={HT - 82} width={WX1 - WX0 + 60} height={56} rx={6} fill={V.steelL} stroke={V.steelD} strokeWidth={3} />
      <text x={(WX0 + WX1) / 2} y={HT - 42} fontFamily={mono} fontSize={34} fontWeight={800} fill="#2b3440" textAnchor="middle">Send</text>
      {/* counters */}
      {[[80, WX0], [WX1, 1840]].map(([x0, x1]) => <g key={x0}>
        <rect x={x0} y={CT} width={x1 - x0} height={FLr - CT} fill={V.woodD} />
        <rect x={x0} y={CT} width={x1 - x0} height={22} fill={V.wood} /><rect x={x0} y={CT} width={x1 - x0} height={5} fill={V.woodL} />
        {Array.from({length: Math.floor((x1 - x0) / 200)}, (_, i) => <rect key={i} x={x0 + 20 + i * 200} y={CT + 40} width={170} height={FLr - CT - 60} rx={6} fill="#000" opacity={0.14} />)}
      </g>)}
      {/* jars that stay */}
      {on('rc') ? <Twine a={neck(rcS)} b={neck([rc[0] + bump, rc[1]])} sag={26} /> : null}
      {on('raw') ? <Twine a={neck(tJ)} b={neck(raw)} sag={20} /> : null}
      {on('arc') ? <Twine a={neck(arcS)} b={neck(arc)} sag={24} /> : null}
      {on('rc') ? jar(rcS, 'Rc<T>', 'rcs') : null}
      {on('raw') ? jar(tJ, 'T', 'tj') : null}
      {on('arc') ? jar(arcS, 'Arc<T>', 'arcs') : null}
      {on('rc') ? jar(rc, 'Rc<T>', 'rc', bump) : null}
      {on('raw', 6) ? jar(raw, '*const T', 'raw') : null}
      {/* jars that go through */}
      {jar(i32, 'i32', 'i32')}
      {on('hand', 40) ? jar(str, 'String', 'str') : null}
      {on('almost') ? jar(vec, 'Vec<T>', 'vec') : null}
      {on('arc') ? jar(arc, 'Arc<T>', 'arc') : null}
      {/* the hatch's shutter, in front of anything in the opening */}
      {shut > 0 ? <g><rect x={WX0 + 2} y={HT} width={WX1 - WX0 - 4} height={(CT - HT) * shut} fill={V.steelD} />
        {Array.from({length: 6}, (_, i) => (i + 1) * 28 < (CT - HT) * shut ? <rect key={i} x={WX0 + 2} y={HT + (i + 1) * 28} width={WX1 - WX0 - 4} height={3} fill="#5a6573" /> : null)}</g> : null}
    </Svg>
    <H at="send" color={C.orange}>Send: it can move</H>
    {S.on('send', 10) ? <Lab x={1060} y={150} s={28} c={C.text} o={S.ease('send', 14, 10)}><span style={{fontFamily: mono}}>T: Send</span> — ownership can move to another thread</Lab> : null}
    <Lab x={100} y={256} s={26} c={C.text}>main thread</Lab>
    <Lab x={1060} y={256} s={26} c={C.orange}>spawned thread</Lab>
    {S.on('hand') ? <Lab x={1060} y={300} s={26} o={S.ease('hand', 12)}>handed over, for good</Lab> : null}
    {S.on('almost') ? <Lab x={1060} y={340} s={26} c={C.green} o={S.ease('almost', 12)}>almost every type is Send</Lab> : null}
    {S.on('rc', 40) ? <Lab x={100} y={300} s={26} c={C.red} o={S.ease('rc', 12, 40)}><span style={{fontFamily: mono}}>Rc</span> isn't: its count is shared with the copy left behind</Lab> : null}
    {S.on('raw', 40) ? <Lab x={100} y={340} s={26} c={C.red} o={S.ease('raw', 12, 40)}>raw pointers aren't either</Lab> : null}
    {went ? <Lab x={1060} y={700} s={26} c={C.green} o={S.ease('arc', 12, 36)}>went through</Lab> : null}
    {stayed ? <Lab x={100} y={700} s={26} c={C.red} o={S.ease('stopped', 12, 24)}>stayed</Lab> : null}
    {S.on('stopped') ? <div style={{position: 'absolute', left: 100, top: 896, padding: '10px 20px', background: '#14161b', border: `2px solid ${rgba(C.red, 0.5)}`, borderRadius: 12, fontFamily: mono, fontSize: 22, whiteSpace: 'pre', opacity: S.ease('stopped', 12)}}>{paintRustc(E0277_RC_HEAD, 'error')}</div> : null}
    {S.on('stopped', 30) ? <Lab x={1260} y={904} s={24} w={580} o={S.ease('stopped', 12, 30)}>our second try: <span style={{fontFamily: mono}}>spawn</span> only takes a closure that's Send</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0503 Sync: it can be seen from two sides
/** The view through the glass: a shelf and a jar, drawn into any box (500 x 340 units). */
const View: React.FC<{t: string; count?: string; w: number; h: number; o?: number}> = ({t, count, w, h, o = 1}) => (
  <svg width={w} height={h} viewBox="0 0 500 340" preserveAspectRatio="none" style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
    <rect width={500} height={340} fill="#3b2d1e" />
    <rect width={500} height={340} fill="url(#none)" />
    <rect x={0} y={0} width={500} height={120} fill="#4a3825" />
    <rect x={20} y={262} width={460} height={18} fill={V.wood} /><rect x={20} y={262} width={460} height={5} fill={V.woodL} /><rect x={20} y={280} width={460} height={8} fill={V.woodD} />
    <TypeJar x={count ? 190 : 250} y={262} s={1.15} t={t} ls={30} />
    {count ? <g transform="translate(330,150)"><rect x={0} y={0} width={150} height={70} rx={8} fill={V.paper} stroke={V.paperD} strokeWidth={3} />
      <text x={75} y={28} fontFamily={FONT} fontSize={22} fontWeight={700} fill="#6d6350" textAnchor="middle">borrows</text>
      <text x={75} y={60} fontFamily={mono} fontSize={30} fontWeight={800} fill={V.ink} textAnchor="middle">{count}</text></g> : null}
  </svg>
);
export const S0503: React.FC = () => {
  const S = useS();
  const f = S.f, a = (k: string, d = 0) => S.at(k, d);
  const WIN = {x: 140, y: 300, w: 500, h: 340};
  const FX = {x: 1120, y: 300, w: 560, h: 380};
  const Q: Pt[] = [[0.16, 0.1], [0.84, 0.1], [0.93, 0.9], [0.07, 0.9]]; // where the four corners land, as fractions of FX
  const qpx = (q: Pt): Pt => [FX.x + q[0] * FX.w, FX.y + q[1] * FX.h];
  const FL = 880;
  // what the cream side shows now
  const cellT = a('cell'), cntT = a('counts');
  const left = f < a('mutex') ? 'i32' : f < cellT ? 'Mutex<T>' : f < cellT + 76 ? 'Cell<T>' : f < a('rc') ? 'RefCell<T>' : 'Rc<T>';
  const leftCount = left === 'RefCell<T>' ? (f < cntT + 28 ? '1' : '2') : undefined;
  const pinned = f < a('mutex', 10) ? 'i32' : 'Mutex<T>';
  // the first picture: lifted, carried, pinned
  const lift = seg(f, a('ref'), a('ref', 12)), fly = seg(f, a('ref', 12), a('ref', 52));
  const pinOn = f >= a('ref', 52);
  const corner = (i: number) => seg(f, a('ref', 54 + i * 14), a('ref', 68 + i * 14));
  const flat: Pt[] = [[0, 0], [1, 0], [1, 1], [0, 1]];
  const C4 = flat.map((p, i) => [lerp(p[0], Q[i][0], corner(i)), lerp(p[1], Q[i][1], corner(i))] as Pt);
  // a flying copy: window -> frame (t 0..1), then a reject that slides it to the pile
  const rect = (t: number) => ({x: lerp(WIN.x, FX.x, t), y: lerp(WIN.y, FX.y, t) - Math.sin(t * Math.PI) * 60, w: lerp(WIN.w, FX.w, t), h: lerp(WIN.h, FX.h, t)});
  const pile = (k: number) => ({x: 1136 + k * 186, y: 728 + (k % 2) * 8, w: 176, h: 120, rot: -5 + k * 4});
  const rejects: {t: string; count?: string; f0: number; k: number}[] = [
    {t: 'Cell<T>', f0: cellT + 6, k: 0}, {t: 'RefCell<T>', count: '1', f0: cntT, k: 1}, {t: 'Rc<T>', f0: a('rc'), k: 2}];
  const rej = (r: typeof rejects[0]) => {
    const fl = seg(f, r.f0, r.f0 + 26), no = seg(f, r.f0 + 28, r.f0 + 32), sl = seg(f, r.f0 + 36, r.f0 + 54);
    if (f < r.f0) return null;
    const A = rect(fl), P = pile(r.k);
    const b = {x: lerp(A.x, P.x, sl), y: lerp(A.y, P.y, sl), w: lerp(A.w, P.w, sl), h: lerp(A.h, P.h, sl)};
    return <div key={r.t} style={{position: 'absolute', left: b.x, top: b.y, width: b.w, height: b.h, transform: `rotate(${P.rot * sl}deg)`, boxShadow: '0 14px 30px rgba(0,0,0,.5)', border: `${4 + 2 * no}px solid ${no > 0 && sl < 1 ? C.red : '#e6dcc3'}`, boxSizing: 'border-box', overflow: 'hidden'}}>
      <View t={r.t} count={r.count} w={b.w - 8} h={b.h - 8} />
    </div>;
  };
  const flash = (r: typeof rejects[0]) => f >= r.f0 + 28 && f < r.f0 + 44;
  const frameRed = rejects.some(flash);
  const ok = (k: string) => S.on(k) ? S.ease(k, 12) : 0;
  return (<>
    <Svg>
      <rect x={60} y={236} width={860} height={FL - 236} fill={mix(V.wall, '#3b3a33', 0.5)} />
      <rect x={960} y={236} width={900} height={FL - 236} fill={mix(V.wall, '#4a3424', 0.45)} />
      <rect x={920} y={236} width={40} height={FL - 236} fill="#56606e" />
      <rect x={60} y={FL} width={1800} height={100} fill={V.floor} /><rect x={60} y={FL} width={1800} height={5} fill={V.floorL} />
      {/* the window frame */}
      <rect x={WIN.x - 18} y={WIN.y - 18} width={WIN.w + 36} height={WIN.h + 36} rx={8} fill={V.frameD} />
      <rect x={WIN.x - 12} y={WIN.y - 12} width={WIN.w + 24} height={WIN.h + 24} rx={6} fill={V.frame} />
      {/* the desk and the slanted frame on it */}
      <path d="M1060,690 L1740,690 L1700,640 L1100,640 Z" fill={V.woodL} />
      <rect x={1060} y={690} width={680} height={26} fill={V.wood} /><rect x={1080} y={716} width={24} height={FL - 716} fill={V.woodD} /><rect x={1696} y={716} width={24} height={FL - 716} fill={V.woodD} />
      <polygon points={Q.map(q => qpx(q).join(',')).join(' ')} fill="#111418" stroke={frameRed ? C.red : V.woodD} strokeWidth={26} strokeLinejoin="round" />
      <polygon points={Q.map(q => qpx(q).join(',')).join(' ')} fill="none" stroke={frameRed ? lt(C.red, 0.3) : V.wood} strokeWidth={16} strokeLinejoin="round" />
    </Svg>
    {/* the cream side: the jar stays where it is */}
    <div style={{position: 'absolute', left: WIN.x, top: WIN.y, width: WIN.w, height: WIN.h, overflow: 'hidden'}}><View t={left} count={leftCount} w={WIN.w} h={WIN.h} /></div>
    <div style={{position: 'absolute', left: WIN.x, top: WIN.y, width: WIN.w, height: WIN.h, background: 'linear-gradient(135deg, rgba(255,255,255,.12), rgba(255,255,255,0) 40%)'}} />
    {/* the first picture in flight */}
    {S.on('ref') && !pinOn ? (() => { const r = rect(fly); return <div style={{position: 'absolute', left: r.x, top: r.y - 16 * lift, width: r.w, height: r.h, boxShadow: '0 20px 40px rgba(0,0,0,.55)', border: '4px solid #e6dcc3', boxSizing: 'border-box', overflow: 'hidden'}}><View t={pinned} w={r.w - 8} h={r.h - 8} /></div>; })() : null}
    {pinOn ? <Fx x={FX.x} y={FX.y} w={FX.w} h={FX.h} effects={[cornerPin({topLeft: C4[0], topRight: C4[1], bottomRight: C4[2], bottomLeft: C4[3]})]}>
      <View t="i32" w={FX.w} h={FX.h} o={1} />
      <View t="Mutex<T>" w={FX.w} h={FX.h} o={seg(f, a('mutex'), a('mutex', 16))} />
    </Fx> : null}
    {rejects.map(rej)}
    <H at="sync" color={C.blue}>Sync: it can be seen from two sides</H>
    {S.on('sync', 10) ? <Lab x={1220} y={150} s={28} c={C.text} o={S.ease('sync', 14, 10)}><span style={{fontFamily: mono}}>T: Sync</span> — <span style={{fontFamily: mono}}>&T</span> can go to another thread</Lab> : null}
    <Lab x={WIN.x} y={250} s={26} c={C.text}>main thread</Lab>
    <Lab x={1000} y={250} s={26} c={C.orange}>spawned thread</Lab>
    {S.on('ref', 60) ? <Lab x={680} y={300} s={26} w={220} o={S.ease('ref', 14, 60)}>the jar hasn't moved: two views of it</Lab> : null}
    {S.on('exact') ? <Lab x={680} y={440} s={26} w={220} c={C.gold} o={S.ease('exact', 14)}>Sync if a shared reference to it is Send</Lab> : null}
    {S.on('counts', 28) ? <Lab x={WIN.x} y={WIN.y + WIN.h + 30} s={26} w={500} c={C.red} o={S.ease('counts', 12, 28)}>the count changed here; the picture still says 1</Lab> : null}
    <div style={{position: 'absolute', left: 100, top: 906, display: 'flex', gap: 16, alignItems: 'center'}}>
      <span style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim, opacity: ok('nums')}}>Sync:</span>
      <Chip t="i32" ok o={ok('nums')} /><Chip t="Mutex<T>" ok o={ok('mutex')} />
      <Chip t="Cell<T>" ok={false} o={S.on('cell', 38) ? S.ease('cell', 12, 38) : 0} />
      <Chip t="RefCell<T>" ok={false} o={S.on('counts', 32) ? S.ease('counts', 12, 32) : 0} />
      <Chip t="Rc<T>" ok={false} o={S.on('rc', 30) ? S.ease('rc', 12, 30) : 0} />
    </div>
  </>);
};

// ------------------------------------------------------------------ S0504 An Arc around a RefCell (pause)
type ShellSt = 0 | 1 | 2; // plain, green, red
const Shell: React.FC<{x: number; y: number; w: number; h: number; label: React.ReactNode; st: ShellSt; center?: boolean; o?: number}> = ({x, y, w, h, label, st, center, o = 1}) => {
  const col = st === 1 ? C.green : st === 2 ? C.red : C.slate;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 22, border: `4px solid ${rgba(col, st ? 0.95 : 0.6)}`, background: rgba(col, st ? 0.08 : 0.04), boxSizing: 'border-box', opacity: o}}>
      <div style={{position: 'absolute', left: center ? 0 : 18, right: center ? 0 : undefined, top: center ? h / 2 - 24 : 6, textAlign: center ? 'center' : undefined, fontFamily: mono, fontSize: 28, fontWeight: 700, color: st ? col : C.text, whiteSpace: 'pre'}}>{label}</div>
    </div>
  );
};
export const S0504: React.FC = () => {
  const S = useS();
  const f = S.f, a = (k: string, d = 0) => S.at(k, d);
  const dim = useGapDim(0.1);
  // shells: 0 spawn, 1 closure, 2 Arc, 3 RefCell/Mutex, 4 i32
  const B = [
    {x: 790, y: 240, w: 1030, h: 430},
    {x: 830, y: 296, w: 950, h: 360},
    {x: 880, y: 352, w: 850, h: 290},
    {x: 1000, y: 408, w: 600, h: 220},
    {x: 1170, y: 470, w: 260, h: 110},
  ];
  const ins = seg(f, a('inside'), a('inside', 30));
  const red = (i: number) => f >= a('has', 6 + (4 - i) * 12);
  const swap = seg(f, a('job'), a('job', 16));
  const green = (i: number) => f >= a('job', 18 + (4 - i) * 6);
  const st = (i: number): ShellSt => i === 4 ? (S.on('has') ? 1 : 0) : green(i) ? 1 : i === 0 ? (red(0) ? 0 : 0) : red(i) ? 2 : 0;
  const msgO = S.on('job', 30) ? 1 - 0.7 * S.ease('job', 20, 30) : 1;
  const lineAt = (i: number) => S.on('has', 20 + i * 18) ? cl01((f - a('has', 20 + i * 18)) / 18) : 0;
  const lines = [E_ARC_HEAD, E_ARC_SYNC, E_ARC_REQ], order = [2, 0, 1]; // the inner one writes first
  const owners = [C.text, C.orange, C.blue];
  return (<>
    <div style={{opacity: dim}}><H at="q" color={C.red}>An Arc around a RefCell</H></div>
    <RustCard x={100} y={240} s={22} at="q" code={ARC_REFCELL} w={640} hl={[{line: 5, at: 'inside', from: 18, to: 41, color: C.gold}]} />
    <Illus x={570} y={204} t="for example" o={dim} />
    <Shell {...B[0]} label={<span style={{color: S.on('has', 6 + 48) ? C.red : C.text}}>thread::spawn( … )</span>} st={green(0) ? 1 : 0} o={S.ease('q', 16)} />
    <Shell {...B[1]} label="move || { … }" st={st(1)} o={S.ease('q', 16, 4)} />
    <Shell {...B[2]} label="Arc< … >" st={st(2)} o={S.ease('q', 16, 8)} />
    <div style={{position: 'absolute', left: 0, top: 0, transform: `translate(${(1 - ins) * 0}px,${(1 - ins) * 420}px)`, opacity: S.ease('q', 16, 12)}}>
      <Shell {...B[3]} label={swap < 0.5 ? 'RefCell< … >' : 'Mutex< … >'} st={st(3)} o={swap > 0 && swap < 1 ? Math.abs(1 - 2 * swap) : 1} />
      <Shell {...B[4]} label="i32" st={st(4)} center />
    </div>
    {/* the owners' shared references */}
    {S.on('shared') ? owners.map((c, i) => { const o = S.ease('shared', 12, i * 6); return <div key={i} style={{position: 'absolute', left: 1620, top: 420 + i * 62, opacity: o, display: 'flex', alignItems: 'center', gap: 8}}>
      <div style={{fontSize: 30, color: c, fontFamily: FONT, fontWeight: 800}}>←</div>
      <div style={{fontFamily: mono, fontSize: 26, fontWeight: 800, color: '#111', background: c, borderRadius: 8, padding: '0 10px'}}>&amp;</div></div>; }) : null}
    {S.on('own') ? <div style={{position: 'absolute', left: 900, top: 420, opacity: S.ease('own', 12), fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.green, textAlign: 'center', width: 90}}>
      <div style={{fontFamily: mono, fontSize: 30, border: `3px solid ${C.green}`, borderRadius: 10, padding: '2px 0', marginBottom: 4}}>3</div>count ✓</div> : null}
    <Question at="ask" x={100} y={740} w={1060}>Put a RefCell inside an Arc and move it into a new thread. Does it compile?</Question>
    <Ring x={1660} y={830} />
    {S.on('no') && !S.on('has') ? <Lab x={790} y={690} s={40} c={C.red} o={S.ease('no', 10)}>No.</Lab> : null}
    {S.on('own', 10) ? <Lab x={790} y={690} s={30} c={C.text} o={S.ease('own', 12, 10)}>Arc protects its own count, not your data.</Lab> : null}
    {S.on('job', 20) ? <Lab x={1420} y={690} s={30} c={C.green} o={S.ease('job', 12, 20)}>that's the mutex's job</Lab> : null}
    {S.on('has', 20) ? <div style={{position: 'absolute', left: 100, top: 760, width: 1720, padding: '16px 24px', background: '#14161b', border: `2px solid ${rgba(C.slate, 0.35)}`, borderRadius: 14, boxSizing: 'border-box', opacity: msgO}}>
      {lines.map((l, i) => { const p = lineAt(order[i]); return <div key={i} style={{fontFamily: mono, fontSize: 24, lineHeight: '38px', whiteSpace: 'pre', height: 38, overflow: 'hidden', clipPath: `inset(0 ${100 - p * 100}% 0 0)`}}>{paintRustc(l, 'error')}</div>; })}
    </div> : null}
  </>);
};

// ------------------------------------------------------------------ S0505 You get them for free
const SeedPacket: React.FC<{x: number; y: number; w: number; h: number; head: string; rows: {t: string; dot: number; ok: boolean; p: number}[]; corner: string; foot?: string; children?: React.ReactNode}> = ({x, y, w, h, head, rows, corner, foot, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, background: 'linear-gradient(180deg,#efe6cf,#dcd0b0)', borderRadius: 6, boxShadow: '0 20px 40px rgba(0,0,0,.5)', overflow: 'hidden'}}>
    <div style={{height: 26, background: `repeating-linear-gradient(90deg, #cbbd98 0 12px, #e3d8bc 12px 24px)`}} />
    <div style={{position: 'absolute', right: 0, top: 0, width: 0, height: 0, borderTop: `86px solid ${corner}`, borderLeft: '86px solid transparent'}} />
    <div style={{position: 'absolute', left: 34, top: 50, fontFamily: mono, fontSize: 30, fontWeight: 700, color: V.ink, whiteSpace: 'pre'}}>{head}</div>
    {rows.map((r, i) => <div key={i} style={{position: 'absolute', left: 34, top: 108 + i * 64, display: 'flex', alignItems: 'center', gap: 16, opacity: r.p, transform: `translateX(${(1 - r.p) * 16}px)`}}>
      <div style={{width: 24, height: 24, borderRadius: 12, background: r.ok ? C.green : C.red, transform: `scale(${r.dot})`, boxShadow: `0 0 12px ${rgba(r.ok ? C.green : C.red, 0.6)}`}} />
      <div style={{fontFamily: mono, fontSize: 30, fontWeight: 700, color: V.ink, whiteSpace: 'pre'}}>{r.t}</div>
    </div>)}
    {foot ? <div style={{position: 'absolute', left: 34, top: 108 + rows.length * 64, fontFamily: mono, fontSize: 30, fontWeight: 700, color: V.ink}}>{foot}</div> : null}
    <svg width={w} height={80} style={{position: 'absolute', left: 0, bottom: 10}}>
      {[0.15, 0.32, 0.5, 0.68, 0.85].map((fx, i) => <g key={i} transform={`translate(${fx * w},${40 + (i % 2) * 8}) rotate(${(i % 3 - 1) * 22}) scale(1.3)`}><ellipse rx={23} ry={12} fill={i % 2 ? V.seedD : V.seed} /><path d="M-18,-3 C-10,-10 8,-11 18,-2" stroke={lt(V.seed, 0.35)} strokeWidth={3} fill="none" /></g>)}
    </svg>
    {children}
  </div>
);
export const S0505: React.FC = () => {
  const S = useS();
  const f = S.f, a = (k: string, d = 0) => S.at(k, d);
  const p = (k: string, d = 0) => S.on(k, d) ? S.ease(k, 14, d) : 0;
  const dot = (k: string, d = 0) => S.on(k, d) ? S.sp(k, d) : 0;
  const PL = PACKET.split('\n'), TL = TAGGED.split('\n');
  const AX = 120, BX = 760, PY = 250, PW = 560, PH = 440;
  const cornA = S.on('struct') ? mix('#cbbd98', '#3fae6a', S.ease('struct', 14)) : '#cbbd98';
  const cornB = S.on('whole') ? mix('#3fae6a', '#c4453b', S.ease('whole', 12)) : S.on('add') ? '#3fae6a' : '#cbbd98';
  const lead = seg(f, a('whole', 10), a('whole', 30));
  const typed = S.on('hand') ? Math.floor(UNSAFE_SEND.length * cl01((f - a('hand', 4)) / 46)) : 0;
  const tg = {x: BX, y: 840};
  const pen = typed > 0 && typed < UNSAFE_SEND.length;
  const sign = S.on('promise') ? S.ease('promise', 16) : 0;
  const rowY = PY + 108 + 64 + 12; // Tagged's second field
  return (<>
    <H at="free" color={C.green}>You get them for free</H>
    <Illus x={AX} y={214} t="for example" o={p('free')} />
    <div style={{opacity: p('free')}}>
      <SeedPacket x={AX} y={PY} w={PW} h={PH} head={PL[0]} corner={cornA} foot={PL[3]}
        rows={[{t: PL[1].trim(), dot: dot('every'), ok: true, p: 1}, {t: PL[2].trim(), dot: dot('every', 12), ok: true, p: 1}]} />
    </div>
    {S.on('add') ? <div style={{opacity: p('add')}}>
      <SeedPacket x={BX} y={PY} w={PW} h={PH} head={TL[0]} corner={cornB} foot={TL[3]}
        rows={[{t: TL[1].trim(), dot: dot('add', 8), ok: true, p: 1}, {t: TL[2].trim(), dot: dot('add', 30), ok: false, p: p('add', 20)}]} />
    </div> : null}
    {/* the compiler's line, from the corner straight down to the field */}
    {lead > 0 ? <Svg>
      <line x1={BX + PW - 22} y1={PY + 30} x2={BX + PW - 22} y2={lerp(PY + 30, rowY, lead)} stroke={C.red} strokeWidth={4} strokeDasharray="10 6" />
      {lead >= 1 ? <circle cx={BX + PW - 22} cy={rowY} r={8} fill={C.red} /> : null}
      {lead >= 1 ? <line x1={BX + PW - 30} y1={rowY} x2={BX + 330} y2={rowY} stroke={C.red} strokeWidth={3} strokeDasharray="6 6" /> : null}
    </Svg> : null}
    {S.on('whole', 30) ? <div style={{position: 'absolute', left: BX, top: PY + PH + 24, padding: '10px 18px', background: '#14161b', border: `2px solid ${rgba(C.red, 0.5)}`, borderRadius: 12, fontFamily: mono, fontSize: 22, whiteSpace: 'pre', opacity: S.ease('whole', 12, 30)}}>{paintRustc(E_TAGGED, 'error')}</div> : null}
    {S.on('struct') ? <Lab x={1380} y={260} s={28} w={440} c={C.green} o={p('struct')}>every field Send: the struct is Send (and the same for Sync)</Lab> : null}
    {S.on('whole') ? <Lab x={1380} y={400} s={28} w={440} c={C.red} o={p('whole')}>one field that isn't: the whole struct isn't, and you said nothing</Lab> : null}
    {/* by hand: unsafe, and unsigned */}
    {S.on('hand') ? <div style={{position: 'absolute', left: tg.x - 640, top: tg.y, fontFamily: mono, fontSize: 30, fontWeight: 700, color: C.text, whiteSpace: 'pre'}}>
      <span style={{color: '#c792ea'}}>{UNSAFE_SEND.slice(0, Math.min(typed, 6))}</span>{UNSAFE_SEND.slice(6, typed)}
    </div> : null}
    {pen ? <Svg><g transform={`translate(${tg.x - 640 + typed * 18 + 6},${tg.y + 30}) rotate(-35)`}>
      <rect x={0} y={-8} width={150} height={16} rx={6} fill="#22252c" /><rect x={0} y={-8} width={150} height={5} rx={3} fill="#4a4f5c" />
      <path d="M0,-8 L-26,0 L0,8 Z" fill={V.brass} /><rect x={120} y={-9} width={12} height={18} fill={V.brass} /></g></Svg> : null}
    {S.on('hand', 10) ? <Illus x={tg.x - 640} y={tg.y - 40} t="illustration" o={p('hand', 10)} /> : null}
    {sign > 0 ? <div style={{position: 'absolute', left: tg.x, top: tg.y - 6, width: 520, opacity: sign}}>
      <div style={{borderBottom: `3px solid ${C.dim}`, height: 44, width: 360, position: 'relative'}}><div style={{position: 'absolute', left: 0, top: 50, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim, whiteSpace: 'nowrap'}}>signed: you. the compiler can't check it</div></div>
    </div> : null}
  </>);
};
