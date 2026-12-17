// Chapters 0 and 1: Cold open; Two structs and a list (S0001, S0002, S0101, S0102).
import React from 'react';
import {C, FONT, MONO, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {K, ERR} from '../palette';
import {V, LST, lineOf} from '../values';
import {SvgL, Wall, Shelf, Stations, DishPit, Cook, Scale, Bubble, Plate, Code, Lines, Term, Head, Lab, ez, lin, win, pulse, lerp, clamp01, toqueTop, KK} from '../motifs';

// ================================================================ shared kitchen layout (local units)
// The line: dish pit at 20..170, four stations of 260 from x 200, shelf at y 0, wall above.
export const SX = (i: number) => 330 + 260 * i;

/** The 86 board: a white board whose hand-lettered number is wiped and re-lettered on cues. */
export const Board86: React.FC<{x: number; y: number; v0: number; changes: {at: KK; d?: number; to: number}[]; w?: number; h?: number}> = ({x, y, v0, changes, w = 250, h = 170}) => {
  const S = useS();
  let cur = v0, prev = v0, k: {at: KK; d?: number; to: number} | null = null;
  for (const c of changes) { if (S.on(c.at, c.d || 0)) { prev = cur; cur = c.to; k = c; } }
  const t = k ? S.f - S.at(k.at, k.d || 0) : 999;
  const wipe = k ? clamp01(t / 9) : 1;                 // the old numeral wiped away in one stroke
  const letter = k ? clamp01((t - 9) / 14) : 1;         // the new one lettered left to right
  const cx = x + w / 2, cy = y + h / 2 + 8;
  const id = `b86-${x}-${y}`;
  const pen = k && t < 26;
  const penX = t < 9 ? lerp(x + 30, x + w - 30, wipe) : lerp(cx - 40, cx + 40, letter);
  const penY = t < 9 ? cy - 10 : cy + 20 - 40 * Math.sin(letter * Math.PI);
  return <g>
    <rect x={x - 10} y={y - 10} width={w + 20} height={h + 20} rx={6} fill="#5d4a36" />
    <rect x={x} y={y} width={w} height={h} rx={3} fill={K.board} />
    <rect x={x - 10} y={y + h} width={w + 20} height={26} rx={6} fill="#5d4a36" />
    <text x={x + w / 2} y={y + h + 19} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={15} letterSpacing={3} fill="#e9dcc6">86 BOARD</text>
    <text x={x + 14} y={y + 26} fontFamily={FONT} fontWeight={700} fontSize={18} fill="#555">special:</text>
    <text x={x + w - 14} y={y + h - 12} textAnchor="end" fontFamily={FONT} fontWeight={700} fontSize={18} fill="#555">left</text>
    <defs><clipPath id={id}><rect x={x} y={y} width={k && t >= 9 ? lerp(cx - 50, cx + 50, letter) - x : w} height={h} /></clipPath></defs>
    {k && t < 9 ? <text x={cx} y={cy + 36} textAnchor="middle" fontFamily={'"Marker Felt", "Chalkboard SE", ' + FONT} fontWeight={900} fontSize={110} fill={K.brush} opacity={1 - wipe}>{prev}</text> : null}
    {!k || t >= 9 ? <text x={cx} y={cy + 36} textAnchor="middle" fontFamily={'"Marker Felt", "Chalkboard SE", ' + FONT} fontWeight={900} fontSize={110} fill={K.brush} clipPath={`url(#${id})`}>{cur}</text> : null}
    {k && t < 9 ? <rect x={lerp(x + 20, x + w - 60, wipe)} y={cy - 50} width={40} height={100} rx={8} fill={K.board} opacity={0.9} /> : null}
    {pen ? <g transform={`translate(${penX},${penY}) rotate(-30)`}>
      <rect x={-6} y={-70} width={14} height={62} rx={4} fill="#333" />
      <path d="M -6 -8 L 8 -8 L 1 4 Z" fill={K.brush} />
      <ellipse cx={4} cy={-60} rx={20} ry={16} fill="#e7b48f" />
    </g> : null}
  </g>;
};

// ================================================================ S0001 The missing portion
export const S0001: React.FC = () => {
  const S = useS();
  const L = V.lost_update;
  const B = {x: 835, y: 280};
  const shelfY = 760;
  // cook A: short (level 1); slides out left on "pulled away", back on "comes back"
  const aOut = ez(S, 'away', 20) * (1 - ez(S, 'back', 20));
  const ax = lerp(560, 230, aOut);
  const bx = 1340;
  const aLook = win(S, 'a', 'away', 8);
  const bLook = win(S, 'b', 'w4', 8);
  const p1 = ez(S, 'plate', 28), p2 = ez(S, 'back', 28, 12);
  const plateX = (p: number) => lerp(bx, 1680, p);
  const plateX2 = (p: number) => lerp(560, 1560, p);
  return <>
    <SvgL>
      <Wall x={160} y={200} w={1600} h={560} id="s1" />
      <Board86 x={B.x} y={B.y} v0={L.start} changes={[{at: 'w4', to: L.lost}, {at: 'w4b', to: L.lost}]} />
      <Cook x={ax} y={shelfY} role="sw" level={L.cooks[0]} name="cook 1" o={1 - 0.6 * aOut} lean={aLook * -6} />
      <Bubble x={ax + 40} y={shelfY + toqueTop(L.cooks[0]) - 70} v={L.start} o={lin(S, 'a', 8, 6) * (1 - lin(S, 'two', 10))} />
      <Cook x={bx} y={shelfY} role="sw" level={L.cooks[1]} name="cook 2" lean={bLook * 6} />
      <Bubble x={bx - 30} y={shelfY + toqueTop(L.cooks[1]) - 70} v={L.start} o={win(S, 'b', 'back', 8, 6)} />
      <Shelf x={160} y={shelfY} w={1600} />
      <Stations x={360} y={shelfY} sw={300} n={4} labels={['', '', '', '']} />
      {S.on('plate') ? <Plate x={plateX(p1)} y={shelfY + 4} /> : null}
      {S.on('back', 12) ? <Plate x={plateX2(p2)} y={shelfY + 4} /> : null}
      {S.on('two') ? <text x={1620} y={shelfY - 40} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={34} fill={K.ink} opacity={lin(S, 'two', 10)}>{L.plates}</text> : null}
    </SvgL>
    <Illus x={B.x + 270} y={B.y} at={0} />
    {S.on('two') ? <Lab x={B.x + 125} y={B.y + 214} center s={34} wt={800} c={K.red} o={lin(S, 'two', 12)}>{`${L.plates} plated, board says ${L.lost}`}</Lab> : null}
    {S.on('title') ? <div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 104, color: C.text, letterSpacing: -1, opacity: ez(S, 'title', 18), transform: `translateY(${(1 - ez(S, 'title', 18)) * -30}px)`, textShadow: '0 6px 30px rgba(0,0,0,0.7)'}}>Lock to the Ceiling</div> : null}
  </>;
};

