// Is the tool itself right, and what's left (S1001 to S1102).
import React from 'react';
import {C, FONT, H, MONO, Svg, rgba, rnd, useS} from '../kit';
import {Illus} from '../fx';
import {M} from '../palette';
import {IDS, V} from '../values';
import {AT, COL, FULL, Face, LOW, ROUTES, TOP, Wall, between, tf, view} from '../wall';
import {Engraved} from './a';
import {Bolt, Chalk, Dots, P2, Pane, Plate, Rope, SHORT, Tab, Tag5, Tick, Tx, VCOL, clamp01, crv, curve, ez, io, lerp, lin, mix, pulse, since, swing, win} from '../motifs';

// ================================================================ S1001 Answers first
/** the day the answers for the account were committed, before the tool first ran on it */
const SEALED = '2026-12-16';
const Tube: React.FC<{x: number; y: number; rot?: number; cap?: number; o?: number}> = ({x, y, rot = 0, cap = 1, o = 1}) => o <= 0 ? null : <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}>
  <rect x={-170} y={-38} width={340} height={76} rx={16} fill="#000" opacity={0.35} transform="translate(6,10)" />
  <rect x={-170} y={-38} width={310} height={76} rx={14} fill={M.steelLo} stroke={M.steelDk} strokeWidth={5} /><rect x={-160} y={-28} width={290} height={16} rx={8} fill={M.steelHi} opacity={0.55} />
  <g transform={`translate(${(1 - cap) * 90},${(1 - cap) * -30}) rotate(${(1 - cap) * 24})`}><rect x={118} y={-44} width={66} height={88} rx={14} fill={M.steel} stroke={M.steelDk} strokeWidth={5} />{[0, 1, 2].map(i => <line key={i} x1={134 + i * 16} y1={-38} x2={134 + i * 16} y2={38} stroke={M.steelDk} strokeWidth={4} />)}</g>
