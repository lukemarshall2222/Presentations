// "Cold open" and "Is Rust object-oriented?".
import React from 'react';
import {sphere} from '@remotion/effects/sphere';
import {C, FONT, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {RustCard} from '../rustkit';
import {Fx, Illus, Lab} from '../motifs';
import {AppWindow, Control, Hall, Ideas, Kind, Ln, PAPER, INK, BRASS, Player, Stand, Tx, mono, mix, lerp, smooth, cl01, path, BTN, TXT, SEL} from '../world';
import {BTN_SHORT, CLICK} from '../code';

// ------------------------------------------------------------------ S0001 A list of things that don't exist yet
const SLOT_Y = [300, 446, 592];
/** The list: an upright rack of slots, in front of which the glass can be closed. */
export const Rack: React.FC<{x: number; fill: number[]; glass: number; pulse?: number; colors?: string[]; names?: (Kind | null)[]}> = ({x, fill, glass, pulse = 0, colors = [BTN, TXT, SEL], names = ['Button', 'TextField', null]}) => (
  <g transform={`translate(${x},0)`}>
    <rect x={-26} y={262} width={392} height={494} rx={16} fill="#000" opacity={0.35} /><rect x={-34} y={252} width={392} height={494} rx={16} fill="#4a3323" /><rect x={-34} y={252} width={392} height={10} rx={5} fill="#8a6344" /><rect x={-16} y={272} width={356} height={456} rx={8} fill="#1a1310" />
    {SLOT_Y.map((y, i) => { const p = fill[i], c = colors[i], k = names[i]; return (
      <g key={i}>
        <rect x={0} y={y - 12} width={324} height={126} rx={10} fill={p > 0 ? mix('#120e0c', c, 0.22 * p) : '#100c0a'} stroke={p > 0 ? mix('#5b4130', c, p) : '#5b4130'} strokeWidth={p > 0 ? 5 : 3} strokeDasharray={p > 0 ? undefined : '12 10'} />
        {k && p > 0 ? <Control kind={k} x={32} y={y + 20} w={260} p={p} f={0} /> : null}
        {i === 2 && pulse > 0 ? <rect x={-4} y={y - 16} width={332} height={134} rx={12} fill="none" stroke={C.text} strokeWidth={4} opacity={pulse} /> : null}
      </g>); })}
    {glass > 0 ? <g transform={`translate(0,${(1 - glass) * -560})`} opacity={cl01(glass * 2)}>
      <rect x={-30} y={256} width={384} height={486} rx={12} fill="#bfe0ff" opacity={0.1} /><rect x={-30} y={256} width={384} height={486} rx={12} fill="none" stroke="#cfe8ff" strokeWidth={5} opacity={0.75} />
      <path d="M20,742 L190,256 L250,256 L80,742 Z M110,742 L280,256 L296,256 L126,742 Z" fill="#fff" opacity={0.09} />
      {[[-14, 272], [338, 272], [-14, 726], [338, 726]].map(([cx, cy], i) => <g key={i}><circle cx={cx} cy={cy} r={9} fill="#c8ced9" /><path d={`M${cx - 5},${cy - 3} l10,6`} stroke="#5a6172" strokeWidth={3} /></g>)}
    </g> : null}
  </g>
);
export const S0001: React.FC = () => {
  const S = useS();
  const win = S.sp(0, 0, {damping: 18}), gone = S.lin('tell', 8), g1 = S.lin('tell', 16, 24), g2 = S.lin('tell', 16, 50);
  const mk = path(S.f, [[S.at('tell', 8), 0], [S.at('tell', 24), 1], [S.at('tell', 42), 1], [S.at('tell', 52), 2], [S.at('never', -10), 2], [S.at('never', 0), 0.2], [S.at('never', 12), 1], [S.at('never', 26), 2], [S.at('never', 40), 3]]);
  const my = lerp(SLOT_Y[0] - 70, SLOT_Y[2] + 50, mk / 3);
  const mo = S.on('never', -12) ? S.lin('never', 8, -8) : S.lin('tell', 8) * (1 - S.lin('tell', 12, 70));
  const pb = S.on('btn') ? (S.on('tell', 24) ? S.ease('tell', 22, 24) : S.ease('btn', 22) * (1 - gone)) : 0;
  const pt = S.on('txt') ? (S.on('tell', 50) ? S.ease('tell', 22, 50) : S.ease('txt', 22) * (1 - gone)) : 0;
  const glass = S.on('pub') ? S.sp('pub', 2, {damping: 14}) : 0;
  const fx = path(S.f, [[S.at('drop', -14), 2150], [S.at('drop', 34), 1640], [S.at('drop', 42), 1672], [S.at('drop', 54), 1656]]);
  const reach = S.lin('in', 18) * (1 - S.lin('never', 12));
  const beat = S.on('in') ? 0.5 + 0.5 * Math.sin((S.f - S.at('in')) / 6) : 0;
  const line = (p: number, y0: number, slot: number, c: string) => { const L = 420; return p > 0 ? <path d={`M690,${y0} C780,${y0} 780,${SLOT_Y[slot] + 50} 866,${SLOT_Y[slot] + 50}`} fill="none" stroke={c} strokeWidth={4} strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - p)} opacity={1 - 0.55 * S.lin('tell', 20, 80)} /> : null; };
  return (<>
    <div style={{position: 'absolute', inset: 0, opacity: cl01(win * 1.4), transform: `translateY(${(1 - win) * 60}px)`}}>
      <Svg>
        {line(S.ease('btn', 20, 10), 470, 0, BTN)}{line(S.ease('txt', 20, 10), 600, 1, TXT)}
        <AppWindow x={150} y={290} w={560} h={430}><g transform="translate(-150,-290)"><Control kind="Button" x={280} y={440} w={300} p={pb} /><Control kind="TextField" x={280} y={570} w={300} p={pt} f={S.f} /></g></AppWindow>
        <Rack x={900} fill={[S.ease('btn', 14, 22), S.ease('txt', 14, 22), 0]} glass={glass} pulse={beat * 0.9} />
        {mo > 0 ? <g transform={`translate(1228,${my})`} opacity={mo}><path d="M34,-22 L0,0 L34,22 Z" fill={C.text} /><rect x={32} y={-9} width={22} height={18} rx={4} fill={C.text} /></g> : null}
        {S.on('never', 34) ? <Tx x={1062} y={SLOT_Y[2] + 78} s={84} w={800} c={C.text} o={S.lin('never', 10, 34)}>?</Tx> : null}
        {reach > 0 ? <g opacity={reach}><path d={`M${fx - 178},640 L1282,640`} stroke={SEL} strokeWidth={5} strokeDasharray="14 12" /><path d="M1276,618 l24,44 M1300,618 l-24,44" stroke={C.red} strokeWidth={7} strokeLinecap="round" /></g> : null}
        {S.on('drop', -14) ? <><Player x={fx} y={880} s={1.5} c={SEL} inst="none" sit={0} walk={S.f < S.at('drop', 34) ? S.f / 4.2 : undefined} hair="#1d1a1c" hl={[-96, -176]} hr={[70, -176]} /><g transform={`translate(${fx - 176},${596})`}><rect x={-8} y={-8} width={316} height={84} rx={14} fill="#1b1d24" /><Control kind="SelectBox" x={0} y={0} w={300} s={1} /><ellipse cx={30} cy={72} rx={17} ry={13} fill="#cfa582" /><ellipse cx={276} cy={72} rx={17} ry={13} fill="#cfa582" /></g></> : null}
      </Svg>
      <Lab x={150} y={236} s={30} w={560} center c={C.dim}>a window</Lab>
      <Lab x={866} y={196} s={30} w={392} center c={C.dim}>your list, in your library</Lab>
      <Illus x={150} y={740} />
    </div>
    {S.on('drop', 20) ? <Lab x={1430} y={236} s={30} w={420} center c={SEL} o={S.lin('drop', 12, 20)}>somebody else's control</Lab> : null}
    {S.on('how') ? <div style={{position: 'absolute', left: 0, width: 1920, top: 850, textAlign: 'center', opacity: S.ease('how', 14), transform: `translateY(${(1 - S.ease('how', 14)) * 20}px)`}}><span style={{fontFamily: FONT, fontWeight: 800, fontSize: 58, color: C.text, background: rgba(C.bg, 0.85), padding: '10px 30px', borderRadius: 16}}>How do you write that list?</span></div> : null}
  </>);
};

