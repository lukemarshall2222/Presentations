// Chapter 5: Unpacking, and lasting forever (S0501–S0504).
import React from 'react';
import {vibrance} from '@remotion/effects/vibrance';
import {C, FONT, MONO, rgba, useS, Ring} from '../kit';
import {Fx, Illus} from '../fx';
import {K} from '../palette';
import {V, LST, CONS, lineOf} from '../values';
import {SvgL, Wall, Shelf, Cook, Code, Console, Lines, Head, Lab, Plate, ez, lin, win, pulse, lerp, clamp01, toqueTop} from '../motifs';

// ================================================================ S0501 Destructure
const Bottle: React.FC<{x: number; y: number; name: string; v: number; lift?: number}> = ({x, y, name, v, lift = 0}) => (
  <g transform={`translate(${x}, ${y - 40 * lift})`}>
    <path d="M -26 0 L -26 -110 Q -26 -130 -8 -134 L -8 -160 L 8 -160 L 8 -134 Q 26 -130 26 -110 L 26 0 Z" fill="#e9e4d6" stroke="#b9b2a2" strokeWidth={2} />
    <path d="M -4 -160 L 0 -186 L 4 -160 Z" fill="#c33" />
    <text x={0} y={-112} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={20} fill="#333">{v}</text>
    <text x={0} y={-40} textAnchor="middle" fontFamily={MONO} fontWeight={900} fontSize={34} fill="#7a2f1f">{name}</text>
  </g>
);
export const S0501: React.FC = () => {
  const S = useS();
  const code = LST('S5.1');
  const con = CONS('S5.1');
  const abc = V.destructure.abc;
  const P = V.priorities.destructure;
  const lets = ['let a = cx.shared.a;', 'let b = cx.shared.b;', 'let c = cx.shared.c;'].map(t => lineOf(code, t));
  const base = 800;
  const BX = [1260, 1380, 1500];
  const caddyUp = ez(S, 'unp', 26);
  const reach = (i: number) => win(S, 'long', 'long', 6, 14 * i, 14 * i + 12);
  const handX = (i: number) => lerp(1080, BX[i], reach(i));
  const anyReach = [0, 1, 2].findIndex(i => reach(i) > 0.01);
  return <>
    <Head>Destructure</Head>
    <Code x={90} y={190} w={880} rows={17} s={22} code={code} hl={[
      {at: 'long', a: lets[0]}, {at: 'long', d: 14, a: lets[1]}, {at: 'long', d: 28, a: lets[2]},
      {at: 'pat', a: lineOf(code, 'let bar::SharedResources'), sub: 'bar::SharedResources { a, b, c, .. }'},
      {at: 'long', d: 42, a: -1},
      {at: 'unp', a: lineOf(code, 'let bar::SharedResources'), sub: 'let bar::SharedResources { a, b, c, .. } = cx.shared;'},
      {at: 'both', a: -1},
    ]} />
    <Console x={90} y={780} w={880} cmd={con.cmd} s={23} rows={2} lines={con.lines.map((t, i) => ({t, at: 'both', d: i * 12, who: K.sw}))} />
    <SvgL>
      <Wall x={1020} y={330} w={820} h={470} id="s501" />
      <Cook x={1100} y={base} role="sw" level={P.foo} name="foo" prio={P.foo} num />
      <Cook x={1730} y={base} role="sw" level={P.bar} name="bar" prio={P.bar} num />
      <Shelf x={1020} y={base} w={820} />
      {BX.map((x, i) => <Bottle key={i} x={x} y={base} name={'abc'[i]} v={abc[i]} lift={reach(i)} />)}
      {/* the wire caddy, five slots: three bottles and two empty */}
      <g transform={`translate(0, ${lerp(0, -300, caddyUp)})`} opacity={1 - 0.3 * caddyUp}>
        {[0, 1, 2, 3, 4].map(i => <rect key={i} x={1200 + i * 120} y={base - 74} width={120} height={70} fill="none" stroke={K.steelHi} strokeWidth={4} />)}
        <path d={`M 1200 ${base - 74} Q 1500 ${base - 300} 1800 ${base - 74}`} fill="none" stroke={K.steelHi} strokeWidth={6} />
        <rect x={1440} y={base - 250} width={120} height={32} rx={6} fill={C.panel} stroke={C.gold} strokeWidth={2} />
        <text x={1500} y={base - 227} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={19} fill={C.gold}>cx.shared</text>
      </g>
      {caddyUp > 0.5 ? <text x={1680} y={base - 30} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={40} fill={rgba(K.ink, 0.45 * clamp01(caddyUp * 2 - 1))}>..</text> : null}
      {anyReach >= 0 ? <g><line x1={1140} y1={base - 60} x2={handX(anyReach)} y2={base - 130} stroke={K.sw} strokeWidth={14} strokeLinecap="round" /><circle cx={handX(anyReach)} cy={base - 130} r={15} fill={K.sw} /></g> : null}
    </SvgL>
    <Lab x={1060} y={860} s={22} c={C.dim} wt={700} o={lin(S, 'both', 10, 20)} style={{fontStyle: 'italic'}}>observed, not promised</Lab>
    <Illus x={1030} y={270} at={0} />
  </>;
};

