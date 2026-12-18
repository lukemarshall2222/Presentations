// What you haven't seen (S0301 to S0305).
import React, {useMemo} from 'react';
import {shadowsHighlights} from '@remotion/effects/shadows-highlights';
import {scaleLinear} from 'd3';
import {C, FONT, H, HAND, MONO, Svg, rgba, useS, In, T, Ring, Chip} from '../kit';
import {Fx, Illus} from '../fx';
import {V, n, OP} from '../values';
import {bakeMatter, snapAt, Matter} from '../lib3d';
import {Code, Pane, Tag, clamp01, ez, js, lerp, li, since, smooth} from '../motifs';

// ================================================================ S0301 Dates hiding in strings
const DATES = V.placed_first as string[];
/** The column of placed values, drawn as if the lamp were off; the printed calendar cells sit just above the paper's tone. */
const DateColumn: React.FC<{cells: number; lit: number}> = ({cells, lit}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: 620, height: 700, background: `color-mix(in srgb, ${C.paper} ${Math.round(lit * 85)}%, #3b332a)`, borderRadius: 12, padding: '22px 30px', boxSizing: 'border-box', fontFamily: FONT}}>
    <div style={{fontSize: 28, fontWeight: 800, letterSpacing: 3, color: rgba(C.ink, 0.35 + 0.4 * lit), borderBottom: '2px solid #51473b', paddingBottom: 8}}>PLACED</div>
    {DATES.map((d, i) => <div key={i} style={{position: 'relative', height: 76, borderBottom: '1.5px solid #4a4135'}}>
      {/* the calendar form printed underneath: year, month, day cells */}
      <div style={{position: 'absolute', left: 0, top: 12, display: 'flex', gap: 8, opacity: cells}}>
        {[['YEAR', 4], ['MONTH', 2], ['DAY', 2]].map(([l, k]) => <div key={l as string} style={{display: 'flex', flexDirection: 'column', gap: 2}}>
          <div style={{display: 'flex', gap: 3}}>{Array.from({length: k as number}, (_, j) => <div key={j} style={{width: 34, height: 44, border: `2px solid ${rgba(C.film, 0.25 + 0.5 * lit)}`, borderRadius: 3}} />)}</div>
          <div style={{fontSize: 24, fontWeight: 700, color: rgba(C.film, 0.25 + 0.6 * lit), letterSpacing: 1}}>{l}</div>
        </div>)}
      </div>
      <div style={{position: 'absolute', left: 12, top: 10, fontFamily: HAND, fontSize: 42, color: C.blueInk, letterSpacing: 9}}>{d}</div>
    </div>)}
  </div>
);
export const S0301: React.FC = () => {
  const S = useS();
  const lift = ez(S, 'date', 50);
  return <>
    <H>Dates hiding in strings</H>
    <Fx x={100} y={260} w={620} h={700} effects={[shadowsHighlights({shadows: lift, highlights: -0.25 * lift})]}>
      <DateColumn cells={0.35 + 0.65 * lift} lit={lift} />
    </Fx>
    <Code at="t0" d={6} x={820} y={280} w={1000} s={28} text={`"placed": "${V.order_line.placed}"`} />
    <Code at="fmt" x={820} y={400} w={1000} s={28} hl={S.on('note') ? [2] : [1]} text={`"placed": {"type": "${OP.placed.type}",
           "format": "${OP.placed.format}",
           "x-latent-type": "${OP.placed['x-latent-type']}"}`} />
    {S.on('note') ? <Svg><Tag x={1560} y={540} lines={['a note for the reader:', 'validators ignore it']} rot={4} w={340} o={li(S, 'note', 12)} /></Svg> : null}
    <In at="others" x={820} y={730} from="up"><div style={{display: 'flex', gap: 14, flexWrap: 'wrap', width: 1000}}>
      {['emails', 'web addresses', 'UUIDs', 'IP addresses'].map((w, i) => <Chip key={w} color={C.film} size={30} style={{opacity: li(S, 'others', 10, i * 8)}}>{w}</Chip>)}</div></In>
    <Code at="others" d={30} x={820} y={810} w={1000} s={26} text={`"email": ${js(OP.email)}`} />
    <Pane at="bits" x={820} y={920} w={1000} s={30}>a format is added only when it makes the description <b style={{color: C.film}}>shorter</b></Pane>
  </>;
};