</g>;
export const S1001: React.FC = () => {
  const S = useS();
  // the sheet: open, rolled up for the tube, and unrolled again beside the results
  const up = io(S, 'com', 22, -30), open2 = io(S, 'which', 26, 14), sheet = 1 - up + up * open2;
  const inTube = lin(S, 'com', 8, -14), away = io(S, 'com', 30, 0), back = io(S, 'which', 24, -6);
  const tx = lerp(lerp(330, 560, away), 330, back), ty = lerp(lerp(600, 620, away), 930, back), rot = lerp(lerp(0, 78, away), 0, back);
  const cement = lin(S, 'com', 18, 34) * (1 - lin(S, 'which', 8, -8)), scratch = lin(S, 'com', 24, 52) * (1 - lin(S, 'which', 8, -8));
  const dif = IDS.filter(i => V.account[i] !== V.account_tool[i]);
  const row = (i: number) => 300 + i * 56;
  const steps4: [string, string][] = [['wr', 'write the answers, with the reasons'], ['com', 'commit them'], ['run', 'only then run the tool'], ['which', 'they differ? find out which was wrong']];
  return <>
    <Svg>
      <defs><clipPath id="face1001"><rect x={80} y={210} width={1030} height={800} rx={20} /></clipPath></defs>
      <g clipPath="url(#face1001)"><g transform="translate(80,-150) scale(0.9)"><Face dim={0.25} /></g>
        <path d="M 520 210 L 548 330 L 520 430 L 575 520 L 552 640 L 590 760 L 560 880 L 590 1010 L 616 1010 L 592 880 L 626 760 L 596 640 L 618 520 L 560 430 L 586 330 L 552 210 Z" fill="#0b0c0f" /></g>
      {/* the tool's results come down on ropes */}
      {IDS.map((id, i) => { const d = io(S, 'run', 26, 6 + i * 3); return d <= 0 ? null : <g key={id} transform={`translate(0,${(1 - d) * -1000})`}><Plate x={900} y={row(i) + 6} w={310} h={50} t={[V.account_tool[id].replace('Proved with trusted dependencies', 'Proved on trust')]} c={VCOL(V.account_tool[id])} s={26} /><Tx x={722} y={row(i) + 15} s={25} c={C.dim} mono a="end">{id}</Tx></g>; })}
      {S.on('run') ? [770, 1030].map(x => <Rope key={x} d={`M ${x} 212 L ${x} ${lerp(212, 280, io(S, 'run', 20))}`} w={9} />) : null}
      {inTube > 0 ? <Tube x={tx} y={ty} rot={rot} o={inTube} cap={back > 0 ? 1 - back : 1} /> : null}
      {cement > 0 ? <g opacity={cement}><polygon points="470,470 540,440 630,452 690,500 700,600 686,720 640,800 560,812 486,780 452,690 448,560" fill="#8c8f94" stroke="#6b6e74" strokeWidth={5} strokeLinejoin="round" /><Chalk d="M 490 690 h 4" w={1} /><text x={575} y={636} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={36} fill="#2b2d31" opacity={scratch} transform="rotate(-4,575,636)">{SEALED}</text></g> : null}
    </Svg>
    {S.on('ex') && sheet > 0.02 ? <div style={{position: 'absolute', left: 130, top: 264, width: 400, height: 610, transformOrigin: '50% 50%', transform: `scaleY(${Math.max(0.06, sheet)})`, opacity: lin(S, 'ex', 12) * (up > 0.9 && open2 <= 0 ? 1 - inTube : 1), background: M.paper, border: `4px solid ${M.paperLo}`, borderRadius: 8, boxShadow: '0 14px 36px rgba(0,0,0,0.5)', color: M.ink, fontFamily: FONT, padding: '10px 22px', boxSizing: 'border-box'}}>
      {IDS.map((id, i) => <div key={id} style={{display: 'flex', gap: 18, alignItems: 'center', height: 56, fontSize: 27, fontWeight: 700, opacity: lin(S, 'wr', 8, i * 4) * clamp01((sheet - 0.6) / 0.3)}}><span style={{fontFamily: MONO, color: '#6d6a60', width: 60}}>{id}</span>{V.account[id].replace('Proved with trusted dependencies', 'Proved on trust')}</div>)}
    </div> : null}
    {S.on('which', 34) ? dif.map(id => <div key={id} style={{position: 'absolute', left: 120, top: row(IDS.indexOf(id)) - 24, width: 950, height: 60, boxSizing: 'border-box', border: `5px solid ${C.red}`, borderRadius: 14, opacity: lin(S, 'which', 10, 34)}} />) : null}
    <H>Answers first</H>
    <div style={{position: 'absolute', left: 1170, top: 260, width: 670}}>
      {steps4.map(([k, t], i) => S.on(k) ? <div key={k} style={{display: 'flex', alignItems: 'center', gap: 22, marginBottom: 26, opacity: lin(S, k, 12), fontFamily: FONT, fontSize: 35, fontWeight: 700, color: C.text, background: rgba('#15171c', 0.93), border: `2.5px solid ${i === 3 ? C.red : C.line}`, borderRadius: 14, padding: '18px 24px', lineHeight: 1.2}}><span style={{color: C.gold, fontSize: 50, fontWeight: 800, width: 36}}>{i + 1}</span>{t}</div> : null)}
    </div>
    <Pane x={1170} y={830} w={670} at="nev" s={38} c={C.gold}>never quietly fix the answer</Pane>
  </>;
};

