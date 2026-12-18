// S0 cold open, S1 who moved my code?
import React from 'react';
import {rnd} from '../kit';
import {C, FONT, MONO, SERIF, rgba, useS, TH, O, P, mix, cl01, seg, Sv, Tx, Draw, Room, Sheet, Person, Quill, OCard, monoStack} from '../world';
import {Note, Illus} from '../series';
import {TerminalCard} from '../rustkit';
import * as code from '../code';

/** The parish register, open: left page is the grain of runs, right page the two entries. Reused in S1001. */
export const Register: React.FC<{x: number; y: number; w: number; h: number; left?: React.ReactNode; right?: React.ReactNode}> = ({x, y, w, h, left, right}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
    <div style={{position: 'absolute', left: -22, top: -14, right: -22, bottom: -26, borderRadius: 14, background: 'linear-gradient(180deg,#5b2a22,#3a1813)', boxShadow: '0 30px 60px rgba(0,0,0,0.6)'}} />
    {[8, 4, 0].map(k => <div key={k} style={{position: 'absolute', left: -k, top: k * 0.6, right: -k, bottom: -k, background: k ? P.paperLo : P.paper, borderRadius: 6}} />)}
    <div style={{position: 'absolute', left: 0, top: 0, width: w / 2, height: h, background: `linear-gradient(90deg, ${P.paperHi}, ${P.paper} 70%, #a58b58 100%)`, borderRadius: '6px 0 0 6px', overflow: 'hidden'}}>{left}</div>
    <div style={{position: 'absolute', left: w / 2, top: 0, width: w / 2, height: h, background: `linear-gradient(270deg, ${P.paperHi}, ${P.paper} 70%, #a58b58 100%)`, borderRadius: '0 6px 6px 0', overflow: 'hidden'}}>{right}</div>
  </div>
);
const GW = 544, GH = 540;
/** 2,000,000 runs as 20,000 grains (one per 100 runs), 25 of them red. */
export const Grain: React.FC<{p: number; red: number}> = ({p, red}) => (
  <div style={{position: 'absolute', left: 24, top: 92, width: GW, height: GH}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: GW, height: GH * p, backgroundImage: 'radial-gradient(circle, rgba(74,56,32,0.78) 0 1.15px, transparent 1.5px)', backgroundSize: `${GW / 160}px ${GH / 125}px`}} />
    <svg width={GW} height={GH} style={{position: 'absolute', left: 0, top: 0}}>{Array.from({length: 25}, (_, i) => { const gx = rnd('gx' + i) * (GW - 20) + 10, gy = (i + 0.2 + 0.6 * rnd('gy' + i)) / 25 * GH; return gy < GH * p ? <circle key={i} cx={gx} cy={gy} r={6} fill="#d0281c" opacity={red} /> : null; })}</svg>
  </div>
);
const PageHead: React.FC<{children: React.ReactNode}> = ({children}) => <div style={{position: 'absolute', left: 0, right: 0, top: 26, textAlign: 'center', fontFamily: SERIF, fontSize: 36, fontWeight: 600, fontStyle: 'italic', color: P.inkD}}>{children}</div>;
export {PageHead};

