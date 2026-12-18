// "Cold open" and "The rules, checked later".
import React from 'react';
import {barrelDistortion} from '@remotion/effects/barrel-distortion';
import {regionBlur} from '@remotion/effects/region-blur';
import {C, FONT, H, In, Svg, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom} from '../rustkit';
import {Lab, Illus, Fx} from '../motifs';
import {Tank, Fish, Person, Palm, Net, Gallery, Bubbles, Board, Barrier, RedLamp, Stool, Plan, Stamp, Blind, Tx, hatchAt, Section, Bubble, CAP, Key, HungNet, MiniPlan, WATER, OVERALL_D,
  lerp, cl, smooth, keys, mix, dk, lt, wob, mono, WATER_L, BRASS, BRASS_D, COATS, FISH, OVERALL, CONC, CONC_D, STEEL, STEEL_L, WOOD_D, WOOD, PAPER, INK} from '../world';
import {CELL_OPENING, OUT_OPENING, TWO_ITEMS, E0499} from '../code';

// ------------------------------------------------------------------ S0001 Not mut, and it changed
const T0 = {x: 120, y: 300, w: 960, h: 560};
const fishAt = (i: number, f: number): [number, number] => {
  const base: [number, number][] = [[330, 520], [560, 640], [800, 500], [640, 470]];
  return [base[i][0] + 16 * Math.sin(f / 40 + i * 2), base[i][1] + 10 * Math.sin(f / 23 + i)];
};
/** The tank as the visitors see it: through thick glass, with fish and (later) a fourth. */
const FrontView: React.FC<{f: number; four: number; palm: number}> = ({f, four, palm}) => (
  <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
    <rect x={0} y={0} width={1920} height={1080} fill="#0e141b" />
    <rect x={T0.x - 60} y={T0.y - 60} width={T0.w + 120} height={T0.h + 120} rx={20} fill="#1c232c" />
    <Tank {...T0} plinth={false} f={f} lid={false}>
      {[0, 1, 2].map(i => { const [x, y] = fishAt(i, f); return <Fish key={i} x={x} y={y} s={1.5} n={i + 1} c={FISH[i]} flip={i === 1} ph={f / 6 + i} />; })}
      {four > 0 ? (() => { const [x, y] = fishAt(3, f); return <Fish x={x} y={y} s={1.5} n={4} c={FISH[3]} ph={f / 6 + 3} o={four} />; })() : null}
      <Bubbles x={T0.x + 60} y={T0.y + 60} w={T0.w - 120} h={T0.h - 100} f={f} n={7} />
    </Tank>
    {palm > 0 ? <Palm x={860} y={900 - 120 * palm} s={1.25} rot={-6} o={Math.min(1, palm * 2)} sleeve="#5d6b8a" /> : null}
  </svg>
);
/** The same tank from behind: hatch open, the keeper on the catwalk with a net. */
const TB = {x: 120, y: 390, w: 960, h: 480};
const BackView: React.FC<{f: number; net: number; release: number}> = ({f, net, release}) => {
  const hp = hatchAt(TB), hoop: [number, number] = [lerp(hp[0] - 20, 720, net), lerp(hp[1] - 40, 560, net)];
  const fx = lerp(hoop[0], fishAt(3, f)[0], smooth(release)), fy = lerp(hoop[1] + 40, fishAt(3, f)[1], smooth(release));
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={0} y={0} width={1920} height={1080} fill="#151a1f" />
      {Array.from({length: 8}, (_, i) => <rect key={i} x={i * 260} y={0} width={6} height={1080} fill="#10141a" />)}
      <path d="M0,600 C400,560 900,640 1920,590" stroke="#2a3139" strokeWidth={22} fill="none" />{/* a pipe along the back wall */}
      <rect x={0} y={900} width={1920} height={180} fill={CONC_D} /><rect x={0} y={900} width={1920} height={4} fill={CONC} />
      {/* the keeper stands on a step behind the tank and reaches over it */}
      <Person x={560} y={560} s={0.82} hl={[130, -300]} hr={[190, -270]} />
      <rect x={380} y={560} width={360} height={60} fill="#3e4652" />
      <Tank {...TB} plinth={false} back hatch={1} f={f}>
        {[0, 1, 2].map(i => { const [x, y] = fishAt(i, f); return <Fish key={i} x={x} y={y} s={1.5} n={i + 1} c={FISH[i]} flip={i !== 1} ph={f / 6 + i} />; })}
        {release > 0 ? <Fish x={fx} y={fy} s={1.5} n={4} c={FISH[3]} flip ph={f / 5} /> : null}
      </Tank>
      {net > -1 ? <Net gx={560 + 0.82 * 150} gy={560 - 0.82 * 300} hx={hoop[0]} hy={hoop[1]} r={50}>{release <= 0 && net > 0.2 ? <Fish x={hoop[0]} y={hoop[1] + 40} s={1.1} n={4} c={FISH[3]} flip ph={f / 4} /> : null}</Net> : null}
    </svg>
  );
};
export const S0001: React.FC = () => {
  const S = useS();
  const g = rustGeom(1180, 290, 26);
  const turn1 = S.lin('push', 22), turn2 = S.lin('broken', 22);
  const back = turn1 > 0.5 && turn2 < 0.5;
  const sx = turn1 < 1 ? Math.abs(1 - 2 * turn1) : turn2 < 1 ? Math.abs(1 - 2 * turn2) : 1;
  const net = smooth(S.lin('push', 40, 20)) - smooth(S.lin('mind', 26, 4));
  const release = S.lin('change', 30, 6);
  const palm = smooth(S.lin('nomut', 26, 30)) * (1 - S.lin('push', 10));
  const press = S.f - S.at('cant');
  const squash = press > 0 && press < 60 ? Math.sin(cl(press / 18) * Math.PI) * 0.05 : 0;
  const four = S.on('change', 30) ? 1 : 0;
  return (<>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `scaleX(${Math.max(0.002, sx)})`, transformOrigin: `${T0.x + T0.w / 2}px 50%`}}>
      {back ? <BackView f={S.f} net={net} release={release} /> : (
        <Fx x={0} y={0} w={1920} h={1080} effects={[barrelDistortion({amount: 0.22})]}>
          <div style={{transform: `translateY(${-squash * 400}px)`}}><FrontView f={S.f} four={four} palm={palm} /></div>
        </Fx>
      )}
    </div>
    <Lab x={T0.x} y={T0.y - 80} s={26} c={C.dim} o={S.ease('here', 14) * (1 - S.lin('push', 8)) + S.ease('broken', 14, 14)}>the visitors' side</Lab>
    <Lab x={T0.x} y={T0.y - 80} s={26} c={C.dim} o={S.ease('push', 14, 14) * (1 - S.lin('broken', 8))}>the keepers' side</Lab>
    <RustCard x={1180} y={290} s={26} at="here" code={CELL_OPENING} lineAt={[undefined, 'push', 'mind']} hl={[{line: 0, at: 'nomut', from: 0, to: 8, color: C.violet, out: 'push'}, {line: 1, at: 'push', d: 4, from: 0, to: 17, color: C.gold, out: 'mind'}]} />
    {S.on('nomut') ? <div style={{position: 'absolute', left: g.colX(3.5) - 2, top: g.lineTop(0) - 66, opacity: S.ease('nomut', 10) * (1 - S.lin('push', 8)), fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.violet}}>no mut here</div> : null}
    <TerminalCard x={1180} y={500} s={26} at="mind" d={-30} cmdAt={S.at('mind', -26)} lines={[{t: OUT_OPENING, at: 'mind', d: 6, c: C.text}]} />
    <Illus x={1180} y={712} t="for example" o={S.ease('mind', 10, 8)} />
    <In at="checked" x={1180} y={790} w={680}><div style={{fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.text}}>Same rules, <span style={{color: C.gold}}>checked at a different time.</span></div></In>
  </>);
};

