// The number, and keeping it true (S0801 to S0902).
import React from 'react';
import {pixelDissolve} from '@remotion/effects/pixel-dissolve';
import {C, FONT, H, MONO, Ring, Svg, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {M} from '../palette';
import {IDS, V} from '../values';
import {AT, COL, FOOT, Face, LOW, ROUTES, TOP, Wall, scr, tf, view} from '../wall';
import {Seal} from './b';
import {Bolt, Chalk, Curve, Dots, P2, Pane, Plate, Rope, SHORT, Shelf, Strip, Tab, Tag5, Tick, Tx, VCOL, clamp01, crv, ez, io, lerp, lin, mix, pulse, since, steps, swing} from '../motifs';

const T = V.account_tool;
const count = (v: string) => IDS.filter(i => T[i] === v).length;
/** the small plate both number scenes use */
const Small: React.FC<{id: string; x: number; y: number; p?: number; o?: number; rot?: number; w?: number}> = ({id, x, y, p = 1, o = 1, rot = 0, w = 164}) =>
  <Plate x={x} y={y} w={w} h={118} t={SHORT[T[id]]} c={VCOL(T[id])} p={p} s={25} num={undefined} o={o} rot={rot} />;

// ================================================================ S0801 What's the score?
const CUE: Record<string, string> = {'Proved': 'p', 'Proved with trusted dependencies': 'tr', 'Domain gap': 'g', 'Contradicted': 'c', 'Unknown': 'u', 'Unmapped': 'm', 'Out of scope': 'o'};
const TALLY: [string, string][] = [['Proved', 'Proved'], ['on trust', 'Proved with trusted dependencies'], ['Domain gap', 'Domain gap'], ['Contradicted', 'Contradicted'], ['Unknown', 'Unknown'], ['Unmapped', 'Unmapped'], ['Out of scope', 'Out of scope']];
export const S0801: React.FC = () => {
  const S = useS();
  const X = (i: number) => 150 + i * 180;
  return <>
    <Svg>
      {IDS.map((id, i) => { const d = io(S, 't0', 26, 4 + i * 4), y = lerp(310, 470, d), un = lin(S, 't0', 10, 34 + i * 4); return <g key={id}>
        {un < 1 ? <g opacity={1 - un}><Rope d={`M ${X(i)} 240 L ${X(i)} ${y - 60}`} w={8} /></g> : null}
        <Tx x={X(i)} y={y - 78} s={27} c={C.dim} mono o={un}>{id}</Tx>
      </g>; })}
      <Shelf x={60} y={538} w={1800} h={46} seed="row" />
      {IDS.map((id, i) => { const d = io(S, 't0', 26, 4 + i * 4), k = CUE[T[id]], nth = IDS.filter(q => T[q] === T[id]).indexOf(id); return <Small key={id} id={id} x={X(i)} y={lerp(310, 470, d)} p={lin(S, k, 12, nth * 6)} />; })}
    </Svg>
    <H>What's the score?</H><Strip on={6} />
    <div style={{position: 'absolute', left: 60, width: 1800, top: 640, display: 'flex', justifyContent: 'space-between'}}>
      {TALLY.map(([t, v]) => <div key={t} style={{opacity: lin(S, CUE[v], 12, 4), width: 240, textAlign: 'center', fontFamily: FONT, background: rgba('#15171c', 0.93), border: `3px solid ${VCOL(v)}`, borderRadius: 14, padding: '8px 0 12px'}}><div style={{fontSize: 58, lineHeight: '64px', fontWeight: 800, color: VCOL(v)}}>{count(v)}</div><div style={{fontSize: 28, fontWeight: 700, color: C.text}}>{t}</div></div>)}
    </div>
    {S.on('num') ? <div style={{position: 'absolute', left: 560, top: 850, opacity: lin(S, 'num', 12), display: 'flex', alignItems: 'center', gap: 26, fontFamily: FONT, fontSize: 38, fontWeight: 700, color: C.text}}>one number:<div style={{width: 250, height: 96, border: `4px dashed ${M.chalk}`, borderRadius: 16, background: rgba('#15171c', 0.6)}} /></div> : null}
    <Ring x={1400} y={890} r={62} />
  </>;
};

// ================================================================ S0802 Four of nine
export const S0802: React.FC = () => {
  const S = useS();
  const [k, n, pc] = V.headline, [tk, tn, tpc] = V.trusted;
  const oos = IDS.filter(i => T[i] === 'Out of scope'), counted = IDS.filter(i => !oos.includes(i));
  const order = [...counted.filter(i => T[i] === 'Proved'), ...counted.filter(i => T[i].startsWith('Proved with')), ...counted.filter(i => !T[i].startsWith('Proved'))];
  const x0 = 130, u = 178, X = (j: number) => x0 + u * (j + 0.5), Y = 470, ty = 566;
  const go = io(S, 't0', 34, 8), pull = io(S, 't0', 50, 6);
  const tapeEnd = x0 + u * n * pull, push = S.on('nev') ? io(S, 'nev', 20) * (1 - io(S, 'nev', 16, 34)) : 0;
  const lift = io(S, 't0', 30, 2);
  return <>
    <Svg>
      {order.map((id, j) => { const i0 = IDS.indexOf(id), x = lerp(150 + i0 * 180, X(j), go), trust = T[id].startsWith('Proved with'), und = !T[id].startsWith('Proved'), hot = und ? pulse(S, 'in', 40, (j - 5) * 8) : 0;
        return <g key={id}>{hot > 0 ? <rect x={x - 94} y={Y - 72} width={188} height={144} rx={22} fill="none" stroke={M.chalk} strokeWidth={6} opacity={hot} /> : null}
          <Small id={id} x={x - (trust ? push * 34 : 0)} y={Y} rot={trust ? -push * 9 : 0} /><Tx x={x} y={Y - 80} s={26} c={C.dim} mono>{id}</Tx></g>; })}
      {oos.map(id => { const i0 = IDS.indexOf(id); return <g key={id}><Small id={id} x={lerp(150 + i0 * 180, 1690, lift)} y={lerp(Y, 250, lift)} o={lerp(1, 0.8, lift)} /><Tx x={lerp(150 + i0 * 180, 1576, lift)} y={lerp(Y - 80, 259, lift)} s={26} c={C.dim} mono>{id}</Tx><Seal x={1772} y={304} s={0.62} p={lin(S, 'out', 12, 26)} /></g>; })}
      {/* the tape: one unit a plate, its case travelling right as it's pulled out */}
      <g><rect x={x0} y={ty} width={Math.max(0, tapeEnd - x0)} height={58} fill="#e9cf6a" stroke="#8c6a24" strokeWidth={3} />
        <rect x={x0} y={ty} width={Math.max(0, Math.min(u * k, tapeEnd - x0))} height={58} fill={M.ok} opacity={0.75 * lin(S, 't0', 14, 48)} />
        {Array.from({length: n * 4 + 1}, (_, i) => { const x = x0 + i * u / 4; return x > tapeEnd ? null : <line key={i} x1={x} y1={ty} x2={x} y2={ty + (i % 4 ? 14 : 30)} stroke={M.ink} strokeWidth={i % 4 ? 2 : 4} />; })}
        {Array.from({length: n}, (_, i) => x0 + (i + 1) * u <= tapeEnd + 1 ? <text key={i} x={x0 + (i + 1) * u - 12} y={ty + 46} textAnchor="end" fontFamily={MONO} fontWeight={800} fontSize={28} fill={M.ink}>{i + 1}</text> : null)}
        <path d={`M ${x0} ${ty - 14} V ${ty + 72}`} stroke={M.steelDk} strokeWidth={14} strokeLinecap="round" />
        <g transform={`translate(${tapeEnd + 4},${ty - 22})`}><rect x={0} y={0} width={110} height={104} rx={18} fill={M.rope} stroke={M.ropeLo} strokeWidth={5} /><circle cx={56} cy={52} r={30} fill={M.ropeLo} /><circle cx={56} cy={52} r={12} fill={M.steel} /></g>
        {/* the lock: it clamps at the green, and turns the lilac plate back */}
        {S.on('t0', 50) ? <g transform={`translate(${x0 + u * k},${ty})`} opacity={lin(S, 't0', 10, 50)}><path d="M -14 -126 L 4 -126 L 4 86 L -14 86 Z" fill={C.red} stroke="#7c2c25" strokeWidth={3} /><circle cx={-5} cy={96} r={17} fill={C.red} stroke="#7c2c25" strokeWidth={3} /></g> : null}
      </g>
    </Svg>
    <H>Four of nine</H><Strip on={6} />
    <div style={{position: 'absolute', left: 100, top: 712, fontFamily: FONT, fontWeight: 800, color: M.ok, fontSize: 92, lineHeight: 1.1}}><span style={{opacity: lin(S, 't0', 12, 30)}}>{k} of {n}</span><span style={{opacity: lin(S, 'pct', 12)}}> = {pc}%</span></div>
    <Pane x={1000} y={732} at="tr" s={42} c={M.trust}><b style={{color: M.trust}}>on trust: {tk} of {tn} = {tpc}%</b></Pane>
    <Pane x={1000} y={206} at="out" s={28}>not judged here, with a<br />signed approval saying so</Pane>
    <Pane x={1000} y={836} at="nev" s={32} c={C.red}>the two are never added together</Pane>
    <Pane x={100} y={836} at="in" s={30}>still counted: what's undecided, or can't be expressed</Pane>
    <Pane x={100} y={926} at="low" s={34} c={C.gold}>lower than you'd like, and safe to repeat</Pane>
  </>;
};

// ================================================================ S0803 And the other way round
export const S0803: React.FC = () => {
  const S = useS();
  const v = view(1060, 140, 0.44, 1230, 280);
  // the first bolt comes out on {take} and goes back; the second comes out on {none} and goes back on {sup}
  const a = io(S, 'take', 30, 6) * (1 - io(S, 'none', 22, -24)), b = io(S, 'none', 30, 8) * (1 - io(S, 'sup', 24));
  const sag = S.on('fall') ? io(S, 'fall', 24) * (1 - io(S, 'none', 18, -14)) : 0;
  const hit = V.falls.W3.map(r => IDS.indexOf(r)), none = V.falls.W2.length === 0;
  const out = (id: string, p: number) => p <= 0 ? {} : {pull: p * 2.1, glow: p};
  const q2 = scr(v, AT.W2), q3 = scr(v, AT.W3);
  return <>
    <Svg>
      <g transform={tf(v)}><Face dim={0.1} />
        <Wall only={['R1', 'R2', 'R3', 'R4', 'R5']} chalkO={i => T[IDS[i]] === 'Proved' ? 1 - 0.75 * (hit.includes(i) ? sag : 0) : 0.28} rope={i => T[IDS[i]] === 'Proved' ? 1 : 0} sag={i => hit.includes(i) ? sag * 1.6 : 0}
          plate={() => 1} verdict={() => 1} plateRot={i => hit.includes(i) ? sag * 13 + swing(S, 'fall', 9, 10, 0.3) * (sag > 0 ? 1 : 0) : 0} plateY={i => hit.includes(i) ? sag * 46 : 0} bs={2.5}
          bolt={id => id === 'W3' ? out('W3', a) : id === 'W2' ? out('W2', b) : {}} />
      </g>
      {a > 0.1 ? <Tab x={q3[0] + 90} y={q3[1] + 20} a="start" t="one promise out" s={27} o={a} /> : null}
      {b > 0.1 && none ? <Tab x={q2[0] + 90} y={q2[1] + 20} a="start" t="nothing stirs" s={27} o={b} /> : null}
      {S.on('sup') ? <g transform={`translate(${q2[0] + 56},${q2[1] - 46})`}><Chalk d="M 0 14 C 2 -14 44 -14 42 12 C 40 32 20 30 20 52 M 20 72 l 1 2" w={9} p={lin(S, 'sup', 18, 14)} /></g> : null}
    </Svg>
    <H>And the other way round</H><Strip on={6} />
    <Tag5 x={100} y={206} at="t0" d={6} s={30} />
    <Pane x={100} y={300} w={570} at="take" s={33}>take one promise out of the contract</Pane>
    <Pane x={100} y={440} w={570} at="fall" s={33} c={C.red}><b style={{color: C.red}}>{V.falls.W3.join(', ')}</b> falls: that's who needed it</Pane>
    <Pane x={100} y={535} w={570} at="none" d={26} s={33}>take another: nothing falls</Pane>
    <Pane x={100} y={630} w={570} at="sup" d={6} s={33}>superfluous?</Pane>
    <Pane x={100} y={725} w={570} at="or" s={33} c={C.gold}>or a requirement that nobody wrote down?</Pane>
    <Illus x={1200} y={56} />
  </>;
};

// ================================================================ S0901 An approval belongs to one text
type Slip = {id: string; x: number; y: number; w: number; a: React.ReactNode; b: React.ReactNode; mono?: boolean};
const A = V.approve;
const SW = 400, SH = 150;
const SLIPS: Slip[] = [
  {id: 'balance', x: 100, y: 300, w: SW, a: 'balance', b: 'the money in the account now', mono: true},
  {id: 'excess_withdrawal', x: 560, y: 300, w: 560, a: 'excess_withdrawal', b: '', mono: true},
  {id: 'account_open', x: 1180, y: 300, w: SW, a: 'account_open', b: 'opened, not closed since', mono: true},
  {id: 'R1', x: 100, y: 600, w: 320, a: 'R1 formula', b: 'balance'}, {id: 'R2', x: 460, y: 600, w: 340, a: 'R2 formula', b: 'excess_withdrawal'},
  {id: 'R3', x: 840, y: 600, w: 340, a: 'R3 formula', b: 'excess_withdrawal'}, {id: 'R4', x: 1220, y: 600, w: 360, a: 'R4 formula', b: 'account_open'},
  {id: 'bind balance', x: 100, y: 830, w: 420, a: 'binding', b: 'balance → balance()'}, {id: 'bind excess_withdrawal', x: 560, y: 830, w: 560, a: 'binding', b: 'excess_withdrawal → withdraw()'},
  {id: 'bind account_open', x: 1160, y: 830, w: 420, a: 'binding', b: 'account_open → is_open()'},
];
export const S0901: React.FC = () => {
  const S = useS();
  const by = Object.fromEntries(SLIPS.map(s => [s.id, s])), src = by[A.term];
  const lost = (id: string) => id === A.term ? lin(S, 'lap', 30) : A.lapse.includes(id) ? lin(S, 'all', 30, A.lapse.indexOf(id) * 12) : 0;
  const n = since(S, 'mon', 10), typed = S.on('mon', 10) ? Math.min(A.new.length, Math.floor(A.old.length - 1 + Math.max(0, n - 10) / 1.6)) : 0;
  const meaning = S.on('mon', 10) ? A.new.slice(0, typed) : A.old;
  const links: [string, string][] = Object.entries(A.uses).flatMap(([k, u]) => by[k] && by[u[0]] ? u.filter(t => by[t]).map(t => [t, k] as [string, string]) : u.filter(t => by[t] && by[k]).map(t => [t, k] as [string, string]));
  return <>
    <Svg>
      {links.map(([a, b]) => { const A0 = by[a], B = by[b], hot = a === A.term ? lin(S, 'all', 16) : 0, low = B.y > 700; const lx = a === 'balance' ? 440 : a === 'account_open' ? 1200 : 820, x1 = low ? lx : A0.x + A0.w / 2, x2 = low ? lx : B.x + B.w / 2;
        return <path key={a + b} d={`M ${x1} ${A0.y + SH} C ${x1} ${A0.y + SH + 90}, ${x2} ${B.y - 90}, ${x2} ${B.y}`} fill="none" stroke={hot ? mix('#c9b48a', C.red, hot) : '#c9b48a'} strokeWidth={hot ? 8 : 5} opacity={lin(S, 't0', 16, 14)} />; })}
    </Svg>
    <H>An approval belongs to one text</H>
    {SLIPS.map((s, i) => { const l = lost(s.id), main = s.id === A.term; return <div key={s.id} style={{position: 'absolute', left: s.x, top: s.y, width: s.w, height: main ? SH + 34 : SH, boxSizing: 'border-box', background: M.paper, border: `4px solid ${l > 0 ? mix(M.paperLo, C.red, l) : M.paperLo}`, borderRadius: 8, boxShadow: '0 10px 26px rgba(0,0,0,0.45)', padding: '14px 18px', color: M.ink, fontFamily: FONT, opacity: lin(S, 't0', 10, i * 2)}}>
      <div style={{fontFamily: s.mono ? MONO : FONT, fontWeight: 800, fontSize: 28}}>{s.a}</div>
      <div style={{fontSize: main ? 26 : 24, fontWeight: 600, lineHeight: 1.22, marginTop: 6, fontFamily: s.mono ? FONT : MONO, paddingRight: s.mono && !main ? 0 : 0, width: main ? 440 : undefined, letterSpacing: s.mono ? 0 : -1}}>{main ? <>{meaning.slice(0, A.old.length - 1)}<b style={{color: '#b3372c'}}>{meaning.slice(A.old.length - 1)}</b></> : /^R/.test(s.id) ? A.uses[s.id].filter(u => by[u]).map(u => <div key={u}>{u}</div>) : s.b}</div>
    </div>; })}
    {SLIPS.map(s => { const l = lost(s.id); return l >= 1 ? null : <Fx key={s.id} x={s.x + s.w - 92} y={s.y - 36} w={110} h={110} effects={l > 0 ? [pixelDissolve({progress: l, columns: 22, rows: 22, seed: 7, feather: 0.1})] : []}><svg width={110} height={110} style={{opacity: lin(S, 't0', 10, 18)}}><Seal x={55} y={55} s={0.8} /></svg></Fx>; })}
    <div style={{position: 'absolute', left: 100, top: 222, fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim}}>words<span style={{opacity: lin(S, 'mon', 10), color: C.text}}>: a month later, one meaning changes</span></div>
    {A.lapse.concat(A.term).map(id => { const s = by[id], l = lost(id); return l >= 1 ? <div key={id} style={{position: 'absolute', left: s.x + s.w - 190, top: s.y - 24, fontFamily: FONT, fontSize: 25, fontWeight: 800, color: '#fff', background: '#b3372c', borderRadius: 8, padding: '5px 12px'}}>back to review</div> : null; })}
    {S.on('fp') ? <div style={{position: 'absolute', left: 1610, top: 300, width: 250, opacity: lin(S, 'fp', 12), fontFamily: FONT, color: C.text, background: rgba('#15171c', 0.95), border: `2.5px solid ${C.gold}`, borderRadius: 14, padding: '18px 20px', boxSizing: 'border-box', fontWeight: 700, fontSize: 28}}>
      <div style={{color: C.gold}}>fingerprint</div><div style={{marginTop: 18, color: C.dim, fontSize: 26}}>you saw</div><div style={{fontFamily: MONO, fontSize: 32}}>{A.fpOld}…</div>
      <div style={{marginTop: 14, color: C.dim, fontSize: 26}}>it's now</div><div style={{fontFamily: MONO, fontSize: 32, color: C.red, opacity: lin(S, 'fp', 10, 16)}}>{A.fpNew}…</div></div> : null}
    <Pane x={1610} y={640} w={250} at="rest" s={28} c={C.green}>the rest stays approved</Pane>
    <Illus x={1600} y={56} t="for example" />
  </>;
};

// ================================================================ S0902 On every change
export const S0902: React.FC = () => {
  const S = useS();
  const v = LOW, lost = IDS.indexOf('R4'), touched = ['R2', 'R4', 'R10'].map(i => IDS.indexOf(i));
  // three mornings: an edge of shade crosses the wall, then the light comes back behind it
  const dawn = (k: string, d = 0) => S.on(k, d) ? clamp01(since(S, k, d) / 70) : 0;
  const days = [dawn('t0', 10), dawn('only'), dawn('fail', -14)];
  const climb = (k: string, d: number) => (i: number) => touched.includes(i) && S.on(k, d) ? io(S, k, 46, d + touched.indexOf(i) * 8) : null;
  const day3 = S.on('fail', 10), bag = (i: number): number | null => day3 ? (touched.includes(i) ? (i === lost ? 0.62 : 0.94) * io(S, 'fail', 46, 10 + touched.indexOf(i) * 6) : null) : climb('only', 24)(i) === null ? null : 0.94 * (climb('only', 24)(i) as number);
  const fall = lin(S, 'fail', 12, 66), flag = ez(S, 'fail', 22, 70), dim = 0.55 * lin(S, 'rep', 20);
  const fresh = (i: number) => touched.includes(i) && S.on('only', 4) && !S.on('only', 34) ? lin(S, 'only', 26, 6) : 1;
  const rows: [string, string][] = [['versions', 'the tool, Verus, the solver'], ['inputs', 'the crate and its requirements'], ['every question to a model', 'and its answer']];
  return <>
    <Svg>
      <g transform={tf(v)}><Face dim={0.08} />
        <Wall plate={() => 1} verdict={i => i === lost ? 1 - fall : 1} chalk={fresh} chalkO={i => touched.includes(i) || !S.on('only') ? 1 : 0.35} bag={bag} bell={i => touched.includes(i) && (S.on('only')) ? [i === lost && day3 ? 0 : swing(S, day3 ? 'fail' : 'only', 22, day3 ? 60 : 76), 0] : null} />
        {flag > 0 ? <g transform={`translate(${COL(lost) + 10},${TOP - 280})`}><rect x={-10} y={-190 * flag} width={18} height={190 * flag + 20} fill={M.wood} /><path d={`M 8 ${-190 * flag} q 60 ${-26 + Math.sin(S.f * 0.2) * 12} 130 0 t 130 0 v 120 q -70 ${26 + Math.sin(S.f * 0.2) * 12} -130 0 t -130 0 Z`} fill={C.red} stroke="#7c2c25" strokeWidth={6} opacity={flag} /></g> : null}
        {days.map((d, i) => d > 0 && d < 1 ? <g key={i} transform={`translate(${lerp(-5200, 5400, d)},0)`}><polygon points="-1500,-600 1500,-600 1000,2700 -2000,2700" fill="#07080a" opacity={0.62} /><polygon points="1500,-600 1900,-600 1400,2700 1000,2700" fill="#07080a" opacity={0.28} /><polygon points="-1500,-600 -1900,-600 -2400,2700 -2000,2700" fill="#f3b36a" opacity={0.14} /></g> : null)}
      </g>
      {dim > 0 ? <rect width={1920} height={1080} fill="#14161a" opacity={dim} /> : null}
    </Svg>
    <H>On every change</H><Tag5 x={1000} y={122} at="t0" d={6} s={28} />
    {!S.on('rep') ? <><Pane x={790} y={948} at="only" s={32} o={1 - lin(S, 'fail', 8, 40)}>only what was touched is checked again</Pane>
      <Pane x={790} y={948} at="fail" d={50} s={32} c={C.red}>a lost “Proved”: <b style={{color: C.red}}>the build fails</b></Pane></> : null}
    {S.on('rep') ? <div style={{position: 'absolute', left: 460, top: 420, width: 1000, background: '#15171c', border: `3px solid ${M.steel}`, borderRadius: 18, padding: '26px 34px', boxSizing: 'border-box', opacity: lin(S, 'rep', 12), fontFamily: FONT, color: C.text, boxShadow: '0 24px 60px rgba(0,0,0,0.6)'}}>
      <div style={{fontSize: 38, fontWeight: 800}}>the record of one run</div>
      {rows.map(([a, b], i) => <div key={a} style={{display: 'flex', gap: 18, alignItems: 'center', height: 64, fontSize: 32, fontWeight: 600, opacity: lin(S, 'kept', 10, i * 22)}}><svg width={36} height={36}><Tick x={18} y={20} s={32} c={C.green} /></svg><b>{a}</b><span style={{color: C.dim}}>{b}</span></div>)}
      <div style={{marginTop: 16, height: 110, opacity: lin(S, 'yr', 12), borderTop: `2px solid ${C.line}`, paddingTop: 16, fontSize: 33, fontWeight: 700, color: C.gold}}>a year on: run it again<br /><span style={{color: C.text}}>the same verdicts, and no model is asked</span></div>
    </div> : null}
    <Illus x={1680} y={56} />
  </>;
};
