// S9 six myths, S10 recap
import React from 'react';
import {thermalVision} from '@remotion/effects/thermal-vision';
import {C, FONT, MONO, SERIF, rgba, useS, TH, O, P, mix, cl01, seg, Sv, Tx, Draw, Room, Sheet, Person, Mark, HalfSeal, OCard, monoStack, paintO} from '../world';
import {Fx, Note} from '../series';
import {CompilerMessage, TerminalCard} from '../rustkit';
import * as code from '../code';
import {Plate} from './d';
import {Register, Grain, PageHead} from './a';

/** A myth, on a slip of paper, struck out when it falls. */
const Myth: React.FC<{n: string; x?: number; y?: number; w?: number; at: any; no?: any; noD?: number; children: React.ReactNode}> = ({n, x = 480, y = 122, w = 960, at, no, noD = 0, children}) => {
  const S = useS(); if (!S.on(at)) return null; const p = S.sp(at), k = no === undefined ? 0 : S.ease(no, 16, noD);
  return <Sheet x={x} y={y - (1 - p) * 40} w={w} h={104} o={Math.min(1, p * 1.4)} rot={-0.6}><div style={{position: 'absolute', left: 26, top: 26, width: 52, height: 52, borderRadius: 26, background: P.red, color: P.paperHi, fontFamily: FONT, fontSize: 34, fontWeight: 800, textAlign: 'center', lineHeight: '52px'}}>{n}</div>
    <div style={{position: 'absolute', left: 92, right: 20, top: 0, lineHeight: '104px', textAlign: 'center', fontSize: 42, fontStyle: 'italic', fontWeight: 600, whiteSpace: 'nowrap'}}>{children}</div><div style={{position: 'absolute', left: 96, top: 52, height: 7, width: (w - 130) * k, borderRadius: 4, background: P.red}} /></Sheet>;
};