// ------------------------------------------------------------------ S0002 Title
export const S0002: React.FC = () => {
  const S = useS();
  const words = ['Changed', 'from', 'the', 'Inside'];
  const wins = words.map((_, i) => ({x: 110 + i * 440, y: 250, w: 380, h: 400}));
  const L = wins.map((_, i) => smooth(S.lin('title', 22, 4 + i * 14)));
  return (<>
    <Gallery railY={800} floorY={900} wins={wins.map((w, i) => ({...w, light: L[i], children: <g>
      <Bubbles x={w.x + 20} y={w.y + 40} w={w.w - 40} h={w.h - 80} f={S.f} n={4} seed={'t' + i} o={0.4 * L[i]} />
      {i === 3 ? <Fish x={w.x + 120 + 30 * Math.sin(S.f / 50)} y={w.y + 300} s={0.9} c={FISH[0]} o={L[i]} ph={S.f / 6} /> : null}
      {i === 0 ? <Fish x={w.x + 270 - 20 * Math.sin(S.f / 45)} y={w.y + 110} s={0.7} c={FISH[2]} flip o={L[i]} ph={S.f / 6} /> : null}
    </g>}))} />
    {words.map((w, i) => (
      <div key={i} style={{position: 'absolute', left: wins[i].x, top: wins[i].y + 150, width: wins[i].w, textAlign: 'center', fontFamily: FONT, fontSize: w.length > 5 ? 84 : 104, fontWeight: 800, color: '#eaf8fa',
        opacity: smooth(S.lin('title', 18, 14 + i * 14)), textShadow: `0 0 18px ${rgba(WATER_L, 0.9)}, 0 4px 0 rgba(0,0,0,0.25)`, transform: `translateY(${4 * Math.sin(S.f / 20 + i)}px)`}}>{w}</div>
    ))}
    <div style={{position: 'absolute', left: 260, width: 1400, top: 832, textAlign: 'center', opacity: S.ease('sub', 20)}}>
      <span style={{display: 'inline-block', padding: '8px 30px', background: '#3b2f22', border: `3px solid ${BRASS}`, borderRadius: 10, fontFamily: FONT, fontSize: 40, fontWeight: 600, color: '#f3e3bd'}}>
        <span style={{fontFamily: mono}}>RefCell</span>, reference cycles and weak pointers</span>
    </div>
  </>);
};

