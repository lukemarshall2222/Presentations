// "Filling the list".
import React from 'react';
import {vibrance} from '@remotion/effects/vibrance';
import {C, FONT, H, In, Svg, useS, rgba, interpolate, CL, Ring} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom} from '../rustkit';
import {Fx, Illus, Lab, Question, useGapDim} from '../motifs';
import {Control, Folder, Hall, Ln, PAPER, INK, INK2, Player, Stand, Tx, mono, mix, dk, lerp, smooth, cl01, path, BTN, TXT, SEL, BRASS, KIND} from '../world';
import {Rack} from './a';
import {BUTTON, IMPL_BUTTON, SELECT, IMPL_SELECT, GUI_SHORT, GUI_OUT1, GUI_OUT2, SCREEN_T, TWO_BTN, SAME_OUT, MIXED, E0308, HI, E0277_STR, CLICK2} from '../code';

// ------------------------------------------------------------------ S0501 Types that can draw
/** A fountain pen, nib at (0,0), writing to the right. */
const Pen: React.FC<{x: number; y: number; c: string; o?: number}> = ({x, y, c, o = 1}) => (
  <g transform={`translate(${x},${y}) rotate(-38)`} opacity={o}><path d="M0,0 L-14,-8 L-30,-8 L-30,8 L-14,8 Z" fill="#d8dde6" /><path d="M-30,-11 H-150 a11,11 0 0 0 0,22 H-30 Z" fill={c} /><rect x={-74} y={-12} width={10} height={24} fill={BRASS} /><path d="M-120,-11 h30 v-8 h-30 Z" fill={BRASS} /></g>
);
export const S0501: React.FC = () => {
  const S = useS();
  const s = 24, L = 0.6 * s, LH = 1.5 * s, W = 800, AX = 100, BX = 1020, Y = 236;
  const bl = BUTTON.split('\n'), il = IMPL_BUTTON.split('\n'), sl = SELECT.split('\n'), jl = IMPL_SELECT.split('\n');
  const codeA = BUTTON + '\n\n' + IMPL_BUTTON, codeB = SELECT + '\n\n' + IMPL_SELECT;
  // the two impls are written in step: line k of each on the same frame
  const step = 14, implAt = (k: number) => S.at('same', 2 + k * step);
  const la = (n: number, first: string) => [...Array.from({length: n}, (_, k) => S.at(first, k * 5) as number), S.at(first, n * 5), ...il.map((_, k) => implAt(k))];
  const pen = (lines: string[], X: number, c: string) => {
    const k = Math.min(lines.length - 1, Math.floor((S.f - S.at('same', 2)) / step)), q = cl01(((S.f - S.at('same', 2)) % step) / (step * 0.8));
    if (!S.on('same', 2) || S.f > implAt(lines.length) + 10) return null;
    const g = rustGeom(X, Y, s, 'x'), row = 6 + k;
    return <Pen x={g.colX(0) + lines[k].length * L * q + 8} y={g.lineY(row) + 8} c={c} o={1 - S.lin('same', 8, lines.length * step + 2)} />;
  };
  const dA = S.ease('d1', 16), dB = S.ease('d2', 16), clip = S.on('own') ? S.sp('own', 0, {damping: 13}) : 0;
  return (<>
    <H at="lib" color={C.orange}>Types that can draw</H>
    <Svg>
      {/* the two desks' posts, with the dark gap between them */}
      {[AX + W / 2, BX + W / 2].map(x => <g key={x}><rect x={x - 9} y={760} width={18} height={160} fill="#2f3542" /><path d={`M${x},900 l-80,40 M${x},900 l80,40`} stroke="#2a2f39" strokeWidth={14} strokeLinecap="round" /></g>)}
    </Svg>
    <div style={{position: 'absolute', left: AX - 30, top: Y - 40, width: W + 60, height: 600, borderRadius: 40, background: `radial-gradient(closest-side, ${rgba('#ffd9a0', 0.12)}, transparent)`}} />
    <div style={{position: 'absolute', left: BX - 30, top: Y - 40, width: W + 60, height: 600, borderRadius: 40, background: `radial-gradient(closest-side, ${rgba('#ffd9a0', 0.12 * S.ease('else', 12))}, transparent)`}} />
    <RustCard x={AX} y={Y} w={W} s={s} code={codeA} title="gui/src/lib.rs" at="lib" border={BTN} lineAt={la(bl.length, 'lib')} hl={[{line: 1, at: 'f1', out: 'd1', from: 4, to: 14}, {line: 2, at: 'f1', d: 8, out: 'd1', from: 4, to: 15}, {line: 3, at: 'f1', d: 16, out: 'd1', from: 4, to: 22}, {line: 8, at: 'diff', d: 6, color: BTN, from: 8, to: 38}]} />
    {S.on('else') ? <div style={{position: 'absolute', left: BX, top: Y, width: W, height: 420, borderRadius: 14, border: `3px dashed ${rgba(SEL, 0.55)}`, opacity: S.ease('else', 12) * (1 - S.lin('sel', 8))}} /> : null}
    {S.on('sel') ? <RustCard x={BX} y={Y} w={W} s={s} code={codeB} title="app/src/main.rs" at="sel" border={SEL} lineAt={la(sl.length, 'sel')} hl={[{line: 3, at: 'diff', from: 4, to: 24}, {line: 8, at: 'diff', d: 6, color: SEL, from: 8, to: 54}]} /> : null}
    <Svg>{pen(il, AX, BTN)}{pen(jl, BX, SEL)}
      {dA > 0 ? <g opacity={dA}><Control kind="Button" x={AX + 470} y={Y + 120} w={260} p={dA} /></g> : null}
      {dB > 0 ? <g opacity={dB}><path d={`M${BX + 470},${Y + 120} h300 v200 h-300 Z`} fill="none" /><Control kind="SelectBox" x={BX + 470} y={Y + 120} w={300} p={dB} /></g> : null}
      {clip > 0 ? <g transform={`translate(${AX + W - 270},${Y + 520 + (1 - clip) * -200}) rotate(${6 - (1 - clip) * 12})`} opacity={cl01(clip * 1.6)}><rect x={-150} y={0} width={300} height={112} rx={4} fill={PAPER} /><Tx x={0} y={52} s={28} m c={INK}>{CLICK2}</Tx><Tx x={0} y={92} s={20} c={INK2}>ILLUSTRATION</Tx><path d="M-24,-14 h48 v26 h-48 Z" fill="#9aa3b5" /><path d="M-24,-14 h48 v8 h-48 Z" fill="#dfe4ee" /></g> : null}
    </Svg>
    {S.on('neither') ? <div style={{position: 'absolute', left: AX + W - 40, width: BX - AX - W + 80, top: 850, textAlign: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.dim, opacity: S.ease('neither', 12)}}>neither knows the other</div> : null}
    {S.on('own', 30) ? <Lab x={BX + 400} y={Y - 40} w={400} s={28} c={C.dim} o={S.lin('own', 12, 30)} style={{textAlign: 'right'}}>nothing extra here</Lab> : null}
    <Lab x={AX} y={980} w={W} s={24} c={C.dim} o={S.ease('d1', 10)}>the println! bodies of draw are for example</Lab>
  </>);
};