// ================================================================ S0502 Static super-powers
export const S0502: React.FC = () => {
  const S = useS();
  const amt = -0.6 * ez(S, 'last', 22, 30);
  const bin = (i: number) => ez(S, 'last', 14, i * 8);
  const hand = ez(S, 'hand', 26);
  const split = ez(S, 'split', 22);
  const table = {x: 120, y: 760, w: 760};
  const box = {x: 100, y: 420, w: 960, h: 480};
  const DELI = ['#e85d4a', '#f2b134', '#6cc04a', '#e86fa6', '#4aa3e8'];
  const tag = (x: number, y: number) => <g><rect x={x - 35} y={y} width={70} height={24} rx={5} fill={rgba(K.local, 0.3)} stroke={K.local} strokeWidth={2} />
    <text x={x} y={y + 18} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={15} fill={K.local}>static</text></g>;
  const usb = {x: lerp(560, 880, hand), y: lerp(table.y, 600, hand)};
  return <>
    <Head>Static super-powers</Head>
    <SvgL>
      <Wall x={100} y={330} w={940} h={table.y - 330} id="s502" />
      {/* a station shelf at the right, where the driver goes */}
      <rect x={820} y={600} width={210} height={14} rx={4} fill={K.steel} />
      <text x={925} y={640} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={19} fill={rgba(K.ink, 0.6)}>station</text>
    </SvgL>
    {/* the prep table and everything from prep: this layer fades out of use under vibrance */}
    <Fx x={box.x} y={box.y} w={box.w} h={box.h} effects={amt < 0 ? [vibrance({amount: amt})] : []}>
      <svg width={box.w} height={box.h} viewBox={`${box.x} ${box.y} ${box.w} ${box.h}`} style={{position: 'absolute', left: 0, top: 0}}>
        <Cook x={360} y={table.y} role="init" level={0} name="init" />
        <rect x={table.x} y={table.y} width={table.w} height={22} rx={4} fill={K.steel} />
        <rect x={table.x + 20} y={table.y + 22} width={14} height={110} fill={K.steelLo} />
        <rect x={table.x + table.w - 34} y={table.y + 22} width={14} height={110} fill={K.steelLo} />
        {/* herbs and trimmings on a board */}
        <rect x={430} y={table.y - 16} width={110} height={16} rx={4} fill={K.wood} />
        {[0, 1, 2].map(i => <circle key={i} cx={455 + i * 30} cy={table.y - 26} r={12} fill={['#4fb347', '#d9443a', '#f0a830'][i]} />)}
        {DELI.map((c, i) => {
          const b = bin(i);
          return <g key={i} transform={`translate(${lerp(0, -i * 60 - 20, b)}, ${lerp(0, 120, b)})`} opacity={1 - b}>
            <rect x={140 + i * 56} y={table.y - 64} width={48} height={64} rx={6} fill={rgba('#ffffff', 0.25)} stroke="#e6edf3" strokeWidth={2} />
            <rect x={144 + i * 56} y={table.y - 36} width={40} height={32} rx={4} fill={c} />
          </g>;
        })}
        <rect x={110} y={table.y + 30} width={110} height={110} rx={8} fill="#3d4b3a" stroke="#5f7559" strokeWidth={3} />
        <text x={165} y={table.y + 94} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={20} fill="#c8d6c0">bin</text>
      </svg>
    </Fx>
    {/* the three things with a static lifetime: they keep their colour */}
    <SvgL>
      {/* a coiled cable */}
      {[0, 1, 2, 3].map(i => <ellipse key={i} cx={620} cy={table.y - 12 - i * 8} rx={44 - i * 6} ry={12 - i * 1.5} fill="none" stroke="#e63e8c" strokeWidth={6} />)}
      {tag(620, table.y - 82)}
      {/* the boxed USB driver: handed to a station */}
      <g transform={`translate(${usb.x - 560}, ${usb.y - table.y})`}>
        <rect x={500} y={table.y - 90} width={120} height={90} rx={8} fill="#ff8a3d" stroke="#a24c10" strokeWidth={3} />
        <text x={560} y={table.y - 36} textAnchor="middle" fontFamily={MONO} fontWeight={900} fontSize={28} fill="#2a1406">USB</text>
        {tag(560, table.y - 120)}
      </g>
      {/* queue trays: split into two stacks */}
      {[0, 1].map(st => <g key={st} transform={`translate(${st === 1 ? 120 * split : 0}, ${st === 1 ? 48 * split : 0})`}>
        {[0, 1, 2].map(i => <rect key={i} x={690} y={table.y - 16 - (st * 3 + i) * 16} width={110} height={12} rx={3} fill="#3fa9f5" stroke="#1d6fa8" strokeWidth={2} />)}
      </g>)}
      <text x={745} y={table.y - 128} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={19} fill={K.ink}>Queue</text>
      {tag(745, table.y - 172)}
    </SvgL>
    <Illus x={110} y={270} at={0} />
    <Lines x={1100} y={330} w={720} s={29} items={[
      {at: 't0', t: 'in init, idle and divergent software tasks, locals have a static lifetime', c: K.local},
      {at: 'hand', t: 'so they can be handed out, kept by drivers, or split', c: C.gold},
    ]} />
  </>;
};

