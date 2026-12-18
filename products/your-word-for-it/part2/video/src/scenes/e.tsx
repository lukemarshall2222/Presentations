// "A trait that needs another": relying on Display, the frame (pattern), Display first (dropShadow), how wide? (pause).
import React from 'react';
import {pattern} from '@remotion/effects/pattern';
import {dropShadow} from '@remotion/effects/drop-shadow';
import {C, FONT, Svg, useS, rgba, Ring} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, paintRust} from '../rustkit';
import {Fx, Illus, Lab, Question, useAfterGap} from '../motifs';
import {Tx, lerp, smooth, cl01, path, mono, dk, lt, MOUNT, INK, INK2, WOOD, WOOD2, WOODD, BRASS, GILT, WALNUT, DOG, Mount, Frame} from '../world';
import {OUTLINE_TRAIT, OUTLINE_OUT1, OUTLINE_OUT2, E0599_SUPER_HEAD, OUTLINE_IMPL, DISPLAY_POINT, E0277, Q_LINES} from '../code';

const TRAIT0 = OUTLINE_TRAIT.split('\n')[0];
// the asterisk grid: one cell per character of the printed frame
const CW = 40, CH = 72, FS = CW / 0.6;

/** The Display card as an easel ledge: what OutlinePrint stands on. */
export const Easel: React.FC<{x: number; y: number; w: number; h?: number; o?: number; lit?: number}> = ({x, y, w, h = 120, o = 1, lit = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: `linear-gradient(180deg, ${WOOD2}, ${WOOD} 40%, ${WOODD})`, boxShadow: `0 16px 30px rgba(0,0,0,.45)${lit > 0 ? `, 0 0 0 ${4 * lit}px ${rgba(DOG, 0.9)}` : ''}`}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 8, borderRadius: '10px 10px 0 0', background: lt(WOOD2, 0.25)}} />
    <div style={{position: 'absolute', left: 40, top: 18, fontFamily: mono, fontSize: 40, fontWeight: 700, color: '#d9f3ee'}}>Display</div>
    <div style={{position: 'absolute', left: 42, top: 72, fontFamily: FONT, fontSize: 24, fontWeight: 600, color: '#f1e4cf'}}>printing a value for people to read</div>
    {[14, w - 30].map(bx => <div key={bx} style={{position: 'absolute', left: bx, top: h / 2 - 8, width: 16, height: 16, borderRadius: 8, background: BRASS}} />)}
  </div>
);

