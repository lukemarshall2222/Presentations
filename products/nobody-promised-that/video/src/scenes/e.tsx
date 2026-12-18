// Nine answers (S0601 to S0609).
import React from 'react';
import {snowFall} from '@remotion/effects/snow-fall';
import {C, FONT, H, MONO, Ring, Svg, rgba, rnd, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {M} from '../palette';
import {V} from '../values';
import {AT, BARE, COL, Face, ROUTES, TOP, Wall, between, scr, tf, view} from '../wall';
import {Emboss} from './c';
import {Bag, Bell, Biner, Bolt, Chalk, Clicker, Code, Coin, Cross, Dots, P2, Pane, Plate, PlateH, Req, Rope, Shelf, Strip, Tab, Tag5, Tick, Tin, Tx, VCOL, clamp01, crv, curve, ez, io, lerp, lin, mix, pulse, since, steps, swing, win} from '../motifs';

// ================================================================ S0601 The first one that fits
const SLOTS: [string, string, string, number][] = [['Out of scope?', 'Out of scope', '', 62], ['Unmapped?', 'Unmapped', '', 70], ['Vacuous?', 'Vacuous', '', 78], ['Proved?', 'Proved', 'trust', 86], ['Domain gap?', 'Domain gap', '', 94], ['Contradicted?', 'Contradicted', '', 102], ['Too weak?', 'Too weak', '', 110], ['otherwise', 'Unknown', '', 122]];
export const S0601: React.FC = () => {
  const S = useS();
  const X = (i: number) => 238 + i * 206, yr = (x: number) => 372 + (x - 130) * 0.115, goal = 5;
  const u = S.on('ord') ? clamp01(since(S, 'ord', 10) / Math.max(30, S.at('fits') - S.at('ord') - 6)) : 0, drop = S.on('fits') ? clamp01(since(S, 'fits', -4) / 22) : 0;
  const cx = lerp(150, X(goal), u * u * 0.4 + u * 0.6), cy = yr(cx) - 34 + 220 * drop * drop;
  return <>
    <H>The first one that fits</H><Strip on={5} />
    <Svg>
      {SLOTS.map(([, v, sub, w], i) => { const p = ez(S, 'nine', 14, i * 4), hot = (i === 2 && S.on('imp') && !S.on('ten')) || (i === goal && drop >= 1 && !S.on('imp')); const x = X(i), y0 = yr(x); return p <= 0 ? null : <g key={i} opacity={p}>
        <path d={`M ${x - w / 2 - 9} ${y0 + 14} V 742 M ${x + w / 2 + 9} ${y0 + 14} V 742`} stroke={M.steelLo} strokeWidth={8} /><rect x={x - w / 2 - 5} y={y0 + 14} width={w + 10} height={728 - y0} fill="#14171b" opacity={0.85} /><rect x={x - w / 2 + 6} y={y0 + 20} width={10} height={716 - y0} fill="#fff" opacity={0.08} />
        <Plate x={x} y={790} w={192} h={92} t={[v]} c={VCOL(v)} s={28} />{sub ? <Plate x={x} y={888} w={192} h={80} t={['on trust']} c={M.trust} s={28} /> : null}
        {hot ? <rect x={x - 104} y={736} width={208} height={108} rx={22} fill="none" stroke={M.ropeHi} strokeWidth={8} /> : null}
        <Tx x={x} y={716} s={34} c={C.text} mono o={lin(S, 'ord', 8, i * 6)}>{i + 1}</Tx>
      </g>; })}
      {/* the sloping rail, broken at each slot */}
      <g opacity={lin(S, 't0', 10)}>{[...SLOTS.map((s, i) => [i ? X(i - 1) + SLOTS[i - 1][3] / 2 : 120, X(i) - s[3] / 2]), [X(7) + 61, 1850]].map(([a, b], i) => <g key={i}><path d={`M ${a} ${yr(a)} L ${b} ${yr(b)}`} stroke={M.brassLo} strokeWidth={22} /><path d={`M ${a} ${yr(a) - 5} L ${b} ${yr(b) - 5}`} stroke={M.brass} strokeWidth={11} /></g>)}<path d={`M 120 ${yr(120) - 96} L 1850 ${yr(1850) - 96}`} stroke={M.brass} strokeWidth={7} opacity={0.5} /></g>
      {S.on('ord') && drop < 1 ? <g transform={`rotate(${cx * 1.4},${cx},${cy})`}><Coin x={cx} y={cy} r={31} t="" /><path d={`M ${cx} ${cy - 14} V ${cy + 14}`} stroke={M.ink} strokeWidth={5} /></g> : null}
      {drop >= 1 && !S.on('imp') ? <Coin x={X(goal)} y={650} r={31} /> : null}
      {S.on('ten') ? Array.from({length: 10}, (_, i) => { const q = ez(S, 'ten', 22, i * 3), x = lerp(-60, 480 - i * 74 + 330, q); return <Coin key={i} x={x} y={yr(x) - 34} r={34} t={String(i + 1)} />; }) : null}
    </Svg>
    <Pane x={100} y={926} at="ord" s={32}>asked in this order: <b style={{color: M.ropeHi}}>the first one that fits</b></Pane>
    <Pane x={900} y={926} at="imp" s={32} c={C.gold}>an impossible start (3) goes before Proved (4)</Pane>
    <Illus x={S.on('ord') && !S.on('ten') ? 1080 : 1200} y={56} t={S.on('ord') && !S.on('ten') ? 'illustration · for example' : 'illustration'} />
  </>;
};

// ================================================================ S0602 Proved, and proved on trust
export const S0602: React.FC = () => {
  const S = useS();
  const pan = io(S, 'st', 44), v = between(view(COL(1), 1010, 0.5, 1390, 600), view(COL(6), 1010, 0.5, 1390, 600), pan);
  const c2 = ROUTES.R2, c7 = ROUTES.R7, u2 = S.on('t0') ? io(S, 't0', Math.max(60, S.at('pr') - 12), 8) : 0, u7 = S.on('says') ? io(S, 'says', 74) : 0;
  const at = (c: typeof c2, u: number) => c.at(lerp(0.02, 0.93, u)), b2 = at(c2, u2), b7 = at(c7, u7), top = (i: number): P2 => [COL(i), TOP - 30];
  const tag = lin(S, 'tr', 12);
  return <>
    <Svg><g transform={tf(v)}><Face dim={0.15} />
      <Wall bs={2} dot={1.6} chalkO={i => (i === 1 ? 1 - 0.84 * pan : i === 6 ? 0.16 + 0.84 * pan : 0.16)} bolt={id => ({c: id === 'S1' && S.on('tr') ? '#b78cd6' : undefined, glow: (id === 'W4' && pulse(S, 't0', 26, 60) > 0 ? pulse(S, 't0', 26, 60) : 0)})}
        plate={i => (i === 1 ? 1 - pan : i === 6 ? pan : 0)} verdict={i => i === 1 ? lin(S, 'pr', 12) : i === 6 ? lin(S, 'diff', 12) : 0} />
      {pan < 1 ? <g opacity={1 - pan}><Bell x={top(1)[0]} y={top(1)[1]} s={1.7} ring={swing(S, 'pr', 26, -8)} waves={S.on('pr', -8) ? clamp01(since(S, 'pr', -8) / 26) : 0} /></g> : null}
      <Bell x={top(6)[0]} y={top(6)[1]} s={1.7} ring={swing(S, 'says', 26, 74)} waves={S.on('says', 74) ? clamp01(since(S, 'says', 74) / 26) : 0} />
      <g opacity={1 - pan}><Rope d={`M ${COL(1) + 90} ${TOP - 40} Q ${b2[0] + 120} ${(b2[1] + TOP) / 2} ${b2[0]} ${b2[1] + 60}`} w={17} /><Bag x={b2[0]} y={b2[1] + 60} s={1.45} rot={Math.sin(u2 * 22) * 5 * (1 - u2)} /></g>
      <Rope d={`M ${COL(6) + 90} ${TOP - 40} Q ${b7[0] + 120} ${(b7[1] + TOP) / 2} ${b7[0]} ${b7[1] + 60}`} w={17} /><Bag x={b7[0]} y={b7[1] + 60} s={1.45} rot={Math.sin(u7 * 22) * 5 * (1 - u7)} />
      {tag > 0 ? <g transform={`translate(${AT.S1[0] + 30},${AT.S1[1] + 60}) rotate(${4 + swing(S, 'tr', 14, 0, 0.3)})`} opacity={tag}><path d="M -10 -10 Q 40 10 60 60" fill="none" stroke="#c9b48a" strokeWidth={7} /><path d="M 50 46 H 640 V 136 H 50 L 14 91 Z" fill={M.paper} stroke="#8b8266" strokeWidth={5} /><text x={345} y={107} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={46} fill={M.ink}>trusted: statement</text></g> : null}
    </g></Svg>
    <H>Proved, and proved on trust</H><Strip on={5} />
    {S.on('st') ? <Req x={100} y={250} w={820} t={V.ears.R7} id="R7" s={33} at="st" d={20} /> : <Req x={100} y={250} w={820} t={V.ears.R2} id="R2" s={33} at="t0" d={6} />}
    {S.on('st') ? <><PlateH x={100} y={470} w={820} v={V.account_tool.R7} at="diff" s={46} /><Pane x={100} y={610} w={820} at="diff" d={14} s={32} c={M.trust}>with the name of what you're trusting: <span style={{fontFamily: MONO}}>statement</span></Pane></>
      : <><PlateH x={100} y={430} w={420} v="Proved" at="pr" s={54} /><Pane x={560} y={448} at="four" s={38} c={C.green}><b>{V.headline[0]}</b> of the {Object.keys(V.account).length} are</Pane></>}
    {S.on('but') ? <Pane x={100} y={760} w={820} at="but" s={32}>the printed line can't be checked: its contract is <b style={{color: M.trust}}>taken on faith</b></Pane> : null}
    <Illus x={1200} y={56} />
  </>;
};

// ================================================================ S0603 Pause: paying into a closed account
const Flip: React.FC<{x: number; y: number; t: string; c: string; p?: number; rot?: number; o?: number}> = ({x, y, t, c, p = 1, rot = 0, o = 1}) => { const k = Math.abs(Math.cos(p * Math.PI)), up = p >= 0.5; return <g transform={`translate(${x},${y}) rotate(${rot}) scale(${p <= 0 || p >= 1 ? 1 : Math.max(0.04, k)},1)`} opacity={o}><rect x={-125} y={-85} width={250} height={170} rx={16} fill="#000" opacity={0.4} transform="translate(8,10)" />{up ? <><rect x={-125} y={-85} width={250} height={170} rx={16} fill={M.paper} stroke={c} strokeWidth={8} /><text y={13} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill={M.ink}>{t}</text></> : <><rect x={-125} y={-85} width={250} height={170} rx={16} fill={M.strapLo} stroke={M.strapHi} strokeWidth={5} /><path d="M -105 -65 L 105 65 M 105 -65 L -105 65 M -105 0 H 105 M 0 -65 V 65" stroke={M.strap} strokeWidth={7} /></>}</g>; };
const DEP = `pub fn deposit(&mut self, amount: u64)
    requires
        old(self).is_open(),
        old(self).balance() + amount <= u64::MAX,`;
export const S0603: React.FC = () => {
  const S = useS();
  return <>
    <H>Paying into a closed account</H><Strip on={5} />
    <Req x={100} y={224} w={1720} t={V.ears.R5} id="R5" s={33} at="r" />
    <Svg>
      <Shelf x={150} y={900} w={560} h={60} seed="dp" /><Tin x={430} y={898} s={1.3} lid={0} coins={0} op="deposit" />
      <g opacity={lin(S, 'r', 12, 14)}><rect x={372} y={619} width={116} height={14} rx={6} fill="#14171b" /><Coin x={430} y={534} r={44} /></g>
      <Flip x={940} y={830} t="proved" c={C.green} rot={-4} o={lin(S, 'q', 10, 6)} /><Flip x={1230} y={830} t="broken" c={C.red} rot={2} o={lin(S, 'q', 10, 18)} /><Flip x={1520} y={830} t="" c={C.gold} p={0} rot={-2} o={lin(S, 'q', 10, 30)} />
    </Svg>
    <Code x={780} y={400} w={1040} code={DEP} s={31} at="d" hl={[{at: 'o', a: 2}]} />
    <Ring x={1745} y={800} r={62} />
    <Illus x={1200} y={56} />
  </>;
};

// ================================================================ S0604 Answer: a gap
export const S0604: React.FC = () => {
  const S = useS();
  const v = view(1905, 1470, 1.02, 1440, 560), push = S.on('gate') ? io(S, 'gate', 24) : 0, bump = pulse(S, 'gate', 12, 24) + pulse(S, 'says', 14, 4) * 0.8;
  const gx = COL(4), gy = 1640;
  return <>
    <Svg><g transform={tf(v)}><Face dim={0.1} />
      <Dots c={ROUTES.R5} gap={34} r={9} seed="R5" /><Bolt x={AT.D1[0]} y={AT.D1[1] - 190} s={1.7} glow={pulse(S, 'nb', 40)} /><Bolt x={1850} y={1080} s={1.7} glow={pulse(S, 'nb', 40, 8)} />
      <Shelf x={gx - 330} y={1890} w={660} h={90} seed="gt" />
      <Rope d={`M ${gx} 1120 V ${gy + 60}`} w={10} o={0} />
      <g transform={`translate(${gx - 20},0)`}><Bag x={0} y={lerp(1716, 1694, push) - bump * 8} s={1.04} /></g>
      {/* the gate across the foot of the route */}
      <g transform={`translate(${gx - 20},${gy - bump * 4})`} opacity={ez(S, 'gate', 14)}>
        <rect x={-268} y={-66} width={34} height={320} rx={5} fill={M.steelDk} stroke="#14161a" strokeWidth={4} /><rect x={234} y={-66} width={34} height={320} rx={5} fill={M.steelDk} stroke="#14161a" strokeWidth={4} />
        <rect x={-240} y={-40} width={480} height={22} fill={M.steelLo} stroke="#14161a" strokeWidth={4} /><rect x={-240} y={34} width={480} height={22} fill={M.steelLo} stroke="#14161a" strokeWidth={4} />
        {Array.from({length: 9}, (_, i) => <g key={i}><rect x={-214 + i * 50} y={-72} width={13} height={132} fill={M.steelLo} stroke="#14161a" strokeWidth={3} /><path d={`M ${-218 + i * 50} -70 l 10 -22 l 10 22 Z`} fill={M.steel} stroke="#14161a" strokeWidth={3} /></g>)}
        <rect x={-118} y={-32} width={236} height={58} rx={9} fill={M.blank} stroke="#14161a" strokeWidth={4} /><text y={9} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={36} fill={M.ink}>is_open()</text>
        <g transform="translate(176,70)"><path d="M -20 -4 V -26 A 20 20 0 0 1 20 -26 V -4" fill="none" stroke={M.steel} strokeWidth={10} /><rect x={-32} y={-8} width={64} height={54} rx={8} fill={M.brass} stroke={M.brassLo} strokeWidth={4} /><circle cy={14} r={7} fill={M.ink} /><path d="M 0 14 V 30" stroke={M.ink} strokeWidth={6} /></g>
      </g>
    </g></Svg>
    <H>A gap</H><Strip on={5} />
    <Req x={100} y={236} w={760} t={V.ears.R5} id="R5" s={30} at={0} />
    <Pane x={100} y={430} w={760} at="nb" s={33}>not broken: it <b>doesn't cover the case</b></Pane>
    <Pane x={100} y={540} w={760} at="says" mono s={29} c={C.red}><span style={{color: C.red}}>precondition not satisfied</span><span style={{fontFamily: FONT, color: C.dim}}>   at the call</span></Pane>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><Flip x={235} y={745} t="Domain gap" c={C.red} p={lin(S, 'dg', 14, -2)} /></svg>
    <PlateH x={400} y={690} w={460} v="Domain gap" at="dg" d={10} s={50} />
    <Pane x={100} y={880} w={760} at="know" s={31} c={C.gold}>who does catch it? Now you know to look</Pane>
    <Illus x={1200} y={56} />
  </>;
};

// ================================================================ S0605 Contradicted, and vacuous
const Dial: React.FC<{x: number; y: number; r: number; v: number; max: number; title: string; marks: number[]; children?: React.ReactNode}> = ({x, y, r, v, max, title, marks, children}) => { const A = (n: number) => (-120 + 240 * n / max) * Math.PI / 180, P = (n: number, k: number): P2 => [Math.sin(A(n)) * r * k, -Math.cos(A(n)) * r * k]; return <g transform={`translate(${x},${y})`}>
  <circle cx={10} cy={16} r={r * 1.14} fill="#000" opacity={0.4} /><circle r={r * 1.14} fill={M.steelLo} stroke={M.steelDk} strokeWidth={6} /><circle r={r * 1.04} fill="#efe9db" stroke={M.steelDk} strokeWidth={4} />
  {marks.map(n => { const a = P(n, 0.86), b = P(n, 0.97), t = P(n, 0.72); return <g key={n}><line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={M.ink} strokeWidth={6} /><text x={t[0]} y={t[1] + 13} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={36} fill={M.ink}>{n}</text></g>; })}
  <text y={r * 0.78} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={32} fill="#4b4f57">{title}</text>
  {children}
  <g transform={`rotate(${-120 + 240 * v / max})`}><path d={`M -10 26 L -5 ${-r * 0.9} L 5 ${-r * 0.9} L 10 26 Z`} fill="#c9473b" stroke="#7f241c" strokeWidth={3} /></g><circle r={22} fill={M.steelDk} />
</g>; };
const arcD = (r: number, a0: number, a1: number) => { const q = (a: number) => [Math.sin(a * Math.PI / 180) * r, -Math.cos(a * Math.PI / 180) * r]; const A = q(a0), B = q(a1); return `M ${A[0]} ${A[1]} A ${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${B[0]} ${B[1]}`; };
export const S0605: React.FC = () => {
  const S = useS();
  const R = 300, pull = S.on('con') && !S.on('bor') ? Math.abs(Math.sin(since(S, 'con') * 0.25)) * 0.7 * Math.exp(-since(S, 'con') / 40) : 0, sw = io(S, 'bor', 24);
  const cnt = S.on('nev') ? (() => { const t = since(S, 'nev', -4) / 34; return t < 1 ? 5 * t * t : 5 - Math.abs(Math.sin((t - 1) * 6)) * 0.45 * Math.exp(-(t - 1) * 3); })() : 0;
  const X = 1330, Y = 630;
  return <>
    <H>Contradicted, and vacuous</H><Strip on={5} />
    <Svg>
      {sw < 1 ? <g opacity={1 - sw} transform={`translate(${-sw * 120},0)`}><Dial x={X} y={Y} r={R} v={pull} max={10} title="opening balance" marks={[0, 2, 4, 6, 8, 10]}>
        <g opacity={lin(S, 't0', 12, 12)}><Chalk d={arcD(R * 1.26, -104, 112)} w={13} c={M.chalk} p={ez(S, 't0', 34, 14)} /></g></Dial>
        {(() => { const a = -120 * Math.PI / 180; return <g><Bolt x={X + Math.sin(a) * R * 0.52} y={Y - Math.cos(a) * R * 0.52} s={1.5} drive={lin(S, 'z', 20)} rot={0} /></g>; })()}
        <Tab x={X + 250} y={Y - R * 1.26 + 2} t="above 0: wanted" s={30} o={lin(S, 't0', 12, 34)} /><Tab x={X - 395} y={Y + 244} t="promised: 0" s={30} c={M.steelHi} o={lin(S, 'z', 12, 14)} /></g> : null}
      {sw > 0 ? <g opacity={sw} transform={`translate(${(1 - sw) * 120},0)`}>
        <rect x={X - 26} y={Y - R * 1.14 - 74} width={52} height={64} rx={10} fill={M.steel} stroke={M.steelDk} strokeWidth={5} /><circle cx={X} cy={Y - R * 1.14 - 92} r={26} fill="none" stroke={M.steelLo} strokeWidth={11} />
        <Dial x={X} y={Y} r={R} v={cnt} max={10} title="count" marks={[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]}>
          {(() => { const q = [Math.sin(6 * Math.PI / 180) * R * 0.86, -Math.cos(6 * Math.PI / 180) * R * 0.86]; return <circle cx={q[0] + 8} cy={q[1]} r={15} fill={M.brass} stroke={M.brassLo} strokeWidth={5} />; })()}
        </Dial>
        <g transform={`translate(${X},${Y})`}><Chalk d={arcD(R * 1.26, 14, 112)} w={13} p={ez(S, 'wh', 30)} /></g>
        <Tab x={X - 70} y={Y - R * 1.26 - 8} a="end" t="limit 5" s={30} c={M.brassHi} line={M.brass} o={lin(S, 'bor', 10, 20)} /><Tab x={X + 250} y={Y - R * 1.26 + 2} t="above the limit" s={30} o={lin(S, 'wh', 12, 14)} /></g> : null}
    </Svg>
    {S.on('bor') ? <><Req x={100} y={250} w={700} t={V2R8} s={33} at="wh" /><Pane x={100} y={440} w={700} at="nev" mono s={34}>count {'<='} limit</Pane><Pane x={100} y={540} w={700} at="so" s={34}>nothing to prove</Pane><PlateH x={100} y={650} w={460} v="Vacuous" at="vac" s={54} /></>
      : <><Req x={100} y={250} w={700} t={V.ears.R8} id="R8" s={33} at="t0" /><Pane x={100} y={440} w={700} at="z" mono s={31}>ensures account.balance() == 0</Pane><PlateH x={100} y={550} w={460} v="Contradicted" at="con" s={54} /></>}
    <Illus x={S.on('bor') ? 1080 : 1200} y={56} t={S.on('bor') ? 'illustration · for example' : 'illustration'} />
  </>;
};
const V2R8 = 'WHILE the count is above the limit, the counter SHALL not increase its count.';

// ================================================================ S0606 Can't be said, or isn't asked
export const S0606: React.FC = () => {
  const S = useS();
  const rings = [860, 1060, 1260, 1460, 1660], y = 520, T = S.on('num') ? clamp01(since(S, 'num') / Math.max(80, S.at('says') - S.at('num') - 10)) : 0;
  const trip = T < 0.8 ? Math.sin(T / 0.8 * Math.PI / 2) : Math.cos((T - 0.8) / 0.2 * Math.PI / 2), lx = 600 + trip * 1080, ly = 610 + 34 * Math.sin(trip * 5 * Math.PI) * (T > 0 && T < 1 ? 1 : 0);
  const two = S.on('two'), o1 = 1 - lin(S, 'two', 12), tk = since(S, 'two', 18), hand = tk * 4.2, off = io(S, 'oos', 40, -4), wp: P2 = [lerp(1060, 1560, off), lerp(430, 580, off) - Math.sin(off * Math.PI) * 130];
  return <>
    <H>Can't be said, or isn't asked</H><Strip on={5} />
    {o1 > 0 ? <div style={{opacity: o1}}>
      <Svg>
        {rings.map((x, i) => <g key={i}><Bolt x={x} y={y - 80} s={1.7} /></g>)}
        {['balance()', 'is_open()', 'withdraw()', 'deposit()', 'statement()'].map((t, i) => <Tab key={t} x={rings[i]} y={y - 190} t={t} mono s={25} />)}
        <Rope d={`M 420 350 Q ${(420 + lx) / 2 - 60} ${ly - 20 + 100 * (1 - trip)} ${lx - 120} ${ly}`} w={9} c="#c9b48a" /><Biner x={lx + 128} y={ly} s={0.9} rot={-90} gate={T > 0 && T < 1 ? Math.abs(Math.sin(T * 24)) * 0.6 : 0} />
        {[0, 1, 2, 3, 4].map(i => { const near = T > 0 && T < 0.8 ? clamp01(1 - Math.abs(lx + 190 - rings[i]) / 90) : 0; return near > 0 ? <Cross key={i} x={rings[i] + 64} y={y - 110} s={30} p={near} /> : null; })}
      </Svg>
      <div style={{position: 'absolute', left: lx - 126, top: ly - 26}}><Emboss t="that amount" k="event" s={34} /></div>
    </div> : null}
    {two ? <Svg><g opacity={lin(S, 'two', 12, 6)}><Bolt x={1060} y={380} s={1.8} /><Bolt x={1380} y={380} s={1.8} /><Bolt x={740} y={380} s={1.8} />
      <Rope d="M 740 440 V 560" w={11} /><Bag x={740} y={566} s={0.85} />
      <Shelf x={1380} y={886} w={400} h={56} seed="nw" /><Tab x={1580} y={966} t="not this wall" s={30} o={lin(S, 'oos', 12)} />
      <g transform={`translate(${wp[0]},${wp[1]})`}><circle r={24} cy={20} fill="none" stroke={M.steel} strokeWidth={10} /><rect x={-14} y={36} width={28} height={26} fill={M.steelLo} /><circle cx={8} cy={180 + 10} r={128} fill="#000" opacity={0.35} /><circle cy={180} r={126} fill={M.steel} stroke={M.steelDk} strokeWidth={6} /><circle cy={180} r={104} fill="#efe9db" stroke={M.steelDk} strokeWidth={4} />
        {Array.from({length: 12}, (_, i) => <line key={i} x1={0} y1={92} x2={0} y2={i % 3 ? 100 : 110} stroke={M.ink} strokeWidth={5} transform={`rotate(${i * 30},0,180)`} />)}<line x1={0} y1={196} x2={0} y2={96} stroke="#c9473b" strokeWidth={7} strokeLinecap="round" transform={`rotate(${Math.min(720, hand)},0,180)`} /><circle cy={180} r={9} fill={M.ink} /></g></g></Svg> : null}
    {two ? <><Req x={100} y={796} w={1180} t={V.ears.R9} id="R9" s={31} at="two" /><Pane x={100} y={700} w={540} at="when" s={32}>contracts say <b>what</b>, not <b>when</b></Pane><PlateH x={100} y={928} w={420} h={84} v="Out of scope" at="oos" s={42} /></>
      : <><Req x={100} y={700} w={1720} t={V.ears.R6} id="R6" s={33} at="by" /><PlateH x={100} y={810} w={440} v="Unmapped" at="unm" s={52} /><Pane x={590} y={828} at="says" s={32}>promised, but the tool can't express it yet</Pane></>}
    <Illus x={1200} y={56} />
  </>;
};

// ================================================================ S0607 Unknown
const VR3 = view(1060, 1010, 0.86, 1400, 600);
export const S0607: React.FC = () => {
  const S = useS();
  const u = 0.62 * io(S, 't0', 90, 4), p = ROUTES.R3.at(u), w = lin(S, 'cl', 60), thick = lin(S, 'op', 70);
  const rows: [string, string, number][] = [['impossible start?', 'st', 10], ['the claim?', 'cl', 14], ['its opposite?', 'op', 14]];
  return <>
    <Fx w={1920} h={1080} effects={w > 0 ? [snowFall({time: Math.min(10, since(S, 'cl') / 75), flakes: Math.round(60000 * w), size: 9, speed: 420, wind: 160, opacity: 0.95})] : []}>
      <Svg><g transform={tf(VR3)}><Face dim={0.05} /><Wall only={['R3']} dot={1.3} bs={1.6} /><Rope d={`M ${COL(2)} ${TOP} Q ${p[0] + 70} ${(p[1] + TOP) / 2} ${p[0]} ${p[1]}`} w={13} /><Rope d={`M ${p[0] + 10} ${p[1] + 150} Q ${p[0] - 40} 1700 1090 2100`} w={10} /><Bag x={p[0]} y={p[1]} s={1.1} rot={Math.sin(u * 26) * 4} /></g></Svg>
    </Fx>
    <Svg><defs><radialGradient id="wo" cx="0.74" cy="0.6" r="0.62"><stop offset="0" stopColor="#eef2f6" stopOpacity={0.96} /><stop offset="0.45" stopColor="#e6ebf1" stopOpacity={0.8} /><stop offset="1" stopColor="#dfe6ee" stopOpacity={0.16} /></radialGradient></defs><rect width={1920} height={1080} fill="url(#wo)" opacity={0.85 * thick} /></Svg>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1250, height: 1080, background: 'linear-gradient(90deg, rgba(20,22,26,0.92) 0%, rgba(20,22,26,0.8) 55%, rgba(20,22,26,0) 100%)', opacity: w}} />
    <H>Unknown</H><Strip on={5} />
    <Req x={100} y={240} w={760} t={V.ears.R3} id="R3" s={32} at={0} />
    {rows.map(([t, k, d], i) => S.on(k) ? <Pane key={k} x={100} y={448 + i * 86} w={760} at={k} s={34}><span style={{display: 'flex', justifyContent: 'space-between'}}><span>{t}</span><b style={{color: i ? C.red : C.text, opacity: lin(S, k, 8, d)}}>{i === 0 ? 'no: it can happen' : 'can\'t be proved'}</b></span></Pane> : null)}
    <PlateH x={1130} y={500} w={540} h={170} v="Unknown" at="unk" s={62} sub="the searches are off" />
    <Pane x={100} y={760} w={760} at="hon" s={32} c={C.gold}>“couldn't prove it” isn't “it's false”</Pane>
    <Pane x={100} y={850} w={360} at="pw" s={31}>too weak?</Pane><Pane x={500} y={850} w={360} at="ph" s={31}>needs a hint?</Pane>
    <Illus x={1200} y={56} />
  </>;
};

// ================================================================ S0608 Two ways out
export const S0608: React.FC = () => {
  const S = useS();
  const PX = 1390, PY = 250, L = 470, W = V.witness, ang = (c: number) => -44 + (W.before - c) / W.before * 88, a50 = ang(W.before), a20 = ang(W.after);
  const t = since(S, 'rf', 6), a = S.on('rf', 6) ? a20 + (a50 - a20) * Math.cos(t * 0.11) * Math.exp(-t / 34) : lerp(0, a50, io(S, 'here', 34)), rad = a * Math.PI / 180, snow = 1 - lin(S, 'h', 40);
  const pos = (c: number, r = L): P2 => { const q = ang(c) * Math.PI / 180; return [PX + Math.sin(q) * r, PY + Math.cos(q) * r]; };
  const tries = S.on('h') ? Math.floor(clamp01(since(S, 'h', 30) / 110) * V.hints) : 0;
  return <>
    <H>Two ways out</H><Strip on={5} />
    <Svg>
      <g transform={`translate(${PX},${PY - 40})`}><Bolt x={0} y={0} s={1.7} /></g>
      <path d={`M ${pos(50, L + 210).join(' ')} A ${L + 210} ${L + 210} 0 0 0 ${pos(0, L + 210).join(' ')}`} fill="none" stroke={M.chalk} strokeWidth={5} strokeDasharray="4 18" strokeLinecap="round" opacity={lin(S, 'here', 14)} />
      {[50, 40, 30, 20, 10, 0].map((c, i) => { const q = pos(c, L + 210), hot = (c === 50 && S.on('b50')) || (c === W.after && S.on('a20')); return <Coin key={c} x={q[0]} y={q[1]} r={hot ? 42 : 30} t={String(c)} o={lin(S, 'here', 10, i * 4)} c={c === W.after && S.on('a20') ? C.red : c === 50 && S.on('b50') ? M.coin : '#a89a73'} />; })}
      <Rope d={`M ${PX} ${PY} L ${PX + Math.sin(rad) * L} ${PY + Math.cos(rad) * L}`} w={13} />
      <Bag x={PX + Math.sin(rad) * L} y={PY + Math.cos(rad) * L} s={1.0} rot={-a} />
    </Svg>
    {snow > 0 ? <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at 74% 60%, rgba(238,242,246,0.9), rgba(223,230,238,0.2) 75%)', opacity: snow * 0.85}} /> : null}
    <Pane x={100} y={240} w={745} at="h" s={34} c="#8fc7e8"><b>1</b>  hints from a model, checked by Verus<div style={{display: 'flex', gap: 14, marginTop: 12, alignItems: 'center'}}>{Array.from({length: V.hints}, (_, i) => <div key={i} style={{width: 46, height: 46, borderRadius: 10, border: `3px solid ${i < tries ? C.red : C.line}`, color: C.red, textAlign: 'center', lineHeight: '40px', fontSize: 34, fontWeight: 800}}>{i < tries ? '✗' : ''}</div>)}<span style={{fontSize: 28, color: C.dim}}>up to {V.hints} tries</span></div></Pane>
    <Pane x={100} y={420} w={745} at="ce" s={34} c={C.gold}><b>2</b>  a counterexample: allowed by the contract, forbidden by the requirement</Pane>
    {S.on('here') ? <div style={{position: 'absolute', left: 100, top: 566, width: 745, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14}}>{([['before', W.before, 'b50'], ['withdraw', W.amount, 'a100'], ['answer', W.answer, 'rf'], ['after', W.after, 'a20']] as [string, any, string][]).map(([n, v, k]) => <div key={n} style={{background: '#15171c', border: `2.5px solid ${S.on(k) && k === 'a20' ? C.red : C.line}`, borderRadius: 12, textAlign: 'center', padding: '10px 4px 14px', fontFamily: FONT}}><div style={{fontSize: 27, color: C.dim, fontWeight: 600}}>{n}</div><div style={{fontSize: k === 'rf' ? 38 : 48, lineHeight: '62px', fontWeight: 800, color: k === 'a20' ? C.red : C.text, opacity: lin(S, k, 8)}}>{v}</div></div>)}</div> : null}
    {S.on('conf') ? <Pane x={100} y={736} w={745} at="conf" s={31}><span style={{display: 'flex', alignItems: 'center', gap: 16}}>all four promises still kept<span style={{color: C.green, fontSize: 40, letterSpacing: 10, fontWeight: 800}}>{'✓✓✓✓'.slice(0, 1 + Math.floor(since(S, 'conf') / 8))}</span></span></Pane> : null}
    <PlateH x={100} y={850} w={460} v="Too weak" at="weak" s={54} />
    <Tag5 x={870} y={244} at="t0" d={6} s={29} /><Pane x={870} y={570} at="conf" s={25}>found by hand</Pane>
    <Illus x={1200} y={56} />
  </>;
};

// ================================================================ S0609 One more line
const FIXED = `    ensures
        final(self).wf(),
        final(self).is_open() == old(self).is_open(),
        answer is Paid <==> old(self).is_open() && amount <= old(self).balance(),
        answer is Paid ==> final(self).balance() == old(self).balance() - amount,
+       answer is Refused ==> final(self).balance() == old(self).balance(),`;
export const S0609: React.FC = () => {
  const S = useS();
  const v = view(1060, 940, 0.7, 1590, 650), c = ROUTES.R3;
  const drill = S.on('line') ? clamp01(since(S, 'line', 6) / 34) : 0, dr = lin(S, 'line', 26, 46), tap = S.on('line', 70) ? Math.abs(Math.sin(since(S, 'line', 70) * 0.26)) * (since(S, 'line', 70) < 36 ? 1 : 0) : 0;
  const u = S.on('go') ? io(S, 'go', 60) : 0, start: P2 = [1370, 1250], bu: P2 = u < 0.45 ? [lerp(start[0], BARE[0], u / 0.45), lerp(start[1], BARE[1] + 90, u / 0.45)] : c.at(lerp(0.62, 0.95, (u - 0.45) / 0.55));
  const lit = 1 - lin(S, 'go', 24);
  return <>
    <Svg><g transform={tf(v)}><Face dim={0.05} />
      <Wall only={['R3']} dot={1.4} bs={1.7} /><Bell x={COL(2)} y={TOP - 60} s={1.8} ring={swing(S, 'go', 26, 58)} waves={S.on('go', 58) ? clamp01(since(S, 'go', 58) / 26) : 0} />
      <rect x={-2400} y={-600} width={9000} height={3400} fill="#0d0f12" opacity={0.62 * lit} mask="url(#tor)" /><defs><radialGradient id="tg"><stop offset="0.6" stopColor="#000" /><stop offset="1" stopColor="#000" stopOpacity={0} /></radialGradient><mask id="tor"><rect x={-2400} y={-600} width={9000} height={3400} fill="#fff" /><circle cx={BARE[0]} cy={BARE[1]} r={270} fill="url(#tg)" /></mask></defs>
      <circle cx={BARE[0]} cy={BARE[1]} r={165} fill="none" stroke={mix(C.red, C.green, lin(S, 'add', 14))} strokeWidth={9} strokeDasharray="24 17" opacity={1 - lin(S, 'go', 20, 20)} />
      {drill > 0 && dr <= 0 ? <g><circle cx={BARE[0]} cy={BARE[1]} r={16 * drill} fill="#0e0f12" /><g transform={`translate(${BARE[0]},${BARE[1]})`}>{Array.from({length: 9}, (_, i) => { const q = (since(S, 'line') * 0.06 + i / 9) % 1, an = i * 2.2; return <circle key={i} cx={Math.cos(an) * q * 80} cy={Math.sin(an) * q * 60 + q * q * 90} r={5 * (1 - q) + 2} fill={M.pale} opacity={1 - q} />; })}<g transform="rotate(-28)"><rect x={6} y={-8} width={150} height={16} fill={M.steel} stroke={M.steelDk} strokeWidth={3} />{[0, 1, 2, 3, 4, 5].map(i => <path key={i} d={`M ${16 + ((i * 24 + since(S, 'line') * 9) % 144)} -8 l 12 16`} stroke={M.steelDk} strokeWidth={4} />)}<rect x={150} y={-40} width={170} height={80} rx={18} fill={M.rope} stroke={M.ropeLo} strokeWidth={5} /><rect x={236} y={30} width={50} height={110} rx={14} fill="#2b2f37" stroke="#14161a" strokeWidth={5} /></g></g></g> : null}
      <Bolt x={BARE[0]} y={BARE[1]} s={1.7} c="#8ed6a8" drive={dr} glow={pulse(S, 'add', 40)} />
      {S.on('line', 66) && !S.on('line', 108) ? <g transform={`translate(${BARE[0] + 60},${BARE[1] - 40}) rotate(${-20 - tap * 46})`}><rect x={0} y={-10} width={190} height={20} rx={8} fill={M.wood} stroke={M.woodLo} strokeWidth={4} /><rect x={-34} y={-42} width={50} height={84} rx={8} fill={M.steelLo} stroke={M.steelDk} strokeWidth={5} /></g> : null}
      <Rope d={`M ${COL(2)} ${TOP} Q ${(COL(2) + bu[0]) / 2 + 60} ${(TOP + bu[1]) / 2} ${bu[0]} ${bu[1]}`} w={14} /><Bag x={bu[0]} y={bu[1]} s={1.15} rot={lerp(-14, 0, Math.min(1, u * 3))} />
    </g></Svg>
    <H>One more line</H><Strip on={5} />
    <Code x={100} y={250} w={1150} code={FIXED.split('\n').slice(0, 6).join('\n')} s={26} show={i => i === 5 ? lin(S, 'line', 12, 10) : 1} hl={[{at: 'line', d: 10, a: 5, c: C.green}]} title="the contract of withdraw" />
    <Pane x={100} y={600} at="code" s={34}>the code: <b>not changed</b></Pane>
    <Pane x={100} y={690} at="add" s={34} c={C.green}>the contract: <b style={{color: C.green}}>proved again</b></Pane>
    <Pane x={100} y={780} at="go" d={40} s={34} c={C.green}>the harness: <b style={{color: C.green}}>verified</b></Pane>
    <PlateH x={620} y={682} w={420} h={120} v={V.account_after_fix} at="go" d={58} s={54} />
    <Pane x={100} y={900} at="gap" s={34} c={C.gold}>a gap has become a promise</Pane>
    <Illus x={1200} y={56} />
  </>;
};