// ------------------------------------------------------------------ S0502 Putting it together
export const S0502: React.FC = () => {
  const S = useS();
  const RX = 1010, SLOT = [300, 446, 592];
  // the newcomer's control goes into a folder, which passes the glass
  const into = smooth(S.lin('box', 20)), carry = smooth(S.lin('box', 36, 22)), btnIn = smooth(S.lin('box', 30, 40));
  const fx = lerp(1640, RX + 162, carry), fy = lerp(640, SLOT[0] + 50, carry) - Math.sin(Math.PI * carry) * 120;
  const mk = path(S.f, [[S.at('run', 0), -0.2], [S.at('a', 0), 0.5], [S.at('a', 40), 0.5], [S.at('b', 0), 1.5], [S.at('b', 40), 1.5], [S.at('b', 60), 2.4]]);
  const open = (i: number) => i === 0 ? S.ease('a', 14) : S.ease('b', 14);
  const tag = (t: string, at: string, x: number, y: number, rot: number, c: string) => S.on(at) ? <g transform={`translate(${x},${y + (1 - S.sp(at)) * -30}) rotate(${rot})`} opacity={cl01(S.sp(at) * 1.6)}><path d={`M0,0 L22,-26 H${t.length * 14.5 + 50} V26 H22 Z`} fill={PAPER} stroke={c} strokeWidth={4} /><circle cx={22} cy={0} r={6} fill={INK2} /><Tx x={t.length * 7.25 + 36} y={10} s={26} c={INK}>{t}</Tx></g> : null;
  return (<>
    <H at="build" color={C.orange}>Putting it together</H>
    <RustCard x={100} y={240} s={27} w={720} code={GUI_SHORT} title="app/src/main.rs" at="build" hl={[{line: 2, at: 'build', d: 10, out: 'btn', color: SEL}, {line: 3, at: 'btn', out: 'box', color: BTN}, {line: 2, at: 'box', out: 'run', color: C.gold, from: 8, to: 17}, {line: 3, at: 'box', out: 'run', color: C.gold, from: 8, to: 17}, {line: 7, at: 'run', out: 'order'}]} />
    <Illus x={100} y={640} t="output trimmed" />
    {S.on('run') ? <TerminalCard x={100} y={700} w={720} s={30} at="run" d={-6} cmd="" lines={[{t: GUI_OUT1, at: 'a'}, {t: GUI_OUT2, at: 'b'}]} /> : null}
    <Svg>
      <Rack x={RX} fill={[S.on('box', 46) ? 1 : 0, S.on('box', 64) ? 1 : 0, 0]} glass={1} colors={[SEL, BTN, TXT]} names={[null, null, null]} />
      {/* folders in the first two slots; each opens as the marker reaches it, and its control draws itself */}
      {[0, 1].map(i => { const on = i === 0 ? S.on('box', 46) : S.on('box', 64); if (!on) return null; const o = open(i); return <g key={i}>
        {o > 0 ? <Control kind={i ? 'Button' : 'SelectBox'} x={RX + 22} y={SLOT[i] + 20} w={280} p={o} /> : null}
        {o < 1 ? <g transform={`translate(${RX + 162},${SLOT[i] + 50}) scale(${0.6 * (1 - o)},0.6)`}><Folder x={0} y={0} plate={false} ribbons={0} /></g> : null}</g>; })}
      {btnIn > 0 && btnIn < 1 ? <g transform={`translate(${lerp(RX - 300, RX + 162, btnIn)},${lerp(SLOT[1] + 200, SLOT[1] + 50, btnIn)}) scale(0.6)`}><Folder x={0} y={0} plate={false} ribbons={0} /></g> : null}
      {/* the newcomer, holding the control; then the folder it goes into */}
      <Player x={1700} y={880} s={1.3} c={SEL} sit={0} hair="#1d1a1c" hl={[-96, -176 + 0]} hr={[70, -176]} o={1 - 0.35 * carry} />
      {into < 1 ? <g transform={`translate(${1700 - 160 * 1.0},${596 + 40}) scale(${1 - 0.5 * into})`} opacity={1 - into}><Control kind="SelectBox" x={-140} y={-40} w={280} /></g> : null}
      {into > 0 && carry < 1 ? <g transform={`translate(${fx},${fy}) scale(${lerp(0.4, 0.6, into)})`} opacity={cl01(into * 2)}><Folder x={0} y={0} plate={false} ribbons={0} /></g> : null}
      {S.on('run') && mk < 2.3 ? <g transform={`translate(${RX + 344},${lerp(SLOT[0] - 20, SLOT[2] + 50, (mk + 0.2) / 2.6)})`} opacity={S.lin('run', 8)}><path d="M34,-22 L0,0 L34,22 Z" fill={C.text} /><rect x={32} y={-9} width={22} height={18} rx={4} fill={C.text} /></g> : null}
      {tag('loop: Monday', 'loop', RX - 10, 210, -3, C.blue)}{tag('library: Friday', 'lib', RX + 150, 790, 2, C.teal)}{tag('SelectBox: a week later', 'after', RX + 350, SLOT[0] + 50, -2, SEL)}
      {S.on('drew') ? <rect x={RX - 6} y={SLOT[0] - 16} width={336} height={134} rx={12} fill="none" stroke={C.green} strokeWidth={6} opacity={S.ease('drew', 10)} /> : null}
    </Svg>
    {S.on('after') ? null : null}
    {S.on('drew') ? <Lab x={1010} y={846} w={320} center s={30} c={C.green} o={S.ease('drew', 12, 6)}>drawn on the first try</Lab> : null}
    <Illus x={1600} y={960} o={0.9} />
  </>);
};