// ================================================================ S0503 The queue (pause beat)
export const S0503: React.FC = () => {
  const S = useS();
  const code = LST('S5.3');
  const con = CONS('S5.3');
  const msgs = V['static-resources-in-init'].messages;
  const P = V.priorities['static-resources-in-init'];
  const rows = 26, n = code.split('\n').length;
  const base = 760;
  const keys = ['r1', 'p2', 'p3'];
  const show = ez(S, 'r1', 12);
  const plateP = (i: number) => ez(S, keys[i], 20);
  const fooIn = (i: number) => i === 0 ? 0 : win(S, keys[i], keys[i], 8, 0, 26);
  const fooO = Math.max(fooIn(1), fooIn(2));
  const ringP = ez(S, 'ring', 18);
  return <>
    <Head>The queue</Head>
    <Code x={90} y={190} w={980} rows={rows} s={21} code={code} scroll={[[0, n - rows]]} />
    <Lab x={1120} y={200} w={520} s={36} wt={800}>What does idle print?</Lab>
    <Ring x={1745} y={250} r={60} />
    {show > 0 ? <SvgL>
      <g opacity={show}>
        <Wall x={1120} y={380} w={720} h={base - 380} id="s503" />
        <Cook x={1240} y={base} role="idle" level={P.idle} name="idle" />
        <Cook x={1260} y={base} role="sw" level={P.foo} name="foo" prio={P.foo} num o={fooO} s={1.05} />
        <Shelf x={1120} y={base} w={720} />
        {msgs.map((m, i) => {
          const p = plateP(i);
          if (p <= 0) return null;
          const x = lerp(1180, 1420 + i * 150, p);
          return <g key={i}>
            <Plate x={x} y={base - 2} w={130} piped={S.on(keys[i], 14) ? String(m) : undefined} />
            {i === msgs.length - 1 && ringP > 0 ? <circle cx={x} cy={base - 6} r={22} fill="none" stroke={K.sauce} strokeWidth={4} strokeDasharray={`${140 * ringP} 140`} /> : null}
          </g>;
        })}
        {/* the piping bag over the newest plate */}
        {(() => {
          const i = keys.reduce((a, k, j) => (S.on(k) ? j : a), -1);
          if (i < 0) return null;
          const x = 1420 + i * 150;
          const o = win(S, keys[i], keys[i], 6, 10, 30);
          return <g opacity={o} transform={`translate(${x + 20}, ${base - 40}) rotate(30)`}><path d="M 0 0 L -26 -90 L 26 -90 Z" fill="#f3f1ea" stroke="#c8c3b4" strokeWidth={2} /></g>;
        })()}
      </g>
    </SvgL> : null}
    {show > 0 ? <Illus x={1130} y={390} /> : null}
    <Console x={1100} y={800} w={760} cmd={con.cmd} s={18} rows={3} at="r1" lines={con.lines.map((t, i) => ({t, at: keys[i], d: 12, who: K.idle}))} />
  </>;
};