// ================================================================ S1002 Eighteen requirements
const PAIRS = [...Object.keys(V.account).map(k => ({g: 'account', k, a: V.account[k], b: V.account_tool[k]})), ...Object.keys(V.counter).map(k => ({g: 'counter', k, a: V.counter[k], b: V.counter_tool[k]}))];
export const S1002: React.FC = () => {
  const S = useS();
  const x0 = 130, u = 92, cy = 540, n = PAIRS.length, nA = Object.keys(V.account).length;
  const run = S.on('six', -10) ? clamp01(since(S, 'six', -10) / 84) : 0, sx = lerp(x0 - 40, x0 + n * u + 50, run);
  const miss = (j: number) => PAIRS[j].a !== PAIRS[j].b;
  const sepAt = (x: number) => { const ahead = Math.max(0, x - sx); let s = Math.min(96, ahead * 0.45); PAIRS.forEach((_, j) => { if (miss(j)) { const d = Math.abs(x - (x0 + (j + 0.5) * u)); if (d < u * 1.1) s = Math.max(s, 46 * Math.cos(Math.min(1, d / (u * 1.1)) * Math.PI / 2)); } }); return s; };
  const xs = Array.from({length: 120}, (_, i) => x0 - 30 + i * (n * u + 60) / 119);
  const edge = (sg: number, off: number) => xs.map(x => `${x.toFixed(1)},${(cy + sg * (sepAt(x) + off)).toFixed(1)}`);
  const m = V.match;
  return <>
    <Svg>
      {[-1, 1].map(sg => <g key={sg}><polygon points={[...edge(sg, 44), ...edge(sg, 150).reverse()].join(' ')} fill={sg < 0 ? '#3c5468' : '#4a4460'} stroke="#15171c" strokeWidth={3} /><polyline points={edge(sg, 62).join(' ')} fill="none" stroke={M.chalk} strokeWidth={3} strokeDasharray="14 10" opacity={0.55} /></g>)}
      {PAIRS.map((p, j) => { const x = x0 + (j + 0.5) * u, s = sepAt(x); return <g key={j} opacity={lin(S, 't0', 10, 6 + j * 1.5)}>
        {[-1, 1].map(sg => { const c = VCOL(sg < 0 ? p.a : p.b); return <g key={sg} transform={`translate(${x},${cy + sg * s}) scale(1,${sg})`}><path d="M -36 84 L -36 14 Q -36 4 -26 4 L -12 4 L -12 -8 L 12 -8 L 12 4 L 26 4 Q 36 4 36 14 L 36 84 Z" fill={c} stroke={mix(c, '#000000', 0.5)} strokeWidth={3.5} transform={sg < 0 ? '' : 'translate(0,2)'} /></g>; })}
        <Tx x={x} y={cy - s - 108} s={25} mono c={C.text}>{p.k}</Tx></g>; })}
      {run > 0 ? <g transform={`translate(${Math.min(sx, x0 + n * u + 50)},${cy})`}><path d="M -34 -70 L 30 -104 L 46 0 L 30 104 L -34 70 Z" fill={M.steel} stroke={M.steelDk} strokeWidth={6} strokeLinejoin="round" /><rect x={-60} y={-14} width={76} height={28} rx={12} fill={M.rope} stroke={M.ropeLo} strokeWidth={4} /></g> : null}
      {PAIRS.map((p, j) => miss(j) ? <g key={j} opacity={lin(S, 'oth', 12)}><circle cx={x0 + (j + 0.5) * u} cy={cy} r={96} fill="none" stroke={C.red} strokeWidth={7} strokeDasharray="20 14" /></g> : null)}
      <Tx x={x0 + nA * u / 2} y={272} s={32} c={C.dim} o={lin(S, 't0', 12)}>account</Tx><Tx x={x0 + (nA + (n - nA) / 2) * u} y={272} s={32} c={C.dim} o={lin(S, 't0', 12, 10)}>counter</Tx>
      <path d={`M ${x0 + nA * u} 244 V 284`} stroke={C.dim} strokeWidth={3} />
      <Tab x={1150} y={212} a="start" t="top: the answers, written first" s={26} o={lin(S, 't0', 12, 24)} /><Tab x={700} y={808} a="start" t="bottom: what the tool said" s={26} o={lin(S, 't0', 12, 30)} />
      {PAIRS.map((p, j) => miss(j) ? <Tab key={j} x={x0 + (j + 0.5) * u} y={790} t={`${p.a} | ${p.b}`} s={29} line={C.red} o={lin(S, 'weak', 12, j < nA ? 0 : 8)} /> : null)}
    </Svg>
    <H>Eighteen requirements</H>
    <div style={{position: 'absolute', left: 130, top: 862, display: 'flex', gap: 24, alignItems: 'stretch', fontFamily: FONT, color: C.text}}>
      {([['account', m.account], ['counter', m.counter]] as [string, number[]][]).map(([t, [a, b]], i) => <div key={t} style={{opacity: lin(S, 'six', 12, 40 + i * 22), background: rgba('#15171c', 0.93), border: `2.5px solid ${C.line}`, borderRadius: 14, padding: '14px 26px', fontSize: 34, fontWeight: 700}}><div style={{color: C.dim, fontSize: 27}}>{t}</div>{a} of {b}</div>)}
      <div style={{opacity: lin(S, 'six', 12, 84), background: rgba('#15171c', 0.93), border: `3px solid ${C.green}`, borderRadius: 14, padding: '14px 30px', fontSize: 34, fontWeight: 800}}><div style={{color: C.dim, fontSize: 27, fontWeight: 700}}>match</div><span style={{color: C.green}}>{m.both[0]} of {m.both[1]}</span></div>
      <div style={{opacity: lin(S, 'pred', 12), background: rgba('#15171c', 0.93), border: `2.5px solid ${C.gold}`, borderRadius: 14, padding: '14px 26px', fontSize: 30, fontWeight: 700}}><div style={{color: C.dim, fontSize: 27}}>the other {m.both[1] - m.both[0]}</div>one case, twice: predicted</div>
      <div style={{opacity: lin(S, 'zero', 12), background: M.ok, color: M.ink, borderRadius: 14, padding: '14px 30px', fontSize: 34, fontWeight: 800}}><div style={{fontSize: 27, fontWeight: 700}}>proved when it shouldn't be</div>{m.falseProved}</div>
    </div>
  </>;
};

