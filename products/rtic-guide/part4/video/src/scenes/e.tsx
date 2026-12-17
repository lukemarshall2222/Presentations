// Chapter 4: Skipping the lock (S0401–S0405).
import React from 'react';
import {magnify} from '@remotion/effects/magnify';
import {tint} from '@remotion/effects/tint';
import {C, FONT, MONO, rgba, useS, Ring} from '../kit';
import {Fx, Illus} from '../fx';
import {K, ERR, CODE} from '../palette';
import {V, LST, CONS, lineOf} from '../values';
import {SvgL, Wall, Shelf, Cook, Code, Console, Lines, Head, Lab, Plate, Refused, paintRust, ez, lin, win, pulse, lerp, clamp01, toqueTop} from '../motifs';

// ================================================================ S0401 Read only
const Specials: React.FC<{x: number; y: number; shake?: number}> = ({x, y, shake = 0}) => (
  <g transform={`translate(${x + 6 * Math.sin(shake * Math.PI * 6) * (shake > 0 && shake < 1 ? 1 : 0)}, ${y}) rotate(-4)`}>
    <rect x={-80} y={-130} width={160} height={130} rx={6} fill="#faf7ef" stroke="#cfc8b6" strokeWidth={2} />
    <text x={0} y={-100} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={20} fill="#7a2f1f" letterSpacing={2}>SPECIALS</text>
    {[0, 1, 2].map(i => <rect key={i} x={-58} y={-82 + i * 24} width={116 - i * 18} height={8} rx={4} fill="#b9b2a2" />)}
  </g>
);
export const S0401: React.FC = () => {
  const S = useS();
  const attr = LST('S4.2').split('\n')[lineOf(LST('S4.2'), '#[task(shared = [&key])]')].trim();
  const fs = 54, cw = fs * 0.6;
  const box = {x: 200, y: 150, w: 900, h: 260};
  const tx = 260, ty = 280;                                          // text baseline-left in page px
  const amp = attr.indexOf('&');
  const ampX = tx + (amp + 0.5) * cw, ampY = ty - fs * 0.33;
  const drift = ez(S, 'amp', 30, 10);
  const gone = ez(S, 'nocs', 16, 40);
  const lx = lerp(box.x + box.w - 80, ampX, drift), ly = lerp(box.y + 60, ampY, drift);
  const loupe = lin(S, 'amp', 10, 10) * (1 - gone);
  const shelfY = 820, cardX = 560;
  const tallX = lerp(720, 380, ez(S, 'nocs', 40, 6)) ;
  const inset = win(S, 'ty', 'ex', 10, 0, -8);
  const pen = ez(S, 'ex', 16);
  const shake = S.on('ex', 14) ? clamp01((S.f - S.at('ex', 14)) / 16) : 0;
  const eyes = [{x: 260, L: 0}, {x: tallX, L: 2}, {x: 860, L: 1}];
  return <>
    <Head>Read only</Head>
    {S.on('amp') ? <Fx x={box.x} y={box.y} w={box.w} h={box.h} effects={loupe > 0 ? [magnify({shape: 'circle', center: [(lx - box.x) / box.w, (ly - box.y) / box.h], magnification: 260, size: 120, feather: 36, opacity: loupe})] : []}>
      <div style={{position: 'absolute', left: tx - box.x, top: ty - box.y - fs * 0.95, fontFamily: MONO, fontSize: fs, fontWeight: 600, whiteSpace: 'pre', opacity: lin(S, 'amp', 10), color: CODE.text}}>{paintRust(attr)}</div>
    </Fx> : null}
    {loupe > 0 ? <SvgL><circle cx={lx} cy={ly} r={122} fill="none" stroke={rgba('#d7dde3', 0.8 * loupe)} strokeWidth={6} /><line x1={lx + 86} y1={ly + 86} x2={lx + 150} y2={ly + 150} stroke={rgba('#9aa4ae', loupe)} strokeWidth={16} strokeLinecap="round" /></SvgL> : null}
    <SvgL>
      <Wall x={100} y={440} w={940} h={380} id="s401" />
      {/* the heat lamp's post, the card propped against it */}
      <rect x={cardX + 90} y={460} width={14} height={shelfY - 460} fill={K.steel} />
      <rect x={cardX + 40} y={450} width={120} height={30} rx={8} fill={K.steelLo} />
      {eyes.map((e, i) => <Cook key={i} x={e.x} y={shelfY} role="sw" level={e.L} num />)}
      {/* sight-lines, which stay */}
      {eyes.map((e, i) => <line key={i} x1={e.x} y1={shelfY - 98} x2={cardX} y2={shelfY - 70} stroke={rgba(K.ink, 0.55)} strokeWidth={2.5} strokeDasharray="5 7" />)}
      <Shelf x={100} y={shelfY} w={940} />
      <Specials x={cardX} y={shelfY} shake={shake} />
      {inset > 0 ? <g opacity={inset}>
        <rect x={cardX - 90} y={shelfY - 150} width={180} height={140} rx={10} fill="#2a3038" stroke={K.steelHi} strokeWidth={3} />
        {[0, 1, 2].map(i => <rect key={i} x={cardX - 52 + i * 38} y={shelfY - 112} width={28} height={40} rx={4} fill="#11161d" stroke={K.steelHi} strokeWidth={2} />)}
        <rect x={cardX + 50} y={shelfY - 140} width={28} height={22} rx={4} fill={K.shared} />
        <text x={cardX} y={shelfY - 26} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={18} fill={K.ink}>interior mutability</text>
      </g> : null}
      {pen > 0 ? <g opacity={pen}>
        <Cook x={lerp(1060, 960, pen)} y={shelfY} role="sw" level={1} />
        <line x1={lerp(1060, 940, pen)} y1={shelfY - 60} x2={lerp(900, cardX + 60, pen)} y2={shelfY - 90} stroke={K.sw} strokeWidth={14} strokeLinecap="round" />
        <rect x={lerp(880, cardX + 40, pen)} y={shelfY - 130} width={10} height={50} rx={3} fill="#222" transform={`rotate(30 ${lerp(885, cardX + 45, pen)} ${shelfY - 105})`} />
      </g> : null}
    </SvgL>
    <Refused x={cardX - 60} y={shelfY - 240} w={300} at="ex" d={16} reason="" />
    <Illus x={110} y={452} at={0} />
    <Lines x={1160} y={300} w={660} s={29} items={[
      {at: 'nocs', t: 'shared access: no lock, even across priorities', c: K.shared},
      {at: 'ex', t: 'one task `&`, another `&mut`: compile error', c: ERR},
    ]} />
  </>;
};