// ------------------------------------------------------------------ S0101 Before it runs
/** The back wall of the building, for scenes set inside it. */
export const Wall: React.FC<{dim?: number}> = ({dim = 0}) => (
  <Svg>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#12171d" />
    {Array.from({length: 13}, (_, i) => <rect key={i} x={-60 + i * 160} y={-60} width={4} height={1200} fill="#0c1015" />)}
    <rect x={-60} y={980} width={2040} height={200} fill="#0d1014" />
    {dim > 0 ? <rect x={-60} y={-60} width={2040} height={1200} fill="#05070a" opacity={dim} /> : null}
  </Svg>
);
export const S0101: React.FC = () => {
  const S = useS();
  const A = S.at.bind(null);
  const writer = keys(S.f, [[A('one'), 0], [A('one', 18), 1], [A('many'), 1], [A('many', 12), 0], [A('never', 10), 0], [A('never', 28), 1]]);
  const readers = keys(S.f, [[A('many', 10), 0], [A('many', 28), 1], [A('never'), 1], [A('never', 12), 0]]);
  const dark = smooth(S.lin('ordinary', 40)), plan = S.sp('before');
  const X = 280, Y = 300, k = 1.02;
  return (<>
    <Wall dim={0.6 * dark} />
    <H>The rules, before it runs</H>
    <Svg>
      <g opacity={1 - 0.55 * dark}><Section x={X} y={Y} s={k} readers={readers} writer={writer} blind={writer} hatch={writer} f={S.f} /></g>
      {dark > 0 ? <rect x={X} y={Y} width={1300 * k} height={660} fill="#05070a" opacity={0.5 * dark} /> : null}
    </Svg>
    <Lab x={X + 40} y={Y + 40} s={34} c={C.gold} o={readers * (1 - dark)}>many readers</Lab>
    <Lab x={X + 940} y={Y + 360} s={34} c={C.gold} o={writer * (1 - dark)}>or one writer</Lab>
    <In at="exists" x={X + 470} y={Y + 690} w={900} out="ordinary"><div style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.text}}>and a reference always points at something that exists</div></In>
    {S.on('before') ? <Svg>
      <g transform={`translate(0,${(1 - plan) * -700})`}>
        <Plan x={330} y={250} w={1260} h={640}>
          <Section x={370} y={300} s={0.44} readers={1} plan />
          <Section x={990} y={300} s={0.44} writer={1} blind={1} hatch={1} plan />
          <line x1={960} y1={290} x2={960} y2={640} stroke="#cfe6ff" strokeWidth={2} strokeDasharray="8 8" opacity={0.6} />
          <Tx x={656} y={642} s={34} c="#eaf4ff">many readers</Tx>
          <Tx x={1276} y={642} s={34} c="#eaf4ff">or one writer</Tx>
          <Tx x={372} y={846} s={22} a="start" c="#9cc3ea" w={600}>OPENING DAY: 1 JUNE</Tx>
          <Stamp x={1400} y={790} t1="APPROVED" t2="3 MARCH" p={S.ease('early', 10)} />
        </Plan>
      </g>
    </Svg> : null}
    <In at="before" d={14} x={330} y={918} w={1260} style={{textAlign: 'center'}}><span style={{fontFamily: FONT, fontSize: 36, fontWeight: 700, color: S.on('right') ? C.gold : C.text}}>checked when you compile</span></In>
  </>);
};

