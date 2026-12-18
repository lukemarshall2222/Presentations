// Suspicious by default (S0701 to S0704).
import React from 'react';
import {thermalVision} from '@remotion/effects/thermal-vision';
import {C, FONT, H, MONO, Svg, rgba, rnd, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {M} from '../palette';
import {V} from '../values';
import {facets} from '../rock';
import {Bolt, Code, Cross, P2, Pane, Plate, Rope, Tab, Tick, Tx, clamp01, crv, ez, io, lerp, lin, mix, pulse, since, steps} from '../motifs';

// ================================================================ S0701 Test the tester
const SLAB = facets(80, 300, 860, 640, 120, 'slab', M.rock, 0.14);
const SLAB_EDGE = 'M 130 420 L 230 330 L 420 300 L 640 318 L 820 352 L 900 470 L 912 700 L 870 860 L 700 912 L 420 920 L 200 890 L 112 760 L 100 560 Z';
/** the 74 practice bolts: rows of ten, the last row short */
const PB: P2[] = Array.from({length: 74}, (_, i) => [205 + (i % 10) * 66 + ((Math.floor(i / 10) % 2) * 22) - 11, 400 + Math.floor(i / 10) * 64]);
/** which of the 26 predictions turned out wrong, and the one left open (positions only: an illustration) */
const ORDER = (() => { const ids = Array.from({length: 26}, (_, i) => i).sort((a, b) => rnd('pr' + a) - rnd('pr' + b)); return ids; })();
export const S0701: React.FC = () => {
  const S = useS();
  const P = V.probe, cols = 9, tw = 84, th = 104;
  const wrongSet = ORDER.slice(0, P.wrong), undSet = ORDER.slice(P.wrong, P.wrong + P.undecided);
  const kind = (i: number) => (wrongSet.includes(i) ? 'w' : undSet.includes(i) ? 'u' : 'r');
  // the puller walks the slab once and a half: 114 tugs over 74 bolts
  const tug = S.on('runs') ? clamp01(since(S, 'runs') / 150) * P.runs : 0, cur = Math.floor(tug) % P.cases;
  const slide = io(S, 'worth', 34);
  const tile = (i: number) => {
    const k = kind(i), cue = k === 'r' ? 'right' : k === 'w' ? 'wrong' : 'und';
    const nth = k === 'r' ? i : k === 'w' ? wrongSet.indexOf(i) : 0;
    const p = lin(S, cue, 12, nth * 1.2);
    const col = i % cols, row = Math.floor(i / cols);
    let x = 1060 + col * (tw + 10), y = 340 + row * (th + 14);
    let sc = 1;
    if (k === 'w') { const j = wrongSet.indexOf(i); x = lerp(x, 1040 + j * 128, slide); y = lerp(y, 760, slide); sc = lerp(1, 1.3, slide); }
    const turn = p > 0 && p < 1 ? Math.abs(Math.cos(p * Math.PI)) : 1, face = p >= 0.5;
    const c = !face ? M.paper : k === 'r' ? M.ok : k === 'w' ? M.bad : M.grey;
    const o = lin(S, 'pred', 8, i * 0.9) * (k !== 'w' ? 1 - 0.55 * slide : 1);
    return o <= 0 ? null : <g key={i} transform={`translate(${x + tw / 2},${y + th / 2}) scale(${sc * Math.max(0.04, turn)},${sc})`} opacity={o}>
      <rect x={-tw / 2 + 4} y={-th / 2 + 6} width={tw} height={th} rx={10} fill="#000" opacity={0.35} />
      <rect x={-tw / 2} y={-th / 2} width={tw} height={th} rx={10} fill={c} stroke={mix(c, '#000000', 0.4)} strokeWidth={3} />
      {!face ? <path d={`M -22 -18 q 14 -10 30 -2 M -24 0 q 18 -6 40 0 M -20 18 q 10 -6 26 0`} stroke={M.ink} strokeWidth={3} fill="none" opacity={0.45} strokeLinecap="round" />
        : k === 'r' ? <Tick x={0} y={2} s={46} c={M.ink} /> : k === 'w' ? <Cross x={0} y={0} s={36} c={M.ink} /> : <text y={16} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={46} fill={M.ink}>?</text>}
    </g>;
  };
  const tug2 = (i: number) => { if (!S.on('runs') || tug >= P.runs) return 0; const d = (tug - i + P.cases * 4) % P.cases; return d < 1 ? 1 - d : 0; };
  const hand = PB[cur];
  return <>
    <Svg>
      <defs><clipPath id="slab"><path d={SLAB_EDGE} /></clipPath></defs>
      <path d={SLAB_EDGE} fill="#000" opacity={0.4} transform="translate(12,18)" />
      <g clipPath="url(#slab)">{SLAB}</g>
      <path d={SLAB_EDGE} fill="none" stroke={M.rockHi} strokeWidth={5} strokeLinejoin="round" />
      {PB.map(([x, y], i) => <Bolt key={i} x={x} y={y - tug2(i) * 10} s={0.56} drive={lin(S, 'cases', 10, i * 0.5)} glow={tug2(i)} />)}
      {S.on('runs') && tug < P.runs ? <g><Rope d={`M ${hand[0] + 300} 220 Q ${hand[0] + 120} ${hand[1] - 60} ${hand[0]} ${hand[1] + 18}`} w={8} /><circle cx={hand[0]} cy={hand[1] + 20} r={11} fill="none" stroke={M.steelHi} strokeWidth={5} /></g> : null}
      {Array.from({length: P.predictions}, (_, i) => i).sort((a, b) => Number(kind(a) === 'w') - Number(kind(b) === 'w')).map(tile)}
    </Svg>
    <H>Test the tester</H>
    <Pane x={1040} y={210} at="mis" s={32} c={C.gold}>the one mistake: saying <b style={{color: M.ok}}>Proved</b> when it isn't so</Pane>
    {S.on('pred') ? <Tab0 x={1060} y={292} t={`${P.predictions} predictions, written down first`} o={lin(S, 'pred', 10) * (1 - lin(S, 'worth', 10))} /> : null}
    <div style={{position: 'absolute', left: 110, top: 950, display: 'flex', gap: 18, fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text}}>
      <Pill on={S.on('cases')} o={lin(S, 'cases', 10)}>{P.cases} small cases</Pill>
      <Pill on={S.on('runs')} o={lin(S, 'runs', 10)}><span style={{fontFamily: MONO}}>{Math.min(P.runs, Math.floor(tug))}</span> runs</Pill>
    </div>
    <div style={{position: 'absolute', left: 1060, top: 722, display: 'flex', gap: 14, fontFamily: FONT, fontSize: 31, fontWeight: 700, opacity: 1 - lin(S, 'worth', 12)}}>
      <Pill on={S.on('right')} o={lin(S, 'right', 10, 20)} c={M.ok}>{P.right} right</Pill>
      <Pill on={S.on('wrong')} o={lin(S, 'wrong', 10, 6)} c={M.bad}>{P.wrong} wrong</Pill>
      <Pill on={S.on('und')} o={lin(S, 'und', 10, 4)} c={M.grey}>{P.undecided} undecided</Pill>
    </div>
    <Pane x={1040} y={920} at="worth" d={20} s={32} c={M.bad}>the {P.wrong} wrong ones: worth the most</Pane>
    <Illus x={1570} y={56} t="order: illustration" />
  </>;
};
const Pill: React.FC<{on: boolean; o: number; c?: string; children?: React.ReactNode}> = ({on, o, c = C.line, children}) => !on ? null :
  <div style={{opacity: o, background: rgba('#15171c', 0.93), border: `2.5px solid ${c}`, borderRadius: 12, padding: '8px 20px', whiteSpace: 'nowrap'}}>{children}</div>;
const Tab0: React.FC<{x: number; y: number; t: string; o: number}> = ({x, y, t, o}) => <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: FONT, fontSize: 27, fontWeight: 600, color: C.dim}}>{t}</div>;