// ------------------------------------------------------------------ S9.1
export const S0901: React.FC = () => {
  const S = useS();
  const off = S.ease('time', 22), run = S.ease('arrive', 46), tick = S.on('time') ? 0 : S.f * 6;
  const CX = 330, face = (x: number, y: number, rot: number) => <g transform={`translate(${x},${y}) rotate(${rot})`}><circle r={128} fill={P.brass} stroke={P.brassD} strokeWidth={6} /><circle r={108} fill={P.paperHi} />{Array.from({length: 12}, (_, i) => <line key={i} x1={0} y1={-98} x2={0} y2={i % 3 ? -86 : -76} stroke={P.inkD} strokeWidth={i % 3 ? 5 : 9} transform={`rotate(${i * 30})`} />)}<line x1={0} y1={10} x2={0} y2={-56} stroke={P.inkD} strokeWidth={11} strokeLinecap="round" transform={`rotate(${-50 + tick / 12})`} /><line x1={0} y1={12} x2={0} y2={-80} stroke={P.inkD} strokeWidth={7} strokeLinecap="round" transform={`rotate(${60 + tick})`} /><circle r={10} fill={P.red} /></g>;
  const step = Math.sin(run * 30) * 8 * (run > 0 && run < 1 ? 1 : 0);
  return <>
    <Room lamp={[30, 30]} floor={960} />
    <Sv>
      {/* the grandfather clock */}
      <path d={`M${CX - 180},300 Q${CX},150 ${CX + 180},300 Z`} fill={P.woodL} stroke={P.woodD} strokeWidth={6} /><rect x={CX - 170} y={290} width={340} height={300} fill={P.wood} stroke={P.woodD} strokeWidth={6} /><rect x={CX - 130} y={590} width={260} height={310} fill={P.wood} stroke={P.woodD} strokeWidth={6} /><rect x={CX - 180} y={890} width={360} height={80} fill={P.woodL} stroke={P.woodD} strokeWidth={6} />
      <rect x={CX - 78} y={620} width={156} height={240} rx={8} fill="#150d07" /><g transform={`rotate(${S.on('time') ? 0 : Math.sin(S.f / 8) * 12} ${CX} 620)`}><line x1={CX} y1={620} x2={CX} y2={790} stroke={P.brass} strokeWidth={6} /><circle cx={CX} cy={800} r={28} fill={P.brass} /></g>
      {/* behind the face there's no movement: only a chart of what comes before what */}
      <circle cx={CX} cy={440} r={130} fill="#16181d" stroke={P.woodD} strokeWidth={6} />
      <g opacity={S.lin('time', 10, 6)}>{[[-52, -64], [-52, 8], [52, -8], [52, 64]].map(([dx, dy], i) => <rect key={i} x={CX + dx - 40} y={440 + dy - 17} width={80} height={34} rx={7} fill="#23272f" stroke={[C.slate, O.rel, O.acq, C.slate][i]} strokeWidth={4} />)}<line x1={CX - 52} x2={CX - 52} y1={396} y2={425} stroke="#cfc9bb" strokeWidth={5} /><polygon points={`${CX - 52},431 ${CX - 61},416 ${CX - 43},416`} fill="#cfc9bb" /><line x1={CX + 52} x2={CX + 52} y1={451} y2={480} stroke="#cfc9bb" strokeWidth={5} /><polygon points={`${CX + 52},487 ${CX + 43},472 ${CX + 61},472`} fill="#cfc9bb" /><path d={`M${CX - 10},448 C${CX + 2},448 ${CX - 8},432 ${CX + 2},432`} fill="none" stroke={O.acq} strokeWidth={6} /><polygon points={`${CX + 12},432 ${CX},424 ${CX},440`} fill={O.acq} /></g>
      <Person x={mix(760, 700, S.lin('time', 14))} y={985} s={1.25} c="#47695c" hair="#8b8f97" look={-1} arm={off > 0 ? [mix(CX + 110, 590, off), mix(480, 600, off)] : undefined} o={S.lin('nope', 10)} />
      {face(mix(CX, 560, off), mix(440, 520, off), off * 14)}
    </Sv>
    <Myth n="1" at="right" no="nope" x={820} w={1030}>“A stronger ordering gets it there sooner”</Myth>
    {S.on('order') ? <div style={{position: 'absolute', left: 920, top: 280, width: 880, textAlign: 'center', fontFamily: FONT, fontSize: 64, fontWeight: 800, opacity: S.lin('order', 10)}}>order <span style={{color: C.green}}>✓</span><span style={{color: C.dim}}>&nbsp;&nbsp;·&nbsp;&nbsp;</span>time <span style={{color: C.red}}>✗</span></div> : null}
    <Sv>
      {/* two messengers reach the door in the same step */}
      {S.on('arrive') ? <g opacity={S.lin('arrive', 8)}><rect x={1690} y={520} width={170} height={460} rx={8} fill={P.woodL} stroke={P.woodD} strokeWidth={10} /><circle cx={1718} cy={760} r={12} fill={P.brass} />
        <rect x={900} y={802} width={790} height={18} rx={5} fill={P.woodL} /><rect x={900} y={818} width={790} height={6} fill={P.woodD} />
        {[[O.rlx, 'Relaxed', 800, 0], [O.sc, 'SeqCst', 980, 1]].map(([c, t, y, i]) => { const x = mix(960, 1600, run); return <g key={t as string}><Person x={x} y={(y as number) + step * ((i as number) ? -1 : 1)} s={0.66} c={c as string} hair={i ? '#23180f' : '#6d4526'} look={1} arm={[x + 62, (y as number) - 120]} /><rect x={x + 44} y={(y as number) - 152} width={54} height={38} rx={4} fill={P.paperHi} stroke={P.faint} strokeWidth={3} /><Tx x={x - 50} y={(y as number) - 74} s={34} a="end" f={MONO} w={700} c={c as string}>{t}</Tx></g>; })}</g> : null}
    </Sv>
    {S.on('slow') ? <div style={{position: 'absolute', left: 920, top: 400, width: 700, textAlign: 'center', fontFamily: FONT, fontSize: 36, fontWeight: 700, color: C.gold, opacity: S.lin('slow', 12)}}>no sooner, and maybe a slower program</div> : null}
  </>;
};