// ------------------------------------------------------------------ S0102 Correct, and still refused
export const S0102: React.FC = () => {
  const S = useS();
  const FX = 80, FY = 230, FW = 700, FH = 440, s = 34, g = rustGeom(20, 20, s);
  const blur = S.ease('sees', 20) * (1 - S.ease('nuisance', 16));
  const box = (line: number, c0: number, c1: number) => {
    const x0 = g.colX(c0) - 6, x1 = g.colX(c1) + 6, y0 = g.lineTop(line) + 4, y1 = g.lineTop(line) + g.lh - 4;
    return {x0, x1, y0, y1, tl: [x0 / FW, y0 / FH] as [number, number], br: [x1 / FW, y1 / FH] as [number, number]};
  };
  const b0 = box(2, 22, 25), b1 = box(3, 23, 26);
  const eff = blur > 0.01 ? [regionBlur({topLeft: b0.tl, bottomRight: b0.br, blurRadius: 16 * blur, feather: 4}), regionBlur({topLeft: b1.tl, bottomRight: b1.br, blurRadius: 16 * blur, feather: 4})] : [];
  const under = (line: number, c0: number, c1: number, at: string) => {
    const p = S.ease(at, 14, 10);
    return p > 0 ? <rect x={FX + g.colX(c0)} y={FY + g.lineTop(line) + g.lh - 6} width={(g.colX(c1) - g.colX(c0)) * p} height={5} rx={2} fill={C.red} /> : null;
  };
  const ledger = (at: string, y: number, a: string, b: string, c: string) => (
    <In at={at} x={130} y={y} w={760}><div style={{display: 'flex', justifyContent: 'space-between', fontFamily: FONT, fontSize: 32, fontWeight: 600, color: INK, borderBottom: `2px solid ${rgba('#2a2620', 0.25)}`, paddingBottom: 6}}><span>{a}</span><span style={{fontWeight: 800, color: c}}>{b}</span></div></In>
  );
  return (<>
    <H>Correct, and still refused</H>
    <Fx x={FX} y={FY} w={FW} h={FH} effects={eff}>
      <RustCard x={20} y={20} s={s} at="but" code={TWO_ITEMS} hl={[{line: 1, at: 'two', from: 18, to: 24, out: 'first'}, {line: 2, at: 'first', from: 16, to: 25, out: 'refused'}, {line: 3, at: 'second', from: 17, to: 26, out: 'refused'}]} />
    </Fx>
    <Svg>
      {under(2, 16, 22, 'sees')}{under(3, 17, 23, 'sees')}
      {[b0, b1].map((b, i) => <g key={i} opacity={S.ease('general', 12, i * 8) * (1 - S.lin('nuisance', 10))}><Tx x={FX + (b.x0 + b.x1) / 2} y={FY + b.y1 - 6} s={38} c={C.gold} w={800}>?</Tx></g>)}
      {S.on('different') ? <g opacity={S.ease('different', 12) * (1 - S.lin('refused', 10))}>
        <path d={`M${FX + b0.x1 + 18},${FY + b0.y0 + 6} q30,0 30,${(b1.y1 - b0.y0) / 2 - 6} q0,${(b1.y1 - b0.y0) / 2 - 6} -30,${(b1.y1 - b0.y0) / 2 - 6}`} transform={`translate(${b1.x1 - b0.x1},0)`} stroke={C.teal} strokeWidth={4} fill="none" />
      </g> : null}
    </Svg>
    <Lab x={FX + b1.x1 + 70} y={FY + b0.y0 + 30} s={28} c={C.teal} o={S.ease('different', 12, 6) * (1 - S.lin('refused', 10))}>different items</Lab>
    <CompilerMessage x={830} y={230} s={24} at="refused" text={E0499} />
    <Illus x={830} y={612} t="output trimmed" o={S.ease('refused', 10, 20)} />
    <In at="conservative" x={1100} y={606}><span style={{fontFamily: FONT, fontSize: 34, fontWeight: 800, color: C.gold}}>conservative: when unsure, no</span></In>
    {S.on('no') ? <div style={{position: 'absolute', left: 830, top: 230, width: 950, height: 368, borderRadius: 16, boxShadow: `0 0 0 ${6 * S.ease('no', 8)}px ${rgba(C.red, 0.6 * (1 - S.lin('no', 40, 20)))}`}} /> : null}
    {S.on('nuisance') ? <div style={{position: 'absolute', left: 100, top: 720, width: 820, height: 230, opacity: S.ease('nuisance', 12), transform: `rotate(-1deg) translateY(${(1 - S.sp('nuisance')) * 30}px)`, background: PAPER, borderRadius: 6, boxShadow: '0 16px 40px rgba(0,0,0,0.5)'}} /> : null}
    {ledger('nuisance', 750, 'correct, but refused', 'annoying', '#9a6a10')}
    {ledger('trust', 830, 'wrong, but accepted', 'never', '#b3302a')}
  </>);
};

