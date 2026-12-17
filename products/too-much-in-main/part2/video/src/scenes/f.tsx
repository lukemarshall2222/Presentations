// "Two ways out" and "Close".
import React from 'react';
import {C, FONT, H, Svg, Ring, Arrow, useS, rgba, Chip, In, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, rustGeom} from '../rustkit';
import {Lab, Fx, Question, useGapDim, useAfterGap} from '../motifs';
import {Cabinet, CaseFile, DeskTop, ESCAPE, Flame, Match, Runner, STAIR, Station, Tx, mono, lerp, smooth, PAPER, INK} from '../world';
import {REDIR_CMD, REDIR_SCREEN_OLD, REDIR_SCREEN_NEW, PROBLEM, EPRINT_1, EPRINT_2, GOOD_CMD, GOOD_SCREEN, TO_OUT} from '../code';
import {paintRust} from '../rustkit';
import {paper} from '@remotion/effects/paper';

const lines = (t: string) => t.split('\n');

// ------------------------------------------------------------------ S0601 Output and errors
export const S0601: React.FC = () => {
  const S = useS();
  const o = S.lin('out', 92, -6), e = S.lin('err', 100, -6), both = S.ease('both', 16) * (1 - S.lin('send', 14));
  const send = S.ease('send', 16), o2 = S.lin('send', 60, 10), pl = S.on('println') ? S.sp('println', 0, {damping: 11, stiffness: 180}) : 0;
  const CAB: [number, number][] = [STAIR[0], STAIR[1], STAIR[2], [1178, 900]];
  return (<>
    <Svg>
      <g opacity={S.ease('two', 16)} transform={`translate(0,${(1 - S.ease('two', 20)) * 30})`}>
        <Station streetGlow={both}>
          {/* where each way goes */}
          {S.on('out') ? <g opacity={S.ease('out', 14, 10)}><rect x={1470} y={584} width={300} height={54} rx={9} fill="#15171c" stroke={C.green} strokeWidth={4} /><Tx x={1620} y={620} s={28} c={C.green}>standard output</Tx></g> : null}
          {S.on('err') ? <g opacity={S.ease('err', 14, 10)}><rect x={60} y={420} width={280} height={54} rx={9} fill="#15171c" stroke={C.red} strokeWidth={4} /><Tx x={200} y={456} s={28} c={C.red}>standard error</Tx></g> : null}
          {send > 0 ? <g opacity={send}><Cabinet x={1268} y={900} s={0.74} label="a file" /></g> : null}
          {S.on('out', -6) && send < 1 ? <g opacity={1 - send}><Runner p={STAIR} t={o} f={S.f} label="results" c={C.green} w={150} /></g> : null}
          {S.on('err', -6) ? <Runner p={ESCAPE} t={e} f={S.f} label="errors" c={C.red} w={140} /> : null}
          {S.on('send', 10) && o2 < 1 ? <Runner p={CAB} t={o2} f={S.f} label="results" c={C.green} w={150} /> : null}
          {pl > 0 ? <g transform={`translate(912,${704}) rotate(41.8) scale(${1.5 - 0.5 * pl})`} opacity={Math.min(1, pl)}><rect x={-116} y={-30} width={232} height={60} rx={8} fill={C.blue} /><Tx x={0} y={11} s={34} c={C.bg} m>println!</Tx><circle cx={-100} cy={0} r={5} fill={C.bg} /><circle cx={100} cy={0} r={5} fill={C.bg} /></g> : null}
        </Station>
      </g>
    </Svg>
    <H at="two" color={C.blue}>Two ways out</H>
    {S.on('both') ? <Lab x={1450} y={440} w={400} s={30} c={C.text} o={both}>on the screen, they look the same</Lab> : null}
    {S.on('send') ? <Lab x={1450} y={440} w={400} s={30} c={C.text} o={S.ease('send', 14, 14)}>send one to a file, and still see the other</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0602 Where did it go?
const TOFILE: [number, number][] = [STAIR[0], STAIR[1], STAIR[2], [1166, 900]];
const slipIn = (t: number, label: string, c: string, x0: number, y0: number) => t > 0 && t < 1 ? <g transform={`translate(${lerp(x0, 1268, smooth(t))},${lerp(y0, 742, smooth(t)) - Math.sin(t * Math.PI) * 70}) rotate(${t * 12}) scale(${1 - 0.35 * t})`} opacity={1 - Math.max(0, t - 0.8) * 5}><rect x={-80} y={-24} width={160} height={48} rx={4} fill={PAPER} stroke={c} strokeWidth={5} /><Tx x={0} y={9} s={26} c={INK} m>{label}</Tx></g> : null;
export const S0602: React.FC = () => {
  const S = useS();
  const after = useAfterGap(), dim = useGapDim(0.08), ask = Math.max(0, 1 - after * 3), show = Math.max(0, after - 0.33) / 0.67;
  const run = S.lin('println', 78, -14), slip = S.lin('went', 18, 8), open = S.ease('ans', 14, 8) * (1 - smooth(S.lin('went', 12, 28)));
  const back = smooth(S.lin('screen', 30, -4)), K = lerp(1, 0.64, back);
  return (<>
    {show > 0 ? <Svg style={{opacity: show}}><g transform={`translate(${lerp(0, -14, back)},${lerp(0, 330, back)}) scale(${K})`}><Station ext={3200}>
      <Cabinet x={1268} y={900} s={0.74} open={open} inside={slip >= 1 ? <rect x={-62} y={-242} width={124} height={26} fill={PAPER} stroke={C.red} strokeWidth={3} /> : null} />
      {run > 0 && slip < 1 ? <Runner p={TOFILE} t={run} f={S.f} label={slip > 0 ? '' : 'error'} c={C.red} w={slip > 0 ? 0 : 130} /> : null}
      {slipIn(slip, 'error', C.red, 1166, 666)}
      <g transform="translate(912,704) rotate(41.8)" opacity={S.ease('println', 12)}><rect x={-116} y={-30} width={232} height={60} rx={8} fill={C.blue} /><Tx x={0} y={11} s={34} c={C.bg} m>println!</Tx></g>
    </Station></g></Svg> : null}
    <div style={{opacity: dim}}><H at="gt" color={C.blue}>Where did it go?</H></div>
    {ask > 0 ? <div style={{opacity: ask}}>
      <TerminalCard x={420} y={330} s={40} w={1080} at="gt" cmd={REDIR_CMD} rows={1} lines={[]}><div style={{position: 'absolute', left: 32 + 12 * 24 - 5, top: 72, width: 34, height: 52, borderRadius: 8, border: `4px solid ${C.gold}`, boxSizing: 'border-box', opacity: S.ease('gt', 12, 34) * (1 - 0.0)}} /></TerminalCard>
      {!S.on('q') ? <Lab x={420} y={510} w={1080} center s={32} c={C.gold} o={S.ease('gt', 12, 40)}>standard output goes to <span style={{fontFamily: mono}}>output.txt</span></Lab> : null}
      {S.on('run') && !S.on('q') ? <Lab x={420} y={572} w={1080} center s={32} c={C.red} o={S.ease('run', 12, 12)}>no arguments: the program fails</Lab> : null}
      <Question at="q" y={640} w={1080} x={420}>Where does its error message end up?</Question>
      <Ring x={1620} y={690} />
    </div> : null}
    {S.on('screen') ? <>
      <Svg><Arrow x1={836} y1={800} x2={1010} y2={600} at="screen" d={54} color={C.red} bend={50} /></Svg>
      <TerminalCard x={940} y={216} s={20} w={920} title="Terminal: the screen" at="screen" d={10} cmd="" rows={3} lines={[{t: '$ ' + REDIR_CMD, at: 'screen', d: 12, c: C.green}, ...lines(REDIR_SCREEN_OLD).map((t, i) => ({t, at: 'screen', d: 26 + i * 8}))]} />
      <Lab x={1560} y={229} s={20} o={S.ease('screen', 12, 30)}>build time: yours will differ</Lab>
      {S.on('cargo') ? <div style={{position: 'absolute', left: 950, top: 216 + 46 + 22 + 30 - 2, width: 900, height: 64, borderRadius: 8, border: `3px solid ${C.gold}`, opacity: S.ease('cargo', 10), boxSizing: 'border-box'}} /> : null}
      <div style={{position: 'absolute', left: 940, top: 440, width: 920, height: 150, background: `linear-gradient(170deg, ${PAPER}, #e2d7bb)`, borderRadius: 8, boxShadow: '0 18px 44px rgba(0,0,0,.5)', opacity: S.ease('screen', 14, 40)}}>
        <div style={{position: 'absolute', left: 30, top: 14, fontFamily: mono, fontSize: 24, fontWeight: 700, color: '#6f7f5f'}}>output.txt</div><div style={{position: 'absolute', left: 30, top: 70, fontFamily: mono, fontSize: 29, fontWeight: 600, color: '#a33b34', whiteSpace: 'pre'}}>{PROBLEM}</div></div>
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0603 eprintln!
export const S0603: React.FC = () => {
  const S = useS();
  const s = 27, cw = s * 0.6;
  const eP = [S.ease('e', 20, 14), S.ease('two', 20, 26)];
  const run = S.lin('same', 88, 14), emp = S.ease('empty', 14, 0);
  const card = (t: string, y: number, p: number, at: string, d: number, tag: string) => S.on(at, d) ? (
    <div key={y} style={{position: 'absolute', left: 60, top: y, width: 900, height: 124, opacity: S.ease(at, 12, d)}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: '#1b1e25', border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`, boxSizing: 'border-box'}} />
      <div style={{position: 'absolute', left: 32, top: 12, fontFamily: mono, fontSize: 22, color: C.dim}}>{tag}</div>
      <div style={{position: 'absolute', left: 32, top: 58, fontFamily: mono, fontSize: s, lineHeight: '42px', whiteSpace: 'pre', display: 'flex'}}>
        <span style={{display: 'inline-block', width: cw * p, height: 42}}><span style={{position: 'absolute', left: 0, transform: `translateY(${(1 - p) * -70}px)`, opacity: p, color: C.bg, background: C.gold, borderRadius: 4, fontWeight: 700}}>e</span></span>{paintRust(t.slice(1))}</div>
    </div>) : null;
  return (<>
    <Svg><g opacity={S.ease('e', 16, 4)} transform="translate(934,330) scale(0.66)"><Station ext={1700} x0={-1500}>
      <Cabinet x={1268} y={900} s={0.82} open={emp} />
      {S.on('same', 14) ? <Runner p={ESCAPE} t={run} f={S.f} label="error" c={C.red} w={130} s={0.54} /> : null}
      <g opacity={S.ease('two', 14, 8)}><rect x={90} y={400} width={270} height={64} rx={9} fill={C.red} /><Tx x={225} y={443} s={38} c={C.bg} m>eprintln!</Tx></g>
    </Station></g></Svg>
    <H at="e" color={C.red}><span style={{fontFamily: mono, fontSize: 58}}>eprintln!</span></H>
    {card(EPRINT_1, 226, eP[0], 'e', 4, 'src/main.rs, in main')}
    {card(EPRINT_2, 370, eP[1], 'two', 8, 'src/main.rs, in main')}
    {S.on('both') && !S.on('same') ? <Lab x={60} y={520} s={30} c={C.text} o={S.ease('both', 12)}>two places, both in <span style={{fontFamily: mono, color: C.blue}}>main</span></Lab> : null}
    {S.on('same') ? <TerminalCard x={60} y={530} s={20} w={920} title="Terminal: the screen" at="same" cmd={REDIR_CMD} rows={4} lines={lines(REDIR_SCREEN_NEW).map((t, i) => ({t, at: i < 2 ? 'same' : 'turn', d: i < 2 ? 50 + i * 6 : 10, c: i === 2 ? C.red : undefined}))} /> : null}
    {S.on('empty') ? <div style={{position: 'absolute', left: 60, top: 770, width: 520, height: 140, background: `linear-gradient(170deg, ${PAPER}, #e2d7bb)`, borderRadius: 8, boxShadow: '0 18px 44px rgba(0,0,0,.5)', opacity: emp}}>
      <div style={{position: 'absolute', left: 30, top: 14, fontFamily: mono, fontSize: 24, fontWeight: 700, color: '#6f7f5f'}}>output.txt</div><div style={{position: 'absolute', left: 30, top: 62, fontFamily: mono, fontSize: 40, fontWeight: 700, color: INK}}>0 bytes</div></div> : null}
  </>);
};

// ------------------------------------------------------------------ S0604 And when it works
export const S0604: React.FC = () => {
  const S = useS();
  const r1 = S.lin('run', 84, 26), r2 = S.lin('run', 84, 50), s1 = S.lin('run', 14, 110), s2 = S.lin('run', 14, 134);
  const open = S.ease('run', 14, 96) * (1 - smooth(S.lin('file', 14, 34)));
  const lift = smooth(S.lin('file', 40, 0)), fib = S.lin('file', 34, 18);
  const W = 760, HH = 520;
  const sx = lerp(740, 1060, lift), sy = lerp(690, 330, lift), sk = lerp(0.14, 1, lift);
  return (<>
    <Svg><g opacity={S.ease('run', 16, 4)} transform="translate(-14,330) scale(0.66)"><Station ext={3200}>
      <Cabinet x={1268} y={900} s={0.82} open={open} />
      {S.on('run', 26) && s1 < 1 ? <Runner p={TOFILE} t={r1} f={S.f} label={s1 > 0 ? '' : 'line 1'} c={C.green} w={s1 > 0 ? 0 : 140} s={0.54} /> : null}
      {S.on('run', 50) && s2 < 1 ? <Runner p={TOFILE} t={r2} f={S.f + 7} label={s2 > 0 ? '' : 'line 2'} c={C.green} w={s2 > 0 ? 0 : 140} s={0.54} /> : null}
      {slipIn(s1, 'line 1', C.green, 1166, 650)}{slipIn(s2, 'line 2', C.green, 1166, 650)}
    </Station></g></Svg>
    <H at="run" color={C.green}>And when it works</H>
    <TerminalCard x={60} y={222} s={20} w={920} title="Terminal: the screen" at="run" cmd={GOOD_CMD} rows={3} lines={lines(GOOD_SCREEN).map((t, i) => ({t, at: 'run', d: 90 + i * 6}))} />
    {S.on('nothing') ? <Lab x={60} y={418} s={28} c={C.text} o={S.ease('nothing', 12)}>only Cargo's own lines: nothing from our program</Lab> : null}
    {lift > 0.02 ? <div style={{position: 'absolute', left: sx, top: sy, width: W, height: HH, transform: `scale(${sk}) rotate(${lerp(-8, 1.2, lift)}deg)`, transformOrigin: '0 0'}}>
      <div style={{position: 'absolute', left: 14, top: 18, width: W, height: HH, background: 'rgba(0,0,0,.4)', borderRadius: 4}} />
      <Fx w={W} h={HH} effects={[paper({amount: 0.75 * fib, colorFront: '#b8a988', colorBack: '#fffaf0', contrast: 0.35, roughness: 0.3, fiber: 0.55, fiberSize: 0.2, crumples: 0.22, folds: 0.5, foldCount: 3, drops: 0.1, seed: 11, scale: 0.7})]}>
        <div style={{position: 'absolute', inset: 0, background: '#f1e9d5'}} />
        <div style={{position: 'absolute', left: 50, top: 40, fontFamily: mono, fontSize: 30, fontWeight: 700, color: '#5f6f50'}}>output.txt</div><div style={{position: 'absolute', left: 50, right: 50, top: 92, height: 3, background: '#9c8f70'}} />
        {lines(TO_OUT).map((t, i) => <div key={i} style={{position: 'absolute', left: 50, top: 176 + i * 92, fontFamily: mono, fontSize: 40, fontWeight: 700, color: INK, whiteSpace: 'pre'}}>{t}</div>)}
      </Fx>
    </div> : null}
    {S.on('results') ? <In at="results" x={1060} y={236} from="up"><Chip color={C.green} size={30}>results: the file</Chip></In> : null}
    {S.on('errors') ? <In at="errors" x={1440} y={236} from="up"><Chip color={C.red} size={30}>errors: the screen</Chip></In> : null}
  </>);
};

// ------------------------------------------------------------------ S0701 Case closed
export const S0701: React.FC = () => {
  const S = useS();
  const t2 = smooth(S.lin('p2', 26, 6)), t1 = smooth(S.lin('p4', 26, 0)), shut = smooth(S.lin('end', 26, -34));
  const turn = 2 - t2 - t1 - shut, end = smooth(S.lin('end', 20, -20));
  const ptsO = 1 - S.lin('end', 12, -26);
  const blow = S.at('end', 92), lit = S.ease('end', 8, -8), gone = interpolate(S.f, [blow, blow + 6], [1, 0], CL), ember = interpolate(S.f, [blow + 6, blow + 70], [1, 0.25], CL);
  const fl = lit * gone, glow = lit * lerp(0.28 * ember, 1, gone) * (1 + 0.03 * Math.sin(S.f / 3.7));
  const PTS: [string, string, string][] = [['p1', 'write the test first; see it fail', C.red], ['p2', 'write just enough to make it pass', C.green], ['p3', 'say where a borrowed result comes from', C.orange], ['p4', 'let the environment set what should last', '#ff9ad6'], ['p5', 'results and errors: two different doors', C.blue]];
  const MX = 1420, MY = 770, lean = gone < 1 && gone > 0 ? 1 : 0;
  const fx = lerp(600, 260, end), fs = lerp(0.92, 0.82, end), fy = lerp(250, 290, end);
  return (<>
    <DeskTop light={lerp(1, 0.2 + 0.2 * glow, end)} lx={lerp(800, MX, end)} ly={560} />
    {end > 0 ? <div style={{position: 'absolute', left: -60, top: -60, width: 2040, height: 1200, opacity: end, background: `radial-gradient(circle at ${MX + 60}px ${MY}px, rgba(255,130,60,${0.5 * glow}), rgba(230,60,40,${0.2 * glow}) 28%, rgba(120,20,20,${0.09 * glow}) 52%, transparent 74%)`}} /> : null}
    <CaseFile x={fx} y={fy} s={fs} turn={turn} rot={lerp(0, -3, end)} search={<>
      {['takes one line at a time', 'keeps the lines that contain the query', 'returns them'].map((t, i) => <div key={i} style={{display: 'flex', gap: 16, marginBottom: 14}}><span style={{fontFamily: mono, color: '#9a4a3a', fontWeight: 700}}>{i + 1}</span><span>{t}</span></div>)}
      <div style={{position: 'absolute', left: 130, top: 250, width: 260, height: 92, border: '7px solid rgba(47,122,77,.75)', borderRadius: 12, color: 'rgba(47,122,77,.85)', fontSize: 46, fontWeight: 800, textAlign: 'center', lineHeight: '80px', transform: 'rotate(-9deg)', boxSizing: 'border-box'}}>2 passed</div></>} />
    {ptsO > 0 ? <div style={{opacity: ptsO}}>{PTS.map(([k, t, c], i) => S.on(k) ? <In key={k} at={k} x={1170} y={290 + i * 112} from="right" w={700}><div style={{display: 'flex', alignItems: 'center', gap: 22}}><span style={{width: 14, height: 66, borderRadius: 7, background: c, flex: 'none'}} /><span style={{fontFamily: FONT, fontSize: 33, fontWeight: 700, color: C.text, lineHeight: 1.2}}>{t}</span></div></In> : null)}</div> : null}
    {S.on('end', -8) ? <>
      <div style={{position: 'absolute', left: 800, top: 290, width: 1060, textAlign: 'center', fontFamily: FONT, fontSize: 82, fontWeight: 800, lineHeight: 1.16, opacity: S.ease('end', 16, -4), color: 'transparent', backgroundImage: `linear-gradient(180deg, ${gone > 0.5 ? '#e5654a' : '#c9523d'} 10%, #ffc98a 95%)`, backgroundClip: 'text', WebkitBackgroundClip: 'text'}}>See it fail first,<br />then make it pass.</div>
      <Svg><Match x={MX} y={MY} s={1.02} burn={0.45 + 0.4 * (1 - gone)} /><Flame x={MX + lean * 8} y={MY + 8} s={0.85} f={S.f} p={fl} red={0.5} />
        {gone < 1 ? <g fill="none" stroke="#b9b3ab" strokeLinecap="round">{[0, 1].map(k => { const q = Math.min(1, (S.f - blow) / 46); return <path key={k} d={`M${MX},${MY - 14} C${MX - 34 + k * 60},${MY - 70 * q} ${MX + 40 - k * 70},${MY - 130 * q} ${MX - 10 + k * 26},${MY - 190 * q}`} strokeWidth={10 - k * 4} opacity={0.4 * interpolate(S.f, [blow, blow + 10, blow + 90], [0, 1, 0.1], CL)} />; })}<circle cx={MX} cy={MY - 2} r={8} fill="#ff7a3c" stroke="none" opacity={ember} /></g> : null}</Svg>
    </> : null}
  </>);
};
void RustCard; void rustGeom;