// ================================================================ S0302 Counting the values seen once
const COUP = V.coupons as number[];
const TW = 100, TH = 36; // tile size
const TRAY = {x: 600, y: 900, w: 700, wall: 190};
const Tray: React.FC<{x: number; y: number; a: number; open: number}> = ({x, y, a, open}) => (
  <g transform={`translate(${x},${y}) rotate(${(a * 180) / Math.PI})`}>
    <path d={`M ${-TRAY.w / 2} ${-TRAY.wall} V 0 H ${TRAY.w / 2} V ${-TRAY.wall}`} fill={rgba('#000', 0.15)} stroke={C.brass} strokeWidth={14} strokeLinejoin="round" />
    <text x={0} y={52} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={C.text}>values seen</text>
    <text x={0} y={-50} textAnchor="middle" fontFamily={HAND} fontSize={64} fill={C.red} opacity={open}>open</text>
  </g>
);
export const S0302: React.FC = () => {
  const S = useS();
  const T0 = S.at('coupons'), tilt = S.at('stays') - T0, end = S.at('range') - T0 + 60;
  const snaps = useMemo(() => bakeMatter(Math.max(60, end), (e) => {
    e.gravity.y = 1.1;
    const W2 = TRAY.w / 2;
    const tray = Matter.Body.create({isStatic: true, parts: [
      Matter.Bodies.rectangle(TRAY.x, TRAY.y + 7, TRAY.w + 14, 14),
      Matter.Bodies.rectangle(TRAY.x - W2, TRAY.y - TRAY.wall / 2, 14, TRAY.wall),
      Matter.Bodies.rectangle(TRAY.x + W2, TRAY.y - TRAY.wall / 2, 14, TRAY.wall)]});
    const floor = Matter.Bodies.rectangle(960, 1160, 3000, 60, {isStatic: true});
    Matter.Composite.add(e.world, [tray, floor]);
    const track: Matter.Body[] = [tray];
    return {track, each: (k) => {
      if (k % 2 === 0 && k / 2 < COUP.length) {
        const i = k / 2, t = Matter.Bodies.rectangle(TRAY.x - 240 + ((i * 97) % 480), 330, TW, TH, {friction: 0.4, restitution: 0.1, angle: ((i * 37) % 11 - 5) * 0.04});
        Matter.Composite.add(e.world, t); track.push(t);
      }
      // the tray tips once the set stays open
      if (k >= tilt) Matter.Body.setAngle(tray, Math.min(0.5, (k - tilt) * 0.012));
    }};
  }), [end, tilt]);
  const k = S.f - T0, snap = k < 0 ? null : snapAt(snaps, k);
  const est = ez(S, 'est', 40);
  const spill = clamp01((k - tilt) / 30);
  return <>
    <H>Counting the values seen once</H>
    <In at="count" x={100} y={260} from="left"><T s={36} w={700}>count the values you saw <b style={{color: C.gold}}>only once</b></T></In>
    {/* the two small cases */}
    <In at="repeat" x={1180} y={340} from="up"><div style={{display: 'flex', alignItems: 'center', gap: 10}}>
      {['×9', '×7', '×12', '×8'].map((c, i) => <div key={i} style={{width: 60, height: 40, background: C.paper, color: C.ink, borderRadius: 5, fontFamily: MONO, fontWeight: 700, fontSize: 26, textAlign: 'center', lineHeight: '40px'}}>{c}</div>)}
      <T s={26} w={600} c={C.dim} style={{marginLeft: 14, whiteSpace: 'nowrap'}}>mostly repeats: seen nearly all</T></div></In>
    <In at="once" x={1180} y={400} from="up"><div style={{display: 'flex', alignItems: 'center', gap: 10}}>
      {['×1', '×1', '×1', '×1'].map((c, i) => <div key={i} style={{width: 60, height: 40, background: C.paper, color: C.red, borderRadius: 5, fontFamily: MONO, fontWeight: 700, fontSize: 26, textAlign: 'center', lineHeight: '40px'}}>{c}</div>)}
      <T s={26} w={600} c={C.dim} style={{marginLeft: 14, whiteSpace: 'nowrap'}}>mostly once: many more out there</T></div></In>
    {/* the estimate, many times the tray */}
    {S.on('est') ? <Svg><rect x={TRAY.x - TRAY.w / 2 - 20 - 200 * est} y={TRAY.y - TRAY.wall - 280 * est} width={TRAY.w + 40 + 400 * est} height={TRAY.wall + 280 * est} rx={14} fill="none" stroke={C.pencil} strokeWidth={4} strokeDasharray="16 12" opacity={li(S, 'est', 10)} />
      <text x={TRAY.x + TRAY.w / 2 + 200 * est} y={TRAY.y - TRAY.wall - 280 * est - 16} textAnchor="end" fontFamily={FONT} fontWeight={800} fontSize={32} fill={C.pencil} opacity={li(S, 'est', 10, 20)}>estimate: about {n(Math.round(V.coupon.chao1 / 100) * 100)} exist</text></Svg> : null}
    <Svg>
      {snap ? <>
        <Tray x={snap[0].x} y={snap[0].y - TRAY.wall / 2 + TRAY.wall / 2} a={snap[0].a} open={li(S, 'stays', 12, 20)} />
        {snap.slice(1).map((b, i) => <g key={i} transform={`translate(${b.x},${b.y}) rotate(${(b.a * 180) / Math.PI})`}>
          <rect x={-TW / 2} y={-TH / 2} width={TW} height={TH} rx={5} fill={spill > 0 ? `color-mix(in srgb, ${C.red} ${Math.round(spill * 70)}%, ${C.paper})` : C.paper} stroke="#b9ae97" strokeWidth={1.5} />
          <text x={0} y={9} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={24} fill={C.ink}>{COUP[i]}</text>
        </g>)}
      </> : <Tray x={TRAY.x} y={TRAY.y} a={0} open={0} />}
    </Svg>
    <In at="coupons" x={1240} y={540} from="right"><div style={{fontFamily: FONT}}>
      <T s={34} w={800}><span style={{fontFamily: MONO, color: C.film}}>coupon</span> · {V.coupon.n} orders</T>
      {S.on('diff') ? <T s={34} w={700} c={C.gold} style={{marginTop: 10}}>{V.coupon.distinct} different · each seen once</T> : null}
    </div></In>
    <Code at="range" x={1240} y={720} w={600} s={26} text={`"coupon": {"maximum": ${OP.coupon.maximum},
           "minimum": ${OP.coupon.minimum},
           "type": "${OP.coupon.type}"}`} />
  </>;
};