// ================================================================ S0504 Two ends, no lock
export const S0504: React.FC = () => {
  const S = useS();
  const code = LST('S5.3');
  const qdecl = /local = \[(q: Queue<u32, 5>) = /.exec(code)![1];
  const P = V.priorities['static-resources-in-init'];
  const base = 820;
  const rack = {x: 470, y: 380, w: 200, h: 420};
  const prod = ez(S, 'prod', 20);
  const cons = ez(S, 'cons', 20);
  const loop = S.on('same') ? ((S.f - S.at('same')) % 50) / 50 : 0;
  const tableO = 1 - ez(S, 'long', 30);
  const tray = (x: number, y: number, c = '#3fa9f5') => <rect x={x} y={y} width={rack.w - 30} height={12} rx={3} fill={c} stroke="#1d6fa8" strokeWidth={2} />;
  const inX = S.on('same') ? lerp(rack.x - 180, rack.x + 15, loop) : lerp(rack.x - 180, rack.x + 15, prod);
  const outX = S.on('same') ? lerp(rack.x + 15, rack.x + rack.w + 60, loop) : lerp(rack.x + 15, rack.x + rack.w + 60, cons);
  return <>
    <Head>Two ends, no lock</Head>
    <SvgL>
      <Wall x={100} y={330} w={940} h={490} id="s504" />
      {/* init's prep table, where the rack is bolted down: it fades once init has returned */}
      <g opacity={tableO}><rect x={380} y={base - 6} width={380} height={18} rx={4} fill={K.steel} /><Cook x={570} y={base} role="init" level={0} name="init" o={0.5} /></g>
      <Cook x={240} y={base} role="sw" level={P.foo} name="foo" prio={P.foo} num />
      <Cook x={900} y={base} role="idle" level={P.idle} name="idle" />
      {/* the speed rack: open at both ends, back on the left, front on the right */}
      <rect x={rack.x} y={rack.y} width={10} height={rack.h} fill={K.steelHi} />
      <rect x={rack.x + rack.w - 10} y={rack.y} width={10} height={rack.h} fill={K.steelHi} />
      {Array.from({length: 7}, (_, i) => <line key={i} x1={rack.x} y1={rack.y + 40 + i * 50} x2={rack.x + rack.w} y2={rack.y + 40 + i * 50} stroke={K.steel} strokeWidth={3} />)}
      {tray(rack.x + 15, rack.y + 130)}
      {tray(rack.x + 15, rack.y + 230)}
      {S.on('prod') ? tray(inX, rack.y + 80) : null}
      {S.on('cons') ? tray(outX, rack.y + 280) : null}
      {[rack.x + 10, rack.x + rack.w - 10].map(x => <g key={x}><circle cx={x} cy={rack.y + rack.h + 8} r={10} fill="#222" /><rect x={x - 16} y={rack.y + rack.h + 16} width={32} height={8} fill={K.steelLo} /></g>)}
      <rect x={rack.x - 10} y={rack.y - 44} width={rack.w + 20} height={34} rx={6} fill={C.panel} stroke={K.local} strokeWidth={2} />
      <text x={rack.x + rack.w / 2} y={rack.y - 20} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={18} fill={K.local}>{qdecl}</text>
      <text x={rack.x - 20} y={rack.y + rack.h - 10} textAnchor="end" fontFamily={FONT} fontWeight={700} fontSize={20} fill={rgba(K.ink, 0.6)}>back</text>
      <text x={rack.x + rack.w + 20} y={rack.y + rack.h - 10} fontFamily={FONT} fontWeight={700} fontSize={20} fill={rgba(K.ink, 0.6)}>front</text>
      <text x={rack.x + rack.w / 2} y={base + 56} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={18} fill={K.local}>static · bolted down</text>
      {/* the two ends, each a plain local */}
      <g opacity={prod}><rect x={200} y={base - 272} width={80} height={30} rx={6} fill={rgba(K.local, 0.3)} stroke={K.local} strokeWidth={2} /><text x={240} y={base - 250} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={18} fill={K.local}>p</text></g>
      <g opacity={cons}><rect x={860} y={base - 190} width={80} height={30} rx={6} fill={rgba(K.local, 0.3)} stroke={K.local} strokeWidth={2} /><text x={900} y={base - 168} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={18} fill={K.local}>c</text></g>
      <Shelf x={100} y={base} w={180} />
      <Shelf x={860} y={base} w={180} />
    </SvgL>
    <Illus x={110} y={270} at={0} />
    <Lines x={1100} y={330} w={720} s={29} items={[
      {at: 'prod', t: 'foo holds the producer, idle the consumer: each a plain local', c: K.local},
      {at: 'same', t: 'single-producer, single-consumer: one writer, one reader, safe together', c: C.gold},
      {at: 'long', t: "the queue lives in init's static local", c: K.local},
    ]} />
  </>;
};