// ================================================================ S0402 Which first? (pause beat)
export const S0402: React.FC = () => {
  const S = useS();
  const code = LST('S4.2');
  const con = CONS('S4.2');
  const P = V.priorities['only-shared-access'];
  const key = V['only-shared-access'].key;
  const lamp = ez(S, 'bars', 14) * (1 - lin(S, 'nl', 6));
  const show = ez(S, 'bars', 14);
  const barOut = ez(S, 'hi', 22), fooOut = ez(S, 'foo', 22);
  const base = 760;
  return <>
    <Head>Which first?</Head>
    <Code x={90} y={190} w={880} rows={25} s={22} code={code} />
    <Lab x={1040} y={196} w={600} s={32} wt={800}>{`Init spawns foo (priority ${P.foo}), then bar (priority ${P.bar}). Each prints the key. Which line prints first?`}</Lab>
    <Ring x={1745} y={270} r={60} />
    {show > 0 ? <SvgL>
      <g opacity={show}>
        <Wall x={1040} y={430} w={780} h={330} id="s402" />
        {/* the heat lamp */}
        <rect x={1180} y={450} width={500} height={34} rx={10} fill="#3a2f2a" stroke={K.steel} strokeWidth={2} />
        {lamp > 0 ? <path d={`M 1190 484 L 1670 484 L 1760 ${base} L 1100 ${base} Z`} fill={rgba(K.lamp, 0.18 * lamp)} /> : null}
        <rect x={1190} y={480} width={480} height={8} rx={4} fill={lamp > 0 ? '#ffb15a' : '#5a4a40'} />
        <Cook x={1300} y={base} role="sw" level={P.foo} name="foo" prio={P.foo} num />
        <Cook x={1560} y={base} role="sw" level={P.bar} name="bar" prio={P.bar} num />
        <Shelf x={1040} y={base} w={780} />
        <Plate x={lerp(1300, 1040 + 780 + 240, fooOut)} y={base - 2} w={200} piped={key} glow={lamp} />
        <Plate x={lerp(1560, 1040 + 780 + 240, barOut)} y={base - 2} w={200} piped={key} glow={lamp} />
      </g>
    </SvgL> : null}
    {show > 0 ? <Illus x={1050} y={440} /> : null}
    <Console x={1040} y={800} w={780} cmd={con.cmd} s={21} rows={2} at="bars" lines={con.lines.map((t, i) => ({t, at: ['hi', 'foo'][i], d: 10, who: K.sw}))} />
  </>;
};