// ================================================================ S0002 The line, before service
/** The standard line in local units at (tx, ty) scaled k. Exported for later scenes. */
export const LineBase: React.FC<{shelf?: number; st?: number; num?: number; pit?: number; knob?: number | number[]; id: string; wallW?: number; children?: React.ReactNode; front?: React.ReactNode; scale?: number; lit?: number}> =
  ({shelf = 1, st = 1, num = 1, pit = 1, knob = 1, id, wallW = 1260, children, front, scale = 0, lit = -1}) => (
    <g>
      <Wall x={0} y={-420} w={wallW} h={420} id={id} />
      <Scale x={0} w={wallW} y={0} p={scale} lit={lit} />
      {children}
      <Shelf x={0} y={0} w={wallW} p={shelf} />
      <Stations x={200} y={0} sw={260} p={st} numP={num} knob={knob} />
      <DishPit x={20} y={0} p={pit} />
      {front}
    </g>
  );

export const S0002: React.FC = () => {
  const S = useS();
  const D = V.defaults;
  const shelf = ez(S, 'mod', 18), st = ez(S, 'mod', 24, 12), num = ez(S, 'mod', 12, 30), pit = ez(S, 'mod', 14, 38);
  const step = ez(S, 'hi', 16);
  const sc = ez(S, 'hi', 24, 8);
  const lv1 = ez(S, 'hi', 20, 14), lv2 = ez(S, 'hi', 24, 18) * 2;
  const leanIn = Math.sin(Math.PI * clamp01((S.f - (S.on('hi') ? S.at('hi', 44) : 1e9)) / 40));
  const knob = 1 - ez(S, 'init', 10) + ez(S, 'setup', 10);
  const initO = win(S, 'init', 'setup', 10, 0, 6);
  const idleO = ez(S, 'idle', 16);
  const swO = ez(S, 'sw', 14), hwO = ez(S, 'hw', 14);
  const k = 0.7;
  const spin = S.on('idle') ? (S.f - S.at('idle')) * 3 : 0;
  return <>
    <Head>The line, before service</Head>
    <SvgL>
      <g transform={`translate(70, 790) scale(${k})`}>
        <LineBase id="s2" shelf={shelf} st={st} num={num} pit={pit} knob={knob} scale={sc} wallW={1420}>
          <Cook x={SX(1)} y={0} role="sw" level={lv1} name="t1" prio={1} o={step} />
          <Cook x={lerp(SX(2), SX(1) + 70, leanIn)} y={0} role="sw" level={lv2} name="t2" prio={2} o={step} s={1 + 0.06 * leanIn} />
          <Cook x={1330} y={0} role="init" level={0} name="init" o={initO} />
          <Cook x={95} y={0} role="idle" level={0} name="idle" o={idleO}>
            <text x={0} y={-140 - 26} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill={K.idle} transform={`rotate(${spin}, 0, ${-140 - 36})`}>↻</text>
          </Cook>
          <Cook x={SX(0)} y={0} role="sw" level={0} name="sw" prio={swO > 0.5 ? D.software : undefined} o={swO} num />
          <Cook x={SX(3)} y={0} role="hw" level={ez(S, 'hw', 18, 6) * D.hardware} name="hw" prio={hwO > 0.5 ? D.hardware : undefined} o={hwO} num />
        </LineBase>
        {initO > 0 ? <g opacity={initO}><rect x={1250} y={0} width={170} height={20} fill={K.steel} /><text x={1335} y={52} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={22} fill={rgba(K.ink, 0.7)}>prep table</text></g> : null}
      </g>
    </SvgL>
    <Illus x={100} y={200} at="mod" />
    <Lines x={1100} y={260} w={720} s={30} items={[
      {at: 'mod', t: 'one module declares every task'},
      {at: 'hi', t: 'higher priority number interrupts lower'},
      {at: 'init', t: `init runs first, interrupts off; idle runs last, at ${D.idle}`},
      {at: 'sw', t: `no priority given: software task ${D.software}, hardware task ${D.hardware}`, c: K.dayDot},
    ]} />
  </>;
};