// ------------------------------------------------------------------ S0401 Relying on Display
export const S0401: React.FC = () => {
  const S = useS();
  const X = 80, Y = 196, s = 22, g = rustGeom(X, Y, s);
  const CARD_W = 50 * s * 0.6 + 64, CARD_B = Y + 22 + 11 * s * 1.5 + 22;
  // the Display card: shown on "ts" at the right, set under the trait card on "any"
  const mv = smooth(S.lin('any', 26));
  const ex = lerp(1180, X, mv), ey = lerp(650, CARD_B + 4, mv), ew = lerp(600, CARD_W, mv);
  const thr = S.ease('may', 30, 10);
  const rx = 820;
  const thread = `M${g.colX(38) + 6},${g.lineY(2)} H${rx} V${g.lineY(0)} H${g.colX(34) + 8}`;
  const PX = 1180, PY = 210;
  const lit = S.ease('text', 10) * (1 - S.lin('colon', 10));
  const tsArrow = S.ease('ts', 24, 50) * (1 - S.lin('colon', 10));
  return (<>
    <RustCard x={X} y={Y} s={s} code={OUTLINE_TRAIT} at="op" type="op" typeDur={190} hl={[{line: 0, at: 'colon', color: C.teal, from: 18, to: 32}, {line: 2, at: 'may', color: C.gold, from: 21, to: 37}]} />
    <Svg>
      {/* the frame of asterisks, as a print in a gilt frame */}
      <g opacity={S.ease('frame', 14)}>
        <Mount x={PX} y={PY} w={600} h={360} win={[50, 40, 500, 280]} back="#f6efdf" />
        <Frame x={PX - 22} y={PY - 22} w={644} h={404} t={26} c={GILT} />
      </g>
    </Svg>
    {S.on('frame') ? <div style={{position: 'absolute', left: PX + 50, top: PY + 40, width: 500, height: 280, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: S.ease('frame', 14, 8)}}>
      <div style={{fontFamily: mono, fontSize: 40, fontWeight: 700, color: INK, whiteSpace: 'pre', lineHeight: '52px', position: 'relative'}}>
        {OUTLINE_OUT1}
        {lit > 0 ? <div style={{position: 'absolute', left: 2 * 24 - 6, top: 2 * 52 + 2, width: 6 * 24 + 12, height: 48, borderRadius: 8, border: `4px solid ${C.gold}`, opacity: lit}} /> : null}
      </div>
    </div> : null}
    <Lab x={PX} y={PY + 410} s={24} c={C.dim} o={S.ease('frame', 12, 10) * (1 - S.lin('ts', 10))}>a value inside a frame of asterisks</Lab>
    {S.on('ts') ? <Easel x={ex} y={ey} w={ew} o={S.ease('ts', 12)} lit={S.ease('super', 10) * (1 - S.lin('any', 10))} /> : null}
    {tsArrow > 0 ? <Svg><path d={`M${1180 + 560},${650} C${1180 + 560},${560} ${PX + 300 + 120},${PY + 230} ${PX + 300 + 80},${PY + 196}`} fill="none" stroke={C.teal} strokeWidth={4} pathLength={1} strokeDasharray={`${tsArrow} 1`} /></Svg> : null}
    <Lab x={1180} y={800} s={26} c={C.teal} o={S.ease('ts', 12, 30) * (1 - S.lin('any', 8))} mono>to_string() comes with Display</Lab>
    <Lab x={860} y={300} w={290} s={28} c={C.teal} o={S.ease('super', 12)}>Display is a supertrait of OutlinePrint</Lab>
    <Lab x={860} y={420} w={290} s={26} c={C.text} o={S.ease('any', 12, 20)}>any type with OutlinePrint must have Display too</Lab>
    {thr > 0 ? <Svg><path d={thread} fill="none" stroke={C.gold} strokeWidth={4} pathLength={1} strokeDasharray={`${thr} 1`} />{thr > 0.97 ? <path d={`M${g.colX(34) + 22},${g.lineY(0) - 10} L${g.colX(34) + 8},${g.lineY(0)} L${g.colX(34) + 22},${g.lineY(0) + 10}`} fill="none" stroke={C.gold} strokeWidth={4} /> : null}</Svg> : null}
    <Lab x={860} y={540} w={290} s={26} c={C.gold} o={S.ease('may', 12, 30)}>and its code may use what Display provides</Lab>
  </>);
};

