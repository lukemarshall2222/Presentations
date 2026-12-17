// Chapter 2: Local resources (S0201, S0202, S0203).
import React from 'react';
import {flannel} from '@remotion/effects/flannel';
import {C, FONT, MONO, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {K, ERR} from '../palette';
import {V, LST, CONS, lineOf} from '../values';
import {SvgL, Wall, Shelf, Cook, Code, Console, Lines, Head, Lab, TaskCard, ez, lin, win, pulse, lerp, clamp01, codeLineY, codeColX, toqueTop} from '../motifs';

// ================================================================ S0201 One owner
const KNIVES = 4;
export const S0201: React.FC = () => {
  const S = useS();
  // roll geometry (page px): rolled 200 x 54, open 460 x 160, standing on the shelf at y 720
  const open = ez(S, 'use', 22, 6) * (1 - ez(S, 'two', 16, 6));
  const send = ez(S, 'send', 40);
  const shelfY = 720;
  const rollCx = lerp(lerp(560, 960, clamp01(send * 3)), 300, clamp01(send * 1.5 - 0.5));
  const rollW = lerp(200, 460, open), rollH = lerp(54, 160, open);
  const rx = rollCx - rollW / 2, ry = shelfY - rollH;
  const lining = {x: 560 - 210, y: shelfY - 148, w: 420, h: 136};
  const amt = 0.8 * open;
  const cordLoose = ez(S, 'use', 10);
  const cordTight = S.on('two') ? 1 : 0;
  const drv = win(S, 'drv', 'two', 8, 0, -10);
  const taken = ez(S, 'use', 16, 30) * (1 - ez(S, 'two', 10));
  const reach = ez(S, 'two', 14) * (1 - ez(S, 'two', 12, 34));
  const err = S.on('two', 16) ? lin(S, 'two', 8, 16) : 0;
  return <>
    <Head>One owner</Head>
    <SvgL>
      <Wall x={100} y={330} w={940} h={390} id="s201" />
      <Cook x={300} y={shelfY} role="sw" level={1} name="foo" prio={1} />
      <Cook x={820} y={shelfY} role="sw" level={1} name="bar" prio={1} o={ez(S, 'two', 12, -8)} />
      {/* init's prep table at the right edge, where the roll starts its trip */}
      <rect x={880} y={shelfY + 60} width={160} height={14} rx={4} fill={K.steel} opacity={win(S, 'send', 'send', 10, 0, 50)} />
      <Shelf x={100} y={shelfY} w={940} />
    </SvgL>
    {/* the lining, under flannel: the inside of something only its owner opens */}
    {open > 0.02 ? <Fx x={lining.x} y={lining.y} w={lining.w} h={lining.h} effects={[flannel({amount: amt, size: 14, softness: 0.4, baseColor: '#6b5a7a', stripeColor: '#b39ddb'})]}>
      <svg width={lining.w} height={lining.h} style={{position: 'absolute', left: 0, top: 0}}>
        <rect x={(lining.w - (rollW - 40)) / 2} y={(lining.h - (rollH - 24)) / 2} width={Math.max(0, rollW - 40)} height={Math.max(0, rollH - 24)} rx={6} fill="#8a7aa0" />
      </svg>
    </Fx> : null}
    <SvgL>
      {/* canvas edges of the roll */}
      <rect x={rx} y={ry} width={rollW} height={rollH} rx={open > 0.2 ? 10 : 27} fill="none" stroke={K.canvasDark} strokeWidth={open > 0.2 ? 20 : 0} />
      {open <= 0.2 ? <g>
        <rect x={rx} y={ry} width={rollW} height={rollH} rx={27} fill={K.canvas} stroke={K.canvasDark} strokeWidth={3} />
        <path d={`M ${rx + 30} ${ry + 6} V ${ry + rollH - 6} M ${rx + rollW - 30} ${ry + 6} V ${ry + rollH - 6}`} stroke={K.canvasDark} strokeWidth={2} opacity={0.6} />
        <text x={rollCx} y={ry + 36} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={24} fill="#5a3f6e" letterSpacing={2}>foo</text>
        {/* the cord: tied, or pulled tight */}
        <path d={`M ${rollCx - 60} ${ry} Q ${rollCx - 60} ${ry + rollH / 2} ${rollCx - 60} ${ry + rollH}`} stroke="#5b4636" strokeWidth={cordTight ? 6 : 4} fill="none" />
        <path d={`M ${rollCx - 60} ${ry + rollH} q ${-20 + 20 * cordTight} ${26 - 18 * cordTight} ${-34 + 20 * cordTight} ${38 - 30 * cordTight}`} stroke="#5b4636" strokeWidth={4} fill="none" />
        {err > 0 ? <g opacity={err}>
          <rect x={rollCx - 100} y={ry + rollH / 2 - 17} width={200} height={34} rx={6} fill={ERR} transform={`rotate(-6 ${rollCx} ${ry + rollH / 2})`} />
          <text x={rollCx} y={ry + rollH / 2 + 8} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={22} letterSpacing={1.5} fill="#fff" transform={`rotate(-6 ${rollCx} ${ry + rollH / 2})`}>COMPILE ERROR</text>
        </g> : null}
        {S.on('send') ? <g opacity={lin(S, 'send', 8)}>
          <line x1={rollCx - 60} y1={ry + rollH} x2={rollCx - 60} y2={ry + rollH + 30} stroke="#5b4636" strokeWidth={3} />
          <rect x={rollCx - 100} y={ry + rollH + 30} width={80} height={30} rx={6} fill={C.panel} stroke={C.gold} strokeWidth={2} />
          <text x={rollCx - 60} y={ry + rollH + 52} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={20} fill={C.gold}>Send</text>
        </g> : null}
      </g> : null}
      {cordLoose > 0 && open > 0.05 && open < 0.98 ? <path d={`M ${rollCx - 60} ${ry + rollH} q -30 40 -70 46`} stroke="#5b4636" strokeWidth={4} fill="none" opacity={1 - open} /> : null}
      {/* knives in their slots */}
      {open > 0.6 ? Array.from({length: KNIVES}, (_, i) => {
        const kx = lining.x + 60 + i * 100, ky = lining.y + 24;
        const out = i === 0 ? taken : 0;
        const o = clamp01((open - 0.6) / 0.3);
        return <g key={i} opacity={o} transform={`translate(${lerp(0, 300 - kx, out)}, ${lerp(0, -80, out)})`}>
          <rect x={kx - 7} y={ky} width={14} height={36} rx={3} fill={K.woodDark} />
          <path d={`M ${kx - 7} ${ky + 36} L ${kx + 7} ${ky + 36} L ${kx + 4} ${ky + 100} L ${kx - 7} ${ky + 86} Z`} fill={K.steelHi} />
          {i === 1 || i === 2 ? <text x={kx} y={ky + 124} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={19} fill={K.ink} opacity={drv}>{i === 1 ? 'driver' : 'buffer'}</text> : null}
        </g>;
      }) : null}
      {/* a second cook's hand reaching for the roll */}
      {reach > 0 ? <g>
        <line x1={780} y1={shelfY - 60} x2={lerp(780, rollCx + 60, reach)} y2={lerp(shelfY - 60, shelfY - 40, reach)} stroke={K.sw} strokeWidth={14} strokeLinecap="round" />
        <circle cx={lerp(780, rollCx + 60, reach)} cy={lerp(shelfY - 60, shelfY - 40, reach)} r={15} fill={K.sw} />
      </g> : null}
    </SvgL>
    <Illus x={110} y={270} at={0} />
    <Lines x={1100} y={300} w={720} s={30} items={[
      {at: 0, t: 'a local belongs to one task: no lock', c: K.local},
      {at: 'two', t: 'in two tasks: compile error', c: ERR},
      {at: 'send', t: 'its type must be `Send`: it travels from init', c: C.gold},
    ]} />
    <Lab x={1100} y={720} w={720} s={24} c={C.dim} wt={500} o={lin(S, 'send', 12, 20)}><span style={{color: C.gold, fontWeight: 800}}>Send</span>  safe to move to another context</Lab>
  </>;
};

// ================================================================ S0202 Three counters, three owners
/** A small lidded portion cup with a printed lid and a number seen through the plastic. */
const Cup: React.FC<{x: number; y: number; name: string; v: React.ReactNode; lidUp?: number; tick?: number}> = ({x, y, name, v, lidUp = 0, tick = 0}) => (
  <g>
    <path d={`M ${x - 56} ${y - 96} L ${x + 56} ${y - 96} L ${x + 44} ${y} L ${x - 44} ${y} Z`} fill={rgba('#dfe8f0', 0.22)} stroke={rgba('#dfe8f0', 0.7)} strokeWidth={3} />
    <text x={x} y={y - 30} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={46} fill={K.ink} transform={`translate(0, ${-6 * tick})`}>{v}</text>
    <g transform={`rotate(${-70 * lidUp}, ${x - 60}, ${y - 100})`}>
      <rect x={x - 62} y={y - 116} width={124} height={22} rx={6} fill={K.local} />
      <text x={x} y={y - 99} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={17} fill="#2b2140">{name}</text>
    </g>
  </g>
);
export const S0202: React.FC = () => {
  const S = useS();
  const code = LST('S2.2');
  const con = CONS('S2.2');
  const init = V.locals.initial, fin = V.locals.final;
  const P = V.priorities.locals;
  const shelfY = 760;
  const cups = [{n: 'local_to_foo', who: 'foo', x: 1380}, {n: 'local_to_bar', who: 'bar', x: 1580}, {n: 'local_to_idle', who: 'idle', x: 1780}];
  // who prints when: the console's order (bar, foo, idle) on cues out, o2, o3
  const order = con.lines.map(l => l.split(':')[0]);
  const cueOf = (who: string) => ['out', 'o2', 'o3'][order.indexOf(who)];
  const step = (who: string) => ez(S, cueOf(who), 16);
  const lidUp = (who: string) => win(S, cueOf(who), cueOf(who), 6, 4, 26);
  const ticked = (who: string) => S.on(cueOf(who), 14);
  const q = ez(S, 'spawn', 16);
  const fooX = lerp(1400, cups[0].x, step('foo'));
  const barX = lerp(1330, cups[1].x, step('bar'));
  const idleX = lerp(1900, cups[2].x, step('idle'));
  const flick = S.on('np') ? Math.abs(Math.sin((S.f - S.at('np')) / 5 * Math.PI)) * (1 - lin(S, 'np', 10, 24)) : 0;
  const arc = ez(S, 'init', 34);
  const errA = lineOf(code, '`idle::LocalResources`');
  const arcPt = (t: number) => {
    const x0 = 1880, x1 = 1320, y0 = 600;
    const x = lerp(x0, x1, t);
    return [x, y0 - 260 * Math.sin(Math.PI * t) - 20];
  };
  const [hx, hy] = arcPt(arc);
  return <>
    <Head>Three counters, three owners</Head>
    <Code x={90} y={200} w={1160} rows={18} s={20} code={code} scroll={[[0, 0], ['err', 13], ['o2', 26], ['init', 0]]} hl={[
      {at: 'spawn', a: lineOf(code, 'foo::spawn()'), b: lineOf(code, 'bar::spawn()')},
      {at: 'err', a: errA, b: errA + 3, c: ERR},
      {at: 'out', a: -1},
      {at: 'init', a: 1, c: C.gold},
    ]} />
    <Console x={90} y={770} w={1160} cmd={con.cmd} s={24} rows={3} lines={con.lines.map((t, i) => ({t, at: ['out', 'o2', 'o3'][i], who: K[order[i] === 'idle' ? 'idle' : 'sw']}))} />
    <SvgL>
      <Wall x={1280} y={360} w={600} h={400} id="s202" />
      <Cook x={fooX} y={shelfY} role="sw" level={P.foo} name="foo" prio={P.foo} o={q} num />
      <Cook x={barX} y={shelfY} role="sw" level={P.bar} name="bar" prio={P.bar} o={q} num />
      <Cook x={idleX} y={shelfY} role="idle" level={P.idle} name="idle" />
      <Shelf x={1280} y={shelfY} w={600} />
      {cups.map(c => <Cup key={c.n} x={c.x} y={shelfY} name={c.who} v={ticked(c.who) ? fin[c.n] : init[c.n]} lidUp={lidUp(c.who)} tick={pulse(S, cueOf(c.who), 10, 12)} />)}
      {/* init's hand passes over the cups without touching them */}
      {S.on('init') ? <g>
        <path d={`M ${arcPt(0)[0]} ${arcPt(0)[1]} ${Array.from({length: 24}, (_, i) => arcPt((i + 1) / 24 * arc)).map(([x, y]) => `L ${x} ${y}`).join(' ')}`} fill="none" stroke={rgba(K.init, 0.6)} strokeWidth={4} strokeDasharray="10 10" />
        <circle cx={hx} cy={hy} r={18} fill={K.init} opacity={1 - lin(S, 'init', 10, 40)} />
      </g> : null}
    </SvgL>
    {/* the same-priority order: flickers once, then settles bar-first */}
    {S.on('np') ? <>
      <TaskCard x={1300} y={250} name={order[0]} role="sw" prio={P.bar} at="np" />
      <TaskCard x={1460} y={250} name={order[1]} role="sw" prio={P.foo} at="np" />
      <div style={{position: 'absolute', left: 1300, top: 250, opacity: 0.5 * flick}}>
        <TaskCard x={0} y={0} name={order[1]} role="sw" prio={P.foo} />
        <TaskCard x={160} y={0} name={order[0]} role="sw" prio={P.bar} />
      </div>
      <Lab x={1300} y={312} s={22} c={C.dim} wt={700} o={lin(S, 'np', 10, 26)} style={{fontStyle: 'italic'}}>observed, not promised</Lab>
    </> : null}
    <Illus x={1640} y={196} at={0} />
  </>;
};

// ================================================================ S0203 Declared where it's used
const DeclCard: React.FC<{x: number; y: number; t: string; o?: number; rot?: number}> = ({x, y, t, o = 1, rot = 0}) => (
  o <= 0 ? null :
  <g opacity={o} transform={`rotate(${rot}, ${x}, ${y})`}>
    <rect x={x - 80} y={y} width={160} height={40} rx={5} fill="#f3f1ea" stroke="#c8c3b4" strokeWidth={2} />
    <text x={x} y={y + 27} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={19} fill="#222">{t}</text>
  </g>
);
export const S0203: React.FC = () => {
  const S = useS();
  const code = LST('S2.3');
  const decl = /local = \[(a: u32 = 0)\]/.exec(code)![1];
  const shelfY = 820;
  const hooks = [{x: 1250, y: 330}, {x: 1480, y: 330}];
  const missing = {x: 1710, y: 330};
  const CX = [1250, 1480, 1710];
  const cardIn = ez(S, 'decl', 14);
  const hang = ez(S, 'st', 22);
  const pocket = ez(S, 'brw', 18);
  // foo steps out and back in three times on "again and again"
  const t = S.on('again') ? (S.f - S.at('again')) / 54 : 0;
  const outIn = S.on('again') && t < 1 ? Math.abs(Math.sin(t * 3 * Math.PI)) : 0;
  const fooX = CX[2] + 260 * outIn;
  const tryHook = ez(S, 'err', 14) * (1 - ez(S, 'err', 12, 30));
  const s = 22;
  const staticLines = code.split('\n').map((l, i) => [l, i] as [string, number]).filter(([l]) => l.includes("&'static mut u32")).map(([, i]) => i);
  const mutLine = lineOf(code, 'let _a: &mut u32');
  const errA = lineOf(code, '// error: explicit lifetime');
  const codeX = 100, codeY = 200, codeW = 900;
  const fs = Math.min(s, (codeW - 16) / (0.6 * Math.max(...code.split('\n').map(l => l.length)) + 1.6));
  const ly = (i: number) => codeLineY(codeY, fs, i);
  const endX = (i: number) => codeColX(codeX, fs, code.split('\n')[i].length) + 10;
  return <>
    <Head>Declared where it's used</Head>
    <Code x={codeX} y={codeY} w={codeW} rows={18} s={s} code={code} hl={[
      {at: 'decl', a: lineOf(code, '#[init(local'), sub: decl},
      {at: 'st', a: staticLines[0], b: staticLines[0]},
      {at: 'brw', a: mutLine, sub: '&mut u32'},
      {at: 'err', a: errA, b: errA + 1, c: ERR},
      {at: 'none', a: -1},
    ]} />
    <SvgL>
      <Wall x={1060} y={240} w={800} h={580} id="s203" />
      {hooks.map((h, i) => <g key={i}>
        <circle cx={h.x} cy={h.y} r={9} fill={K.steelHi} />
        <path d={`M ${h.x} ${h.y} v 26 q 0 14 14 10`} stroke={K.steelHi} strokeWidth={6} fill="none" strokeLinecap="round" />
      </g>)}
      {tryHook > 0 ? <circle cx={missing.x} cy={missing.y} r={26} fill="none" stroke={rgba(ERR, 0.8)} strokeWidth={3} strokeDasharray="6 6" opacity={tryHook} /> : null}
      <Cook x={CX[0]} y={shelfY} role="init" level={0} name="init" />
      <Cook x={CX[1]} y={shelfY} role="idle" level={0} name="idle" />
      <Cook x={fooX} y={shelfY} role="hw" level={1} name="foo" prio={1}>
        {/* apron pocket on the chest */}
        <rect x={-40} y={0} width={80} height={26} rx={4} fill={rgba('#000000', 0.25)} stroke={rgba('#ffffff', 0.4)} strokeWidth={2} />
        {pocket > 0 ? <g transform={`translate(0, ${lerp(-160, 0, pocket)})`}><rect x={-30} y={-14} width={60} height={22} rx={3} fill="#f3f1ea" /></g> : null}
      </Cook>
      <Shelf x={1060} y={shelfY} w={800} />
      {/* each cook's card: in hand, then on a hook (init, idle) or in a pocket (foo) */}
      {[0, 1].map(i => <DeclCard key={i} x={lerp(CX[i] + 50, hooks[i].x + 14, hang)} y={lerp(shelfY - 120, hooks[i].y + 44, hang)} t={decl} o={cardIn} rot={lerp(-8, 0, hang)} />)}
      {pocket < 1 ? <DeclCard x={lerp(CX[2] - 40 + 0 * tryHook, CX[2], pocket)} y={lerp(shelfY - 120, shelfY - 30, pocket)} t={decl} o={cardIn * (1 - pocket)} /> : null}
      {tryHook > 0 ? <DeclCard x={lerp(CX[2], missing.x + 14, tryHook)} y={lerp(shelfY - 30, missing.y + 44, tryHook)} t={decl} o={tryHook} /> : null}
      {/* lines from the hooks to &'static, from the pocket to &mut */}
      {S.on('st', 20) ? [0, 1].map(i => <line key={i} x1={hooks[i].x - 80} y1={hooks[i].y + 64} x2={endX(staticLines[i])} y2={ly(staticLines[i])} stroke={rgba(K.local, 0.7)} strokeWidth={2.5} strokeDasharray={`${2000 * lin(S, 'st', 14, 20)} 2000`} />) : null}
      {S.on('brw', 16) ? <line x1={fooX - 40} y1={shelfY + 10} x2={endX(mutLine)} y2={ly(mutLine)} stroke={rgba(K.hw, 0.7)} strokeWidth={2.5} strokeDasharray={`${2000 * lin(S, 'brw', 14, 16)} 2000`} /> : null}
    </SvgL>
    <Lab x={1080} y={180} s={22} c={C.dim} wt={600} o={lin(S, 'st', 12)}><span style={{color: K.local, fontWeight: 800}}>static lifetime</span>  lasts as long as the program</Lab>
    <Console x={100} y={800} w={900} cmd="" s={22} rows={1} lines={[]} at="none" empty={<span style={{fontStyle: 'italic'}}>builds; prints nothing</span>} />
    <Illus x={1700} y={252} at={0} />
  </>;
};