// ================================================================ S0403 Lock free, at one level
export const S0403: React.FC = () => {
  const S = useS();
  const code = LST('S4.3');
  const con = CONS('S4.3');
  const P = V.priorities['lock-free'];
  const counts = V['lock-free'].counts;
  const rows = 21, n = code.split('\n').length;
  const amt = 0.35 * ez(S, 'same', 18);
  const box = {x: 1040, y: 320, w: 800, h: 560};
  const base = 760;                                  // page px
  const fooStep = ez(S, 'pf', 14) * (1 - ez(S, 'f1', 14, 10));
  const barStep = ez(S, 'pb', 14) * 0.25 + ez(S, 'bar', 14) * 0.75;
  const fooX = lerp(1250, 1360, fooStep), barX = lerp(1640, 1540, barStep) - (S.on('bar') ? 80 * ez(S, 'bar', 14) : 0);
  const slices = (S.on('f1') ? 1 : 0) + (S.on('bar', 10) ? 1 : 0);
  const num = S.on('bar', 10) ? counts[1] : S.on('f1') ? counts[0] : null;
  const wiped = ez(S, 'b2', 16, 14);
  const chop = (k: string, j: string) => (S.on(k) && !S.on(j) ? Math.abs(Math.sin((S.f - S.at(k)) / 4)) : 0);
  return <>
    <Head>Lock free, at one level</Head>
    <Code x={90} y={190} w={900} rows={rows} s={20} code={code}
      scroll={[[0, 0], ['hw', Math.min(n - rows, lineOf(code, '#[task(binds = UART0') - 6)], ['bar', n - rows]]}
      hl={[
        {at: 'same', a: lineOf(code, '#[lock_free]'), sub: '#[lock_free]', c: K.shared},
        {at: 'hw', a: lineOf(code, '#[task(binds = UART0'), sub: 'binds = UART0', c: K.hw},
        {at: 'pf', a: lineOf(code, 'rtic::pend(Interrupt::UART0)')},
        {at: 'pb', a: lineOf(code, 'rtic::pend(Interrupt::UART1)')},
        {at: 'f1', a: lineOf(code, 'hprintln!("  foo = {}"')},
        {at: 'b2', a: lineOf(code, 'hprintln!("  bar = {}"')},
      ]} />
    <Console x={90} y={830} w={900} cmd={con.cmd} s={22} rows={2} lines={con.lines.map((t, i) => ({t, at: ['f1', 'b2'][i], d: 6, who: K.hw}))} />
    <SvgL><Wall x={box.x} y={box.y} w={box.w} h={base - box.y} id="s403" /></SvgL>
    {/* the two cooks and their board, washed in one colour: one level, no lock between them */}
    <Fx x={box.x} y={box.y} w={box.w} h={box.h} effects={amt > 0 ? [tint({color: K.shared, amount: amt})] : []}>
      <svg width={box.w} height={box.h} viewBox={`${box.x} ${box.y} ${box.w} ${box.h}`} style={{position: 'absolute', left: 0, top: 0}}>
        <Cook x={fooX} y={base} role="hw" level={P.foo} name="foo" prio={P.foo} num lean={-6 * chop('pf', 'f1')} />
        <Cook x={barX} y={base} role="hw" level={P.bar} name="bar" prio={P.bar} num lean={6 * chop('bar', 'b2')} />
        {/* the cutting board */}
        <rect x={1340} y={base - 40} width={220} height={44} rx={8} fill={K.wood} stroke={K.woodDark} strokeWidth={3} />
        {Array.from({length: slices}, (_, i) => <ellipse key={i} cx={1380 + i * 40} cy={base - 44} rx={16} ry={6} fill="#e9a23b" opacity={1 - wiped} />)}
        {num !== null ? <text x={1540} y={base - 8} textAnchor="end" fontFamily={MONO} fontWeight={900} fontSize={30} fill="#2a1a0a">{num}</text> : null}
        <rect x={1420} y={base - 78} width={140} height={28} rx={5} fill={C.panel} stroke={K.shared} strokeWidth={2} />
        <text x={1490} y={base - 58} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={17} fill={K.shared}>#[lock_free]</text>
      </svg>
    </Fx>
    <SvgL><Shelf x={box.x} y={base} w={box.w} /></SvgL>
    <Illus x={box.x + 10} y={box.y + 10} at={0} />
  </>;
};