// ------------------------------------------------------------------ S0103 RefCell
const T3 = {x: 300, y: 560, w: 720, h: 330};
export const S0103: React.FC = () => {
  const S = useS();
  const A = (k: string, d = 0) => S.at(k, d);
  const fold = smooth(S.lin('refcell', 18, 2)), sink = smooth(S.lin('refcell', 22, 20)), scene = S.ease('refcell', 20, 34);
  const hp = hatchAt(T3, 0.3, 0.08);
  // keeper 1: walks in along the catwalk, asks, is let through; keeper 2 asks while the writer is out
  const k1x = keys(S.f, [[A('ask', -40), 2050], [A('ask', 14), 1340]]), k1walk = S.f < A('ask', 14) ? S.f / 4 : undefined;
  const up = keys(S.f, [[A('ask', 40), 0], [A('ask', 52), 1], [A('through', 20), 1], [A('through', 32), 0]]);
  const net = smooth(S.lin('through', 22, 0));
  const writer = S.on('through', 8);
  const k2x = keys(S.f, [[A('break', -30), 2050], [A('break', 16), 1640]]), k2walk = S.f < A('break', 16) && S.f > A('break', -30) ? S.f / 4 : undefined;
  const lamp = S.f < A('break', 30) ? 0 : keys(S.f, [[A('break', 30), 0], [A('break', 36), 1], [A('panics', -6), 1], [A('panics', 8), 0]]);
  const look = S.on('ask', 18) && !S.on('ask', 40) || S.on('break', 18) && !S.on('break', 34);
  const grip: [number, number] = [k1x - 0.82 * 150, 520 - 0.82 * 300];
  return (<>
    <Wall />
    {scene > 0 ? <Svg><g opacity={scene}>
      <RedLamp x={1000} y={210} on={lamp} glow={1100} />
      {/* catwalk */}
      <rect x={T3.x + T3.w + 20} y={520} width={1000} height={20} fill="#4a5260" /><rect x={T3.x + T3.w + 20} y={520} width={1000} height={5} fill="#66707f" />
      <path d={`M${T3.x + T3.w + 60},540 V960 M1500,540 V960 M1840,540 V960`} stroke="#2d343e" strokeWidth={14} />
      <Tank {...T3} hatch={up} hx0={0.08} hatchW={0.3} f={S.f}><Fish x={760 + 30 * Math.sin(S.f / 40)} y={760} s={1.4} c={FISH[0]} ph={S.f / 6} /></Tank>
      <Stool x={200} y={600} h={290} />
      <Person x={240} y={750} s={0.78} sit hl={[40, -180]} hr={[90, -170]} cap={CAP} />
      <g transform={`rotate(${look ? 0 : 0})`} />
      <line x1={90} y1={200} x2={90} y2={300} stroke="#3a414d" strokeWidth={4} /><line x1={250} y1={200} x2={250} y2={300} stroke="#3a414d" strokeWidth={4} />
      <Board x={60} y={300} readers={0} writer={writer} flash={look ? 1 : 0} />
      <Barrier x={hp[0] - 120} y={hp[1] - 10} len={150} up={up} />
      {net > 0 ? <g><line x1={grip[0]} y1={grip[1]} x2={hp[0] + 30} y2={hp[1] - 90} stroke="#8a6a44" strokeWidth={9} strokeLinecap="round" />
        <Net gx={hp[0] + 30} gy={hp[1] - 90} hx={hp[0] + 20} hy={lerp(hp[1] - 40, hp[1] + 150, net)} r={34} /></g> : null}
      {S.on('ask', -40) ? <Person x={k1x} y={520} s={0.82} walk={k1walk} hl={net > 0 ? [-150, -300] : undefined} hr={net > 0 ? [-110, -270] : undefined} /> : null}
      <Bubble x={k1x - 70} y={330} t="may I?" left o={S.ease('ask', 8, 14) * (1 - S.lin('ask', 8, 50))} />
      {S.on('break', -30) ? <Person x={k2x} y={520} s={0.82} walk={k2walk} color="#3d6a7a" hl={[-120, -320]} /> : null}
      <Bubble x={k2x - 70} y={330} t="me too?" left o={S.ease('break', 8, 16) * (1 - S.lin('panics', 8, 6))} />
    </g></Svg> : null}
    {fold < 1 || sink < 1 ? <Svg><g transform={`translate(0,${sink * 700}) scale(${1 - 0.5 * sink})`} style={{transformOrigin: '960px 560px'}} opacity={1 - sink}><Plan x={330} y={250} w={1260} h={640} fold={fold}><Tx x={960} y={590} s={40} c="#eaf4ff">checked when you compile</Tx></Plan></g></Svg> : null}
    <H at={S.at('refcell', 30)}><span style={{fontFamily: mono}}>RefCell</span>: the same rules, checked later</H>
    <In at="same" x={1100} y={620}><span style={{fontFamily: FONT, fontSize: 36, fontWeight: 700, color: C.text}}>same rules</span></In>
    <In at="runs" x={1100} y={690}><span style={{fontFamily: FONT, fontSize: 36, fontWeight: 700, color: C.gold}}>checked while it runs</span></In>
    <In at="break" d={30} x={1100} y={760}><span style={{fontFamily: FONT, fontSize: 36, fontWeight: 700, color: C.red}}>break them ⇒ panic</span></In>
  </>);
};