export const S0001: React.FC = () => {
  const S = useS();
  const g = S.lin('ran', 70), no = S.ease('no', 26);
  const hx = 1770, hy = mix(745, 418, no) + (S.on('no') ? 0 : 0), hand = S.ease('saw', 14, 8);
  const ghost = S.lin('already', 14) * (1 - S.lin('no', 10));
  return <>
    <Room lamp={[62, 22]} />
    <OCard code={code.XY_A} x={70} y={130} w={560} s={30} title="thread a" border={TH.A} hl={[{line: 1, at: 'ten', out: 'reads'}, {line: 2, at: 'twenty', out: 'reads'}]} />
    <OCard code={code.XY_B} x={70} y={420} w={560} s={30} title="thread b" border={TH.B} at="reads" hl={[{line: 1, at: 'reads'}, {line: 2, at: 'reads', }]} />
    <Register x={700} y={150} w={1170} h={740}
      left={<><PageHead><span style={{opacity: S.lin('ran', 12)}}>two million runs</span></PageHead><Grain p={g} red={1} />
        <div style={{position: 'absolute', left: 24, top: 652, width: 540, textAlign: 'center', fontFamily: FONT, fontSize: 28, fontWeight: 700, color: P.inkD, opacity: S.lin('saw', 14)}}>one grain = 100 runs · <span style={{color: '#b5231a'}}>2,459 of them red</span></div></>}
      right={<><PageHead>what thread b saw</PageHead></>} />
    <Sv>
      {[0, 1].map(i => <line key={i} x1={1330} x2={1830} y1={430 + i * 220} y2={430 + i * 220} stroke={P.faint} strokeWidth={3} />)}
      {[0, 1].map(i => <Tx key={'c' + i} x={1330} y={470 + i * 220} s={28} a="start" f={SERIF} i w={500} c={P.faint}>{i ? 'the child, written second' : 'the parent, written first'}</Tx>)}
      <Tx x={1340} y={412} s={76} a="start" f={SERIF} w={600} c={P.inkD} o={ghost * 0.5}>X = 10</Tx>
      <g opacity={S.lin('saw', 14)}><Tx x={1340} y={632} s={80} a="start" f={SERIF} w={700} c={P.inkD}>Y = 20</Tx></g>
      {/* the clerk's hand: goes up the page to the empty line, and stops */}
      {hand > 0 ? <g transform={`translate(${hx + (1 - hand) * 260 - 70},${hy})`} opacity={Math.min(1, hand * 2)}>
        <path d="M330,120 L120,26 L104,80 L300,200 Z" fill="#2f4a6b" /><path d="M128,18 L98,86 L112,92 L142,26 Z" fill="#f2ecdc" />
        <path d="M0,0 C22,-12 52,-4 70,4 C92,2 116,14 124,28 L106,80 C88,82 64,74 54,60 C46,52 44,40 52,32 C34,26 12,18 2,12 C-4,8 -4,2 0,0 Z" fill={P.skin} stroke="#a8764f" strokeWidth={3} />
        <path d="M54,46 C64,50 74,50 82,46 M58,60 C68,64 78,62 86,58" stroke="#a8764f" strokeWidth={3} fill="none" strokeLinecap="round" /></g> : null}
    </Sv>
    <TerminalCard x={70} y={756} w={560} s={38} at="no" d={8} cmd="" title="printed by b, as x y" lines={[{t: '0 20', c: C.gold}]} />
    <Note x={74} y={916} w={580} at="no" d={20}>measured on one ARM64 laptop: 2,459 of 2,000,000; twenty more runs gave 1,689 to 3,419</Note>
    {S.on('mistake') ? <div style={{position: 'absolute', left: 700, top: 926, width: 1170, textAlign: 'center', fontFamily: SERIF, fontSize: 54, fontStyle: 'italic', fontWeight: 600, color: P.ink, opacity: S.lin('mistake', 10)}}>
      “It was written <span style={{position: 'relative', color: C.red}}>first<span style={{position: 'absolute', left: -14, right: -14 + 150 * (1 - S.ease('mistake', 18, 14)), top: 62, height: 6, borderRadius: 3, background: C.red}} /></span>.”</div> : null}
  </>;
};