// ------------------------------------------------------------------ S9.2
export const S0902: React.FC = () => {
  const S = useS();
  const D = [{x: 640, n: 'the compiler'}, {x: 1280, n: 'the processor'}];
  // cold[i]: 0 warm, 1 cooled by a breath
  const swap = S.ease('chip', 20), all = S.ease('both', 20);
  const cold = [S.ease('off', 24) * (1 - swap), swap * (1 - all)];
  const smudge = [S.ease('compiler', 30), S.ease('still', 30)];
  const drip = (i: number) => { const x = D[i].x, k = cold[i], c = k > 0.5 ? '#7d6a78' : '#c2352b', h = 1 - k; return <g key={i}>
    <ellipse cx={x + 40 * smudge[i]} cy={614 + 16 * smudge[i]} rx={(120 + 90 * smudge[i]) * (smudge[i] > 0 ? 1 : 0)} ry={26 * smudge[i]} fill="rgba(148,42,32,0.55)" />
    {h > 0.1 ? <ellipse cx={x} cy={470} rx={128} ry={120} fill={rgba('#ff7a3d', 0.22 * h)} /> : null}
    <path d={`M${x - 96},430 C${x - 120},360 ${x - 40},340 ${x},346 C${x + 60},336 ${x + 118},372 ${x + 96},436 C${x + 100},490 ${x + 60},500 ${x + 52},540 C${x + 46},580 ${x + 14},582 ${x + 10},546 C${x + 4},506 ${x - 30},520 ${x - 44},500 C${x - 80},500 ${x - 92},470 ${x - 96},430 Z`} fill={c} stroke={k > 0.5 ? '#57485a' : '#7f1d16'} strokeWidth={5} />
    <path d={`M${x - 62},410 C${x - 60},380 ${x - 20},370 ${x + 10},374`} fill="none" stroke={k > 0.5 ? '#b7a8b8' : '#f08a7c'} strokeWidth={10} strokeLinecap="round" />
    {k > 0.3 ? [0, 1, 2].map(j => <path key={j} d={`M${x - 250 + j * 8},${400 + j * 40} q40,-18 70,0 t50,0`} fill="none" stroke="#cfe4f5" strokeWidth={6} strokeLinecap="round" opacity={0.8 * k} />) : null}
    {h > 0.5 ? [0, 1, 2].map(j => <path key={'s' + j} d={`M${x - 40 + j * 42},326 q-14,-22 0,-40 t0,-38`} fill="none" stroke="#f2b591" strokeWidth={5} strokeLinecap="round" opacity={0.6 * h} />) : null}</g>; };
  return <>
    <Room lamp={[50, 36]} />
    <Sheet x={270} y={246} w={1380} h={570}>{null}</Sheet>
    <Sv>
      {[620, 690, 760].map((y, r) => Array.from({length: r === 2 ? 14 : 20}, (_, i) => <path key={r + '-' + i} d={`M${340 + i * 62},${y} q12,${-18 - ((i * 5 + r * 3) % 4) * 5} 24,0 t24,0`} fill="none" stroke={P.inkD} strokeWidth={6} strokeLinecap="round" />))}
      {[0, 1].map(drip)}
      {D.map((d, i) => <Tx key={d.n} x={d.x} y={870} s={40} w={800} c={cold[i] > 0.5 ? C.slate : '#f0765f'}>{d.n}</Tx>)}
      {D.map((d, i) => <Tx key={'t' + d.n} x={d.x} y={918} s={32} w={600} c={P.ink}>{cold[i] > 0.5 ? (i ? 'runs in order' : 'optimization off') : S.on('off') ? (smudge[i] > 0 || (i === 1 && S.on('still')) ? (i ? (S.on('both') ? 'can reorder' : 'still reorders') : S.on('compiler') ? 'can still act on it' : 'still changes things') : '') : ''}</Tx>)}
    </Sv>
    {!S.on('chip') ? <Myth n="2" at={0}>“My build has optimization off”</Myth> : <Myth n="3" at="chip">“My chip does everything in order”</Myth>}
    {S.on('both') ? <div style={{position: 'absolute', left: 0, top: 944, width: 1920, textAlign: 'center', fontFamily: FONT, fontSize: 38, fontWeight: 700, color: C.gold, opacity: S.lin('both', 12)}}>both have to behave</div> : null}
  </>;
};