// ================================================================ S0404 Not across levels
export const S0404: React.FC = () => {
  const S = useS();
  const base = 800;
  const look = win(S, 'many', 'one', 10);
  const one = win(S, 'one', 'both', 10);
  const both = S.on('both') ? 1 : 0;
  const knife2 = S.on('both') ? ez(S, 'both', 14) : 0;
  const frozen = S.on('both', 14);
  const fil = {x: 560, y: base - 46};
  const Knife: React.FC<{x: number; y: number; rot: number; red?: boolean; label?: string}> = ({x, y, rot, red, label}) => (
    <g transform={`translate(${x},${y}) rotate(${rot})`}>
      <rect x={-8} y={-150} width={16} height={60} rx={4} fill={K.woodDark} stroke={red ? ERR : 'none'} strokeWidth={4} />
      <path d="M -8 -90 L 8 -90 L 6 0 L -10 -14 Z" fill={K.steelHi} stroke={red ? ERR : 'none'} strokeWidth={4} />
      {label ? <g transform={`rotate(${-rot})`}><rect x={-40} y={-200} width={80} height={30} rx={6} fill={ERR} /><text x={0} y={-178} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={19} fill="#fff">{label}</text></g> : null}
    </g>
  );
  return <>
    <Head>Not across levels</Head>
    <SvgL>
      <Wall x={100} y={330} w={940} h={470} id="s404" />
      <Cook x={360} y={base} role="sw" level={1} name="p1" o={1 - look} />
      <Cook x={lerp(820, 740, knife2)} y={base} role="sw" level={2} name="p2" o={both ? 1 : 0.0} s={1.05} />
      {/* the board and the fillet */}
      <rect x={380} y={base - 26} width={380} height={30} rx={6} fill={K.wood} stroke={K.woodDark} strokeWidth={3} />
      <path d={`M ${fil.x - 140} ${fil.y + 14} Q ${fil.x - 20} ${fil.y - 34} ${fil.x + 150} ${fil.y + 6} Q ${fil.x + 20} ${fil.y + 30} ${fil.x - 140} ${fil.y + 14} Z`} fill="#f29a7a" stroke="#c46a4c" strokeWidth={3} />
      {look > 0 ? <g opacity={look}>
        {[{x: 230, y: 520}, {x: 560, y: 470}, {x: 890, y: 520}].map((e, i) => <g key={i}>
          <ellipse cx={e.x} cy={e.y} rx={26} ry={14} fill={K.ink} /><circle cx={e.x} cy={e.y} r={8} fill="#1a1f26" />
          <line x1={e.x} y1={e.y + 16} x2={fil.x + (i - 1) * 40} y2={fil.y - 10} stroke={rgba(K.ink, 0.5)} strokeWidth={2.5} strokeDasharray="5 7" />
        </g>)}
        <text x={560} y={420} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={28} fill={K.ink}>&amp;  &amp;  &amp;</text>
      </g> : null}
      {look < 1 ? <Knife x={fil.x - 40} y={fil.y + 6} rot={-10} red={frozen} label={frozen ? '&mut' : one > 0.5 ? '&mut' : undefined} /> : null}
      {knife2 > 0 ? <Knife x={fil.x + 60} y={lerp(fil.y - 120, fil.y + 4, knife2)} rot={14} red={frozen} label={frozen ? '&mut' : undefined} /> : null}
      {frozen ? <rect x={110} y={340} width={920} height={450} fill="none" stroke={rgba(ERR, 0.6)} strokeWidth={4} /> : null}
      <Shelf x={100} y={base} w={940} />
    </SvgL>
    {S.on('nb') ? <div style={{position: 'absolute', left: lerp(-600, 100, ez(S, 'nb', 16)), top: 850, width: 940, height: 58, background: ERR, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 30, letterSpacing: 2, color: '#fff'}}>COMPILE ERROR</div> : null}
    <Illus x={110} y={270} at={0} />
    <Lines x={1100} y={330} w={720} s={29} items={[
      {at: 'many', t: "Rust's aliasing rule: many `&`, or one `&mut`, never both", c: C.gold},
      {at: 'nb', t: 'lock free across priorities: compile error', c: ERR},
    ]} />
  </>;
};