// ================================================================ S0101 Local and shared
/** A hotel pan from slightly above: a steel rim, an opening, optional compartments with labels and values. */
export const HotelPan: React.FC<{x: number; y: number; w: number; tag: string; kind: 'shared' | 'local'; lit?: number; comps?: {name: string; v?: React.ReactNode; vo?: number}[]; compP?: number; lid?: number; lidText?: string}> =
  ({x, y, w, tag, kind, lit = 0, comps = [], compP = 0, lid = 0, lidText}) => {
    const col = K[kind];
    const h = 130;
    return <g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill={K.steelLo} stroke={lit ? col : K.steel} strokeWidth={3 + 2 * lit} />
      <rect x={x + 12} y={y + 12} width={w - 24} height={h - 24} rx={6} fill="#2a3038" />
      {comps.map((c, i) => {
        const cw = (w - 24) / comps.length;
        const cx = x + 12 + cw * i;
        return <g key={i} opacity={compP}>
          {i > 0 ? <rect x={cx - 3} y={y + 12} width={6} height={h - 24} fill={K.steel} /> : null}
          <text x={cx + cw / 2} y={y + 44} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={Math.min(17, cw / 8)} fill={K.local}>{c.name}</text>
          {c.v !== undefined ? <text x={cx + cw / 2} y={y + 98} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={36} fill={K.ink} opacity={c.vo ?? 1}>{c.v}</text> : null}
        </g>;
      })}
      <g transform={`translate(${x + 14}, ${y - 22 - 20 * lid})`}>
        <rect width={tag.length * 15 + 26} height={32} rx={8} fill={rgba(col, 0.18 + 0.5 * lit)} stroke={col} strokeWidth={2} />
        <text x={13} y={23} fontFamily={MONO} fontWeight={800} fontSize={22} fill={lit > 0.5 ? '#0d1117' : col}>{tag}</text>
      </g>
      {lid > 0 ? <g transform={`translate(0, ${(1 - lid) * -60})`} opacity={lid}>
        <rect x={x - 6} y={y - 6} width={w + 12} height={h + 12} rx={12} fill={K.steel} stroke={K.steelHi} strokeWidth={3} />
        {lidText ? <text x={x + w / 2} y={y + h / 2 + 14} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} letterSpacing={8} fill={rgba('#3a4048', 0.9)}>{lidText}</text> : null}
      </g> : null}
    </g>;
  };