// ------------------------------------------------------------------ S0503 All one kind, or mixed
const Row: React.FC<{y: number; kinds: (string | null)[]; edge?: string; sat: number[]; label: string}> = ({y, kinds, edge, sat, label}) => {
  const xs = [1020, 1230, 1440, 1650], d = (c?: string) => c ? mix(c, GREY, 0.55) : c;
  return (<g>
    <path d={`M900,${y} H1840 L1860,${y + 40} H880 Z`} fill="#5b4030" /><rect x={880} y={y + 40} width={980} height={30} fill="#3a281d" />
    <text x={900} y={y - (y > 700 ? 250 : 270)} fontFamily={mono} fontSize={40} fontWeight={700} fill={mix(C.teal, GREY, 0.5)}>{label}</text>
    {xs.map((x, i) => { const k = kinds[i], c = k === 'b' ? BTN : k === 'o' ? SEL : k === 'g' ? TXT : edge; return <g key={x}>
      {k ? <Player x={x + 40} y={y + 12} s={0.66} c={d(c)} inst={k === 'b' ? 'cello' : k === 'o' ? 'horn' : 'flute'} sit={sat[i]} bun={k === 'g'} hair={k === 'g' ? '#7a4a2a' : '#2d2320'} /> : null}
      <Stand x={x - 46} y={y + 18} s={0.5} c={d(c)} lamp={k ? 1 : 0} /></g>; })}
  </g>);
};
const GREY = '#7b8090';
export const S0503: React.FC = () => {
  const S = useS();
  const up = [S.on('works') ? S.sp('works') : 0, S.on('works', 10) ? S.sp('works', 10) : 0, 0, 0], lo = [0, 12, 24].map(d => S.on('two', d) ? S.sp('two', d) : 0);
  const vib = smooth(S.lin('what', 22, -4)), dimLo = S.lin('what', 16, 22);
  return (<>
    <H at="gen" color={C.orange}>All one kind, or mixed</H>
    {S.on('t') ? <RustCard x={100} y={250} s={26} w={720} code={SCREEN_T} at="t" hl={[{line: 1, at: 'what', color: C.gold, from: 20, to: 26}]} /> : null}
    {S.on('works') ? <RustCard x={100} y={480} s={22} w={760} code={TWO_BTN} at="works" /> : null}
    {S.on('works') ? <TerminalCard x={100} y={590} w={420} s={26} at="works" d={6} cmd="" lines={SAME_OUT.split('\n')} /> : null}
    <Illus x={100} y={800} t="for example" o={S.ease('works', 10)} />
    <Fx x={860} y={210} w={1000} h={790} effects={[vibrance({amount: 0.6 * vib})]}>
      <svg width={1000} height={790} viewBox="860 210 1000 790" style={{position: 'absolute', left: 0, top: 0}}>
        <rect x={860} y={210} width={1000} height={790} fill="#17181b" />
        <g opacity={1}><Row y={540} kinds={['b', 'b', null, null]} edge={up[1] > 0.5 ? BTN : undefined} sat={up} label="Vec<T>" /></g>
        <g opacity={1 - 0.75 * dimLo}><Row y={920} kinds={S.on('two') ? ['b', 'o', 'g', null] : [null, null, null, null]} sat={lo} label="Vec<Box<dyn Draw>>" /></g>
      </svg>
    </Fx>
    {S.on('what', 4) ? <Lab x={1120} y={260} s={30} c={C.text} o={S.ease('what', 12, 4)}>one T: one colour</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0504 One type parameter (pause)
export const S0504: React.FC = () => {
  const S = useS();
  const dim = useGapDim(0.16);
  const rw = S.ease('t', 18);
  const T = (w: string) => <span style={{color: mix(C.teal, SEL, rw)}}>{w}</span>;
  const defLine = (pre: string, post: string) => <>{pre}</>;
  void defLine;
  const xs = [1260, 1440, 1620];
  return (<>
    <div style={{opacity: dim}}><H at="q" color={C.orange}>One type parameter</H></div>
    <Ln x={lerp(960, 100, S.lin('exp', 16, -10))} y={250} t={MIXED} s={44} bg center={!S.on('exp', -10)} style={S.on('exp', -10) ? {} : {}} />
    <Lab x={S.on('exp', -10) ? 100 : 0} w={S.on('exp', -10) ? undefined : 1920} center={!S.on('exp', -10)} y={340} s={28} c={C.dim} o={dim}>ask is a SelectBox, ok is a Button</Lab>
    {S.on('ask') ? <Question at="ask" x={410} y={430} w={1100}>With Screen&lt;T: Draw&gt;, does this compile?</Question> : null}
    <Ring x={960} y={700} />
    {S.on('exp') ? <><CompilerMessage text={E0308} x={100} y={400} s={24} at="exp" /><Illus x={100} y={612} t="output trimmed" o={S.ease('exp', 10, 14)} /></> : null}
    {S.on('t') ? <div style={{position: 'absolute', left: 100, top: 680, padding: '22px 32px', background: '#1b1e25', borderRadius: 18, border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`, fontFamily: mono, fontSize: 32, lineHeight: '48px', whiteSpace: 'pre', color: C.text, opacity: S.ease('t', 10, -6)}}>
      <span style={{color: C.violet}}>pub struct</span> <span style={{color: C.teal}}>Screen</span>&lt;{T(rw > 0.5 ? 'SelectBox' : 'T')}{rw > 0.5 ? '' : <span style={{color: C.teal}}>: Draw</span>}&gt; {'{'}{'\n'}    <span style={{color: C.violet}}>pub</span> components: <span style={{color: C.teal}}>Vec</span>&lt;{T(rw > 0.5 ? 'SelectBox' : 'T')}&gt;,{'\n'}{'}'}
    </div> : null}
    {S.on('t') ? <Lab x={100} y={890} s={28} c={C.dim} o={S.ease('t', 10, 20)}>T, settled by the first element: SelectBox (illustration)</Lab> : null}
    {S.on('first') ? <Svg><g opacity={S.ease('first', 14)}>
      <path d="M1180,880 H1860" stroke="#5b4030" strokeWidth={22} />
      {xs.map((x, i) => S.on('just', i * 6) ? <Player key={x} x={x + 34} y={872} s={0.5} c={SEL} inst="horn" hair={KIND.SelectBox.hair} o={S.ease('just', 12, i * 6)} /> : null)}
      {xs.map((x, i) => <Stand key={x} x={x} y={872} s={0.62} c={SEL} lamp={0.6 + 0.4 * S.ease('better', 14)} />)}
      <g opacity={1 - S.ease('better', 16)} transform={`translate(${S.ease('better', 24) * 60},0)`}><Player x={1780} y={880} s={0.8} c={BTN} sit={0} /><path d="M1730,520 l40,40 m0,-40 l-40,40" stroke={C.red} strokeWidth={8} strokeLinecap="round" opacity={S.ease('first', 10, 20)} /></g>
    </g></Svg> : null}
    {S.on('kind') ? <Lab x={1180} y={906} s={30} c={C.text} o={S.ease('kind', 12)}><span style={{color: C.green}}>all one kind:</span> {'<T: Draw>'}, a copy just for it</Lab> : null}
    {S.on('mixed') ? <Lab x={1180} y={952} s={30} c={C.text} o={S.ease('mixed', 12)}><span style={{color: C.gold}}>mixed:</span> Box&lt;dyn Draw&gt;</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0505 Only what it can do
export const S0505: React.FC = () => {
  const S = useS();
  const tune = S.ease('same', 40), flat = S.ease('no', 30), card = S.ease('can', 14), lights = interpolate(S.f, [S.at('before'), S.at('before', 10), S.at('before', 50), S.at('before', 70)], [0, 1, 1, 0.15], CL);
  const sh = S.on('str') ? smooth(S.lin('str', 16)) : 0;

  const lineD = (t: number, amp: number) => Array.from({length: 61}, (_, i) => { const u = i / 60, x = 700 + u * 560 * t, y = 298 - amp * Math.sin(u * 14 + S.f / 9) * (0.5 + u); return `${i ? 'L' : 'M'}${x},${y}`; }).join(' ');
  return (<>
    <Hall floor={560} front={1200} light={0.5 + 0.4 * lights} edge={false} pools={[{x: 960, y: 640, r: 380, o: 0.4}]} />
    <H at="hope" color={C.orange}>Only what it can do</H>
    <Svg>
      {/* the player behind the screen: a shadow of no particular shape */}
      <ellipse cx={960} cy={380} rx={lerp(110, 80, sh)} ry={lerp(150, 170, sh)} fill="#000" opacity={0.0} />
      {/* the screen */}
      {Array.from({length: 6}, (_, i) => <g key={i}><rect x={560 + i * 134} y={300} width={130} height={320} fill={i % 2 ? '#d9ccb0' : '#e6dbc2'} /><rect x={560 + i * 134} y={300} width={130} height={10} fill="#8a6344" /></g>)}
      <rect x={556} y={294} width={808} height={14} rx={5} fill="#6b4830" />
      {/* the shadow on it */}
      <g opacity={0.45 * S.ease('just', 16)}><ellipse cx={lerp(940, 990, sh)} cy={lerp(460, 450, sh)} rx={lerp(120, 70, sh)} ry={lerp(140, 160, sh)} fill="#3d3328" /><ellipse cx={lerp(930, 990, sh)} cy={350} rx={44} ry={50} fill="#3d3328" /></g>
      {/* what comes over the top */}
      {tune > 0 && flat < 1 ? <path d={lineD(tune, 34)} stroke={C.gold} strokeWidth={8} fill="none" strokeLinecap="round" opacity={1 - flat} /> : null}
      {tune > 0 && flat < 1 ? [0.15, 0.35, 0.55, 0.75, 0.92].filter(u => u < tune).map((u, i) => { const x = 700 + u * 560, y = 298 - 34 * Math.sin(u * 14 + S.f / 9) * (0.5 + u); return <g key={i} opacity={1 - flat}><ellipse cx={x} cy={y} rx={16} ry={12} fill={C.gold} transform={`rotate(-20,${x},${y})`} /><line x1={x + 14} x2={x + 14} y1={y} y2={y - 52} stroke={C.gold} strokeWidth={5} /></g>; }) : null}
      {flat > 0 ? <path d={`M700,298 H${700 + 560 * flat}`} stroke={GREY} strokeWidth={7} strokeLinecap="round" /> : null}
      {/* the listeners' table and their backs */}
      <rect x={520} y={630} width={880} height={26} rx={6} fill="#5b4030" /><rect x={540} y={656} width={840} height={40} fill="#3a281d" />
      {[760, 1160].map(x => <g key={x}><path d={`M${x - 70},700 C${x - 72},650 ${x - 50},622 ${x},620 C${x + 50},622 ${x + 72},650 ${x + 70},700 Z`} fill="#20232b" /><circle cx={x} cy={596} r={34} fill="#2a2220" /></g>)}
      {card > 0 ? <g transform={`translate(960,${590 - card * 20})`} opacity={card}><rect x={-120} y={-40} width={240} height={70} rx={8} fill={PAPER} stroke={S.on('no') ? C.red : C.green} strokeWidth={4} /><Tx x={0} y={8} s={32} m c={INK}>{S.on('no') ? 'draw: no' : 'draw: yes'}</Tx></g> : null}
      {/* the empty hall, lit for a moment */}
      <g opacity={0.25 + 0.75 * lights}>{Array.from({length: 2}, (_, r) => Array.from({length: 17}, (_, i) => <path key={`${r}${i}`} d={`M${60 + i * 112 + r * 56},${1000 - r * 50} v-44 q0,-20 20,-20 h64 q20,0 20,20 v44 Z`} fill={mix('#1b1416', '#7a2e2e', lights)} />))}</g>
    </Svg>
    {S.on('just') ? <Lab x={560} y={190} w={800} center s={28} c={C.dim} o={S.ease('just', 12) * (1 - S.lin('can', 10))}>who's behind the screen? never shown</Lab> : null}
    {S.on('gone') ? <Lab x={1420} y={560} w={440} s={32} c={C.green} o={S.ease('gone', 12) * (1 - S.lin('str', 10))}>checked before anyone plays</Lab> : null}
    {S.on('no') ? <div style={{opacity: 1}}><Ln x={100} y={720} t={HI} s={30} bg o={S.ease('str', 12) * (1 - S.lin('no', 8, 10))} /><CompilerMessage text={E0277_STR} x={100} y={712} s={22} at="no" d={10} w={1640} /><Illus x={100} y={898} t="output trimmed" o={S.ease('no', 10, 24)} /></div> : S.on('str') ? <Ln x={100} y={720} t={HI} s={30} bg o={S.ease('str', 12)} /> : null}
    {S.on('wrong') ? <Lab x={1420} y={330} w={440} s={32} c={C.text} o={S.ease('wrong', 12)}>the wrong thing?<br /><span style={{color: C.dim}}>or teach String to draw</span></Lab> : null}
    {S.on('before') ? <Lab x={0} y={958} w={1920} center s={34} c="#ffd9a0" o={lights} style={{textShadow: '0 2px 8px #000'}}>the hall is still empty: nothing has run</Lab> : null}
    <Illus x={1700} y={180} />
  </>);
};
void dk; void In; void BRASS;