// ================================================================ S0303 Leave one document out
const IDS = ['1000', '1001', '1002', '…', '1297', '1298', '1299'];
const BX = 560, BY = 330, LEN = 360, BR = 44;
export const S0303: React.FC = () => {
  const S = useS();
  // the last ball is lifted away on its string at {out} and held; at {held} the pencil bar it would set is struck through
  const lift = ez(S, 'out', 30);
  const ang = -1.0 * lift; // radians, swung out to the right
  const rest = ez(S, 'rest', 20), held = ez(S, 'held', 20);
  const balls = IDS.map((id, i) => {
    const px = BX + i * 2 * BR, last = i === IDS.length - 1;
    const a = last ? -ang : 0;
    return {id, px, x: px + Math.sin(a) * LEN, y: BY + Math.cos(a) * LEN, last};
  });
  const hiOnly = S.on('only') && !S.on('out');
  return <>
    <H>Leave one document out</H>
    <In at="leave" x={100} y={260} from="left"><T s={34} w={600} c={C.dim}>any rule that closes something must still let in the document you left out</T></In>
    <Svg>
      <rect x={BX - 90} y={BY - 22} width={IDS.length * 2 * BR + 180} height={22} rx={6} fill={C.brass} />
      {balls.map((b, i) => <g key={i} opacity={S.on('ids') ? li(S, 'ids', 10, i * 3) : 0}>
        <line x1={b.px} y1={BY} x2={b.x} y2={b.y} stroke={C.dim} strokeWidth={3} />
        <circle cx={b.x} cy={b.y} r={BR - 2} fill="url(#steel)" stroke={b.last && hiOnly ? C.gold : '#2a2f36'} strokeWidth={b.last && hiOnly ? 6 : 2} />
        <text x={b.x} y={b.y + 9} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={b.id === '…' ? 30 : 24} fill="#12161b">{b.id}</text>
      </g>)}
      <defs><radialGradient id="steel" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#f4f6f9" /><stop offset="0.5" stopColor="#aab2bd" /><stop offset="1" stopColor="#59606b" /></radialGradient></defs>
      {/* the rest of the row is measured */}
      <g opacity={rest}>
        <path d={`M ${BX - BR} ${BY + LEN + 80} V ${BY + LEN + 100} H ${BX + 5 * 2 * BR + BR} V ${BY + LEN + 80}`} fill="none" stroke={C.green} strokeWidth={4} />
        <text x={BX + 2.5 * 2 * BR} y={BY + LEN + 150} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={C.green}>largest without it: {V.id_without_top}</text>
      </g>
      {/* the bar a maximum of 1299 would set, measured without that order: pencil, then struck through */}
      <g opacity={li(S, 'rest', 12, 20)}>
        <line x1={BX + 6 * 2 * BR + BR + 30} x2={BX + 6 * 2 * BR + BR + 30} y1={BY + 140} y2={BY + LEN + 120} stroke={C.pencil} strokeWidth={5} strokeDasharray="14 10" />
        <text x={BX + 6 * 2 * BR + BR + 50} y={BY + LEN + 112} fontFamily={FONT} fontWeight={800} fontSize={30} fill={C.pencil}>maximum {V.id_range[1]}?</text>
        <line x1={BX + 6 * 2 * BR + BR + 44} x2={BX + 6 * 2 * BR + BR + 44 + 270 * held} y1={BY + LEN + 100} y2={BY + LEN + 100} stroke={C.red} strokeWidth={6} strokeLinecap="round" />
      </g>
    </Svg>
    <Pane at="ids" x={100} y={860} w={560} s={30}>order ids: {V.id_range[0]} … {V.id_range[1]}</Pane>
    <Pane at="only" x={100} y={940} w={560} s={30}><b style={{color: C.gold}}>{V.id_range[1]}</b> is in one order only</Pane>
    <In at="held" x={1260} y={860} from="up"><div style={{fontFamily: FONT, fontSize: 36, fontWeight: 800, color: C.red}}>rests on one document: withheld</div></In>
  </>;
};