// ================================================================ S1003 How much that's worth
/** a boot print, toe up, about 60 x 150; nick cuts the same notch into the heel's right side */
const Sole: React.FC<{x: number; y: number; s?: number; rot?: number; left?: boolean; nick?: boolean; c?: string; o?: number; hot?: number}> = ({x, y, s = 1, rot = 0, left, nick = true, c = '#15161a', o = 1, hot = 0}) => o <= 0 ? null : <g transform={`translate(${x},${y}) rotate(${rot}) scale(${left ? -s : s},${s})`} opacity={o}>
  {nick ? <><path d="M -24 -20 C -34 -60 -22 -78 2 -78 C 28 -78 34 -50 26 -18 C 22 -2 22 6 20 16 L -18 16 C -18 4 -20 -6 -24 -20 Z" fill={c} /><path d="M -18 26 L 20 26 L 22 44 L 8 50 L 23 57 C 22 74 12 80 0 80 C -14 80 -20 68 -18 26 Z" fill={c} />
    {[-60, -44, -28, -12, 4].map(q => <path key={q} d={`M -20 ${q} l 20 -8 l 22 8`} stroke="#000" strokeWidth={5} fill="none" opacity={0.35} />)}
    {hot > 0 ? <circle cx={left ? 16 : 16} cy={50} r={17} fill="none" stroke={C.red} strokeWidth={4} opacity={hot} /> : null}</>
  : <><path d="M -20 -16 C -28 -50 -18 -72 0 -72 C 20 -72 28 -50 20 -16 C 16 0 16 40 15 62 C 12 76 -12 76 -15 62 C -16 40 -16 0 -20 -16 Z" fill={c} /><path d="M -14 -46 h 28 M -15 -28 h 30 M -12 48 h 24 M -12 60 h 24" stroke="#000" strokeWidth={5} opacity={0.3} /></>}