// ------------------------------------------------------------------ S0104 Interior mutability
const TK = {x: 560, y: 330, w: 800, h: 430};
export const S0104: React.FC = () => {
  const S = useS();
  const sp = smooth(S.lin('name', 30, 16)) * (1 - smooth(S.lin('wrapped', 30)));
  const gap = 260 * sp, cx = TK.x + TK.w / 2;
  const lamp = S.ease('unsafe', 12), walker = S.lin('programmer', 150);
  const att = S.ease('wrapped', 20, 30);
  const tank = (half: 0 | 1) => (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, transform: `translateX(${half ? gap : -gap}px)`, clipPath: half ? `inset(0 0 0 ${cx}px)` : `inset(0 ${1920 - cx}px 0 0)`}}>
      <Tank {...TK} f={S.f} hatch={0.25 * att}><Fish x={760 + 30 * Math.sin(S.f / 40)} y={560} s={1.5} c={FISH[0]} ph={S.f / 6} /><Fish x={1140 - 30 * Math.sin(S.f / 36)} y={470} s={1.2} c={FISH[2]} flip ph={S.f / 5} /></Tank>
    </svg>
  );
  const fw = 2 * gap, fx = cx - gap, top = TK.y, h = TK.h;
  return (<>
    <Wall />
    <H>Interior mutability</H>
    <Svg><rect x={TK.x - 60} y={TK.y + TK.h + 56} width={TK.w + 120} height={14} rx={7} fill="#0a0d11" /></Svg>
    {tank(0)}{tank(1)}
    {fw > 4 ? <Svg>
      <rect x={fx} y={top} width={fw} height={h} fill="#9fd2df" opacity={0.55} />
      <rect x={fx + 26} y={top + 26} width={Math.max(0, fw - 52)} height={h - 52} fill="#20252d" />
      {/* the passage's warning stripe and lamp */}
      {fw > 120 ? <g>
        <clipPath id="s104"><rect x={fx + 26} y={top + 26} width={fw - 52} height={44} /></clipPath>
        <g clipPath="url(#s104)" opacity={0.25 + 0.75 * lamp}>{Array.from({length: 30}, (_, i) => <path key={i} d={`M${fx + 26 + i * 40 - 40},${top + 70} l40,-44 h20 l-40,44 Z`} fill={C.gold} />)}<rect x={fx + 26} y={top + 26} width={fw - 52} height={44} fill="#20252d" opacity={0.0} /></g>
        <rect x={fx + 60} y={top + 30} width={Math.max(0, fw - 120)} height={36} rx={4} fill="#20252d" opacity={0.85 * lamp} />
        <Tx x={cx} y={top + 58} s={22} c={C.gold} o={lamp}>UNSAFE · CHECKED BY HAND</Tx>
        <circle cx={fx + 46} cy={top + 100} r={60} fill={C.gold} opacity={0.18 * lamp} /><circle cx={fx + 46} cy={top + 100} r={11} fill={mix('#5a5040', '#ffe3a0', lamp)} />
      </g> : null}
      <rect x={fx + 80} y={top + 80} width={Math.max(0, fw - 160)} height={h - 160} fill={WATER} />
      <rect x={fx + 80} y={top + 80} width={Math.max(0, fw - 160)} height={60} fill={WATER_L} opacity={0.2} />
      {fw > 300 ? <Fish x={cx + 20 * Math.sin(S.f / 30)} y={top + h / 2 + 20} s={1.3} c={FISH[1]} ph={S.f / 6} /> : null}
      {fw > 300 && walker > 0 && walker < 1 ? <g transform={`translate(${fx + 50 + (fw - 100) * walker},${top + h - 30})`}><Person x={0} y={0} s={0.13} walk={S.f / 3} /></g> : null}
      <path d={`M${fx},${top} v${h} M${fx + fw},${top} v${h}`} stroke="#d8e6e8" strokeWidth={3} strokeDasharray="10 8" />
    </Svg> : null}
    {att > 0 ? <Svg><g opacity={att}><Stool x={1470} y={500} h={330} /><Person x={1510} y={612} s={0.75} sit hl={[50, -170]} hr={[-120, -230]} /><Board x={1580} y={300} s={0.8} readers={0} writer={false} /></g></Svg> : null}
    <Svg>
      <line x1={420} y1={TK.y + TK.h + 60} x2={fx + 13} y2={TK.y + TK.h - 6} stroke={C.dim} strokeWidth={2.5} opacity={S.ease('outside', 12) * cl(sp * 3)} />
      <line x1={1500} y1={TK.y + TK.h + 60} x2={cx + 40} y2={TK.y + TK.h - 100} stroke={C.dim} strokeWidth={2.5} opacity={S.ease('inside', 12) * cl(sp * 3)} />
    </Svg>
    <In at="outside" x={160} y={TK.y + TK.h + 80} w={560}><div style={{fontFamily: FONT, fontSize: 36, fontWeight: 700, color: C.text}}>outside: <span style={{color: C.slate}}>can't change</span></div></In>
    <In at="inside" x={1180} y={TK.y + TK.h + 80} w={640}><div style={{fontFamily: FONT, fontSize: 36, fontWeight: 700, color: C.text}}>inside: <span style={{color: C.gold}}>can, with a check</span></div></In>
  </>);
};