// ------------------------------------------------------------------ S9.3
export const S0903: React.FC = () => {
  const S = useS();
  const merge = S.ease('same', 26, 6), others = S.ease('slower', 30), hot = S.ease('agreeing', 30);
  const W = 900, H = 720, g = (v: number) => { const n = Math.round(255 * v); return `rgb(${n},${n},${n})`; };
  const cores = [[130, 120], [770, 120], [130, 600], [770, 600]];
  const puls = 0.04 * Math.sin(S.f / 5) * others;
  const vl = 0.36 + 0.34 * others + 0.3 * hot;
  return <>
    <Myth n="4" at="free" x={80} w={760}>“Relaxed is free”</Myth>
    <OCard code={code.ASM_PLAIN} x={mix(60, 250, merge)} y={270} s={34} w={mix(400, 460, merge)} at="same" d={-20} title="an ordinary load" tc={C.slate} border={C.slate} hl={[{line: 1, at: S.at('same', 6), c: C.green}]} style={{zIndex: 1}} />
    {merge < 0.98 ? <OCard code={code.ASM_RELAXED} x={mix(490, 250, merge)} y={270} s={34} w={mix(420, 460, merge)} at="same" d={-14} title="a relaxed load" tc={C.slate} border={O.rlx} hl={[{line: 1, at: S.at('same', 6), c: C.green}]} style={{opacity: 1 - seg(merge, 0.8, 1)}} /> : null}
    {S.on('same', 24) ? <div style={{position: 'absolute', left: 60, top: 520, width: 840, textAlign: 'center', fontFamily: FONT, fontSize: 36, fontWeight: 700, color: C.green, opacity: S.lin('same', 10, 24)}}>the same instruction, on ARM64</div> : null}
    {S.on('slower') ? <div style={{position: 'absolute', left: 80, top: 612, width: 800, fontFamily: FONT, color: C.text, opacity: S.lin('slower', 12)}}>
      <div style={{fontSize: 34, fontWeight: 700, color: C.slate, marginBottom: 14}}>one store, in nanoseconds</div>
      {[['alone', '0.53 to 0.58', 0.58, '#4d8dff'], ['with three readers', '0.64 to 0.75', 0.75, '#ff8a3c']].map(([t, v, n, c], i) => <div key={t as string} style={{position: 'relative', height: 84, marginBottom: 14, opacity: S.lin('slower', 10, 8 + i * 22)}}><div style={{position: 'absolute', left: 0, top: 36, height: 46, width: 620 * (n as number) / 0.75 * S.ease('slower', 20, 8 + i * 22), borderRadius: 8, background: c as string}} /><div style={{position: 'absolute', left: 4, top: -4, fontSize: 30, fontWeight: 600}}>{t}</div><div style={{position: 'absolute', left: 18, top: 38, fontFamily: MONO, fontSize: 32, fontWeight: 700, color: '#14171c'}}>{v}</div></div>)}</div> : null}
    <Note x={80} y={890} w={800} at="slower" d={40}>highest and lowest of five runs, measured on one ARM64 laptop: 14 to 36 percent slower</Note>
    {S.on('free') ? <><Fx x={960} y={150} w={W} h={H} effects={[thermalVision({amount: 1})]}>
      <div style={{position: 'absolute', inset: 0, background: g(0.06), borderRadius: 0}} />
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', left: 0, top: 0}}>
        <defs><radialGradient id="s0903h"><stop offset="0" stopColor={g(Math.min(1, vl + 0.1))} /><stop offset="1" stopColor={g(0.06)} stopOpacity="0" /></radialGradient></defs>
        <circle cx={450} cy={360} r={170 + 120 * others + 60 * hot} fill="url(#s0903h)" opacity={0.85} />
        {cores.map(([x, y], i) => { const on = i === 0 ? 1 : others, b = i === 0 ? 0.22 + 0.4 * others : 0.1 + 0.52 * others; return <g key={i}><line x1={x} y1={y} x2={450} y2={360} stroke={g(cl01(b + 0.12 * hot + puls))} strokeWidth={24 + 10 * others} /><rect x={x - 100} y={y - 72} width={200} height={144} rx={18} fill={g(cl01(0.13 + 0.16 * on + 0.16 * hot * on))} stroke={g(cl01(0.25 + 0.2 * on))} strokeWidth={7} /></g>; })}
        <rect x={365} y={290} width={170} height={140} rx={16} fill={g(cl01(vl + puls))} />
      </svg></Fx>
      <Sv>{cores.map(([x, y], i) => { const o = i === 0 ? 1 : mix(0.45, 1, others); return <g key={i} opacity={o}><Tx x={960 + x} y={150 + y - 4} s={30} w={800}>{`core ${i + 1}`}</Tx><Tx x={960 + x} y={150 + y + 34} s={28} w={600}>{i === 0 ? 'writes' : others > 0.3 ? 'reads' : 'idle'}</Tx></g>; })}<Tx x={1410} y={150 + 378} s={54} f={MONO} w={700} c={vl > 0.6 ? '#16181d' : '#ffffff'}>A</Tx></Sv>
      <div style={{position: 'absolute', left: 960, top: 890, width: 900, textAlign: 'center', fontFamily: FONT, fontSize: 36, fontWeight: 700, color: C.text, opacity: S.lin('agreeing', 12)}}>the cost is the sharing, not the ordering</div></> : null}
  </>;
};