export const S0002: React.FC = () => {
  const S = useS();
  const sw = S.ease('what', 20, 14), A = S.sp(0, 10), B = S.sp('careful', 4), ar = S.ease('what', 13);
  const L = 590, Rr = 1330, arc = Math.sin(Math.PI * sw) * 150;
  const bx = mix(L, Rr, sw), hx = mix(Rr, L, sw), y = 520;
  const cx = (hx + bx) / 2;
  return <>
    <Room lamp={[50, 40]} />
    <Sv>
      <Tx x={bx} y={y + arc * 0.9} s={188} f={SERIF} w={700} c="#8fb8ee" o={Math.min(1, A * 1.5)}>Before</Tx>
      <Tx x={hx} y={y - arc * 0.9} s={188} f={SERIF} w={700} c="#e8a072" o={Math.min(1, B * 1.5)}>Happens</Tx>
      {ar > 0 ? (() => { const d = hx < bx ? 1 : -1, x1 = hx, x2 = bx; const yy = y - 190; const r = Math.max(-1, Math.min(1, (bx - hx) / 740));
        return <g><Draw d={`M${x1},${yy + 14} C${mix(x1, x2, 0.22)},${yy - 110 * Math.abs(r) - 10} ${mix(x1, x2, 0.78)},${yy - 110 * Math.abs(r) - 10} ${x2},${yy + 2}`} p={ar} c={P.ink} w={9} />
          <polygon points="0,0 -32,-17 -32,17" fill={P.ink} transform={`translate(${x2 + d * 3},${yy + 14}) rotate(${d > 0 ? 62 : 118})`} opacity={seg(ar, 0.8, 1)} /></g>; })() : null}
      <line x1={cx - 360 * S.ease('before', 14, 0)} x2={cx + 360 * S.ease('before', 14, 0)} y1={y + 90} y2={y + 90} stroke={P.brass} strokeWidth={5} />
      <Tx x={960} y={y + 175} s={58} c={P.ink} w={600} o={S.lin('before', 10, 2)}>memory ordering in Rust</Tx>
    </Sv>
  </>;
};

export const S0101: React.FC = () => {
  const S = useS();
  const mv = S.ease('moves', 22), mg = S.lin('merges', 34, 4), b2 = S.lin('merges', 18, 44), sl = S.ease('real', 24);
  const rx = mix(110, 60, sl), ry = mix(170, 225, sl), fx = mix(640, 300, sl);
  const eye = S.on('sees') && !S.on('moves') ? 0.5 + 0.5 * Math.sin((S.f - S.at('sees')) / 7) : 0;
  const ln = (t: string, n: number) => t.slice(0, Math.round(t.length * n));
  const [m0, m1] = code.MERGED.split('\n');
  const qx = fx + 70 + (mg < 1 ? mg * 8 * 30 : b2 * 8 * 30), qy = b2 > 0 ? 382 : 302;
  const lines = code.MERGE.split('\n');
  return <>
    <Room floor={860} lamp={[40, 20]} />
    <Sheet x={rx} y={ry} w={470} h={420} rot={-2.5} ruled={80}>
      <div style={{position: 'absolute', left: 34, top: 22, fontSize: 32, fontStyle: 'italic', fontWeight: 600}}>the rough page: what I wrote</div>
      {lines.map((t, i) => { const off = i === 2 ? -80 * mv : i === 1 ? 80 * mv : 0, mk = 1, side = Math.sin(Math.PI * mv);
        return <div key={i} style={{position: 'absolute', left: 60, top: 104 + i * 80 + off, fontFamily: monoStack(MONO), fontSize: 48, fontWeight: 700, whiteSpace: 'pre', opacity: mk * S.lin('one', 10, i * 22), color: i === 1 ? '#2c4f86' : '#8f3d1b', transform: `translateX(${i === 2 ? 60 * side : i === 1 ? -50 * side : 0}px)`}}>{t}</div>; })}
    </Sheet>
    <Sv>
      {/* the eye going back and forth between lines one and three */}
      {S.on('sees') ? <g opacity={S.lin('sees', 10) * (1 - S.lin('moves', 10))}>
        <path d="M470,312 C566,332 566,446 470,470" fill="none" stroke="#8f3d1b" strokeWidth={7} strokeLinecap="round" /><circle cx={mix(490, 490, eye) + Math.sin(Math.PI * eye) * 46} cy={mix(318, 466, eye)} r={13} fill={C.red} /></g> : null}
    </Sv>
    <Sheet x={fx} y={170} w={510} h={420} rot={1} ruled={80}>
      <div style={{position: 'absolute', left: 34, top: 22, fontSize: 32, fontStyle: 'italic', fontWeight: 600}}>the compiler’s fair copy</div>
      <div style={{position: 'absolute', left: 60, top: 104, fontFamily: monoStack(MONO), fontSize: 48, fontWeight: 700, whiteSpace: 'pre', color: '#8f3d1b'}}>{ln(m0, mg)}</div>
      <div style={{position: 'absolute', left: 60, top: 184, fontFamily: monoStack(MONO), fontSize: 48, fontWeight: 700, whiteSpace: 'pre', color: '#2c4f86'}}>{ln(m1, b2)}</div>
    </Sheet>
    <Sv>
      <Person x={fx + 250} y={1060} s={1.45} c="#4c5f52" hair="#6b4a2c" down={1} look={S.on('sees') && !S.on('merges') ? -1 : 0} arm={[qx + 34, qy - 34 + 60]} />
      <rect x={-60} y={880} width={2040} height={240} fill={P.woodD} /><rect x={-60} y={866} width={2040} height={30} fill={P.woodL} /><rect x={-60} y={892} width={2040} height={8} fill="#2a1a0f" />
      <path d="M1010,868 l14,-64 l52,0 l14,64 Z" fill="#22344f" /><rect x={1018} y={796} width={64} height={14} rx={6} fill="#33507a" />
      <Quill x={qx} y={qy} s={0.9} />
    </Sv>
    <OCard code={code.ASM_F} x={880} y={150} w={590} s={38} at="real" d={10} title="real ARM64 code" tc={C.dim} border={C.slate} hl={[{line: 3, at: 'single', c: '#6aa9ff'}, {line: 5, at: 'single', c: '#e08a5b'}]} />
    {S.on('single') ? <div style={{position: 'absolute', left: 1510, top: 356, width: 380, opacity: S.lin('single', 12), fontFamily: FONT, fontSize: 34, fontWeight: 700, lineHeight: '57px'}}>
      <div style={{color: '#8fbaff'}}>b: one add of 1</div><div style={{height: 57}} /><div style={{color: '#f0a57c'}}>a: one add of 2</div></div> : null}
    <Note x={882} y={716} at="real" d={22}>compiled with optimization on</Note>
  </>;
};

