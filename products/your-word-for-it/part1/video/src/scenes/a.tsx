// "Cold open" and "Why there's a way out".
import React from 'react';
import {C, FONT, H, Svg, useS, rgba, interpolate, CL, rnd} from '../kit';
import {RustCard, paintRustc} from '../rustkit';
import {Lab, Illus} from '../motifs';
import {E0499_HEAD, SPLIT_SAFE, RAW_MAKE} from '../code';
import {Fence, Yard, Tx, AMBER, AMBER_L, mix, lerp, cl01, smooth, swing, mono, useUid, dk, lt, STEEL} from '../world';

// ------------------------------------------------------------------ S0001 Two halves of one list
const CW = 150, CG = 18, CX0 = 960 - (6 * CW + 5 * CG) / 2, CY = 300;
const cx = (i: number) => CX0 + i * (CW + CG);
/** An under-bracket that closes up round cells a..b; lift: px below its closed place. */
const Bracket: React.FC<{a: number; b: number; lift: number; c: string; o?: number; arm?: number}> = ({a, b, lift, c, o = 1, arm = 1}) => {
  const x0 = cx(a) - 12, x1 = cx(b) + CW + 12, y = CY + CW + 34 + lift, A = 58 * arm;
  return <g opacity={o}><path d={`M${x0},${y - A} V${y} H${x1} V${y - A}`} fill="none" stroke={dk(c, 0.5)} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" transform="translate(3,5)" opacity={0.5} />
    <path d={`M${x0},${y - A} V${y} H${x1} V${y - A}`} fill="none" stroke={c} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
    <path d={`M${x0 + 30},${y} H${x1 - 30}`} stroke={lt(c, 0.45)} strokeWidth={3} strokeLinecap="round" opacity={0.7} /></g>;
};
export const S0001: React.FC = () => {
  const S = useS();
  const b1 = S.on('first') ? 1 - S.sp('first', 0, {damping: 13}) : 1;
  // the second bracket creeps up from 'last', then is stopped by the line on 'refuse'
  const creep = S.on('last') ? lerp(1, 0.5, smooth((S.f - S.at('last')) / Math.max(1, S.at('refuse') - S.at('last')))) : 1;
  const held = S.on('refuse') ? 0.37 + 0.13 * Math.exp(-(S.f - S.at('refuse')) / 4) * Math.cos((S.f - S.at('refuse')) / 2.2) * (1 - S.lin('refuse', 30)) : creep;
  const lineP = S.ease('refuse', 14, -2), lineY = CY + CW + 20;
  const typed = Math.floor(E0499_HEAD.length * S.lin('refuse', 34, 8));
  const q = S.ease('q', 20);
  return (<>
    <Svg>
      {Array.from({length: 6}, (_, i) => { const p = S.sp('row', i * 3, {damping: 16}); const v = S.sp('six', i * 3, {damping: 12}); return (
        <g key={i} transform={`translate(0,${(1 - p) * 40})`} opacity={cl01(p * 1.5)}>
          <rect x={cx(i) + 4} y={CY + 8} width={CW} height={CW} rx={18} fill="#000" opacity={0.35} />
          <rect x={cx(i)} y={CY} width={CW} height={CW} rx={18} fill="#22262e" stroke={rgba(C.gold, 0.5)} strokeWidth={4} />
          <rect x={cx(i) + 8} y={CY + 8} width={CW - 16} height={30} rx={10} fill="#fff" opacity={0.04} />
          {S.on('six', i * 3) ? <text x={cx(i) + CW / 2} y={CY + CW / 2 + 30 - (1 - v) * 40} fontFamily={mono} fontSize={84} fontWeight={700} fill={C.gold} textAnchor="middle" opacity={cl01(v * 1.6)}>{i + 1}</text> : null}
        </g>); })}
      {lineP > 0 ? <g><path d={`M${cx(0) - 30},${lineY} H${lerp(cx(0) - 30, cx(5) + CW + 30, lineP)}`} stroke={C.red} strokeWidth={5} strokeLinecap="round" /></g> : null}
      {S.on('first') ? <Bracket a={0} b={2} lift={b1 * 150} c={C.blue} o={cl01((1 - b1) * 3)} /> : null}
      {S.on('last') ? <Bracket a={3} b={5} lift={held * 150 - 40 * (S.on('refuse') ? 0 : 0)} c={C.teal} o={cl01(S.lin('last', 10))} /> : null}
      {S.on('apart') ? <g opacity={S.ease('apart', 12) * (1 - 0.7 * S.lin('refuse', 10))}><path d={`M${cx(3) - CG / 2},${CY - 34} V${CY + CW + 6}`} stroke={C.text} strokeWidth={3} strokeDasharray="8 8" /><Tx x={cx(3) - CG / 2} y={CY - 46} s={26} c={C.text} w={600}>no overlap</Tx></g> : null}
    </Svg>
    <Lab x={cx(0) - 12} y={CY + CW + 104 - (S.on('first') ? 0 : 0)} w={3 * CW + 2 * CG + 24} center mono s={34} c={C.blue} o={S.ease('first', 14, 12)}>[1, 2, 3]</Lab>
    <Lab x={cx(3) - 12} y={CY + CW + 104 + held * 150 * 0.4} w={3 * CW + 2 * CG + 24} center mono s={34} c={C.teal} o={S.ease('last', 14, 12)}>[4, 5, 6]</Lab>
    {S.on('see') ? <Lab x={cx(5) + CW + 40} y={lineY - 20} s={28} c={C.red} o={S.ease('see', 14)}>one slice</Lab> : null}
    {S.on('refuse', 8) ? <div style={{position: 'absolute', left: 960 - (E0499_HEAD.length * 0.6 * 30) / 2 - 28, top: 650, padding: '12px 28px', background: '#101216', border: `2px solid ${rgba(C.red, 0.45)}`, borderLeft: `6px solid ${C.red}`, borderRadius: 14, fontFamily: mono, fontSize: 30, whiteSpace: 'pre', width: E0499_HEAD.length * 0.6 * 30 + 56, boxSizing: 'border-box', opacity: S.ease('refuse', 8, 8)}}>{paintRustc(E0499_HEAD.slice(0, typed), 'error')}</div> : null}
    {S.on('q') ? <div style={{position: 'absolute', left: 0, width: 1920, top: 820, textAlign: 'center', opacity: q, transform: `translateY(${(1 - q) * 20}px)`, fontFamily: FONT, fontWeight: 800, fontSize: 50, color: C.text}}>What do you do when you know something the compiler doesn't?</div> : null}
  </>);
};

// ------------------------------------------------------------------ S0002 Title
export const S0002: React.FC = () => {
  const S = useS();
  // the floodlights come on with a stutter, then hold
  const lit = interpolate(S.f, [S.at('yard'), S.at('yard', 4), S.at('yard', 7), S.at('yard', 11), S.at('yard', 22)], [0.15, 0.8, 0.3, 0.95, 1], CL);
  const drop = S.on('title') ? S.sp('title', 0, {damping: 14, stiffness: 120}) : 0;
  const rot = S.on('title') ? swing(S.f - S.at('title', 10), 3.5, 34, 24) * cl01((S.f - S.at('title')) / 10) : 0;
  const sub = S.ease('sub', 22);
  const G = 900, FH = 390, top = G - FH;
  const hookX = 960, hookY = top + 6, sw = 940, sh = 190, sy = top + 70;
  return (<>
    <Yard ground={760} lit={lit} />
    <Svg><Fence x0={-40} x1={1960} ground={G} h={FH} gate={{cx: 960, w: 300}} mesh={0.55} tint={mix('#262a31', STEEL, 0.5 + 0.5 * lit)} step={250} cell={26} /></Svg>
    {drop > 0 ? <Svg>
      <g transform={`translate(0,${(1 - drop) * -260}) rotate(${rot} ${hookX} ${hookY})`} opacity={cl01(drop * 2)}>
        <path d={`M${hookX},${hookY} L${960 - sw / 2 + 60},${sy} M${hookX},${hookY} L${960 + sw / 2 - 60},${sy}`} stroke="#a7afba" strokeWidth={3} />
        <circle cx={hookX} cy={hookY} r={9} fill="#c9d0da" stroke="#4c5461" strokeWidth={3} />
        <rect x={960 - sw / 2 + 8} y={sy + 12} width={sw} height={sh} rx={14} fill="#000" opacity={0.45} />
        <rect x={960 - sw / 2} y={sy} width={sw} height={sh} rx={14} fill={AMBER_L} stroke={dk(AMBER, 0.35)} strokeWidth={6} />
        <rect x={960 - sw / 2 + 16} y={sy + 16} width={sw - 32} height={sh - 32} rx={8} fill="none" stroke="#3a2a10" strokeWidth={4} />
        {[[16, 16], [sw - 16, 16], [16, sh - 16], [sw - 16, sh - 16]].map(([a, b], i) => <circle key={i} cx={960 - sw / 2 + a} cy={sy + b} r={6} fill={dk(AMBER, 0.45)} />)}
        <text x={960} y={sy + sh / 2 + 37} fontFamily={FONT} fontSize={104} fontWeight={800} fill="#2b1f0c" textAnchor="middle" letterSpacing={-1}>Your Word for It</text>
      </g>
    </Svg> : null}
    <Lab x={0} w={1920} center y={928} s={44} wt={600} c="#f3dfc0" o={sub} style={{transform: `translateY(${(1 - sub) * 16}px)`}}>unsafe Rust: what it lets you do, and what it asks of you</Lab>
  </>);
};

// ------------------------------------------------------------------ S0101 Better to say no
const FX0 = 120, FY0 = 268, NCOL = 12, NROW = 5, PW = 72, PH = 52, SX = 92, SY = 88;
const ellIn = (x: number, y: number, cx: number, cy: number, rx: number, ry: number) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1;
const CRISP = {cx: 640, cy: 470, rx: 300, ry: 135}, SOFT = {cx: 660, cy: 478, rx: 520, ry: 215};
const CARDS = Array.from({length: NCOL * NROW}, (_, k) => {
  const c = k % NCOL, r = Math.floor(k / NCOL);
  const x = FX0 + c * SX + (r % 2) * 30 + (rnd('cx' + k) - 0.5) * 18, y = FY0 + r * SY + (rnd('cy' + k) - 0.5) * 16;
  const mx = x + PW / 2, my = y + PH / 2;
  const kind = ellIn(mx, my, CRISP.cx, CRISP.cy, CRISP.rx, CRISP.ry) ? 'proved' : ellIn(mx, my, SOFT.cx, SOFT.cy, SOFT.rx, SOFT.ry) ? 'band' : 'bad';
  return {x, y, kind, rot: (rnd('cr' + k) - 0.5) * 8};
});
const LIFT = CARDS.findIndex((c, k) => c.kind === 'band' && k > 40);
export const S0101: React.FC = () => {
  const S = useS();
  const id = useUid();
  const soft = S.ease('real', 26), crisp = S.ease('still', 22), grey = S.ease('no', 22), bad = S.ease('better', 18), lift = S.on('ours') ? S.sp('ours', 0, {damping: 16, stiffness: 90}) : 0;
  const L = SPLIT_SAFE, s = 22, W = 78 * s * 0.6 + 72, Hh = 7 * s * 1.5 + 44, tx = 960 - W / 2, ty = 718;
  const lc = CARDS[LIFT];
  return (<>
    <H at="rust" color={C.blue}>Better to say no</H>
    <Svg>
      <defs><radialGradient id={id + 's'}><stop offset="0.7" stopColor={C.green} stopOpacity={0.14} /><stop offset="1" stopColor={C.green} stopOpacity={0} /></radialGradient></defs>
      {soft > 0 ? <ellipse cx={SOFT.cx} cy={SOFT.cy} rx={SOFT.rx * 1.12} ry={SOFT.ry * 1.18} fill={`url(#${id}s)`} opacity={soft} /> : null}
      {soft > 0 ? [0, 1, 2, 3].map(k => <ellipse key={k} cx={SOFT.cx} cy={SOFT.cy} rx={SOFT.rx + k * 7} ry={SOFT.ry + k * 7} fill="none" stroke={C.green} strokeWidth={3} opacity={soft * (0.45 - k * 0.1)} strokeDasharray={k === 0 ? '10 10' : undefined} />) : null}
      {crisp > 0 ? <ellipse cx={CRISP.cx} cy={CRISP.cy} rx={CRISP.rx} ry={CRISP.ry} fill={rgba(C.blue, 0.08 * crisp)} stroke={C.blue} strokeWidth={5} strokeDasharray={`${2400 * crisp} 2400`} /> : null}
      {CARDS.map((c, k) => {
        if (k === LIFT && lift > 0.02) return null;
        const p = S.sp('rust', (k % NCOL) * 1.2 + Math.floor(k / NCOL) * 2, {damping: 18});
        const g = c.kind !== 'proved' ? grey : 0;
        const fill = mix('#2a2f39', '#1b1d22', g * 0.8), line = mix(c.kind === 'bad' ? '#a36a6a' : '#7d8aa3', '#3a3d44', g);
        return <g key={k} opacity={cl01(p * 1.6) * (1 - 0.45 * g)} transform={`translate(${c.x + PW / 2},${c.y + PH / 2 + (1 - p) * 20}) rotate(${c.rot})`}>
          <rect x={-PW / 2 + 3} y={-PH / 2 + 5} width={PW} height={PH} rx={7} fill="#000" opacity={0.35} />
          <rect x={-PW / 2} y={-PH / 2} width={PW} height={PH} rx={7} fill={fill} stroke={c.kind === 'proved' ? mix('#4a5568', C.blue, crisp) : '#454b57'} strokeWidth={2} />
          {[0, 1, 2, 3].map(r => <rect key={r} x={-PW / 2 + 9 + (r % 2) * 8} y={-PH / 2 + 9 + r * 10} width={(PW - 24) * (0.45 + 0.5 * rnd('w' + k + r))} height={4} rx={2} fill={line} />)}
          {c.kind === 'bad' && bad > 0 ? <g opacity={bad}><path d="M-18,-14 L18,14 M18,-14 L-18,14" stroke={C.red} strokeWidth={6} strokeLinecap="round" /></g> : null}
        </g>;
      })}
    </Svg>
    {soft > 0 ? <Lab x={SOFT.cx - SOFT.rx - 10} y={SOFT.cy + SOFT.ry + 10} s={30} c={C.green} o={soft}>correct</Lab> : null}
    {crisp > 0 ? <Lab x={CRISP.cx - 230} y={CRISP.cy - CRISP.ry - 46} w={460} center s={26} c={C.blue} o={crisp} style={{background: rgba(C.bg, 0.8), borderRadius: 8}}>the compiler can show it's correct</Lab> : null}
    <div style={{position: 'absolute', left: 1300, top: 300, width: 540, opacity: S.ease('sa', 18), transform: `translateX(${(1 - S.ease('sa', 18)) * 30}px)`}}>
      <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.text}}>static analysis</div>
      <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 500, color: C.dim, marginTop: 6}}>judging code without running it</div>
    </div>
    <div style={{position: 'absolute', left: 1300, top: 470, opacity: S.ease('no', 16), fontFamily: FONT, fontSize: 44, fontWeight: 800, color: C.text}}>not sure <span style={{color: C.gold}}>⇒</span> <span style={{color: C.red}}>no</span></div>
    {S.on('better') ? <div style={{position: 'absolute', left: 1300, top: 560, width: 540, opacity: S.ease('better', 16), fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim, lineHeight: 1.35}}><span style={{color: C.red, fontWeight: 800}}>✗</span> the bad ones never get through</div> : null}
    {/* the card from the grey band, lifted and turned to face us */}
    {lift > 0.02 ? (() => {
      const k = cl01(lift), x0 = lc.x + PW / 2, y0 = lc.y + PH / 2, x1 = tx + W / 2, y1 = ty + Hh / 2;
      const sc = lerp(PW / W, 1, k), rotY = lerp(90, 0, cl01(k * 1.15));
      return <div style={{position: 'absolute', left: lerp(x0, x1, k) - W / 2, top: lerp(y0, y1, k) - Hh / 2 - Math.sin(k * Math.PI) * 120, width: W, height: Hh, transform: `scale(${sc}) perspective(1400px) rotateY(${rotY}deg) rotate(${lerp(lc.rot, 0, k)}deg)`}}>
        {rotY > 60 ? <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: '#2a2f39', border: '2px solid #454b57'}} /> : <RustCard code={L} x={0} y={0} s={s} border={C.slate} />}
      </div>;
    })() : null}
    {S.on('ours', 20) ? <Lab x={tx + W - 400} y={ty - 44} w={400} s={26} c={C.slate} o={S.ease('ours', 14, 20)} style={{textAlign: 'right'}}>our two halves</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0102 The machine doesn't check
const BX0 = 150, BW = 118, BG = 12, BY = 722, NB = 12;
const BYTES = [0x05, 0x00, 0x00, 0x00, 0x2a, 0xff, 0x10, 0x00, 0x00, 0x7f, 0x03, 0x00];
export const S0102: React.FC = () => {
  const S = useS();
  const id = useUid();
  const glass = S.ease('glass', 26), level = S.ease('level', 20), fence = S.ease('second', 34), un = S.ease('unsafe', 18), tr = S.ease('trust', 20);
  const dev = (S.f >= S.at('dev', 4) ? 1 : 0) + (S.f >= S.at('dev', 32) ? 1 : 0);
  const devV = [0x00, 0x41, 0x6c][dev], flash = Math.max(interpolate(S.f, [S.at('dev', 4), S.at('dev', 16)], [1, 0], CL), interpolate(S.f, [S.at('dev', 32), S.at('dev', 44)], [1, 0], CL)) * (S.on('dev', 4) ? 1 : 0);
  const DEVI = 8;
  const cardX = 708, cardY = 246;
  return (<>
    <H at="card" color={C.blue}>The machine doesn't check</H>
    <RustCard code={RAW_MAKE} x={cardX} y={cardY} s={30} border={C.blue} />
    <Svg>
      <defs><linearGradient id={id + 'g'} x1="0" x2="1"><stop offset="0" stopColor="#bfe0ff" stopOpacity={0.05} /><stop offset="0.5" stopColor="#dff0ff" stopOpacity={0.22} /><stop offset="1" stopColor="#bfe0ff" stopOpacity={0.05} /></linearGradient></defs>
      {/* the floor the card stands on: concrete, then glass */}
      <path d={`M380,470 H1540 L1640,540 H280 Z`} fill={mix('#3a3b40', '#16222e', glass)} opacity={lerp(1, 0.55, glass)} />
      <path d={`M380,470 H1540 L1640,540 H280 Z`} fill={`url(#${id}g)`} opacity={glass} />
      <path d={`M280,540 H1640 V556 H280 Z`} fill={mix('#26272b', '#7fb6e8', glass)} opacity={lerp(1, 0.5, glass)} />
      {glass > 0 ? [0, 1, 2].map(k => <path key={k} d={`M${560 + k * 340},476 l-70,58`} stroke="#fff" strokeWidth={6} opacity={0.18 * glass} strokeLinecap="round" />) : null}
      {/* the strip of numbered bytes under the floor */}
      {Array.from({length: NB}, (_, i) => {
        const x = BX0 + i * (BW + BG), p = S.ease('glass', 16, 8 + i * 2), v = S.ease('bytes', 10, i * 3);
        const val = i === DEVI ? devV : BYTES[i];
        return <g key={i} opacity={p}>
          <rect x={x} y={BY} width={BW} height={96} rx={10} fill={i === DEVI ? mix('#1d2026', '#3b3424', flash) : '#1d2026'} stroke={i === DEVI && flash > 0 ? mix('#4a4f5a', C.text, flash) : '#4a4f5a'} strokeWidth={3} />
          <text x={x + BW / 2} y={BY + 62} fontFamily={mono} fontSize={40} fontWeight={700} fill={C.slate} textAnchor="middle" opacity={v}>{val.toString(16).padStart(2, '0')}</text>
          <text x={x + BW / 2} y={BY + 130} fontFamily={mono} fontSize={20} fill={C.dim} textAnchor="middle" opacity={v}>{(0x7f10 + i).toString(16)}</text>
        </g>;
      })}
      {level > 0 ? <path d={`M${cardX + 252},${cardY + 230} V${lerp(cardY + 230, BY - 8, level)}`} stroke={C.blue} strokeWidth={4} strokeDasharray="10 10" opacity={0.8} /> : null}
      <Fence x0={120} x1={1800} ground={696} h={104} draw={fence} mesh={0.6} tint={AMBER} barbed step={190} cell={16} gate={{cx: 960 + 252 - 252, w: 120}} />
    </Svg>
    <div style={{position: 'absolute', left: 1330, top: 236, width: 520, opacity: un, transform: `translateY(${(1 - un) * 18}px)`}}>
      <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.gold}}>unsafe Rust</div>
      <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 500, color: C.dim, marginTop: 4}}>the same language, with extra powers</div>
    </div>
    <div style={{position: 'absolute', left: 0, width: 1920, top: 896, textAlign: 'center', opacity: tr, transform: `translateY(${(1 - tr) * 16}px)`, fontFamily: FONT, fontSize: 52, fontWeight: 700, fontStyle: 'italic', color: C.text}}>“Trust me, I know what I'm doing.”</div>
  </>);
};