// ------------------------------------------------------------------ S9.4
const Cabinet: React.FC<{x: number; y: number; lit: number}> = ({x, y, lit}) => <g><rect x={x} y={y} width={118} height={230} rx={6} fill={P.wood} stroke={lit > 0 ? O.sc : P.woodD} strokeWidth={lit > 0 ? 6 : 5} />{[0, 1, 2].map(k => <g key={k}><rect x={x + 9} y={y + 10 + k * 72} width={100} height={64} rx={4} fill={P.woodL} /><rect x={x + 36} y={y + 24 + k * 72} width={46} height={16} fill={P.paperLo} /><circle cx={x + 59} cy={y + 56 + k * 72} r={6} fill={P.brass} /></g>)}</g>;
export const S0904: React.FC = () => {
  const S = useS();
  const tell = S.ease('tells', 20), ent = S.ease('entire', 34), sm = S.ease('smaller', 20), up = S.lin('entire', 24, 16);
  const cx = Array.from({length: 13}, (_, i) => 92 + i * 138);
  const file = (x: number, y: number, t: string, c: string) => <g><rect x={x - 118} y={y - 78} width={120} height={26} rx={6} fill={c} /><rect x={x - 118} y={y - 60} width={236} height={76} rx={6} fill={c} stroke="rgba(0,0,0,0.35)" strokeWidth={3} /><Tx x={x} y={y - 10} s={38} f={MONO} w={700} c="#16181d">{t}</Tx></g>;
  return <>
    <Room lamp={[50, 24]} floor={860} />
    <Sv>
      <g transform="translate(0,262)">{cx.map((x, i) => <Cabinet key={i} x={x} y={0} lit={seg(ent, i / 14, i / 14 + 0.1)} />)}</g>
      {/* violet strings: from one file to every cabinet in the room */}
      {tell > 0 ? cx.map((x, i) => { const first = Math.abs(i - 9) < 2 ? tell : 0, p = Math.max(first * 0.999, seg(ent, i / 20, i / 20 + 0.5)); return <Draw key={i} d={`M1430,716 C1430,620 ${x + 59},620 ${x + 59},${396 + (i % 3) * 36}`} p={p} c={O.sc} w={5} o={0.9} />; }) : null}
      {/* one green string: from this file to the one that answers it */}
      {sm > 0 ? <Draw d="M560,716 C640,650 730,660 800,726" p={sm} c={O.acq} w={10} /> : null}
      <Person x={350} y={948} s={1.25} c="#4f6a86" hair="#5f3d22" look={1} bun />
      <Person x={1640} y={948} s={1.25} c="#84566a" hair="#262022" look={up > 0.2 ? 0 : -1} down={up > 0 ? -2 * up : 0.6} />
      <rect x={240} y={744} width={640} height={30} rx={6} fill={P.woodL} /><rect x={270} y={774} width={580} height={190} fill={P.wood} /><rect x={300} y={800} width={520} height={130} fill={P.woodD} />
      <rect x={1180} y={744} width={600} height={30} rx={6} fill={P.woodL} /><rect x={1210} y={774} width={540} height={190} fill={P.wood} /><rect x={1240} y={800} width={480} height={130} fill={P.woodD} />
      <g opacity={S.lin('smaller', 10)}>{file(520, 730, 'Release', O.rel)}<rect x={742} y={664} width={120} height={80} rx={6} fill={O.acq} stroke="rgba(0,0,0,0.35)" strokeWidth={3} /><Tx x={802} y={714} s={25} f={MONO} w={700} c="#16181d">Acquire</Tx></g>
      <g opacity={S.lin('tells', 10)}>{file(1430, 730, 'SeqCst', O.sc)}</g>
      <Tx x={560} y={878} s={33} w={700} c={C.text} o={S.lin('smaller', 12, 10)}>“find the matching acquire”</Tx><Tx x={1480} y={878} s={33} w={700} c={C.text} o={S.lin('entire', 12)}>“consider everything”</Tx>
    </Sv>
    <Myth n="5" at="everywhere" no="wrong" noD={10} x={460} y={118} w={1000}>“SeqCst everywhere: always correct”</Myth>
    {S.on('wrong') && !S.on('tells') ? <div style={{position: 'absolute', left: 0, top: 560, width: 1920, textAlign: 'center', fontFamily: FONT, fontSize: 46, fontWeight: 800, color: C.red, opacity: S.lin('wrong', 12, 14)}}>a wrong algorithm stays wrong</div> : null}
    {S.on('sign') ? <Sheet x={930} y={790} w={0} h={0}>{null}</Sheet> : null}
    {S.on('sign') ? <div style={{position: 'absolute', left: 0, top: 968, width: 1920, textAlign: 'center', fontFamily: FONT, fontSize: 36, fontWeight: 700, color: O.sc, opacity: S.lin('sign', 12)}}>something clever here, or someone who didn’t stop to think</div> : null}
  </>;
};