export const S0102: React.FC = () => {
  const S = useS();
  const up = cl01((S.f - S.at('a')) / Math.max(30, S.at('result') - 6 - S.at('a')));
  const dr = S.ease('b', 16), take = S.ease('stand', 18, 4), don = S.on('stand', 34), ga = S.ease('result', 18), gb = S.ease('result', 16, 14);
  const boxY = mix(985, 752, up);
  const Folder: React.FC<{x: number; y: number; t: string; c: string; done?: boolean}> = ({x, y, t, c, done}) => <g transform={`translate(${x},${y})`}><path d="M-62,-92 L-14,-92 L-2,-78 L62,-78 L62,0 L-62,0 Z" fill={c} stroke="rgba(0,0,0,0.35)" strokeWidth={3} /><rect x={-52} y={-68} width={104} height={62} fill="#f1e6c8" /><Tx x={0} y={-22} s={50} f={monoStack(MONO)} w={700} c={P.inkD}>{t}</Tx>{done ? <g><circle cx={56} cy={-86} r={22} fill={C.green} /><path d="M46,-86 L54,-77 L67,-95" fill="none" stroke="#10301f" strokeWidth={6} /></g> : null}</g>;
  const bx = take < 1 ? mix(1010, 1120, take) : mix(1120, 1452, ga), by = take < 1 ? mix(716, 602, take) - Math.sin(Math.PI * take) * 70 : mix(602, 612, ga) - Math.sin(Math.PI * ga) * 60;
  const ax = mix(290, 1580, gb), ay = up < 1 ? boxY : mix(752, 612, gb) - Math.sin(Math.PI * gb) * 130;
  return <>
    <Room lamp={[45, 25]} />
    <Sv>
      {/* basement */}
      <rect x={-60} y={790} width={2040} height={400} fill="#1a1511" />{Array.from({length: 4}, (_, r) => Array.from({length: 17}, (_, k) => <rect key={r + '-' + k} x={-60 + k * 124 + (r % 2) * 62} y={800 + r * 62} width={118} height={56} fill="#2b241d" />))}
      <rect x={-60} y={756} width={2040} height={38} fill={P.wood} /><rect x={-60} y={756} width={2040} height={9} fill={P.woodL} />
      {/* lift shaft */}
      <rect x={170} y={170} width={240} height={860} fill="#120e0b" /><rect x={170} y={170} width={14} height={860} fill={P.woodD} /><rect x={396} y={170} width={14} height={860} fill={P.woodD} /><rect x={158} y={158} width={264} height={20} fill={P.woodL} />
      <circle cx={290} cy={214} r={30} fill="none" stroke={P.brass} strokeWidth={9} /><line x1={262} y1={214} x2={262} y2={boxY - 180} stroke="#b9a57c" strokeWidth={5} /><line x1={318} y1={214} x2={318} y2={Math.min(1010, 420 + (985 - boxY))} stroke="#b9a57c" strokeWidth={5} /><rect x={296} y={Math.min(960, 420 + (985 - boxY))} width={44} height={70} rx={6} fill="#6a6f78" />
      <g transform={`translate(290,${boxY})`}><path d="M-92,-180 L92,-180 L92,6 L-92,6 Z" fill="none" stroke={P.brass} strokeWidth={8} /><line x1={-92} y1={6} x2={92} y2={6} stroke={P.brass} strokeWidth={14} /></g>
      <Tx x={450} y={905} s={32} a="start" c={P.ink} w={700}>main memory</Tx><Tx x={450} y={945} s={27} a="start" c={C.dim} w={500}>a long way down</Tx>
      <Tx x={290} y={142} s={28} c={P.ink} w={700} o={S.lin('a', 12)}>the slow lift</Tx>
      {/* the desk and its drawer */}
      <rect x={870} y={604} width={360} height={24} rx={4} fill={P.woodL} /><rect x={890} y={628} width={320} height={130} fill={P.wood} /><rect x={910} y={646 + 0} width={280} height={84} rx={4} fill="#1a110a" />
      {dr > 0 && take < 1 ? <Folder x={bx} y={by + (1 - dr) * 18} t="b" c="#6f93c9" /> : null}
      <g transform={`translate(0,${dr * 30})`}><rect x={904} y={642} width={292} height={92} rx={6} fill={dr > 0.02 ? P.woodL : P.woodL} stroke={P.woodD} strokeWidth={4} opacity={1} /><circle cx={1050} cy={688} r={11} fill={P.brass} /><Tx x={940} y={698} s={25} a="start" c={P.ink} w={700}>cache</Tx></g>
      {/* counter and reader */}
      <rect x={1370} y={614} width={300} height={24} rx={4} fill={P.woodL} /><rect x={1390} y={638} width={260} height={120} fill={P.wood} /><rect x={1410} y={656} width={220} height={84} fill={P.woodD} />
      <Person x={1775} y={758} s={1.08} c="#7a4f66" hair="#22180f" look={1} />
      <Person x={mix(770, 1290, S.ease('result', 20, 4))} y={758} s={1.08} c="#47695c" hair="#8b8f97" look={S.on('a') && !S.on('stand') ? -1 : 1} arm={S.on('result') ? [bx - 50, 590] : S.on('b') ? (take > 0 ? [bx - 50, Math.min(600, by - 40)] : [930, 690]) : undefined} />
      {take >= 1 ? <Folder x={bx} y={by} t="b" c="#6f93c9" done={don} /> : null}
      <g transform={`translate(${ax},${ay})`}><rect x={-58} y={-84} width={116} height={84} rx={6} fill="#b9835a" stroke="#5d3b22" strokeWidth={4} /><rect x={-64} y={-100} width={128} height={26} rx={5} fill="#d09a6d" stroke="#5d3b22" strokeWidth={4} /><Tx x={0} y={-22} s={50} f={monoStack(MONO)} w={700} c="#2d1a0c">a</Tx></g>
      <Tx x={1730} y={392} s={27} c={P.ink} w={600} o={S.lin('result', 12, 20)}>“just what I asked for”</Tx>
      <Tx x={1050} y={462} s={30} c="#a9c4ee" w={700} o={S.lin('stand', 10, 30) * (1 - S.lin('result', 8))}>b is done; a is still on its way</Tx>
    </Sv>
    {S.on('rule') ? <div style={{position: 'absolute', left: 760, top: 842, width: 1060, padding: '26px 0', textAlign: 'center', opacity: S.lin('rule', 12), borderRadius: 14, background: '#33291f', border: `3px solid ${P.brass}`, fontFamily: FONT, fontSize: 38, fontWeight: 700, color: P.ink}}>The rule: one thread must not be able to tell.</div> : null}
  </>;
};