// ------------------------------------------------------------------ S0002 Title
export const S0002: React.FC = () => {
  const S = useS();
  const on = interpolate(S.f, [2, 5, 8, 14], [0, 0.9, 0.5, 1], CL), sweep = S.lin(0, 52, 8), t = S.ease('title', 34, 10), sub = S.ease('sub', 26);
  return (<>
    <Hall floor={430} front={640} light={0.14 + 0.4 * sweep} edge={false} pools={Array.from({length: 7}, (_, i) => ({x: 300 + i * 220, y: 596, r: 150, o: 0.85 * cl01(sweep * 8 - i)}))} />
    <Svg>
      {Array.from({length: 7}, (_, i) => { const p = cl01(sweep * 8 - i); return <Stand key={i} x={300 + i * 220} y={600} s={1.02} dark={1 - 0.95 * p} lamp={p * 0.8} />; })}
      {/* the front of the stage */}
      <rect x={-60} y={640} width={2040} height={500} fill="#110d0c" /><rect x={-60} y={640} width={2040} height={268} fill={mix('#0d0a0a', '#4a3122', 0.15 + 0.75 * sweep)} /><rect x={-60} y={640} width={2040} height={12} fill={mix('#14100e', '#c08d5d', 0.1 + 0.8 * sweep)} />
      {Array.from({length: 9}, (_, i) => <rect key={i} x={-50 + i * 226} y={672} width={206} height={212} rx={4} fill="none" stroke="#000" strokeOpacity={0.25} strokeWidth={5} />)}
      <rect x={-60} y={894} width={2040} height={14} fill="#000" opacity={0.4} />
    </Svg>
    <div style={{position: 'absolute', inset: 0, background: `radial-gradient(900px 520px at 210px 980px, rgba(255,205,130,${0.26 * on}), transparent 70%)`}} />
    <Svg>
      {/* the conductor's desk lamp */}
      <g transform="translate(130,1010)"><path d="M0,60 V-28 q0,-34 40,-34" stroke="#9a7434" strokeWidth={13} fill="none" /><path d="M8,-92 L150,-92 C170,-92 172,-48 160,-42 L-2,-42 C-12,-50 -10,-92 8,-92 Z" fill="#1f5a48" stroke="#0e3329" strokeWidth={4} /><path d="M20,-84 H146" stroke="#8fd6bd" strokeWidth={5} opacity={0.7} strokeLinecap="round" /><rect x={8} y={-42} width={142} height={9} rx={4} fill="#fff1c8" opacity={on} /><path d="M30,-42 L128,-42 L230,70 L-70,70 Z" fill="#ffe3a8" opacity={0.2 * on} /></g>
    </Svg>
    <div style={{position: 'absolute', left: 0, width: 1920, top: 682, textAlign: 'center', fontFamily: FONT, fontSize: 148, fontWeight: 800, letterSpacing: -1, lineHeight: 1.25, color: 'transparent', backgroundImage: `linear-gradient(90deg, #ffe2ae ${t * 130 - 30}%, rgba(90,62,44,0) ${t * 130}%)`, backgroundClip: 'text', WebkitBackgroundClip: 'text'}}>Each in Its Own Way</div>
    <Lab x={0} w={1920} center y={934} s={46} wt={600} c="#f3dfc0" o={sub}>what Rust does with object-oriented ideas</Lab>
  </>);
};