export const S0101: React.FC = () => {
  const S = useS();
  const code = LST('S1.1');
  const init = V.locals.initial;
  const names = Object.keys(init);
  const slide = ez(S, 'ret', 30, 8);
  const lid = ez(S, 'owns', 18);
  const fill = (i: number) => lin(S, 'init', 8, 6 + i * 8);
  const ret = lineOf(code, '(Shared, Local)');
  const dy = lerp(0, -300, slide);
  return <>
    <Head>Local and shared</Head>
    <Term x={100} y={196} at={0} word="resource" def="data a task keeps between runs" />
    <Code x={100} y={268} w={760} rows={12} s={25} code={code} hl={[
      {at: 'loc', a: lineOf(code, '#[local]'), b: lineOf(code, 'local_to_idle'), c: K.local},
      {at: 'sh', a: lineOf(code, '#[shared]'), b: lineOf(code, 'struct Shared'), c: K.shared},
      {at: 'ret', a: ret, sub: '(Shared, Local)', c: C.gold},
      {at: 'owns', a: -1},
    ]} />
    <SvgL>
      {/* the steam table behind the stations (top) and init's prep table (bottom) */}
      <rect x={940} y={440} width={880} height={14} rx={4} fill={K.steel} opacity={0.9} />
      <text x={1380} y={486} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={22} fill={rgba(K.ink, 0.55)}>steam table</text>
      <Cook x={1760} y={760} role="init" level={0} name="init" o={1 - 0.6 * lin(S, 'ret', 20, 20)} />
      <rect x={940} y={760} width={900} height={18} rx={4} fill={K.steel} />
      <text x={1380} y={812} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={22} fill={rgba(K.ink, 0.55)}>prep table</text>
      <g transform={`translate(0, ${dy})`}>
        <HotelPan x={980} y={610} w={470} tag="Local" kind="local" lit={win(S, 'loc', 'sh', 10)} compP={ez(S, 'loc', 14)}
          comps={names.map((n, i) => ({name: n, v: S.on('init', 6 + i * 8) ? init[n] : undefined, vo: fill(i)}))} lid={lid} lidText="app" />
        <HotelPan x={1480} y={610} w={200} tag="Shared" kind="shared" lit={win(S, 'sh', 'init', 10)} lid={lid} lidText="app" />
      </g>
    </SvgL>
    <Illus x={1600} y={196} at={0} />
  </>;
};