export const S0103: React.FC = () => {
  const S = useS();
  const un = S.ease('writing', 34), f1 = S.ease('instead', 12), f2 = S.ease('instead', 12, 12), f3 = S.ease('instead', 12, 24), f4 = S.ease('instead', 10, 36);
  const H = 600 * un * (1 - 0.5 * f1) * (1 - 0.5 * f2) * (1 - 0.5 * f3) * (1 - f4);
  const X = 470, W = 980, s = 40, cw = s * 0.6, done = S.on('instead', 44);
  const wd = mix(1, 0.34, f3 * 0.6 + f4 * 0.4);
  const tabs: [string, string][] = [['Relaxed', O.rlx], ['Release', O.rel], ['Acquire', O.acq], ['AcqRel', O.rel], ['SeqCst', O.sc]];
  const look = S.sp('another'), look2 = S.sp('looking');
  const letter = ['Dear compiler and processor,', 'Do move this line around, if you can', 'finish something else first. But please,', 'nothing I wrote above it may drift below it,', 'because another thread will read this, and', 'then go and look at the rest.', 'Yours, a programmer'];
  return <>
    <Room lamp={[50, 18]} floor={930} />
    <Sv>
      {S.on('another') ? <Person x={mix(120, 250, look)} y={960} s={1.5} c={TH.B} hair="#2b1d12" look={1} o={look} /> : null}
      {S.on('looking') ? <Person x={mix(1800, 1680, look2)} y={960} s={1.5} c={TH.A} hair="#573820" look={-1} bun o={look2} /> : null}
      {S.on('looking') ? <g opacity={S.lin('looking', 12) * 0.16}><polygon points={`275,575 ${X},150 ${X},${240}`} fill="#8fb8ee" /><polygon points={`1655,575 ${X + W},150 ${X + W},240`} fill="#e8a072" /></g> : null}
    </Sv>
    <div style={{position: 'absolute', left: X, top: 140, width: W, height: 142 + H, borderRadius: 18, background: '#1b1e25', border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`, boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}}>
      <div style={{position: 'absolute', left: 40, top: 26, fontFamily: monoStack(MONO), fontSize: s, whiteSpace: 'pre', color: C.text}}>a.<span style={{color: C.blue}}>fetch_add</span>(<span style={{color: C.gold}}>1</span>,
        {done ? <span style={{color: O.rlx, fontWeight: 700, opacity: S.lin('instead', 8, 44)}}> Relaxed</span> : null}{un < 0.02 ? ' …);' : done ? ');' : ''}</div>
      {un >= 0.02 && !done ? <div style={{position: 'absolute', left: 40, top: 26 + 52 + H, fontFamily: monoStack(MONO), fontSize: s, color: C.text}}>);</div> : null}
    </div>
    {H > 3 ? <div style={{position: 'absolute', left: X + 60, top: 222, width: (W - 120) * wd, height: H, overflow: 'hidden', background: `linear-gradient(180deg, ${P.paperHi}, ${P.paper})`, boxShadow: '0 12px 26px rgba(0,0,0,0.45)', borderRadius: 4}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: W - 120, height: 600, color: P.inkD, fontFamily: SERIF}}>
        {letter.map((t, i) => <div key={i} style={{position: 'absolute', left: i === 6 ? 470 : 46, top: 30 + i * 76, fontSize: 42, fontStyle: 'italic', fontWeight: 500, whiteSpace: 'nowrap'}}>{t}</div>)}
      </div>
      {[0.5].map(k => f1 > 0 ? <div key={k} style={{position: 'absolute', left: 0, right: 0, top: H * k - 2, height: 4, background: 'rgba(90,64,30,0.35)'}} /> : null)}
    </div> : null}
    {un > 0.3 && !S.on('instead') ? <div style={{position: 'absolute', left: X + W - 330, top: 160, fontFamily: FONT, fontSize: 25, fontWeight: 700, letterSpacing: 2, color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 12px', opacity: un}}>NOT REAL RUST</div> : null}
    {S.on('list') ? tabs.map(([t, c], i) => { const p = S.sp('list', i * 5), g = i === 0 ? 0 : i < 4 ? 1 : 2, x = 470 + i * 188 + g * 20; return S.on('list', i * 5) ?
      <div key={t} style={{position: 'absolute', left: x, top: 464 + (1 - p) * -50, width: 178, height: 160, opacity: p, borderRadius: '0 0 18px 18px', background: c, color: '#16181d', fontFamily: monoStack(MONO), fontSize: 34, fontWeight: 700, textAlign: 'center', lineHeight: '160px', boxShadow: '0 14px 30px rgba(0,0,0,0.4)'}}>{t}</div> : null; }) : null}
    {S.on('list') ? <div style={{position: 'absolute', left: 470, top: 440, width: 980, height: 26, borderRadius: 8, background: P.brass, opacity: S.lin('list', 10)}} /> : null}
    {S.on('list') ? <div style={{position: 'absolute', left: 470, top: 676, width: 980, textAlign: 'center', fontFamily: FONT, fontSize: 36, fontWeight: 600, color: P.ink, opacity: S.lin('list', 12, 24)}}>each word says what may move, and what may not</div> : null}
  </>;
};

const wave = (x: number, y0: number, y1: number, rev = false) => { const n = 9, pts: string[] = []; const h = (y1 - y0) / n; for (let i = 0; i < n; i++) { const a = rev ? y1 - i * h : y0 + i * h, b = rev ? a - h : a + h, idx = rev ? n - 1 - i : i, s = idx % 2 ? -1 : 1; pts.push(`C${x + s * 34},${a + (b - a) * 0.33} ${x + s * 34},${a + (b - a) * 0.67} ${x},${b}`); } return pts.join(' '); };
export const S0104: React.FC = () => {
  const S = useS();
  const cut = S.ease('agreement', 18), part = S.ease('agreement', 18, 16);
  // each new processor brings the halves together once: the edge still fits
  const meet = (k: string, d = 0) => { const t = (S.f - S.at(k, d)) / 34; return t < 0 || t > 1 ? 0 : Math.sin(Math.PI * t); };
  const gap = 110 * part * (1 - Math.max(meet('every', 10), meet('every', 50), meet('yet', 12)));
  const X0 = 330, X1 = 1430, Y0 = 160, Y1 = 600, M = 880;
  const chip = (k: number, at: string, d: number, outAt: string | null, outD: number, c: string, n: string, ghost = false) => {
    if (!S.on(at, d)) return null; const p = S.ease(at, 16, d), o = outAt === null ? 1 : 1 - S.lin(outAt, 10, outD);
    const x = mix(2060, 1690, p), y = 380; return <g key={k} opacity={o} transform={`translate(${x},${y})`}>
      {Array.from({length: 5}, (_, i) => [-1, 1].map(s => <React.Fragment key={i + '' + s}><line x1={-72 + i * 36} y1={s * 96} x2={-72 + i * 36} y2={s * 126} stroke={ghost ? C.dim : c} strokeWidth={8} strokeDasharray={ghost ? '7 7' : undefined} /><line y1={-72 + i * 36} x1={s * 96} y2={-72 + i * 36} x2={s * 126} stroke={ghost ? C.dim : c} strokeWidth={8} strokeDasharray={ghost ? '7 7' : undefined} /></React.Fragment>))}
      <rect x={-98} y={-98} width={196} height={196} rx={14} fill={ghost ? 'rgba(255,255,255,0.03)' : '#20252f'} stroke={ghost ? C.dim : c} strokeWidth={6} strokeDasharray={ghost ? '14 11' : undefined} />
      {ghost ? <><Tx x={0} y={-4} s={30} c={P.ink} w={700}>not built</Tx><Tx x={0} y={34} s={30} c={P.ink} w={700}>yet</Tx></> : <><rect x={-60} y={-60} width={120} height={120} rx={8} fill={rgba(c, 0.25)} /><Tx x={0} y={11} s={32} c={C.text} w={700}>{n}</Tx></>}</g>;
  };
  const half = (side: -1 | 1) => side < 0 ? `M${X0},${Y0} L${M},${Y0} ${wave(M, Y0, Y1)} L${X0},${Y1} Z` : `M${X1},${Y0} L${M},${Y0} ${wave(M, Y0, Y1)} L${X1},${Y1} Z`;
  return <>
    <Room lamp={[46, 30]} />
    <Sv>
      <defs><linearGradient id="s0104p" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={P.paperHi} /><stop offset="0.6" stopColor={P.paper} /><stop offset="1" stopColor={P.paperLo} /></linearGradient></defs>
      {chip(1, 'every', 0, 'every', 40, '#6aa9ff', 'one')}{chip(2, 'every', 42, 'yet', -4, '#e08a5b', 'another')}{chip(3, 'yet', 2, null, 0, C.dim, '', true)}
      {[-1, 1].map(s => <g key={'sh' + s} transform={`translate(${s * gap / 2},0)`} opacity={S.lin('model', 12)}><path d={half(s as 1)} fill="rgba(0,0,0,0.4)" transform="translate(8,14)" /></g>)}
      {[-1, 1].map(s => <g key={s} transform={`translate(${s * gap / 2},0)`} opacity={S.lin('model', 12)}><path d={half(s as 1)} stroke="url(#s0104p)" strokeWidth={part > 0 ? 0 : 2} fill="url(#s0104p)" /><path d={half(s as 1)} fill="url(#s0104p)" />
        {s < 0 ? <><Tx x={(X0 + M) / 2 - 12} y={250} s={50} f={SERIF} w={700} c={P.inkD}>You</Tx><Tx x={(X0 + M) / 2 - 12} y={346} s={42} f={SERIF} i w={500} c={P.inkD}>follow the rules</Tx>{[400, 440, 480].map((y, i) => <path key={y} d={`M${X0 + 60},${y} q30,-10 60,0 t60,0 t60,0 t60,0 t60,0 ${i < 2 ? 't60,0' : ''}`} fill="none" stroke={P.faint} strokeWidth={3} opacity={0.6} />)}</> : <><Tx x={(M + X1) / 2 + 12} y={250} s={44} f={SERIF} w={700} c={P.inkD}>Compiler and processor</Tx><Tx x={(M + X1) / 2 + 12} y={346} s={42} f={SERIF} i w={500} c={P.inkD}>keep the guarantees</Tx>{[400, 440, 480].map((y, i) => <path key={y} d={`M${M + 110},${y} q30,-10 60,0 t60,0 t60,0 t60,0 ${i < 2 ? 't60,0' : ''}`} fill="none" stroke={P.faint} strokeWidth={3} opacity={0.6} />)}</>}
      </g>)}
      {S.on('agreement') ? <Draw d={`M${M},${Y0} ${wave(M, Y0, Y1)}`} p={cut} c={P.red} w={4} o={1 - part} /> : null}
      <Tx x={M} y={132} s={42} c={P.ink} w={700} o={S.lin('model', 12)}>the memory model</Tx>
      <Tx x={M} y={655} s={30} c={C.dim} w={500} o={S.lin('agreement', 12, 24)}>one sheet, cut in two: only the true halves fit</Tx>
    </Sv>
    {([['store', 'atomic stores at the same time', 'fine', C.green], ['ordinary', 'plain stores at the same time', 'undefined behaviour', C.red]] as const).map(([at, t, v, c], i) => S.on(at) ?
      <div key={at} style={{position: 'absolute', left: 330, top: 716 + i * 132, width: 1260, height: 108, opacity: S.lin(at, 10), transform: `translateX(${(1 - S.sp(at)) * -40}px)`, borderRadius: 16, background: '#1b1e25', border: `3px solid ${rgba(c, 0.7)}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 40px', boxSizing: 'border-box', fontFamily: FONT, fontSize: 40, fontWeight: 600, color: C.text}}>
        <span>{t}</span><span style={{color: c, fontWeight: 800}}>{i ? '✗' : '✓'} {v}</span></div> : null)}
  </>;
};
void FONT; void Illus;
