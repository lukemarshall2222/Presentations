// RAM, second half (S0206 to S0210): registers, the stack, and sharing.
import React from 'react';
import {C, FONT, H, HAND, MONO, Svg, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {V, n} from '../values';
import {Bullets, Code, ForEx, Lab, Pane, clamp01, ez, lerp, li, since, smooth, span} from '../motifs';
import {Bottle, Cairn, Compass, FirstAid, Pack, PackSide, POCKETS, SnackBar, STROKE, packPt} from '../world';

/** A small labelled item (a variable) the size of a hip pocket. */
const Tok: React.FC<{x: number; y: number; t: string; c?: string; s?: number; o?: number; glow?: number}> = ({x, y, t, c = C.tan, s = 1, o = 1, glow = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    {glow ? <circle r={30} fill={rgba(C.orange, 0.35 * glow)} /> : null}
    <rect x={-17} y={-20} width={34} height={40} rx={8} fill={c} stroke={STROKE} strokeWidth={2.5} />
    <text x={0} y={9} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={24} fill="#1d1a14">{t}</text>
  </g>
);

// ================================================================ S0206 Four hip pockets
export const S0206: React.FC = () => {
  const S = useS();
  const PX = 560, PY = 960, PS = 1.12;
  const pk = (i: number) => packPt(PX, PY, PS, POCKETS[i].x, POCKETS[i].y);
  const lidP = packPt(PX, PY, PS, 150, 30);
  // i++: load into a hip pocket, add one, store back
  const ld = ez(S, 'inc', 18, 6), add = S.on('inc', 30) && !S.on('inc', 52), st = ez(S, 'inc', 18, 54);
  const incOn = S.on('inc') && !S.on('live');
  const iPos = {x: lerp(lerp(lidP.x, pk(0).x, ld), lidP.x, st), y: lerp(lerp(lidP.y, pk(0).y - 22, ld), lidP.y, st) - Math.sin(Math.PI * (st > 0 ? st : ld)) * 60};
  // a, b, c, d slip in; the boots keep walking
  const names = ['a', 'b', 'c', 'd'];
  const inP = names.map((_, i) => ez(S, 'live', 16, 12 + i * 8));
  const live = S.on('live', 12);
  // the fifth goes in the lid; every time it's needed the boots stop
  const fifth = ez(S, 'fifth', 18);
  const sinceF = since(S, 'fifth', 24);
  const cyc = 42, stopLen = 14;
  const stopped = S.on('fifth', 24) && !S.on('kit') && (sinceF % cyc) < stopLen;
  const walking = live && !S.on('kit') ? (stopped ? 0 : 1) : 0;
  const walkedTo = (g: number) => { // frames spent walking between {live} and g
    const a = S.at('live', 12), fs = S.at('fifth', 24);
    if (g <= a) return 0;
    if (g <= fs) return g - a;
    const t = g - fs;
    return (fs - a) + Math.floor(t / cyc) * (cyc - stopLen) + Math.max(0, (t % cyc) - stopLen);
  };
  const step = walkedTo(Math.min(S.f, S.at('kit'))) / 34;
  // the first-aid kit, a copy of it, then just a tag
  const kitIn = ez(S, 'kit', 16), copy = ez(S, 'kit', 20, 26), ptr = ez(S, 'ptr', 18), tagGo = ez(S, 'ptr', 26, 20);
  const KX = 1180, KY = 800;
  const tagTo = pk(3);
  return <>
    <H>Carry it on the hip belt</H>
    <Svg>
      <Pack x={PX} y={PY} s={PS} tags={ez(S, 'reg', 16)} walking={walking} step={step}
        glow={{regs: [0, 1, 2, 3].map(i => Math.max(S.on('reg') && !S.on('inc') ? 0.6 + 0.4 * Math.sin(S.f / 6 + i) : 0, incOn && i === 0 && ld > 0.9 && st < 0.1 ? 1 : 0))}}
        regs={names.map((t, i) => inP[i] >= 1 ? <Tok x={0} y={-16} t={t} /> : null)} />
      {/* i, loaded, added to, stored */}
      {incOn ? <Tok x={iPos.x} y={iPos.y} t="i" c={C.skyL} /> : null}
      {incOn && add ? <text x={pk(0).x + 30} y={pk(0).y - 50} fontFamily={MONO} fontWeight={800} fontSize={30} fill={C.orange}>+1</text> : null}
      {/* a to d flying in */}
      {names.map((t, i) => inP[i] > 0 && inP[i] < 1 ? <Tok key={i} x={lerp(980, pk(i).x, inP[i])} y={lerp(560, pk(i).y - 16, inP[i]) - Math.sin(Math.PI * inP[i]) * 80} t={t} /> : null)}
      {/* e, the fifth: into the lid, fetched every time */}
      {S.on('fifth') ? <Tok x={lerp(980, lidP.x + 70, fifth)} y={lerp(560, lidP.y - 10, fifth) - (stopped ? 30 * Math.sin(Math.PI * (sinceF % cyc) / stopLen) : 0)} t="e" c={C.skyL} glow={stopped ? 1 : 0} /> : null}
      {stopped ? <text x={PX + 200} y={PY + 10} fontFamily={FONT} fontWeight={800} fontSize={24} fill={C.orange}>stop</text> : null}
      {/* the kit, its copy; then a tag instead */}
      {S.on('kit') ? <g opacity={1 - ptr}>
        <FirstAid x={KX} y={KY + (1 - kitIn) * 60} o={kitIn} />
        <FirstAid x={KX + 130} y={KY} o={copy * 0.9} ghost />
      </g> : null}
      {S.on('kit', 26) && !S.on('ptr') ? <text x={KX + 130} y={KY + 70} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={22} fill={C.red} opacity={copy}>a second copy</text> : null}
      {S.on('ptr') ? <g transform={`translate(${lerp(KX, tagTo.x + 34, tagGo)},${lerp(KY, tagTo.y - 74, tagGo) - Math.sin(Math.PI * tagGo) * 80}) rotate(${-8 + 8 * tagGo})`} opacity={ptr}>
        <rect x={-6} y={-18} width={196} height={36} rx={5} fill={C.paper} stroke={STROKE} strokeWidth={2} />
        <circle cx={6} cy={0} r={4} fill="#7d6a4a" />
        <text x={18} y={8} fontFamily={HAND} fontWeight={700} fontSize={22} fill={C.ink} style={{whiteSpace: 'pre'}}>kit: in the lid</text>
      </g> : null}
    </Svg>
    <Bullets x={1120} y={210} w={740} s={28} gap={16} items={[
      {at: 'reg', t: 'registers: the processor\'s own few slots, the fastest memory'},
      {at: 'inc', t: <><span style={{fontFamily: MONO}}>i++</span> → <span style={{color: S.on('inc', 6) ? C.text : C.dim}}>load</span>, <span style={{color: S.on('inc', 30) ? C.orange : C.dim}}>add</span>, <span style={{color: S.on('inc', 54) ? C.text : C.dim}}>store</span></>},
      {at: 'four', t: 'parameters: four or fewer, the chip\'s natural size, by value'},
      {at: 'kit', t: 'a structure: pass a pointer'},
    ]} />
    <Illus x={1640} y={968} />
  </>;
};

// ================================================================ S0207 The compass on the hip
const LOOPS_V1 = `for (i = 0; i < MAX_ARRAY_LENGTH; i++) { array[i] = i; }
/* … work on array … */
for (i--; i >= 0; i--) { array[i] = i; }   // i kept alive through the work`;
const LOOPS_V2 = `for (i = 0; i < MAX_ARRAY_LENGTH; i++) { array[i] = i; }
/* … work on array … */
for (i = 0; i < MAX_ARRAY_LENGTH; i++) { array[i] = i; }`;
const LEGS = [{a: 160, b: 560, t: 'loop'}, {a: 560, b: 1360, t: 'work on array'}, {a: 1360, b: 1760, t: 'loop'}];
export const S0207: React.FC = () => {
  const S = useS();
  const TY = 900, WS = 0.42;
  const v2 = S.on('fresh');
  // version 1 walks from {back} to {fresh}; version 2 from {fresh} to {asm}
  const p = v2 ? span(S, 'fresh', 'asm', 10, -10) : span(S, 'back', 'fresh', 20, -16);
  const wx = lerp(LEGS[0].a, LEGS[2].b - 40, p);
  const leg = wx < LEGS[0].b ? 0 : wx < LEGS[1].b ? 1 : 2;
  const moving = (v2 ? S.on('fresh', 10) && !S.on('asm', -10) : S.on('back', 20) && !S.on('fresh', -16)) ? 1 : 0;
  // version 2 swaps over at the leg ends (a short hop each way)
  const hop = (x0: number) => clamp01((wx - x0 + 30) / 60);
  const out = v2 ? hop(LEGS[0].b) - hop(LEGS[1].b) : 0; // 1 while the compass is away in the pack
  const compassInHip = !v2 || out < 0.5;
  const waitInHip = v2 && out >= 0.5;
  const glow = !v2 && leg === 1 && S.on('alive') ? 1 : 0;
  const hipItem = compassInHip ? <Compass x={34} y={-262} s={0.8} a={30} /> : <SnackBar x={34} y={-262} s={0.6} a={-70} />;
  const lidItem = waitInHip ? null : <SnackBar x={-90} y={-602} s={0.6} />;
  return <>
    <H>Hold it only while you need it</H>
    <Code x={100} y={186} w={1720} s={26} code={LOOPS_V1} at="t0" o={v2 ? 0.45 : 1} hl={[{at: 'alive', a: 1, b: 2, until: 'fresh'}]} />
    <Code x={100} y={392} w={1720} s={26} code={LOOPS_V2} at="fresh" hl={[{at: 'fresh', a: 2}]} />
    {v2 ? <Lab x={960} y={366} s={26} c={C.tan} anchor="m">↓</Lab> : null}
    <Svg>
      <line x1={LEGS[0].a} x2={LEGS[2].b} y1={TY + 4} y2={TY + 4} stroke="#3a3328" strokeWidth={10} strokeLinecap="round" />
      {LEGS.map((l, i) => <g key={i}>
        <line x1={l.a} x2={l.a} y1={TY - 14} y2={TY + 22} stroke={C.dim} strokeWidth={3} />
        <text x={(l.a + l.b) / 2} y={TY + 52} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={24} fill={i === 1 ? C.dim : C.text}>{l.t}</text>
      </g>)}
      <line x1={LEGS[2].b} x2={LEGS[2].b} y1={TY - 14} y2={TY + 22} stroke={C.dim} strokeWidth={3} />
      <PackSide x={wx} y={TY} s={WS} step={(wx - 160) / 110} walking={moving} hip={hipItem} hipGlow={glow} lidItems={lidItem} />
      {/* version 2: the compass hops into the pack and back; the waiting item hops down and up */}
      {v2 && out > 0 && out < 1 ? <Compass x={wx + 14 * WS + (-60 * WS) * out} y={TY - 262 * WS - Math.sin(Math.PI * out) * 50} s={0.8 * WS} /> : null}
    </Svg>
    {glow ? <Lab x={wx + 40} y={TY - 300} s={22} c={C.orange} hand>still holding i</Lab> : null}
    {!v2 && leg === 1 && S.on('alive') ? <Lab x={wx - 150} y={TY - 300} s={22} c={C.skyL} anchor="r" hand>waiting in the lid</Lab> : null}
    {v2 && leg === 1 ? <Lab x={wx + 40} y={TY - 300} s={22} c={C.mossL} hand>pocket free for the work</Lab> : null}
    <Illus x={100} y={968} />
  </>;
};

// ================================================================ S0208 Nested pouches
const FR = V.frames;
export const S0208: React.FC = () => {
  const S = useS();
  // the chain: frames pushed as each function opens; then the tail-call replay
  const chainT = [S.at(0, 40), S.at(0, 52), S.at('first'), S.at('first', 12), S.at('first', 24), S.at('tall'), S.at('tall', 12)];
  const tailT = [S.at('tail'), S.at('tail', 12), S.at('drop', 20), S.at('drop', 32)];
  const nChain = chainT.filter(t => S.f >= t).length;
  const nTail = tailT.filter(t => S.f >= t).length;
  const replay = S.on('tail');
  // pouches in the lid: main, first, second (sizes shrink); in the replay first folds flat at {drop}
  const openMain = ez(S, 0, 16, 40), openFirst = ez(S, 'first', 16), openSecond = ez(S, 'tall', 16);
  const rMain = ez(S, 'tail', 16), rFirst = ez(S, 'tail', 16, 40), rFold = ez(S, 'drop', 18), rSecond = ez(S, 'drop', 16, 20);
  const pouches = replay
    ? [{o: rMain, w: 150, c: C.tan, t: 'main', h: 1}, {o: rFirst * (1 - rFold), w: 110, c: '#c98a5a', t: 'first', h: 1 - rFold}, {o: rSecond, w: 80, c: C.skyL, t: 'second', h: 1}]
    : [{o: openMain, w: 150, c: C.tan, t: 'main', h: 1}, {o: openFirst, w: 110, c: '#c98a5a', t: 'first', h: 1}, {o: openSecond, w: 80, c: C.skyL, t: 'second', h: 1}];
  // the lid rises one pouch for each open one (and in the replay, only one pouch high)
  const PX = 380, PY = 960, PS = 0.9;
  const lidUp = replay ? rMain * 0.5 + Math.max(rFirst * (1 - rFold), rSecond) * 0.5 : openMain * 0.4 + openFirst * 0.35 + openSecond * 0.25;
  const lidTop = packPt(PX, PY, PS, 150, 10);
  const colX = [820, 1380], baseY = 940, fh = 76, fw = 440;
  const frameBox = (label: string, i: number, x: number, t: number, hl: boolean) => {
    const p = clamp01((S.f - t) / 12);
    return <g key={label + i} opacity={p} transform={`translate(0,${(1 - p) * -30})`}>
      <rect x={x} y={baseY - (i + 1) * fh} width={fw} height={fh - 8} rx={8} fill={hl ? rgba(C.skyL, 0.25) : 'rgba(12,17,15,0.9)'} stroke={hl ? C.skyL : C.line} strokeWidth={2.5} />
    </g>;
  };
  return <>
    <H>Pouch inside a pouch</H>
    <Svg>
      <Pack x={PX} y={PY} s={PS} lidBulge={lidUp * 1.6}
        over={<g>
          {pouches.map((p, i) => { if (p.o <= 0.01) return null; const level = replay ? Math.min(i, 1) : i; return <g key={i} transform={`translate(150,${-4 - level * 34 - (1 - p.o) * 20})`} opacity={p.o}>
            <path d={`M ${-p.w / 2} 10 Q ${-p.w / 2} ${-34 * p.h} 0 ${-38 * p.h} Q ${p.w / 2} ${-34 * p.h} ${p.w / 2} 10 Z`} fill={p.c} stroke={STROKE} strokeWidth={3} />
            <text x={0} y={-6} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={20} fill="#1d1a14" opacity={p.h > 0.5 ? 1 : 0}>{p.t}</text>
          </g>; })}
        </g>} />
      {/* the two stack columns */}
      {FR.chain.map((f, i) => i < nChain ? frameBox(f, i, colX[0], chainT[i], false) : null)}
      {replay ? FR.tail.map((f, i) => i < nTail ? frameBox(f, i, colX[1], tailT[i], i >= 2) : null) : null}
      {/* first's frame in the replay: opens, then folds flat */}
      {replay && S.on('tail', 40) && !S.on('drop', 18) ? <rect x={colX[1]} y={baseY - 3 * fh} width={fw} height={fh - 8} rx={8} fill="none" stroke={C.dim} strokeDasharray="8 6" strokeWidth={2.5} opacity={1 - rFold} /> : null}
      <line x1={colX[0] - 20} x2={colX[0] + fw + 20} y1={baseY + 4} y2={baseY + 4} stroke={C.line} strokeWidth={4} />
      {replay ? <line x1={colX[1] - 20} x2={colX[1] + fw + 20} y1={baseY + 4} y2={baseY + 4} stroke={C.line} strokeWidth={4} /> : null}
    </Svg>
    {FR.chain.map((f, i) => i < nChain ? <Lab key={'c' + i} x={colX[0] + 18} y={baseY - (i + 1) * fh + (fh - 8) / 2} s={22} c={C.text} o={clamp01((S.f - chainT[i]) / 12)}>{f}</Lab> : null)}
    {replay ? FR.tail.map((f, i) => i < nTail ? <Lab key={'t' + i} x={colX[1] + 18} y={baseY - (i + 1) * fh + (fh - 8) / 2} s={22} c={C.text} o={clamp01((S.f - tailT[i]) / 12)}>{f}</Lab> : null) : null}
    {replay && S.on('tail', 40) && !S.on('drop', 18) ? <Lab x={colX[1] + 18} y={baseY - 3 * fh + (fh - 8) / 2} s={22} c={C.dim} o={1 - rFold}>first's frame</Lab> : null}
    <Lab x={colX[0]} y={baseY + 40} s={24} c={C.dim} o={ez(S, 0, 12, 40)}>main calls first, first calls second</Lab>
    {replay ? <Lab x={colX[1]} y={baseY + 40} s={24} c={C.dim} o={ez(S, 'tail', 12)}>first calls second as its last act</Lab> : null}
    {S.on('name') ? <Lab x={colX[1] + fw / 2} y={baseY - 5 * fh} s={30} c={C.skyL} anchor="m" o={li(S, 'name', 10)} style={{fontWeight: 800}}>a tail call</Lab> : null}
    {S.on('tall') && !replay ? <Lab x={lidTop.x + 130} y={lidTop.y - 130} s={24} c={C.orange} o={li(S, 'tall', 12, 10)} hand>taller and taller</Lab> : null}
    <Illus x={100} y={968} />
  </>;
};

// ================================================================ S0209 A bottle past five cairns
const CAIRNS = [520, 780, 1040, 1300, 1560];
export const S0209: React.FC = () => {
  const S = useS();
  const TY = 860, WS = 0.5;
  const w1 = span(S, 'glob', 'chain', 30, 150);
  const rewind = ez(S, 'once', 30, -66);
  const w2 = clamp01((S.f - S.at('once', -30)) / Math.max(1, S.dur - 12 - S.at('once', -30)));
  const second = S.on('once', -66);
  const wx = second ? (S.on('once', -30) ? lerp(220, 1760, w2) : lerp(1760, 220, rewind)) : lerp(220, 1760, w1);
  const moving = (!second && S.on('glob', 30) && w1 < 1) || (second && S.on('once', -30) && w2 < 1) ? 1 : 0;
  // copies left on the cairns in the first walk (as a parameter): one at each cairn passed
  const copies = second ? 0 : CAIRNS.filter(c => wx > c + 20).length;
  const gauge = second ? lerp(5, 0, rewind) : copies;
  const GX = 1700, GY = 520, GH = 280;
  return <>
    <H>Two ways to spend less stack</H>
    <Svg>
      <line x1={140} x2={1820} y1={TY + 4} y2={TY + 4} stroke="#3a3328" strokeWidth={10} strokeLinecap="round" />
      {CAIRNS.map((c, i) => <g key={i}>
        <Cairn x={c} y={TY} s={0.9} n={4} />
        {!second && copies > i ? <Bottle x={c} y={TY - 108} s={0.7} ghost /> : null}
        {second && rewind < 1 ? <Bottle x={c} y={TY - 108} s={0.7} ghost o={1 - rewind} /> : null}
        <text x={c} y={TY + 44} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={22} fill={C.dim}>call {i + 1}</text>
      </g>)}
      <PackSide x={wx} y={TY} s={WS} step={(wx - 220) / 120} walking={moving}
        hip={!second ? <Bottle x={34} y={-282} s={0.55} /> : null}
        clip={second ? <Bottle x={-95} y={-380} s={0.9} a={-6} /> : null} />
      {/* the lid pocket's stack gauge */}
      <rect x={GX - 30} y={GY - GH} width={60} height={GH} rx={10} fill="#0e1513" stroke={C.sky} strokeWidth={4} />
      <rect x={GX - 24} y={GY - 6 - (GH - 12) * gauge / 5} width={48} height={(GH - 12) * gauge / 5} rx={6} fill={C.skyL} opacity={0.8} />
      {[1, 2, 3, 4].map(k => <line key={k} x1={GX - 30} x2={GX - 14} y1={GY - GH * k / 5} y2={GY - GH * k / 5} stroke={C.sky} strokeWidth={3} />)}
    </Svg>
    <Lab x={GX} y={GY + 34} s={22} c={C.skyL} anchor="m">stack</Lab>
    {second && S.on('once', -30) ? <Lab x={GX} y={GY - GH - 30} s={22} c={C.mossL} anchor="m">stored once</Lab> : null}
    {!second && copies > 0 ? <Lab x={GX} y={GY - GH - 30} s={22} c={C.orange} anchor="m">a copy per call</Lab> : null}
    <Bullets x={100} y={210} w={1380} s={28} gap={16} items={[
      {at: 'macro', t: 'macro: no call, no stack frame (a little more code)'},
      {at: 'glob', t: 'global: always in RAM, slower than a register;'},
      {at: 'chain', t: 'but passed down a long chain, a parameter may be saved at every step'},
    ]} />
    <Illus x={100} y={968} />
  </>;
};

// ================================================================ S0210 The pot that's also a bowl
const OV = V.overlay;
export const S0210: React.FC = () => {
  const S = useS();
  const RX = 200, RY = 820, RW = 1400; // the ruler: 4,096 B over 1,400 px
  const px = (b: number) => b * RW / OV.ram;
  const items = [
    {k: 'display', b: OV.buffers.display, c: '#b8c0c4', t: 'display buffer'},
    {k: 'comms', b: OV.buffers.comms, c: '#c9a46a', t: 'communications'},
    {k: 'sensor', b: OV.buffers.sensor, c: '#c96a3b', t: 'sensor'},
    {k: 'other', b: OV.other, c: C.skyD, t: 'other'},
    {k: 'stack', b: OV.stack, c: C.sky, t: 'stack'},
  ];
  const nest = ez(S, 'nest', 30);
  const show = (i: number) => ez(S, 'bufs', 14, i * 10);
  // positions: apart, side by side; nested, the bowl and mug sit inside the pot
  let xa = RX; const apartX = items.map(it => { const x = xa; xa += px(it.b); return x; });
  let xn = RX; const nestX = items.map((it, i) => { if (i === 1 || i === 2) return RX; const x = xn; xn += px(it.b); return x; });
  const owners = ['display', 'comms', 'sensor'];
  const tagIdx = S.on('tag') ? Math.floor(since(S, 'tag') / 22) % 3 : 0;
  const clash = S.on('both');
  const spill = ez(S, 'both', 20);
  return <>
    <H>One pot, three jobs</H>
    <Svg>
      {/* the ruler, 4 KB */}
      <rect x={RX} y={RY} width={RW} height={30} rx={4} fill="#c9b48a" stroke={STROKE} strokeWidth={3} />
      {Array.from({length: 9}, (_, i) => <line key={i} x1={RX + i * RW / 8} x2={RX + i * RW / 8} y1={RY} y2={RY + (i % 2 ? 14 : 22)} stroke={STROKE} strokeWidth={2.5} />)}
      {[0, 1, 2, 3, 4].map(k => <text key={k} x={RX + k * RW / 4} y={RY + 58} textAnchor="middle" fontFamily={MONO} fontSize={22} fill={C.dim}>{k} KB</text>)}
      {items.map((it, i) => {
        const o = show(i);
        if (o <= 0) return null;
        const x = lerp(apartX[i], nestX[i], nest);
        const w = px(it.b);
        const inner = (i === 1 || i === 2) ? nest : 0;
        const hgt = i === 0 ? 190 : i === 1 ? 110 - inner * 30 : i === 2 ? 150 - inner * 70 : 90;
        const yb = RY - (i === 1 ? inner * 26 : i === 2 ? inner * 60 : 0);
        const ww = w * (1 - inner * (i === 1 ? 0.14 : 0.4));
        const xx = x + (w - ww) / 2 + inner * (i === 1 ? 20 : 120);
        const off = !nest && apartX[i] + w > RX + RW;
        const red = clash && (i === 0) ? 1 : 0;
        return <g key={i} opacity={o}>
          {i === 0 ? <path d={`M ${xx + 6} ${yb - hgt} L ${xx + 18} ${yb - 4} Q ${xx + ww / 2} ${yb + 6} ${xx + ww - 18} ${yb - 4} L ${xx + ww - 6} ${yb - hgt} Z`} fill={it.c} stroke={STROKE} strokeWidth={4} />
            : i === 1 ? <path d={`M ${xx} ${yb - hgt} Q ${xx + 10} ${yb} ${xx + ww / 2} ${yb} Q ${xx + ww - 10} ${yb} ${xx + ww} ${yb - hgt} Z`} fill={it.c} stroke={STROKE} strokeWidth={4} />
            : i === 2 ? <g><rect x={xx + 8} y={yb - hgt} width={ww - 16} height={hgt} rx={12} fill={it.c} stroke={STROKE} strokeWidth={4} /><path d={`M ${xx + ww - 8} ${yb - hgt * 0.75} q 40 0 40 ${hgt * 0.3} q 0 ${hgt * 0.3} -40 ${hgt * 0.3}`} fill="none" stroke={STROKE} strokeWidth={8} /></g>
            : <rect x={x + 3} y={yb - hgt} width={w - 6} height={hgt} rx={8} fill={it.c} stroke={STROKE} strokeWidth={3} />}
          {i === 0 ? <path d={`M ${xx - 30} ${yb - hgt + 30} L ${xx + 8} ${yb - hgt + 30}`} stroke={STROKE} strokeWidth={10} strokeLinecap="round" /> : null}
          {off ? <rect x={RX + RW} y={yb - hgt - 10} width={apartX[i] + w - RX - RW} height={hgt + 10} fill={rgba(C.red, 0.25)} /> : null}
          {i === 0 && red ? <g opacity={spill}>
            <path d={`M ${xx + ww - 10} ${yb - hgt + 4} q 60 20 70 ${hgt - 10} l 80 6 q -60 -20 -150 -10 Z`} fill={rgba(C.red, 0.8)} />
            <path d={`M ${xx + 10} ${yb - hgt + 4} q -60 20 -70 ${hgt - 10} l -60 6 q 50 -20 130 -10 Z`} fill={rgba(C.orange, 0.8)} />
          </g> : null}
        </g>;
      })}
      {/* the end of the ruler */}
      <line x1={RX + RW} x2={RX + RW} y1={RY - 260} y2={RY + 34} stroke={C.paper} strokeWidth={3} strokeDasharray="6 6" />
    </Svg>
    {items.map((it, i) => { const o = show(i) * (i === 1 || i === 2 ? 1 - nest : 1); if (o <= 0) return null; const x = lerp(apartX[i], nestX[i], nest) + px(it.b) / 2; return <Lab key={i} x={x} y={RY + 96} s={20} c={C.text} anchor="m" o={o}>{it.t} {n(it.b)}</Lab>; })}
    {S.on('nest') ? <Lab x={RX + px(OV.together) + 20} y={RY - 40} s={24} c={C.mossL} o={li(S, 'nest', 10, 20)}>room to spare</Lab> : null}
    {S.on('tag') ? <g>
      <Lab x={RX - 10} y={RY - 250} s={24} c={clash ? C.red : C.ink} anchor="m" bg={false} o={li(S, 'tag', 10)} style={{background: C.paper, borderRadius: 6, padding: '2px 10px', fontWeight: 800, transform: 'rotate(-6deg)'}}>{clash ? 'display + comms' : owners[tagIdx]}</Lab>
    </g> : null}
    <Pane at="bufs" x={100} y={190} w={1000} s={26}>RAM: 4 KB ({n(OV.ram)} B)</Pane>
    <Pane at="apart" x={100} y={270} w={1720} s={24} nowrap>display buffer {n(OV.buffers.display)} · communications {n(OV.buffers.comms)} · sensor {n(OV.buffers.sensor)} · other variables {n(OV.other)} · stack {n(OV.stack)} = <b style={{color: C.red}}>{n(OV.apart)} B</b>: doesn't fit</Pane>
    <Pane at="nest" x={100} y={350} w={1000} s={26} nowrap>→ overlaid: {n(OV.buffers.display)} + {n(OV.other)} + {n(OV.stack)} = <b style={{color: C.mossL}}>{n(OV.together)} B</b></Pane>
    <ForEx x={1140} y={364} at="nest" />
    <Pane at="tag" x={1180} y={440} w={640} s={24}>one owner at a time: a union with an owner tag, or laid over each other by the linker</Pane>
    <Illus x={1660} y={968} />
  </>;
};