</g>;
export const S1003: React.FC = () => {
  const S = useS();
  const trails: {t: string; k: string; d: number; p: P2[]; lx: number; ly: number}[] = [
    {t: 'the programs', k: 'ai', d: 0, p: [[70, 1010], [260, 800], [440, 600], [560, 380]], lx: 150, ly: 660}, {t: 'the answers', k: 'ai', d: 34, p: [[640, 1060], [700, 850], [720, 620], [790, 390]], lx: 560, ly: 900},
    {t: 'the second opinion', k: 'sign', d: 34, p: [[1290, 1060], [1200, 860], [1130, 640], [1060, 390]], lx: 1340, ly: 900}, {t: 'much of the tool', k: 'ai', d: 66, p: [[1860, 960], [1660, 780], [1440, 610], [1300, 385]], lx: 1660, ly: 640}];
  const zoom = ez(S, 'blind', 24), gone = 1 - zoom;
  const hot = lin(S, 'blind', 16, 34);
  return <>
    <Svg>
      <rect x={0} y={330} width={1920} height={750} fill="#5b5750" /><rect x={0} y={330} width={1920} height={750} fill="url(#dust)" />
      <defs><linearGradient id="dust" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f2227" stopOpacity={0.75} /><stop offset="1" stopColor="#1f2227" stopOpacity={0.15} /></linearGradient></defs>
      {Array.from({length: 70}, (_, i) => <ellipse key={i} cx={rnd('gx' + i) * 1920} cy={380 + rnd('gy' + i) * 660} rx={6 + rnd('gr' + i) * 16} ry={3 + rnd('gq' + i) * 5} fill={rnd('gc' + i) > 0.5 ? '#7a756b' : '#403d39'} opacity={0.6} />)}
      <g opacity={gone}>{trails.map((tr, n) => { const c = curve(tr.p), N = 9, p = S.on(tr.k, tr.d) ? clamp01(since(S, tr.k, tr.d) / 44) : 0; return <g key={n}>{Array.from({length: N}, (_, i) => { const a = (i + 0.5) / N; if (a > p) return null; const q = c.at(a), q2 = c.at(Math.min(1, a + 0.02)), an = Math.atan2(q2[1] - q[1], q2[0] - q[0]), L = i % 2 === 0, k = lerp(0.66, 0.42, a); return <Sole key={i} x={q[0] - Math.sin(an) * (L ? -26 : 26) * k * 1.6} y={q[1] + Math.cos(an) * (L ? -26 : 26) * k * 1.6} s={k} rot={an * 180 / Math.PI + 90} left={L} />; })}
        <Tab x={tr.lx} y={tr.ly} t={tr.t} s={31} o={lin(S, tr.k, 12, tr.d + 10)} /></g>; })}</g>
    </Svg>
    <H>How much that's worth</H>
    <Pane x={1060} y={205} at="ai" s={31} o={1 - zoom}>written by an AI</Pane>
    <Pane x={1360} y={205} at="sign" s={31} o={1 - zoom}>it signed the approvals too</Pane>
    {zoom > 0 ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: zoom}}>
      <rect x={100} y={220} width={1090} height={560} rx={20} fill="#6a655c" stroke={M.steelDk} strokeWidth={4} />
      {trails.map((tr, i) => <g key={i}><Sole x={236 + i * 272} y={470} s={2.5 * zoom} hot={hot} /><Tx x={236 + i * 272} y={738} s={27} c={C.text}>{tr.t}</Tx></g>)}
      {S.on('bet') ? <g opacity={lin(S, 'bet', 14)}><rect x={1250} y={220} width={300} height={560} rx={20} fill="#6a655c" stroke={C.green} strokeWidth={6} /><Sole x={1400} y={470} s={2.5} nick={false} c="#1d2b22" /><Tx x={1400} y={738} s={27} c={C.text}>a person</Tx></g> : null}
    </svg> : null}
    <Pane x={100} y={820} at="blind" d={40} s={33} c={C.red}>one blind spot, shared: all agree, all wrong</Pane>
    <Pane x={900} y={820} at="rec" s={33}>the records say so</Pane>
    <Pane x={1250} y={820} at="bet" d={8} s={33} c={C.green}>better: someone else's answers</Pane>
    <Pane x={100} y={920} at="brk" s={33} c={C.gold}>next: programs broken on purpose, with the change predicted first</Pane><Tag5 x={1250} y={926} at="brk" d={10} s={29} />
    <Illus x={1680} y={56} />
  </>;
};