// ------------------------------------------------------------------ S9.5
export const S0905: React.FC = () => {
  const S = useS();
  const push = S.ease('acqstore', 18), shove = S.on('thing') ? Math.abs(Math.sin((S.f - S.at('thing')) / 6)) * Math.exp(-(S.f - S.at('thing')) / 50) : 0, tray = S.ease('rust', 22), two = S.lin('cant', 12);
  const X = [560, 1360], Y = 300, cy = Y + 140, ty = mix(1120, 668, tray), fall = S.ease('rust', 16, 12);
  return <>
    <Room lamp={[50, 34]} />
    <Sv>
      <Plate x={X[0]} y={Y} w={430} t="store" o={1} /><g opacity={1 - two}><Plate x={X[1]} y={Y} w={430} t="load" /></g><g opacity={two}><Plate x={X[1]} y={Y} w={430} t="store" /></g>
      <g opacity={1 - tray * 0.0}><HalfSeal x={mix(960, X[0] + 40, push) + fall * 170} y={mix(120, cy - 110 + 46 * shove, push) + fall * (ty - 92 - (cy - 110))} side="acq" s={1.06} rot={14 + shove * 10 + fall * 20} /><HalfSeal x={mix(960, X[1] - 40, push) - fall * 170} y={mix(120, cy - 110 + 46 * shove, push) + fall * (ty - 92 - (cy - 110))} side="rel" s={1.06} rot={-14 - shove * 10 - fall * 20} /></g>
      <Mark x={X[0]} y={Y + 210} ok={false} at="thing" s={1.5} /><Mark x={X[1]} y={Y + 210} ok={false} at="thing" d={6} s={1.5} />
      {two > 0 ? <g opacity={two * (1 - fall)}><line x1={790} x2={1130} y1={cy} y2={cy} stroke={C.slate} strokeWidth={6} strokeDasharray="4 14" strokeLinecap="round" /><Mark x={960} y={cy} ok={false} at="cant" d={8} s={1.2} /></g> : null}
    </Sv>
    <Myth n="6" at={0} x={410} y={118} w={1100} no="thing">“SeqCst gives me an acquire-store”</Myth>
    {S.on('rust') ? <><div style={{position: 'absolute', left: 270, top: ty - 16, width: 1380, height: 26, borderRadius: 13, background: P.brass, boxShadow: '0 10px 20px rgba(0,0,0,0.4)'}} /><CompilerMessage text={code.E_STORE} x={310} y={ty + 10} w={1300} s={28} at="rust" d={6} stagger={4} /></> : null}
  </>;
};