// ================================================================ S0304 Pause: which maximum?
type Rung = {v: string; k: string; dim?: boolean};
const RUNGS: Rung[] = [
  {v: '0', k: 'zero'}, {v: String(V.id_max.extreme), k: 'seen'}, {v: '1300', k: 'round'}, {v: '2000', k: 'round'},
  ...(V.id_max.candidates as [string, number][]).filter(([c]) => /^\d+$/.test(c) && c.length > 4).map(([c]) => ({v: c, k: 'sizes'})),
  {v: 'no maximum', k: 'none'},
];
export const S0304: React.FC = () => {
  const S = useS();
  const N = RUNGS.length, y0 = 980, gap = 62, lx = 520;
  const slant = (y: number) => lx + (y0 - y) * 0.2;
  return <>
    <H>Your turn: which maximum?</H>
    <Svg>
      <g opacity={li(S, 'ladder', 14)}>
        {[0, 220].map(dx => <line key={dx} x1={lx + dx} y1={y0 + 20} x2={slant(y0 - N * gap - 10) + dx} y2={y0 - N * gap - 10} stroke="#8a6a45" strokeWidth={16} strokeLinecap="round" />)}
        {RUNGS.map((r, i) => {
          const y = y0 - (i + 0.5) * gap, x = slant(y), on = S.on(r.k), seen = r.k === 'seen';
          const struck = seen && S.on('out');
          return <g key={i}>
            <line x1={x + 4} x2={x + 216} y1={y} y2={y} stroke={on ? (seen ? C.pencil : '#b88a55') : '#5b4630'} strokeWidth={10} strokeDasharray={seen && on ? '14 8' : undefined} strokeLinecap="round" />
            <text x={x + 250} y={y + 10} fontFamily={MONO} fontWeight={700} fontSize={28} fill={seen ? C.pencil : C.text} opacity={on ? li(S, r.k, 10, i * 3) : 0}>{r.v}</text>
            {struck ? <line x1={x - 6} x2={x + 250 + r.v.length * 17 + 10} y1={y + 2} y2={y - 4} stroke={C.red} strokeWidth={5} strokeLinecap="round" opacity={li(S, 'out', 10)} /> : null}
          </g>;
        })}
      </g>
    </Svg>
    <Pane at="ladder" x={100} y={260} w={420} s={30}>candidates for the <span style={{fontFamily: MONO, color: C.film}}>id</span> maximum</Pane>
    <Pane at="out" x={1260} y={640} w={560} s={30}><b style={{color: C.red}}>{V.id_max.extreme}</b> is withheld</Pane>
    <Pane at="out" d={30} x={1260} y={720} w={560} s={30}>which gives the shortest description?</Pane>
    <Ring x={1540} y={400} />
  </>;
};