// ------------------------------------------------------------------ S0402 The frame (pattern)
const GX = 300, GY = 300; // the grid's top left on the mount
export const S0402: React.FC = () => {
  const S = useS();
  // how many cells of each row are tiled so far
  const top = Math.floor(10 * S.lin('row', 22, 6) + 0.0001);
  const side = [S.on('sp', 4), S.on('txt', 4), S.on('sp2', 4)];
  const bot = Math.floor(10 * S.lin('bot', 22, 4) + 0.0001);
  const shown = (r: number, c: number) => (r === 0 ? c < top : r === 4 ? c < bot : (c === 0 || c === 9) && side[r - 1]);
  const gone = smooth(S.lin('leave', 22));
  const lift = smooth(S.lin('leave', 18));
  const meas = S.lin('meas', 24);
  const tx0 = GX + 2 * CW, ty0 = GY + 2 * CH;
  return (<>
    {/* with nothing left to frame, the empty mount is taken away */}
    {!S.on('leave', 42) ? <div style={{position: 'absolute', inset: 0, opacity: 1 - S.lin('leave', 20, 22), transform: `translateY(${smooth(S.lin('leave', 20, 22)) * 60}px)`}}><Svg><Mount x={140} y={210} w={720} h={540} win={[0, 0, 720, 540]} bev={0} c={MOUNT} back={MOUNT} /></Svg></div> : null}
    {/* pattern, its only use: one asterisk, tiled; cells not yet tiled are covered by the mount */}
    {top > 0 ? <div style={{position: 'absolute', left: GX, top: GY, width: 10 * CW, height: 5 * CH, transform: `scale(${1 - gone})`, transformOrigin: '50% 50%', opacity: 1 - gone}}>
      <Fx x={0} y={0} w={10 * CW} h={5 * CH} effects={[pattern({scale: 1, cropRight: 9 * CW, cropBottom: 4 * CH})]}>
        <div style={{position: 'absolute', left: 0, top: 0, width: CW, height: CH, fontFamily: mono, fontSize: FS, fontWeight: 700, lineHeight: `${CH}px`, textAlign: 'center', color: INK}}>*</div>
      </Fx>
      {Array.from({length: 50}, (_, i) => { const r = Math.floor(i / 10), c = i % 10; return shown(r, c) ? null : <div key={i} style={{position: 'absolute', left: c * CW, top: r * CH, width: CW + 0.5, height: CH + 0.5, background: MOUNT}} />; })}
    </div> : null}
    {/* the text, and its measure */}
    <div style={{position: 'absolute', left: tx0, top: ty0 - lift * 150, opacity: S.ease('what', 12) * (1 - S.lin('leave', 10, 16)), fontFamily: mono, fontSize: FS, fontWeight: 700, lineHeight: `${CH}px`, color: INK, whiteSpace: 'pre', textShadow: S.on('into') ? `0 0 ${18 * S.ease('into', 10) * (1 - S.lin('meas', 10))}px ${C.gold}` : undefined}}>(1, 3)</div>
    <Svg>
      {meas > 0 && !S.on('leave') ? <g opacity={1 - S.lin('row', 10, 30)}>
        <line x1={tx0} x2={tx0 + 6 * CW * meas} y1={ty0 + CH + 4} y2={ty0 + CH + 4} stroke={C.red} strokeWidth={2.5} />
        {Array.from({length: 6}, (_, i) => meas * 6 > i ? <line key={i} x1={tx0 + (i + 1) * CW} x2={tx0 + (i + 1) * CW} y1={ty0 + CH - 6} y2={ty0 + CH + 14} stroke={C.red} strokeWidth={2.5} /> : null)}
        <Tx x={tx0 + 3 * CW} y={ty0 + CH + 44} s={28} c={dk(C.red, 0.1)} o={cl01(meas * 3 - 2)}>len = 6</Tx>
      </g> : null}
      {S.on('row') && !S.on('leave') ? <g opacity={S.ease('row', 10, 20)}>
        <path d={`M${GX},${GY - 16} v-12 H${GX + 10 * CW} v12`} fill="none" stroke={dk(C.gold, 0.35)} strokeWidth={3} />
        <Tx x={GX + 5 * CW} y={GY - 40} s={28} c={dk(C.gold, 0.45)}>{S.on('ten') ? 'len + 4 = 10 wide' : 'len + 4'}</Tx>
      </g> : null}
    </Svg>
    <TerminalCard x={980} y={220} w={480} s={34} at="row" d={-30} cmd="cargo run" lines={OUTLINE_OUT1.split('\n').map((t, i) => ({t, at: ['row', 'sp', 'txt', 'sp2', 'bot'][i], d: i === 0 ? 22 : i === 4 ? 20 : 4}))} />
    <Lab x={980} y={640} s={26} c={C.dim} o={S.ease('pt', 12)}>for a point at (1, 3)</Lab>
    {/* in its place: the trait without the supertrait, and the compiler's refusal */}
    {S.on('leave', 34) ? <RustCard x={140} y={330} s={24} code={TRAIT0} at="leave" d={34} /> : null}
    {S.on('leave', 46) ? <Svg><line x1={140 + 32 + 18 * 14.4} x2={140 + 32 + 18 * 14.4 + 14 * 14.4 * S.lin('leave', 10, 46)} y1={330 + 22 + 18} y2={330 + 22 + 18} stroke={C.red} strokeWidth={4} /></Svg> : null}
    <Lab x={140} y={430} s={26} c={C.red} o={S.ease('leave', 10, 54)}>without the supertrait</Lab>
    <CompilerMessage x={60} y={700} s={20} at="leave" d={60} text={E0599_SUPER_HEAD} />
    <Illus x={60} y={786} t="for example" o={S.ease('leave', 10, 64)} />
  </>);
};