// ================================================================ S0702 The lamp and the needle
export const S0702: React.FC = () => {
  const S = useS();
  // the camera: down the cable on {not}, back up to the dial on {cost}
  const cam = lerp(0, 720, io(S, 'not', 46)) * (1 - io(S, 'cost', 40));
  const MX = 1390, MY = 250, hookY = 1120, sway = Math.sin(S.f * 0.06) * 26;
  const needle = -62 + (S.on('cost') ? Math.sin(since(S, 'cost') * 0.9) * 2.2 * Math.exp(-since(S, 'cost') / 20) : 0);
  const zero = pulse(S, 'cost', 50, 30) > 0 || S.on('cost', 30);
  const rows: [string, string, number][] = [['withdraw', 'asked for', 0], ['deposit', 'also listed', 1], ['close', 'also listed', 2]];
  return <>
    <Svg>
      <g transform={`translate(0,${-cam})`}>
        {/* the tester */}
        <rect x={MX - 270} y={MY - 40} width={540} height={330} rx={26} fill="#000" opacity={0.4} transform="translate(10,14)" />
        <rect x={MX - 270} y={MY - 40} width={540} height={330} rx={26} fill={M.steelLo} stroke={M.steelDk} strokeWidth={6} />
        <rect x={MX - 250} y={MY - 20} width={500} height={290} rx={18} fill={mix(M.steelLo, '#000000', 0.2)} />
        <circle cx={MX - 140} cy={MY + 100} r={58} fill="#0d1a12" stroke={M.steelDk} strokeWidth={6} />
        <circle cx={MX - 140} cy={MY + 100} r={44} fill={M.ok} opacity={lin(S, 'ok', 8) * 0.95 + 0.05} />
        {S.on('ok') ? <circle cx={MX - 140} cy={MY + 100} r={90} fill={M.ok} opacity={0.16} /> : null}
        <Tx x={MX - 140} y={MY + 210} s={26} mono c={M.chalk}>success: true</Tx>
        <circle cx={MX + 110} cy={MY + 110} r={104} fill={M.paper} stroke={M.steelDk} strokeWidth={6} />
        {Array.from({length: 11}, (_, i) => { const a = (-62 + i * 12.4) * Math.PI / 180; return <line key={i} x1={MX + 110 + Math.sin(a) * 78} y1={MY + 128 - Math.cos(a) * 78} x2={MX + 110 + Math.sin(a) * 92} y2={MY + 128 - Math.cos(a) * 92} stroke={M.ink} strokeWidth={i % 5 ? 3 : 5} />; })}
        <Tx x={MX + 30} y={MY + 66} s={24} c={zero ? C.red : M.ink}>0</Tx>
        <g transform={`translate(${MX + 110},${MY + 128}) rotate(${needle})`}><line x1={0} y1={0} x2={0} y2={-84} stroke={C.red} strokeWidth={6} strokeLinecap="round" /><circle r={10} fill={M.ink} /></g>
        <Tx x={MX + 110} y={MY + 190} s={24} c={M.ink}>solver work</Tx>
        {zero ? <circle cx={MX + 110} cy={MY + 110} r={122} fill="none" stroke={C.red} strokeWidth={7} strokeDasharray="20 14" /> : null}
        {/* the cable, and the hook at its end hanging free */}
        <Rope d={crv([[MX, MY + 290], [MX + 20, 520], [MX - 10 + sway * 0.4, 800], [MX + sway, hookY - 40]])} w={14} c={M.steelLo} />
        <g transform={`translate(${MX + sway},${hookY - 40}) rotate(${-sway * 0.25})`}><rect x={-20} y={-6} width={40} height={40} rx={6} fill={M.steel} stroke={M.steelDk} strokeWidth={4} /><path d="M 0 34 L 0 70 A 34 34 0 1 1 -40 104" fill="none" stroke={M.steel} strokeWidth={14} strokeLinecap="round" /></g>
      </g>
    </Svg>
    <H>Success, and nothing happened</H>
    <Pane x={100} y={210} at="t0" d={6} s={30} c={M.steel}>second round</Pane>
    {S.on('one') ? <div style={{position: 'absolute', left: 100, top: 300, width: 760, background: rgba('#15171c', 0.95), border: `2.5px solid ${C.line}`, borderRadius: 14, padding: '14px 22px', fontFamily: MONO, fontSize: 29, color: C.text, opacity: lin(S, 'one', 10)}}>
      {rows.map(([f, why, i]) => <div key={f} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 58, opacity: i ? lin(S, 'one', 10, 18 + i * 8) : 1}}>
        <span><b style={{color: i ? C.text : C.gold}}>{f}</b> <span style={{fontFamily: FONT, fontSize: 24, color: C.dim}}>{why}</span></span>
        <span style={{color: C.green, opacity: lin(S, 'ok', 8, i * 6)}}>success: true</span>
      </div>)}
      {S.on('not') ? <div style={{marginTop: 8, fontFamily: FONT, fontSize: 27, color: C.red, fontWeight: 700, opacity: lin(S, 'not', 10, 20)}}>deposit, close: never checked<br />one of them claimed something false</div> : null}
      {S.on('cost') ? <div style={{marginTop: 6, fontFamily: FONT, fontSize: 27, color: C.text, fontWeight: 700, opacity: lin(S, 'cost', 10, 24)}}>their solver cost: <span style={{color: C.red}}>0</span></div> : null}
    </div> : null}
    {S.on('so') ? <div style={{position: 'absolute', left: 100, top: 700, width: 760, fontFamily: FONT, fontSize: 31, fontWeight: 700, color: C.text, opacity: lin(S, 'so', 10)}}>
      <div style={{color: C.dim, fontSize: 28, marginBottom: 14}}>not the word <span style={{fontFamily: MONO, color: C.green}}>success</span>, but:</div>
      {([['l1', 'the function itself, by name'], ['l2', 'no errors anywhere'], ['l3', 'the solver did some work']] as [string, string][]).map(([k, t]) => S.on(k) ? <div key={k} style={{display: 'flex', alignItems: 'center', gap: 16, height: 62, opacity: lin(S, k, 10)}}><svg width={40} height={40}><Tick x={20} y={22} s={34} c={C.green} p={lin(S, k, 12, 4)} /></svg>{t}</div> : null)}
    </div> : null}
    {cam > 300 ? <Pane x={1010} y={1262 - cam} s={30} o={clamp01((cam - 300) / 200)}>hanging free: fixed to nothing</Pane> : null}
    <Illus x={1680} y={56} />
  </>;
};