// ================================================================ S1101 The edges
export const S1101: React.FC = () => {
  const S = useS();
  const z = io(S, 't0', 60, 14), v = between(LOW, view(2100, 1040, 0.178, 690, 590), z);
  // the frame closes in from the edges of the view to the drawing's frame line
  const fx = lerp(0, 310, z), fy = lerp(0, 372, z), fw = lerp(1920, 760, z), fh = lerp(1080, 420, z);
  const lift = io(S, 'rev', 30), L = 330 * lift, X1 = 1240, Y1 = 980;
  const pencil = (t: string, x: number, y: number, k: string, d = 0, rot = 0) => <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={lin(S, k, 14, d)}><text textAnchor="middle" fontFamily={FONT} fontStyle="italic" fontWeight={600} fontSize={37} fill="#4c4a45">{t}</text><path d={`M ${-t.length * 9} 12 q ${t.length * 9} 9 ${t.length * 18} 0`} fill="none" stroke="#7c7970" strokeWidth={2.5} /></g>;
  return <>
    <Svg>
      <defs><clipPath id="fr1101"><rect x={fx} y={fy} width={fw} height={fh} /></clipPath>
        <clipPath id="sh1101"><polygon points={`100,210 ${X1},210 ${X1},${Y1 - L} ${X1 - L},${Y1} 100,${Y1}`} /></clipPath></defs>
      <g opacity={z}><rect width={1920} height={1080} fill={M.woodLo} />{Array.from({length: 9}, (_, i) => <g key={i}><rect x={0} y={i * 120} width={1920} height={118} fill={mix(M.woodLo, i % 2 ? '#000000' : M.wood, 0.16 + 0.12 * rnd('w' + i))} /><path d={`M 0 ${i * 120 + 40} q 480 ${-20 + rnd('wg' + i) * 40} 960 0 t 960 0`} fill="none" stroke="#2f2015" strokeWidth={3} opacity={0.4} /></g>)}</g>
      {lift > 0 ? <g opacity={lift}>{[['reviewer', 1138, 880, 'rev'], ['solver', 1150, 946, 'sol']].map(([t, x, y, k]) => <g key={t as string} opacity={lin(S, k as string, 14, 18)}><text x={x as number} y={(y as number) + 3} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={42} fill="#140b05">{t}</text><text x={x as number} y={y as number} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={42} fill="#ecd2ab">{t}</text></g>)}</g> : null}
      <g clipPath="url(#sh1101)"><rect x={100} y={210} width={X1 - 100} height={Y1 - 210} fill={M.paper} opacity={z} />
        {pencil('timing', 206, 560, 'a', 0, -8)}{pencil('what happens eventually', 690, 310, 'b', 0, -1)}{pencil('two things at once', 690, 900, 'c', 0, 1)}{pencil('input', 1152, 500, 'c', 22, 5)}{pencil('output', 1152, 568, 'c', 30, 5)}</g>
      <g clipPath="url(#fr1101)"><g transform={tf(v)}><Face dim={0.05} /><Wall plate={() => 1} verdict={() => 1} rope={i => V.account_tool[IDS[i]] === 'Proved' ? 1 : 0} /></g></g>
      <rect x={fx} y={fy} width={fw} height={fh} fill="none" stroke={M.ink} strokeWidth={6} opacity={z} />
      {lift > 0 ? <polygon points={`${X1},${Y1 - L} ${X1 - L},${Y1} ${X1 - L * 0.86},${Y1 - L * 0.86}`} fill="#d9d1be" stroke="#a89f8a" strokeWidth={3} strokeLinejoin="round" /> : null}
    </Svg>
    {z > 0.3 ? <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 200, background: 'linear-gradient(180deg, rgba(20,16,12,0.85), rgba(20,16,12,0))', opacity: z}} /> : null}
    <H>The edges</H>
    <Pane x={1300} y={300} w={540} at="one" s={34}>one operation at a time</Pane>
    <Pane x={1300} y={410} w={540} at="risk" s={34} c={C.red}>a risk that no tool removes: you approve the wrong meaning</Pane>
    <Pane x={1300} y={590} w={540} at="rev" d={50} s={34} c={C.red}>a flawless proof,<br />about the wrong thing</Pane>
    <Pane x={1300} y={770} w={540} at="sol" s={34}>left to trust: the reviewer, Verus and its solver</Pane>
  </>;
};