// ------------------------------------------------------------------ S0403 Display first (dropShadow)
const E0277_L = E0277.split('\n');
const E0277_TRIM = [...E0277_L.slice(0, 5), '...', ...E0277_L.slice(11)].join('\n');
/** The OutlinePrint card, like a picture in a walnut frame. */
const OPCard: React.FC<{w: number; h: number; lit?: number}> = ({w, h, lit = 0}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, borderRadius: 8, background: `linear-gradient(180deg, ${lt(WALNUT, 0.2)}, ${WALNUT})`, padding: 12, boxSizing: 'border-box'}}>
    <div style={{width: '100%', height: '100%', borderRadius: 4, background: '#1b1e25', display: 'flex', alignItems: 'center', paddingLeft: 26, boxSizing: 'border-box', fontFamily: mono, fontSize: 28, fontWeight: 700, whiteSpace: 'pre', position: 'relative'}}>
      <span>{paintRust(TRAIT0)}</span>
      {lit > 0 ? <div style={{position: 'absolute', left: 26 + 20 * 16.8 - 5, top: (h - 24) / 2 - 22, width: 12 * 16.8 + 10, height: 44, borderRadius: 6, border: `3px solid ${C.teal}`, opacity: lit}} /> : null}
    </div>
  </div>
);
export const S0403: React.FC = () => {
  const S = useS();
  const OX = 1100, OW = 760, OH = 120, PAD = 40;
  const DY = 420; // where Display for Point is set down
  const set = smooth(S.lin('so', 26));
  const rest = smooth(S.lin('so', 18, 22));
  const oy = lerp(250, DY - OH - 6, rest) + (1 - rest) * Math.sin(S.f / 20) * 6; // hangs, swaying a little, then rests
  const sh = S.ease('so', 20, 30);
  const msgOut = S.lin('so', 12, 40);
  return (<>
    <RustCard x={60} y={200} s={28} code={OUTLINE_IMPL} at="now" />
    {S.on('empty') ? <Svg><path d={`M${60 + 30 * 16.8 + 84},${226} l12,14 l24,-30`} fill="none" stroke={C.green} strokeWidth={6} strokeLinecap="round" opacity={S.ease('empty', 10)} /></Svg> : null}
    {/* the strings it hangs from, until it rests */}
    <Svg><g opacity={1 - rest}>{[OX + 120, OX + OW - 120].map(x => <line key={x} x1={x} x2={x} y1={184} y2={oy + 12} stroke="#b9a47a" strokeWidth={2.5} />)}</g></Svg>
    {/* the empty place where Display for Point should be */}
    <div style={{position: 'absolute', left: OX, top: DY, width: OW, height: 194, borderRadius: 14, border: `3px dashed ${rgba(C.dim, 0.6)}`, opacity: 1 - set, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim}}>nothing under it: no Display for Point</div>
    {S.on('so') ? <div style={{position: 'absolute', inset: 0, transform: `translateY(${(1 - set) * 260}px)`, opacity: cl01(set * 2)}}>
      <RustCard x={OX} y={DY} s={20} code={DISPLAY_POINT} at="so" border={C.teal} hl={[{line: 2, at: 'two', color: C.gold, from: 8, to: 50}]} />
    </div> : null}
    {/* dropShadow, its only use: the OutlinePrint card gets a shadow once it stands on something */}
    <Fx x={OX - PAD} y={oy - PAD} w={OW + 2 * PAD} h={OH + 2 * PAD} effects={[dropShadow({radius: 8, offsetX: 0, offsetY: 22 * sh, opacity: 0.9 * sh, color: '#000000'})]}>
      <div style={{position: 'absolute', left: PAD, top: PAD, width: OW, height: OH}}><OPCard w={OW} h={OH} lit={S.ease('points', 10) * (1 - S.lin('so', 10))} /></div>
    </Fx>
    <Lab x={OX} y={DY + 214} s={26} c={C.teal} o={S.ease('so', 12, 40)}>it stands on something</Lab>
    <div style={{opacity: 1 - msgOut}}>
      <CompilerMessage x={60} y={320} s={20} at="ref" stagger={3} text={E0277_TRIM} />
      {S.on('points') ? <div style={{position: 'absolute', left: 60 + 26, top: 320 + 22 + 6 * 30, width: 960, height: 5 * 30, borderRadius: 6, border: `3px solid ${C.teal}`, opacity: S.ease('points', 10)}} /> : null}
      <Illus x={60} y={710} t="output trimmed" o={S.ease('ref', 10, 30)} />
    </div>
    <TerminalCard x={60} y={340} w={560} s={32} at="empty" d={10} cmd="cargo run" lines={OUTLINE_OUT1.split('\n').map((t, i) => ({t, at: 'works', d: i * 4}))} />
  </>);
};