// ================================================================ S0703 Through the heat camera
const ESCAPE = `#[verus::trusted]
proof fn escape()
    ensures false,
{
    assume(false);
}`;
const HR = facets(-120, -120, 1000, 800, 110, 'heat', M.rock, 0.12);
export const S0703: React.FC = () => {
  const S = useS();
  const heat = ez(S, 'scan', 30, 4), W = 760, Hh = 560;
  const B: P2[] = [[110, 300], [250, 250], [390, 300], [530, 250], [660, 300]];
  const tap = (i: number) => pulse(S, 'sw', 12, 8 + i * 12);
  const warm = '#b9a58e';
  return <>
    <H>The proof that wasn't there</H>
    <Pane x={100} y={215} at="sw" s={28}><span style={{fontFamily: MONO, color: C.gold}}>--no-cheating</span>: rejects proofs that simply assume things</Pane>
    <Pane x={100} y={315} at="mark" s={28} c={C.red}>…unless the function is marked <span style={{fontFamily: MONO, color: C.gold}}>trusted</span>: then not a word</Pane>
    <Code x={100} y={430} w={620} code={ESCAPE} s={29} at="fn" hl={[{at: 'fn', d: 20, a: 2}, {at: 'ver', a: 0, c: C.red}]} />
    <Pane x={100} y={790} at="ver" mono s={30}><span style={{color: C.dim}}>--no-cheating → </span><span style={{color: C.green}}>1 verified, 0 errors</span></Pane>
    <Fx x={1020} y={240} w={W} h={Hh} effects={heat > 0 ? [thermalVision({amount: heat})] : []}>
      <svg width={W} height={Hh}>
        {HR}
        <rect width={W} height={Hh} fill={warm} opacity={heat * 0.75} />
        {B.map(([x, y], i) => <Bolt key={i} x={x} y={y - tap(i) * 8} s={1.4} painted={i === 4 || heat > 0.4} c={i === 4 ? mix(M.steel, '#05070a', heat) : mix(M.steel, warm, heat * 0.85)} />)}
        {B.map(([x, y], i) => i === 4 ? <rect key={i} x={x - 52} y={y - 60} width={104} height={150} fill="#05070a" opacity={heat * 0.55} rx={30} /> : null)}
      </svg>
    </Fx>
    {/* the viewfinder, drawn over the effect */}
    <svg width={W + 40} height={Hh + 40} style={{position: 'absolute', left: 1000, top: 220, overflow: 'visible', opacity: heat}}>
      {[[0, 0, 1, 1], [W + 40, 0, -1, 1], [0, Hh + 40, 1, -1], [W + 40, Hh + 40, -1, -1]].map(([x, y, a, b], i) => <path key={i} d={`M ${x} ${y + b * 70} L ${x} ${y} L ${x + a * 70} ${y}`} fill="none" stroke={M.chalk} strokeWidth={6} />)}
      <text x={W / 2 + 20} y={8} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={26} fill={M.chalk}>heat</text>
    </svg>
    <svg width={W} height={140} style={{position: 'absolute', left: 1020, top: 810, overflow: 'visible'}}>
      {B.map(([x], i) => <Tab key={i} x={x} y={28} t={i === 4 ? 'escape' : `fn ${i + 1}`} s={24} mono c={i === 4 && S.on('ver') ? C.red : C.text} o={lin(S, i === 4 ? 'fn' : 't0', 10, i * 4)} />)}
    </svg>
    {S.on('scan') ? <div style={{position: 'absolute', left: 100, top: 895, display: 'flex', gap: 12, alignItems: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700}}>
      <span style={{fontFamily: FONT, color: C.dim}}>searched for first:</span>
      {['verus::trusted', 'assume', 'admit', 'external_body', 'axiom', '…'].map((w, i) => <span key={w} style={{opacity: lin(S, 'scan', 8, 10 + i * 5), color: C.gold, background: rgba('#15171c', 0.93), border: `2px solid ${C.line}`, borderRadius: 8, padding: '4px 12px'}}>{w}</span>)}
    </div> : null}
    <Pane x={100} y={962} at="stop" d={10} s={30} c={C.red}>one turns up: Verus isn't started</Pane>
    <Illus x={1680} y={56} />
  </>;
};