// ================================================================ S0405 An await is a gap
export const S0405: React.FC = () => {
  const S = useS();
  const base = 820;
  const door = {x: 160, y: 380, w: 220, h: 440};
  const doorOpen = win(S, 'aw', 'aw', 8, 0, 34);
  const inside = ez(S, 'aw', 16, 8) * (1 - ez(S, 'sh', 18));
  const cook1X = lerp(640, 270, inside);
  const second = ez(S, 'an', 16) * (1 - ez(S, 'sh', 10));
  const freeze = S.on('an', 30) ? lin(S, 'an', 8, 30) : 0;
  const swap = ez(S, 'sh', 14, 20);
  const chop = (S.on('an') && !S.on('an', 30)) ? Math.abs(Math.sin((S.f - S.at('an')) / 4)) : (!S.on('aw') ? Math.abs(Math.sin(S.f / 4)) * 0.6 : 0);
  return <>
    <Head>An await is a gap</Head>
    <SvgL>
      <Wall x={100} y={330} w={940} h={490} id="s405" />
      {/* the walk-in at the back */}
      <rect x={door.x} y={door.y} width={door.w} height={door.h} fill="#0c1218" />
      <g transform={`translate(${door.x}, 0) scale(${1 - 0.85 * doorOpen}, 1) translate(${-door.x}, 0)`}>
        <rect x={door.x} y={door.y} width={door.w} height={door.h} rx={6} fill="#c9cfd6" stroke={K.steelHi} strokeWidth={4} />
        <rect x={door.x + door.w - 40} y={door.y + 190} width={16} height={70} rx={6} fill={K.steelLo} />
      </g>
      <text x={door.x + door.w / 2} y={door.y - 14} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={22} fill={rgba(K.ink, 0.7)}>walk-in</text>
      <Cook x={cook1X} y={base} role="sw" level={1} name="task 1" prio={1} o={inside > 0.85 ? 0 : 1} lean={-5 * chop} />
      <Cook x={lerp(1100, 760, second)} y={base} role="sw" level={1} name="task 2" prio={1} o={second} red={freeze} lean={freeze ? 0 : 5 * chop} />
      {/* the board, half done */}
      <rect x={560} y={base - 36} width={260} height={40} rx={8} fill={K.wood} stroke={K.woodDark} strokeWidth={3} />
      <rect x={600} y={base - 64} width={110} height={30} rx={12} fill="#7fb35a" />
      {[0, 1, 2].map(i => <rect key={i} x={720 + i * 22} y={base - 58} width={14} height={22} rx={5} fill="#7fb35a" />)}
      <g transform={`translate(700, ${base + 34})`}>
        <rect x={-70} y={0} width={140} height={34} rx={8} fill={rgba(swap > 0.5 ? K.local : K.shared, 0.25)} stroke={swap > 0.5 ? K.local : K.shared} strokeWidth={2.5} strokeDasharray="7 5" transform={`rotate(${swap > 0 && swap < 0.5 ? -30 * swap : 0})`} />
        <text x={0} y={24} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={20} fill={swap > 0.5 ? K.local : K.shared}>{swap > 0.5 ? 'local' : 'shared'}</text>
      </g>
      <Shelf x={100} y={base} w={940} />
      {freeze > 0 && second > 0 ? <g opacity={freeze * second}>
        <rect x={620} y={440} width={360} height={40} rx={8} fill={ERR} />
        <text x={800} y={468} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={22} fill="#fff">two software tasks: refused</text>
      </g> : null}
    </SvgL>
    <Illus x={110} y={270} at={0} />
    <Lines x={1100} y={330} w={720} s={29} items={[
      {at: 'r1', t: 'two software tasks, one level, one lock-free resource: refused', c: ERR},
      {at: 'r2', t: 'one software task: refused: use `#[local]`', c: ERR},
    ]} />
  </>;
};