// ================================================================ S1102 A better sentence
export const S1102: React.FC = () => {
  const S = useS();
  const T = V.account_tool, good = (i: number) => T[IDS[i]] === 'Proved', trust = (i: number) => T[IDS[i]].startsWith('Proved with');
  const close = view(1060, 1330, 3.1, 960, 560), back = io(S, 'w', 40, 12), v = between(FULL, close, back);
  const ver = (i: number) => lin(S, 'go', 12, i * 7), talk = S.on('g');
  const foc = (i: number) => { if (!talk) return 1; const a = lin(S, 'g', 10), b = lin(S, 'n', 10), c = lin(S, 'w', 10); const g = good(i) ? 1 : 0; return lerp(lerp(lerp(1, g ? 1 : 0.22, a), g || trust(i) ? 0.22 : 1, b), 1, c); };
  const chalk = (i: number) => (S.on('nq') ? lin(S, 'nq', 34, i * 3) : 0);
  const [bx, by] = AT.W3, fresh = curve([[bx + 112, by + 62], [bx + 140, by + 10], [bx + 126, by - 50], [bx + 150, by - 104]]), draw = lin(S, 'w', 20, 46);
  const line = (t: string, k: string, c: string) => S.on(k) ? <span key={k} style={{opacity: lin(S, k, 10), color: c}}>{t}</span> : null;
  return <>
    <Svg>
      <g transform={tf(v)}><Face /><rect x={-2400} y={-600} width={8400} height={3300} fill="#ffe3b0" opacity={0.07 * lin(S, 't0', 40)} />
        <Wall chalk={chalk} chalkO={i => foc(i) * (1 - 0.72 * back)} plate={i => S.on('nq') ? lin(S, 'nq', 10, 10 + i * 3) * foc(i) : 0} verdict={ver} bs={lerp(2.1, 1.6, back)} bolt={() => ({glow: win(S, 'keep', 'nq', 16)})} rope={i => S.on('go') && good(i) ? ez(S, 'go', 20, i * 7 + 8) * (foc(i) > 0.9 ? 1 : 0) * (1 - back) : 0} />
        {S.on('go') ? IDS.map((id, i) => { const p = pulse(S, 'go', 22, i * 7); return p > 0 ? <rect key={id} x={COL(i) - 205} y={TOP - 292} width={410} height={204} rx={26} fill="none" stroke={M.ropeHi} strokeWidth={14} opacity={p} /> : null; }) : null}
        {back > 0.3 ? <Engraved o={clamp01((back - 0.3) * 2)} /> : null}
        {draw > 0 ? <><Dots c={fresh} p={draw} gap={11} r={3} /><Plate x={fresh.at(1)[0] + 4} y={fresh.at(1)[1] - 20} w={96} h={40} p={0} o={lin(S, 'w', 10, 60)} /></> : null}
      </g>
      <rect x={0} y={930} width={1920} height={100} fill="#14161a" opacity={0.75 * lin(S, 'ask', 12)} />
    </Svg>
    <Pane x={96} y={900} at="t0" d={6} s={36} o={1 - lin(S, 'nq', 8)}>“It's verified”<span style={{opacity: lin(S, 'keep', 10)}}>: the code keeps its promises</span></Pane>
    <Pane x={96} y={900} at="nq" d={10} s={36} c={C.gold} o={1 - lin(S, 'ask', 8, -6)}>were those the promises people needed?</Pane>
    {S.on('ask') && !S.on('g') ? <div style={{position: 'absolute', left: 96, top: 950, fontFamily: FONT, fontSize: 40, fontWeight: 700, color: C.text, opacity: lin(S, 'ask', 10, 6)}}>what's guaranteed, not what the code happens to do today</div> : null}
    {talk ? <div style={{position: 'absolute', left: 96, top: 942, display: 'flex', gap: 34, fontFamily: FONT, fontSize: 52, fontWeight: 800}}>{line('These are guaranteed.', 'g', C.green)}{line("These aren't.", 'n', C.red)}{line("Here's why.", 'w', C.text)}</div> : null}
  </>;
};