// ================================================================ S0704 Only one result counts
const ENDS: [string, string][] = [['verified', 'one'], ['failed at the call', 'call'], ['failed elsewhere', 'one'], ['out of time', 'time'], ['error', 'err'], ['unreadable', 'unr']];
export const S0704: React.FC = () => {
  const S = useS();
  const X = (i: number) => 330 + i * 250, CY = 590;
  // each cord is pulled on its cue; five slip back, the first one holds
  const pull = (i: number) => {
    const k = ENDS[i][1], d = k === 'one' ? i * 6 : 0;
    if (!S.on(k, d)) return 0;
    const t = since(S, k, d), up = clamp01(t / 14);
    if (i === 0) return up;
    const back = clamp01((t - 22) / 10);
    return up * (1 - back) + (back >= 1 ? Math.max(0, Math.sin((t - 32) * 0.7) * 0.06 * Math.exp(-(t - 32) / 8)) : 0);
  };
  const again = (i: number) => { const k = ENDS[i][1]; return i > 0 && k !== 'one' && S.on('one', 40) ? pulse(S, k, 30) : 0; };
  return <>
    <Svg>
      {/* the clamp: a steel body across all six cords */}
      <rect x={160} y={CY - 70} width={1600} height={140} rx={22} fill="#000" opacity={0.4} transform="translate(10,14)" />
      <rect x={160} y={CY - 70} width={1600} height={140} rx={22} fill={M.steelLo} stroke={M.steelDk} strokeWidth={6} />
      {ENDS.map((_, i) => { const p = pull(i), y = 400 - p * 80, bite = i === 0 && p > 0.95 ? 1 : 0;
        return <g key={i}>
          <Rope d={`M ${X(i)} ${y} L ${X(i)} ${y + 490}`} w={16} c={i === 0 && p > 0.95 ? M.rope : '#c9b48a'} /><circle cx={X(i)} cy={y - 14} r={17} fill="none" stroke={M.steelDk} strokeWidth={12} /><circle cx={X(i)} cy={y - 14} r={17} fill="none" stroke={M.steel} strokeWidth={7} />
          {/* the cam: teeth that bite one way */}
          <g transform={`translate(${X(i) + 40},${CY}) rotate(${-18 + bite * 18 - again(i) * 10})`}><path d="M -14 -46 A 50 50 0 0 1 14 46 L 0 10 Z" fill={M.steel} stroke={M.steelDk} strokeWidth={4} />{[0, 1, 2, 3, 4].map(t => <path key={t} d={`M ${-18 + t * 2} ${-34 + t * 17} l -10 4 l 10 4`} fill={M.steelHi} stroke={M.steelDk} strokeWidth={2} />)}</g>
          <circle cx={X(i) + 40} cy={CY} r={8} fill={M.steelDk} />
          {i > 0 && S.on(ENDS[i][1], ENDS[i][1] === 'one' ? 30 + i * 6 : 26) ? <path d={`M ${X(i) + 74} ${CY + 120} l 0 70 m -14 -18 l 14 18 l 14 -18`} stroke={C.red} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.85} /> : null}
          <rect x={X(i) - 26} y={y + 490} width={52} height={64} rx={10} fill={M.sack} stroke={M.sackLo} strokeWidth={4} />
        </g>; })}
      <Plate x={X(0)} y={262} w={240} h={82} t={['Proved']} c={M.ok} s={34} p={lin(S, 'one', 12, 20)} o={lin(S, 'one', 8, 14)} />
    </Svg>
    <H>Only one result counts</H>
    <div style={{position: 'absolute', left: 0, top: 960, width: 1920}}>
      {ENDS.map(([t, k], i) => <div key={t} style={{position: 'absolute', left: X(i) - 120, width: 240, textAlign: 'center', fontFamily: FONT, fontSize: 27, fontWeight: 700, lineHeight: 1.15, color: i === 0 ? C.green : S.on(k, k === 'one' ? 40 : 0) ? C.red : C.text, opacity: lin(S, 't0', 10, i * 4)}}>{t}{i === 1 && S.on('call') ? <div style={{color: C.red, fontSize: 26, opacity: lin(S, 'call', 10, 18)}}>→ a gap</div> : null}</div>)}
    </div>
    <Pane x={1130} y={215} at="doubt" s={34} c={C.gold}>in doubt: worse, never better</Pane>
    <Illus x={1680} y={56} />
  </>;
};