// ================================================================ S0102 Ask by name
const Padlock: React.FC<{x: number; y: number; s?: number; c?: string; o?: number}> = ({x, y, s = 1, c = K.shared, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M -10 -4 V -14 A 10 10 0 0 1 10 -14 V -4" fill="none" stroke={c} strokeWidth={4} />
    <rect x={-15} y={-5} width={30} height={24} rx={4} fill={c} />
  </g>
);
export const S0102: React.FC = () => {
  const S = useS();
  const code = LST('S1.2');
  const names = Object.keys(V.locals.initial);
  const rise = ez(S, 'arr', 26);
  const reach = ez(S, 'miss', 16) * (1 - ez(S, 'loc', 14));
  const flash = pulse(S, 'miss', 22, 12);
  const errA = lineOf(code, '// error');
  const sheet = {x: 1110, y: 560};
  // the steam-table pan, top right, with its three compartments
  const pan = {x: 1040, y: 250, w: 600};
  const cw = (pan.w - 24) / 3;
  const comp0 = {x: pan.x + 12 + cw * 0.5, y: pan.y + 70};
  const cookX = 1240, base = 960;
  return <>
    <Head>Ask by name</Head>
    <Code x={100} y={220} w={880} rows={8} s={25} code={code} hl={[
      {at: 'arr', a: lineOf(code, 'cx.local.local_to_foo'), sub: 'cx.local.local_to_foo'},
      {at: 'miss', a: errA, b: errA + 1, c: ERR},
      {at: 'loc', a: -1},
    ]} />
    <SvgL>
      <HotelPan x={pan.x} y={pan.y} w={pan.w} tag="Local" kind="local" compP={1}
        comps={names.map((n, i) => ({name: n, v: i === 0 && rise > 0 ? undefined : V.locals.initial[n], vo: 1}))} />
      {/* the foo compartment rises out and travels to station 1 */}
      {S.on('arr') ? <g transform={`translate(${lerp(comp0.x, cookX - 150, rise)}, ${lerp(comp0.y, base - 140, rise) - 40 * Math.sin(rise * Math.PI)})`}>
        <rect x={-80} y={-40} width={160} height={90} rx={8} fill="#2a3038" stroke={K.local} strokeWidth={3} />
        <text x={0} y={-6} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={17} fill={K.local}>{names[0]}</text>
        <text x={0} y={36} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={30} fill={K.ink}>{V.locals.initial[names[0]]}</text>
      </g> : null}
      {/* the sneeze guard in front of the other compartments: invisible until touched */}
      <rect x={pan.x + 12 + cw} y={pan.y + 150} width={cw * 2} height={14} rx={4} fill={rgba(flash ? ERR : '#cfe8ff', flash ? 0.9 * flash : 0.06)} />
      <path d={`M ${pan.x + 12 + cw} ${pan.y + 150} L ${pan.x + 12 + cw - 40} ${pan.y + 260} L ${pan.x + 12 + cw * 3 - 40} ${pan.y + 260} L ${pan.x + 12 + cw * 3} ${pan.y + 150} Z`} fill={rgba(flash ? ERR : '#cfe8ff', flash ? 0.25 * flash : 0.03)} stroke={rgba(flash ? ERR : '#cfe8ff', flash ? flash : 0.0)} strokeWidth={3} />
      {flash ? <circle cx={pan.x + 12 + cw * 1.5 - 20} cy={pan.y + 230} r={30 * flash} fill="none" stroke={ERR} strokeWidth={4} opacity={flash} /> : null}
      <Cook x={cookX} y={base} role="sw" level={1} name="foo" prio={1} />
      {/* the reaching hand */}
      {reach > 0 ? <g opacity={reach}>
        <line x1={cookX + 50} y1={base - 60} x2={lerp(cookX + 50, pan.x + 12 + cw * 1.5 - 20, reach)} y2={lerp(base - 60, pan.y + 236, reach)} stroke={K.sw} strokeWidth={14} strokeLinecap="round" />
        <circle cx={lerp(cookX + 50, pan.x + 12 + cw * 1.5 - 20, reach)} cy={lerp(base - 60, pan.y + 236, reach)} r={16} fill={K.sw} />
      </g> : null}
      <Shelf x={1000} y={base} w={820} />
      {/* the station sheet */}
      <g transform={`translate(${sheet.x + 330}, ${sheet.y})`}>
        <rect x={0} y={0} width={330} height={190} rx={8} fill="#f3f1ea" stroke="#c8c3b4" strokeWidth={2} />
        <rect x={150} y={-14} width={30} height={22} rx={4} fill={K.steel} />
        <text x={14} y={34} fontFamily={FONT} fontWeight={800} fontSize={22} fill="#6a5a8e">local</text>
        <text x={178} y={34} fontFamily={FONT} fontWeight={800} fontSize={22} fill="#9a6a16">shared</text>
        <line x1={166} y1={14} x2={166} y2={176} stroke="#c8c3b4" strokeWidth={2} />
        <text x={14} y={74} fontFamily={MONO} fontWeight={700} fontSize={17} fill="#333">{names[0]}</text>
        {S.on('loc') ? <text x={128} y={36} fontFamily={FONT} fontWeight={900} fontSize={30} fill="#2f9e6e" opacity={lin(S, 'loc', 8)}>✓</text> : null}
        {S.on('lock') ? <Padlock x={290} y={30} s={0.9} o={lin(S, 'lock', 10)} /> : null}
      </g>
    </SvgL>
    <Illus x={1600} y={196} at={0} />
  </>;
};