// ------------------------------------------------------------------ S10.1
export const S1001: React.FC = () => {
  const S = useS();
  const arrow = S.ease('acquire', 22, 8), ink = S.lin('acquire', 22, 28), end = S.lin('unless', 18), gold = S.ease('release', 18);
  const rows: [string, string, React.ReactNode][] = [['this', 'just this value', <span key="a" style={{color: O.rlx}}>Relaxed</span>], ['something', 'something else is ready', <span key="b"><span style={{color: O.rel}}>Release</span> <span style={{color: C.text}}>→</span> <span style={{color: O.acq}}>Acquire</span></span>], ['announce', 'announce, then look', <span key="c" style={{color: O.sc}}>SeqCst</span>]];
  return <>
    <Room lamp={[62, 22]} />
    {rows.map(([at, t, w], i) => S.on(at) ? <div key={at} style={{position: 'absolute', left: 60, top: 130 + i * 206, width: 580, height: 184, boxSizing: 'border-box', borderRadius: 18, background: '#1b1e25', border: `3px solid ${[O.rlx, O.rel, O.sc][i]}`, borderLeft: `16px solid ${[O.rlx, O.rel, O.sc][i]}`, padding: '24px 28px', opacity: S.lin(at, 10), transform: `translateX(${(1 - S.sp(at)) * -50}px)`, fontFamily: FONT}}>
      <div style={{fontSize: 36, fontWeight: 600, color: C.text}}>{t}</div><div style={{fontFamily: monoStack(MONO), fontSize: i === 1 ? 46 : 56, fontWeight: 700, marginTop: 14, whiteSpace: 'nowrap'}}>{w}</div></div> : null)}
    <Register x={700} y={130} w={1170} h={690}
      left={<><PageHead>two million runs</PageHead><Grain p={1} red={1 - S.lin('acquire', 30, 40)} /></>}
      right={<PageHead>what thread b saw</PageHead>} />
    <Sv>
      {[0, 1].map(i => <line key={i} x1={1330} x2={1830} y1={390 + i * 220} y2={390 + i * 220} stroke={P.faint} strokeWidth={3} />)}
      <Tx x={1340} y={372} s={80} a="start" f={SERIF} w={700} c={P.inkD} o={ink}>X = 10</Tx>
      <Tx x={1340} y={592} s={80} a="start" f={SERIF} w={700} c={P.inkD} o={1 - gold}>Y = 20</Tx><Tx x={1340} y={592} s={80} a="start" f={SERIF} w={700} c={P.goldInk} o={gold * (1 - seg(arrow, 0.8, 1))}>Y = 20</Tx><Tx x={1340} y={592} s={80} a="start" f={SERIF} w={700} c={P.green} o={seg(arrow, 0.8, 1)}>Y = 20</Tx>
      {gold > 0 ? <g opacity={gold}><rect x={1330} y={650} width={180} height={58} rx={10} fill={O.rel} /><Tx x={1420} y={690} s={33} f={MONO} w={700} c="#16181d">Release</Tx></g> : null}
      {S.on('acquire') ? <g><g opacity={S.lin('acquire', 10)}><rect x={1650} y={650} width={180} height={58} rx={10} fill="#3fae74" /><Tx x={1740} y={690} s={33} f={MONO} w={700} c="#10241a">Acquire</Tx></g><Draw d="M1518,679 L1622,679" p={arrow} c={P.inkD} w={10} cap="butt" /><polygon points="1644,679 1616,664 1616,694" fill={P.inkD} opacity={seg(arrow, 0.8, 1)} /></g> : null}
    </Sv>
    {S.on('acquire', 44) ? <TerminalCard x={60} y={766} w={580} s={44} at={S.at('acquire', 44)} cmd="" title="printed by b, as x y" lines={[{t: '10 20', c: C.green}]} /> : null}
    {end > 0 ? <div style={{position: 'absolute', left: 700, top: 868, width: 1170, textAlign: 'center', fontFamily: SERIF, fontSize: 50, fontStyle: 'italic', fontWeight: 600, lineHeight: 1.2, color: P.ink, opacity: end}}>Between threads, nothing comes before<br />anything else, unless you say so.</div> : null}
  </>;
};
void paintO; void TH;