// ------------------------------------------------------------------ S0105 Which one?
const NAMES = ['Box', 'Rc', 'RefCell'];
const CELLS = [['one', 'many', 'one'], ['read and write', 'read only', 'read and write'], ['when you compile', 'when you compile', 'while it runs']];
export const S0105: React.FC = () => {
  const S = useS();
  const tx = [150, 750, 1350], TW = 420, TY = 440, THh = 240;
  const at = [['box', 'box', 'boxchk'], ['rc', 'rcread', 'rcread'], ['cell', 'cellrw', 'cellchk']];
  const settle = smooth(S.lin('threads', 34));
  const colX = [560, 960, 1360], rowY = [470, 570, 670];
  const fitted = (c: number, r: number) => S.ease(at[c][r], 16, r === 0 ? 6 : 0);
  return (<>
    <Wall />
    <H>Three of them, side by side</H>
    <Svg><g opacity={1 - settle} transform={`translate(0,${settle * 40})`}>
      {tx.map((x, c) => <g key={c} opacity={S.ease('three', 16, c * 8)}>
        {/* keepers with keys behind the tank */}
        {(c === 1 ? [-120, 0, 120] : [0]).map((dx, k) => { const p = fitted(c, 0); return p > 0 ? <g key={k} opacity={p}><Person x={x + TW / 2 + dx} y={TY + 70 - 30 * (1 - p)} s={0.5} hl={[-90, -330]} /><Key x={x + TW / 2 + dx - 46} y={TY + 70 - 30 * (1 - p) - 168} s={0.9} /></g> : null; })}
        <Tank x={x} y={TY} w={TW} h={THh} f={S.f}><Fish x={x + TW / 2 + 20 * Math.sin(S.f / 40 + c)} y={TY + 150} s={1} c={FISH[c]} ph={S.f / 6 + c} /></Tank>
        <text x={x + TW / 2} y={TY + THh + 34} textAnchor="middle" fontFamily={mono} fontSize={30} fontWeight={700} fill="#f3e3bd">{NAMES[c]}</text>
        {c !== 1 ? <HungNet x={x - 30} y={TY + 10} s={0.8} o={fitted(c, 1)} /> : null}
        {c !== 2 ? <MiniPlan x={x + 26} y={TY + THh - 104 - 20 * (1 - fitted(c, 2))} o={fitted(c, 2)} /> : null}
        {c === 2 ? <g opacity={fitted(c, 2)}><Stool x={x + TW + 74} y={TY + 60} h={240} /><Person x={x + TW + 92} y={TY + 160} s={0.5} sit hl={[50, -170]} hr={[90, -160]} /></g> : null}
      </g>)}
    </g></Svg>
    {settle > 0 ? <>
      {NAMES.map((n, c) => <div key={n} style={{position: 'absolute', left: colX[c] - 190, width: 380, top: 350, textAlign: 'center', opacity: settle, fontFamily: mono, fontSize: 38, fontWeight: 700, color: C.teal}}>{n}</div>)}
      {['owners', 'read or write', 'checked'].map((r, i) => <div key={r} style={{position: 'absolute', left: 90, top: rowY[i], opacity: settle, fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.dim}}>{r}</div>)}
      {CELLS.map((row, r) => row.map((t, c) => {
        const p = smooth(S.lin('threads', 30, 6 + c * 4));
        const fromY = TY + [0, 120, 200][r];
        return <div key={r + '-' + c} style={{position: 'absolute', left: colX[c] - 190, width: 380, top: lerp(fromY, rowY[r], p), textAlign: 'center', opacity: p, fontFamily: FONT, fontSize: 32, fontWeight: 600, color: r === 2 && c === 2 ? C.gold : C.text}}>{t}</div>;
      }))}
      <Svg><g opacity={settle}>{[0, 1, 2].map(i => <line key={i} x1={80} x2={1560} y1={rowY[i] - 18} y2={rowY[i] - 18} stroke={C.line} strokeWidth={2} />)}</g></Svg>
    </> : null}
    <In at="threads" d={30} x={90} y={800} w={1500}><div style={{fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.text}}><span style={{fontFamily: mono, color: C.teal}}>Rc</span> and <span style={{fontFamily: mono, color: C.teal}}>RefCell</span>: <span style={{color: C.red}}>not shared between threads</span></div></In>
  </>);
};