// ================================================================ S0305 Answer: 1300
const CANDS = (V.id_max.candidates as [string, number][]).map(([c, b]) => ({c: c === 'omit' ? 'no maximum' : c, b}));
const showAt = (c: string) => c === '1300' ? 'up' : c === '2000' ? 'two' : c === 'no maximum' ? 'none' : 'limits';
const STEPS = ['up', 'two', 'none', 'limits'];
export const S0305: React.FC = () => {
  const S = useS();
  const x = scaleLinear().domain([0, 10000]).range([0, 1200]);
  const X0 = 620, Y0 = 300, ROW = 64;
  // the rank of each bar after each step; bars not yet shown wait below
  const rankAfter = (s: number) => {
    const shown = CANDS.filter(k => STEPS.indexOf(showAt(k.c)) <= s).sort((a, b) => a.b - b.b);
    return CANDS.map(k => { const r = shown.findIndex(q => q.c === k.c); return r < 0 ? CANDS.length + 1 : r; });
  };
  const ranks = STEPS.map((_, s) => rankAfter(s));
  const yOf = (i: number) => {
    let r = CANDS.length + 1;
    STEPS.forEach((st, s) => { const p = ez(S, st, 24, 6); if (s === 0) r = lerp(r, ranks[0][i], p); else r = r + (ranks[s][i] - ranks[s - 1][i]) * p; });
    return Y0 + r * ROW;
  };
  const says = S.on('says');
  return <>
    <H>Answer: 1300</H>
    {CANDS.map((k, i) => {
      const st = showAt(k.c), on = S.on(st), grow = ez(S, st, 26, 10), win = k.c === '1300';
      if (!on) return null;
      const w = x(k.b) * grow;
      return <div key={k.c} style={{position: 'absolute', left: 0, top: yOf(i), width: 1920, height: ROW - 12, opacity: li(S, st, 8)}}>
        <div style={{position: 'absolute', right: 1920 - X0 + 20, top: 8, fontFamily: MONO, fontWeight: 700, fontSize: 26, color: win && says ? C.green : C.text, whiteSpace: 'nowrap'}}>{k.c}</div>
        <div style={{position: 'absolute', left: X0, top: 0, width: w, height: ROW - 12, borderRadius: 6, background: win ? (says ? C.green : C.gold) : st === 'limits' ? C.slate : rgba(C.gold, 0.55)}} />
        <div style={{position: 'absolute', left: X0 + w + 16, top: 8, fontFamily: MONO, fontWeight: 700, fontSize: 26, color: C.dim, whiteSpace: 'nowrap', opacity: li(S, st, 10, 26)}}>{n(Math.round(k.b))} bits</div>
      </div>;
    })}
    <Pane at="up" d={20} x={100} y={900} w={760} s={28}>{V.id_max.extreme} rounded up · without that order, {V.id_without_top} still rounds to 1300</Pane>
    <Pane at="cheap" x={1260} y={250} w={580} s={28}>each id cheap to write down · the bound costs a few bits</Pane>
    <Code at="says" x={960} y={890} w={860} s={28} text={`"id": {"maximum": ${OP.id.maximum},\n       "minimum": ${OP.id.minimum}, …}`} />
  </>;
};