// ------------------------------------------------------------------ S0101 It depends who you ask
const DEFS = ['messages between objects', 'hidden insides', 'data plus methods', 'classes and subclasses'];
const GW = 1800, GH = 870;
const Print: React.FC = () => (
  <div style={{position: 'absolute', inset: 0, background: '#25406a', overflow: 'hidden'}}>
    {Array.from({length: 13}, (_, i) => <div key={i} style={{position: 'absolute', left: 0, width: GW, top: i * 72 - 36, height: 72, background: i % 2 ? '#284674' : '#223b63'}} />)}
    {[0, 1, 2, 3, 4, 5, 6, 7].map(i => <div key={i} style={{position: 'absolute', left: i * GW / 8 - 1, top: 0, width: 3, height: GH, background: '#4a6ea6', opacity: 0.6}} />)}
    {[140, 205, 615, 680].map((y, r) => <div key={y} style={{position: 'absolute', left: -((r * 137) % 300), top: y, whiteSpace: 'pre', fontFamily: FONT, fontSize: 32, fontWeight: 700, color: '#8fb1e6', opacity: 0.55}}>{Array.from({length: 9}, () => 'object-oriented').join('   ·   ')}</div>)}
    {DEFS.map((d, i) => (
      <div key={d} style={{position: 'absolute', left: i * GW / 4, width: GW / 4, top: 350, textAlign: 'center', fontFamily: FONT}}>
        <div style={{fontSize: 54, fontWeight: 800, color: '#fff'}}>object-oriented</div>
        <div style={{display: 'inline-block', marginTop: 12, fontSize: 31, fontWeight: 700, color: INK, background: PAPER, borderRadius: 6, padding: '5px 14px'}}>{d}</div>
      </div>))}
  </div>
);
export const S0101: React.FC = () => {
  const S = useS();
  const a = S.sp(0, 0, {damping: 16});
  // which definition faces us: quarter turns, one for each stop in the narration
  const q = path(S.f, [[0, -0.18], [S.at('argue', -6), 0], [S.at('argue', 34), 1], [S.at('sixties'), 1.1], [S.at('yes', -30), 1.25], [S.at('yes', 4), 2], [S.at('no', 0), 2.12], [S.at('no', 34), 3], [S.at('three', -4), 3.1]]);
  const rot = -(q + 0.5) * 90 + 180;
  const flat = smooth(S.lin('three', 18)), thin = smooth(S.lin('three', 20, 16)), go = smooth(S.lin('three', 22, 34));
  const R0 = 392 * (0.6 + 0.4 * a);
  const yn = (t: string, c: string, x: number, at: string) => S.on(at) ? <div style={{position: 'absolute', left: x, top: 500, width: 260, textAlign: 'center', fontFamily: FONT, fontSize: 150, fontWeight: 800, color: c, opacity: S.ease(at, 10) * (1 - S.lin('three', 10)) * (at === 'yes' ? 1 - 0.75 * S.lin('no', 12) : 1), transform: `scale(${0.6 + 0.4 * S.sp(at)})`}}>{t}</div> : null;
  const words = ['objects', 'encapsulation', 'inheritance'], cues = ['o', 'e', 'i'];
  const tgtY = [330, 510, 690];
  const turn = S.on('see') ? Math.floor((S.f - S.at('see')) / 22) : -1;
  return (<>
    <H at="q">Is Rust object-oriented?</H>
    {flat < 1 ? <div style={{position: 'absolute', inset: 0, opacity: 1 - flat, transform: `scale(${1 + 0.25 * flat},${1 - 0.5 * flat})`, transformOrigin: '960px 625px'}}>
      <div style={{position: 'absolute', left: 560, top: 985, width: 800, height: 50, borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(0,0,0,.55), transparent)'}} />
      <Fx x={60} y={190} w={GW} h={GH} effects={[sphere({radius: R0, rotationY: rot, rotationX: 0, position: [0.5, 0.5], render: 'front', shading: 0.62})]}><Print /></Fx>
      <div style={{position: 'absolute', left: 960 - 392, top: 625 - 392, width: 784, height: 784, borderRadius: '50%', background: 'radial-gradient(circle at 34% 26%, rgba(255,255,255,.22), transparent 42%)', opacity: a}} />
    </div> : null}
    {yn('yes', C.green, 220, 'yes')}{yn('no', C.red, 1440, 'no')}
    {flat < 1 ? <Illus x={1600} y={960} t="illustration" o={1 - flat} /> : null}
    {/* the sheet, thinning into three lines */}
    {flat > 0 ? words.map((w, i) => {
      const sh = lerp(230, 112, thin), y = lerp(625 - 345 + i * 230, tgtY[i], go), x = lerp(400, 480, go), wd = lerp(1120, 960, go), p = S.ease(cues[i], 12), lit = turn === i || (turn > 2 && i === 0) ? 1 : 0;
      return (
        <div key={w} style={{position: 'absolute', left: x, top: y + (230 - sh) / 2 * (1 - go), width: wd, height: sh, opacity: flat, background: mix('#284674', '#232936', go), borderRadius: 18 * thin, border: `3px solid ${lit ? C.gold : mix('#4a6ea6', '#3a404d', go)}`, boxSizing: 'border-box'}}>
          <div style={{position: 'absolute', inset: 0, overflow: 'hidden', opacity: 1 - go}}><div style={{position: 'absolute', left: -60 - i * 90, top: sh / 2 - 40, whiteSpace: 'pre', fontFamily: FONT, fontSize: 54, fontWeight: 800, color: '#fff'}}>{Array.from({length: 4}, () => 'object-oriented').join('   ')}</div></div>
          <div style={{position: 'absolute', left: 24, top: 20, width: 130, height: 66, borderRadius: 12, border: `5px solid ${lit ? C.gold : C.slate}`, boxSizing: 'border-box', opacity: p, background: 'rgba(0,0,0,.25)'}} />
          <div style={{position: 'absolute', left: 196, top: 12, fontFamily: FONT, fontSize: 64, fontWeight: 800, color: C.text, opacity: p, transform: `translateX(${(1 - p) * 40}px)`}}>{w}</div>
        </div>);
    }) : null}
  </>);
};

// ------------------------------------------------------------------ S0102 Objects
// the two halves of one clasp, each mounted on the outside of its card's edge
const ClaspL: React.FC<{lit: number}> = ({lit}) => <g><rect x={-2} y={-52} width={32} height={104} rx={8} fill={BRASS} stroke="#7a5a1c" strokeWidth={4} /><circle cx={14} cy={-36} r={5} fill="#7a5a1c" /><circle cx={14} cy={36} r={5} fill="#7a5a1c" /><path d="M16,-17 h32 a17,17 0 0 1 0,34 h-32" fill="none" stroke={mix(BRASS, '#ffffff', 0.35 + 0.4 * lit)} strokeWidth={10} /></g>;
const ClaspR: React.FC<{lit: number}> = ({lit}) => <g><rect x={-30} y={-52} width={32} height={104} rx={8} fill={BRASS} stroke="#7a5a1c" strokeWidth={4} /><circle cx={-14} cy={-36} r={5} fill="#7a5a1c" /><circle cx={-14} cy={36} r={5} fill="#7a5a1c" /><circle cx={-14} cy={0} r={11} fill={mix(BRASS, '#ffffff', 0.2 + 0.5 * lit)} stroke="#7a5a1c" strokeWidth={4} /></g>;
export const S0102: React.FC = () => {
  const S = useS();
  const close = S.on('pack') ? S.sp('pack', 2, {damping: 12, stiffness: 150}) : 0, part = smooth(S.lin('two', 16)), click = interpolate(S.f, [S.at('pack', 10), S.at('pack', 14), S.at('pack', 34)], [0, 1, 0], CL);
  const up = smooth(S.lin('same', 18, -8)), gap = lerp(200, 60, close) + 44 * part, cx = 690, y = lerp(400, 290, up), w = 470, w2 = 558;
  const lx = cx - 44 - gap / 2 - w, rx = cx - 44 + gap / 2;
  const own = S.ease('own', 12);
  return (<>
    <H at="def" color={C.green}>Objects</H>
    <RustCard x={lx} y={y} w={w} s={31} code={BTN_SHORT} border={C.gold} hl={[{line: 1, at: 'work', out: 'meth', color: C.gold}, {line: 2, at: 'work', out: 'meth', color: C.gold}, {line: 3, at: 'work', out: 'meth', color: C.gold}, {line: 1, at: 'hold', out: 'impl', color: C.gold}, {line: 2, at: 'hold', out: 'impl', color: C.gold}, {line: 3, at: 'hold', out: 'impl', color: C.gold}]} />
    <RustCard x={rx} y={y + 46} w={w2} s={31} code={CLICK} border={C.blue} hl={[{line: 1, at: 'work', d: 16, out: 'hold', color: C.blue}, {line: 1, at: 'impl', out: 'two', color: C.blue}]} />
    <Svg>
      {part > 0 ? <path d={`M${lx + w + 30},${y + 139} H${rx - 20}`} stroke={C.gold} strokeWidth={4} opacity={part} /> : null}
      <g transform={`translate(${rx},${y + 139})`}><ClaspR lit={click} /></g><g transform={`translate(${lx + w},${y + 139})`}><ClaspL lit={click} /></g>
      {click > 0 ? <circle cx={cx - 44 + 18} cy={y + 139} r={62 + 46 * (1 - click)} fill="none" stroke="#ffe6b0" strokeWidth={5} opacity={click} /> : null}
    </Svg>
    <Lab x={lx} y={y - 52} w={w} center s={32} c={C.gold} o={S.ease('work', 12)}>{S.on('hold') ? 'a struct or an enum: the data' : 'the data'}</Lab>
    <Lab x={rx} y={y - 6} w={w2} center s={32} c={C.blue} o={S.ease('work', 12, 16)}>{S.on('impl') ? 'an impl block: the methods' : S.on('meth') ? 'its methods' : 'the procedures'}</Lab>
    <Illus x={rx} y={y + 250} o={S.ease(0, 10, 12)} />
    {/* the value, and its method called on it */}
    {S.on('same') ? <div style={{position: 'absolute', inset: 0, opacity: S.ease('same', 14), transform: `translateY(${(1 - S.ease('same', 14)) * 34}px)`}}>
      <Svg><Control kind="Button" x={260} y={740} w={300} s={1.25} /></Svg>
      <div style={{position: 'absolute', left: 745, top: 720, fontFamily: mono, fontSize: 84, fontWeight: 700, whiteSpace: 'pre', color: C.text}}>ok<span style={{color: own > 0 ? BRASS : C.dim, textShadow: own > 0 ? `0 0 ${24 * own}px ${BRASS}` : undefined, display: 'inline-block', transform: `scale(${1 + 0.5 * own})`}}>.</span><span style={{color: C.blue}}>click</span>()</div>
      <Lab x={260} y={846} w={375} center s={30} c={C.dim}>a value, ok</Lab>
      {own > 0 ? <Svg><path d={`M872,838 V${872}`} stroke={BRASS} strokeWidth={4} opacity={own} /></Svg> : null}
      <Lab x={672} y={876} w={400} center s={30} c={BRASS} o={own}>data and method, joined</Lab>
    </div> : null}
    {S.on('def') ? <Ideas x={1440} y={330} s={0.92} v={[S.on('yes') ? S.sp('yes') : 0, 0, 0]} o={S.ease(0, 12, 8)} /> : null}
  </>);
};