// ------------------------------------------------------------------ S0404 How wide? (pause)
export const S0404: React.FC = () => {
  const S = useS();
  const after = useAfterGap();
  const N = 10, FX0 = 960 - 7 * CW, FY0 = 390;
  const tx0 = FX0 + 2 * CW, ty0 = FY0 + 2 * CH;
  const ticks = Math.floor(N * S.lin('chars', Math.max(20, S.at('ten') - S.at('chars') - 4)) + 0.0001);
  const add = Math.floor(4 * S.lin('add', 20, 4) + 0.0001);
  const drop = S.on('add', 40) ? S.sp('add', 40, {damping: 13}) : 0;
  const OUT = OUTLINE_OUT2.split('\n');
  const ex = [FX0 + 0.5 * CW, FX0 + 1.5 * CW, FX0 + 12.5 * CW, FX0 + 13.5 * CW];
  return (<>
    <RustCard x={100} y={200} s={30} code={Q_LINES} at="one" hl={[{line: 0, at: 'pt', out: 'q', color: C.gold, from: 8, to: 32}]} />
    <Svg><Mount x={FX0 - 70} y={FY0 - 40} w={14 * CW + 140} h={5 * CH + 80} win={[0, 0, 14 * CW + 140, 5 * CH + 80]} bev={0} c={MOUNT} back={MOUNT} /></Svg>
    {/* the frame, dropped round the text after the count */}
    {drop > 0 ? <div style={{position: 'absolute', left: FX0, top: FY0 - (1 - drop) * 220, opacity: cl01(drop * 2), fontFamily: mono, fontSize: FS, fontWeight: 700, lineHeight: `${CH}px`, color: INK, whiteSpace: 'pre'}}>
      {OUT.map((l, i) => <div key={i} style={{height: CH, color: i === 2 ? 'transparent' : INK}}>{l}</div>)}
      <div style={{position: 'absolute', left: 0, top: 2 * CH, height: CH, whiteSpace: 'pre', color: INK}}>{'*' + ' '.repeat(12) + '*'}</div>
    </div> : null}
    <div style={{position: 'absolute', left: tx0, top: ty0, fontFamily: mono, fontSize: FS, fontWeight: 700, lineHeight: `${CH}px`, color: INK, whiteSpace: 'pre', opacity: S.ease('pt', 12)}}>(-10, 250)</div>
    <Svg>
      {ticks > 0 ? <g opacity={1 - cl01(drop * 1.5)}>
        <line x1={tx0} x2={tx0 + ticks * CW} y1={ty0 + CH + 6} y2={ty0 + CH + 6} stroke={C.blue} strokeWidth={2.5} />
        {Array.from({length: ticks}, (_, i) => <g key={i}><line x1={tx0 + (i + 0.5) * CW} x2={tx0 + (i + 0.5) * CW} y1={ty0 + CH} y2={ty0 + CH + 14} stroke={C.blue} strokeWidth={2.5} /><Tx x={tx0 + (i + 0.5) * CW} y={ty0 + CH + 40} s={20} c={dk(C.blue, 0.35)}>{i + 1}</Tx></g>)}
      </g> : null}
      {Array.from({length: add}, (_, i) => { const k = [0, 3, 1, 2][i]; return <g key={i} opacity={1 - cl01(drop * 1.5)}><line x1={ex[k]} x2={ex[k]} y1={ty0 + CH} y2={ty0 + CH + 14} stroke={C.orange} strokeWidth={3} /><circle cx={ex[k]} cy={ty0 + CH + 30} r={5} fill={C.orange} /></g>; })}
    </Svg>
    {S.on('add', 20) ? <div style={{position: 'absolute', left: FX0 + 14 * CW + 110, top: ty0 - 10, fontFamily: FONT, fontWeight: 800, color: C.gold, opacity: S.ease('add', 12, 20)}}>
      <div style={{fontSize: 30, color: C.dim}}>10 + 4 =</div><div style={{fontSize: 84, lineHeight: 1}}>14</div>
    </div> : null}
    <Lab x={FX0 - 70} y={FY0 + 5 * CH + 54} s={24} c={C.dim} o={cl01(drop * 2)}>the printed frame, for example</Lab>
    <Question at="q" x={360} y={830} w={1200}>How many asterisks are on the top line?</Question>
    <Ring x={1640} y={300} />
  </>);
};
