// Hash (the funnel and its tags; the pigeonhole wall) and Default (snow on the form; the tins).
import React from 'react';
import {snowFall} from '@remotion/effects/snow-fall';
import {C, FONT, H, Svg, useS, rgba} from '../kit';
import {RustCard, CompilerMessage, rustGeom} from '../rustkit';
import {Fx, Illus, Lab} from '../motifs';
import {Strip, layStrip, catchCells, RING_CELLS, CELL_H, type Cell, Funnel, HashTag, tagW, Pigeonholes, HOLE_W, HOLE_H, RingCard, Form, Tin, Tile, Tx, Ln, Out, TC, mono, lerp, cl01, smooth, mix, PAPER, INK} from '../world';
import {HASH_A, HASH_C, HASH_SHORT, HASH_LONG, HASH_EQ_OUT, HASHMAP_CODE, HASHMAP_OUT, NO_HASH_1, NO_EQ_1,
  DEFAULT_OUT1, DEFAULT_OUT2, DEFAULT_UPDATE, DEFAULT_FIELD_MISSING_1, UNWRAP, UNWRAP_OUT, E0665_1, AGE_DEFAULT_ENUM, AGE_DEFAULT_OUT} from '../code';

const GOLD = C.gold;
const ringCells = (n: string): Cell[] => [{name: 'series', v: "'K'", w: 130}, {name: 'number', v: n, w: 170}];

// ------------------------------------------------------------------ S0601 Any size in, fixed size out
const FX = 640, FY = 440, SS = 1.15;
const RACK = {x: 1110, tx: 1300, y: [282, 362, 442]};
const LONG = ['"a robin caught at', 'the east net at dawn,', 'wing 72.5 mm, weight', '18 g, moulting"'];
export const S0601: React.FC = () => {
  const S = useS();
  const L = layStrip(RING_CELLS, 0, SS);
  const sx = FX - L.w / 2, sy = 250;
  // the first ring: its two cells drop into the funnel one at a time, each turning the dial
  const drop = (k: number) => S.on('feeds') ? smooth(S.lin('feeds', 16, 6 + k * 22)) : 0;
  const passes: {at: string; d: number}[] = [{at: 'equal', d: 0}, {at: 'diff', d: 0}, {at: 'five', d: 0}, {at: 'long', d: 0}];
  const pass = (i: number) => S.on(passes[i].at) ? smooth(S.lin(passes[i].at, 16, passes[i].d)) : 0;
  const dial = 120 * drop(0) + 75 * drop(1) + 140 * pass(0) + 95 * pass(1) + 160 * pass(2) + 230 * pass(3);
  // a tag comes out of the funnel's foot and goes to its place
  const out = (at: string, d: number) => S.on(at, d) ? smooth(S.lin(at, 22, d)) : 0;
  const foot = {x: FX, y: FY + 300};
  const tagAt = (p: number, tx: number, ty: number, w: number) => ({x: lerp(foot.x - w / 2, tx, p), y: lerp(foot.y, ty, p)});
  const tw = tagW(HASH_A, 28);
  const eqOut = HASH_EQ_OUT.split('\n');
  const t1 = out('feeds', 52), t2 = out('equal', 18), t3 = out('diff', 18), t4 = out('five', 18), t5 = out('long', 18);
  const SX1 = 1110, SX2 = 1490, SY = 640, TY = 860;
  const glow = Math.max(drop(1) * (1 - t1), pass(0) * (1 - t2), pass(1) * (1 - t3), pass(2) * (1 - t4), pass(3) * (1 - t5));
  return (<>
    <H at="hash" color={TC.Hash}>Any size in, fixed size out</H>
    <Svg>
      <Funnel x={FX} y={FY} dial={dial} o={S.ease('fn', 12)} glow={glow} />
      {S.on('fn') ? <Tx x={FX - 250} y={FY + 200} s={26} c={C.dim} a="end" w={700} o={S.ease('fn', 10, 8)}>a hash function</Tx> : null}
      {/* the ring's strip above the mouth */}
      {S.on('hash') ? <g opacity={S.ease('hash', 12)}>
        <Tx x={sx} y={sy - 16} s={24} c={C.dim} a="start" w={700} o={1 - drop(1)}>a ring</Tx>
        {RING_CELLS.map((c, k) => { const p = drop(k); return p >= 1 ? null : <g key={k} opacity={1 - smooth((p - 0.6) / 0.4)} transform={`translate(${lerp(0, FX - (sx + L.xs[k] + c.w * SS / 2), p)},${p * 150}) `}><g transform={`translate(${sx + L.xs[k] + c.w * SS / 2},${sy + CELL_H * SS / 2}) scale(${1 - 0.5 * p}) translate(${-(sx + L.xs[k] + c.w * SS / 2)},${-(sy + CELL_H * SS / 2)})`}><Strip cells={[c]} x={sx + L.xs[k]} y={sy} s={SS} /></g></g>; })}
      </g> : null}
      {/* later inputs: two more rings, then two strings, each swallowed whole */}
      {[0, 1].map(i => { const p = pass(i); if (!S.on(passes[i].at) || p >= 1) return null; const cells = ringCells(i === 0 ? '40211' : '40217');
        return <g key={i} opacity={1 - smooth((p - 0.55) / 0.45)} transform={`translate(${FX},${sy + CELL_H * SS / 2 + p * 170}) scale(${1 - 0.6 * p}) translate(${-FX},${-(sy + CELL_H * SS / 2)})`}><Strip cells={cells} x={sx} y={sy} s={SS} st={i === 1 ? [{}, {red: 1}] : []} /></g>; })}
      {/* tags */}
      {t1 > 0 ? (() => { const q = tagAt(t1, RACK.tx, RACK.y[0], tw); return <HashTag x={q.x} y={q.y} t={HASH_A} />; })() : null}
      {t2 > 0 ? (() => { const q = tagAt(t2, RACK.tx, RACK.y[1], tw); return <HashTag x={q.x} y={q.y} t={HASH_A} />; })() : null}
      {t3 > 0 ? (() => { const q = tagAt(t3, RACK.tx, RACK.y[2], tw); return <HashTag x={q.x} y={q.y} t={HASH_C} c={C.orange} />; })() : null}
      {t4 > 0 ? (() => { const q = tagAt(t4, SX1, TY, tw); return <HashTag x={q.x} y={q.y} t={HASH_SHORT} />; })() : null}
      {t5 > 0 ? (() => { const q = tagAt(t5, SX2, TY, tw); return <HashTag x={q.x} y={q.y} t={HASH_LONG} />; })() : null}
      {/* the rack: which ring made which tag */}
      {t1 > 0.9 ? <Tx x={RACK.x} y={RACK.y[0] + 10} s={28} c={GOLD} m a="start">K 40211</Tx> : null}
      {t2 > 0.9 ? <Tx x={RACK.x} y={RACK.y[1] + 10} s={28} c={GOLD} m a="start">K 40211</Tx> : null}
      {t3 > 0.9 ? <Tx x={RACK.x} y={RACK.y[2] + 10} s={28} c={GOLD} m a="start">K 40217</Tx> : null}
      {t2 >= 1 ? <g opacity={S.ease('equal', 10, 22)}><path d={`M${RACK.tx + tw + 14},${RACK.y[0] - 20} h14 V${RACK.y[1] + 20} h-14`} fill="none" stroke={C.green} strokeWidth={3} /><Tx x={RACK.tx + tw + 40} y={(RACK.y[0] + RACK.y[1]) / 2 + 10} s={26} c={C.green} m a="start">{'same: ' + eqOut[0]}</Tx></g> : null}
      {t3 >= 1 ? <Tx x={RACK.tx + tw + 40} y={RACK.y[2] + 10} s={26} c={C.red} m a="start" o={S.ease('diff', 10, 22)}>{'same: ' + eqOut[1]}</Tx> : null}
      {/* the two strings, on slips, above their tags */}
      {S.on('five') ? <g opacity={1 - 0.0}>
        <rect x={SX1} y={SY} width={200} height={56} rx={6} fill={PAPER} opacity={S.ease('five', 10)} />
        <Tx x={SX1 + 100} y={SY + 38} s={26} c={INK} m o={S.ease('five', 10)}>"robin"</Tx>
      </g> : null}
      {S.on('long') ? <g opacity={S.ease('long', 10)}>
        <rect x={SX2} y={SY - 36} width={340} height={LONG.length * 34 + 26} rx={6} fill={PAPER} />
        {LONG.map((l, i) => <Tx key={i} x={SX2 + 16} y={SY - 36 + 38 + i * 34} s={22} c={INK} m a="start">{l}</Tx>)}
      </g> : null}
      {S.on('both') ? <g opacity={S.ease('both', 12)}>
        {[SX1, SX2].map((x, i) => <g key={i}><path d={`M${x},${TY + 40} v14 M${x},${TY + 47} H${x + tw} M${x + tw},${TY + 40} v14`} stroke={GOLD} strokeWidth={3} fill="none" /></g>)}
        <Tx x={(SX1 + SX2 + tw) / 2} y={TY + 98} s={26} c={GOLD} w={700}>sixteen hex digits each: 64 bits</Tx>
      </g> : null}
    </Svg>
    {S.on('every') ? <Lab x={110} y={830} s={26} c={C.text} o={S.ease('every', 10)}>each field goes in, in turn:</Lab> : null}
    {S.on('every') ? <Lab x={110} y={870} s={26} c={GOLD} o={S.ease('every', 10, 6)}>every field must be Hash</Lab> : null}
    {S.on('feeds', 52) ? <Lab x={110} y={950} s={20} c={C.dim} o={S.ease('feeds', 10, 60)}>these values are from this toolchain's default hasher</Lab> : null}
    <Illus x={RACK.x} y={210} t="for example" o={S.ease('feeds', 10, 60)} />
  </>);
};

// ------------------------------------------------------------------ S0602 What a hash map asks (the pigeonholes)
const PX = 300, PY = 400, LIT = 5;
export const S0602: React.FC = () => {
  const S = useS();
  const blank = S.on('nohash') && !S.on('noeq');
  const ks = 0.8, KX = 110, KY = 252;
  const KL = layStrip(RING_CELLS, KX, ks);
  const tx = KX + KL.w + 30, ty = KY + CELL_H * ks / 2;
  const hole = S.on('hash') ? S.ease('hash', 14, 10) : 0;
  const litP = blank ? 0 : S.on('noeq') ? 1 : hole;
  const pull = S.on('eq') ? smooth(S.lin('eq', 18)) : 0;
  const cmp1 = S.on('eq', 20) ? S.ease('eq', 10, 20) : 0, cmp2 = S.on('eq', 40) ? S.ease('eq', 10, 40) : 0;
  const slide = S.on('robin') ? S.ease('robin', 16) : 0;
  const hx = PX + LIT * HOLE_W + 11;
  const cards = [{ring: 'L 102', sp: 'blackbird'}, {ring: 'K 40211', sp: 'robin'}];
  const cardPos = (i: number) => ({x: lerp(hx, 1080 + i * 300, pull), y: lerp(PY + 12 + i * 52, 250, pull)});
  const g = rustGeom(110, 640, 20);
  const outs = HASHMAP_OUT.split('\n');
  const noCmp = S.on('noeq') ? S.ease('noeq', 10) : 0;
  return (<>
    <H at="map" color={TC.Hash}>What a hash map asks</H>
    <Svg>
      {/* the key and its tag */}
      <Strip cells={RING_CELLS} x={KX} y={KY} s={ks} label="the key" o={S.ease('map', 12)} />
      {S.on('hash') ? <HashTag x={tx} y={ty} t={blank ? '                ' : HASH_A} o={S.ease('hash', 10)} c={blank ? C.dim : GOLD} /> : null}
      {S.on('hash') && !blank ? <path d={`M${tx + tagW(HASH_A) / 2},${ty + 28} C${tx + tagW(HASH_A) / 2},${PY - 60} ${hx + 70},${PY - 90} ${hx + 70},${PY - 22}`} fill="none" stroke={GOLD} strokeWidth={3} strokeDasharray="8 8" opacity={hole * (1 - pull)} /> : null}
      <Pigeonholes x={PX} y={PY} lit={LIT} litP={litP} o={S.ease('map', 12, 6)} labels={false} />
      {/* the two cards in the lit hole come out and are held against the key in turn */}
      {S.on('hash') ? cards.map((c, i) => { const q = cardPos(i); return <RingCard key={i} x={q.x} y={q.y} ring={c.ring} sp={i === 1 ? c.sp : undefined} spO={i === 1 ? slide : 0} spDx={i === 1 ? slide * 150 : 0} edge={i === 0 ? mix('#d8ccb0', C.red, cmp1) : mix('#d8ccb0', C.green, cmp2)} o={hole} />; }) : null}
      {cmp1 > 0 ? <Tx x={1080 + 68} y={370} s={26} c={C.red} m o={cmp1 * (1 - noCmp)}>≠ key</Tx> : null}
      {cmp2 > 0 ? <Tx x={1380 + 68} y={370} s={26} c={C.green} m o={cmp2 * (1 - noCmp)}>= key</Tx> : null}
      {noCmp > 0 ? <Tx x={1380 + 68} y={370} s={26} c={C.dim} m o={noCmp}>no ==</Tx> : null}
    </Svg>
    {S.on('hash') ? <Lab x={PX} y={PY + HOLE_H + 20} s={24} c={GOLD} o={S.ease('hash', 10, 14) * (blank ? 0.3 : 1)}>the hash: where to look</Lab> : null}
    {S.on('eq') ? <Lab x={1080} y={208} s={24} c={C.blue} o={S.ease('eq', 10, 20)}>equality: is it the key?</Lab> : null}
    {S.on('both') ? <div style={{position: 'absolute', left: 1500, top: 660, opacity: S.ease('both', 10)}}><Svg><Tile x={0} y={0} w={150} h={64} name="Hash" ts={26} /><Tile x={170} y={0} w={110} h={64} name="Eq" ts={26} /></Svg></div> : null}
    <Illus x={PX + 8 * HOLE_W - 120} y={PY + HOLE_H + 22} t="illustration" o={S.ease('map', 10, 10)} />
    {S.on('with') ? <><RustCard x={110} y={640} s={20} code={HASHMAP_CODE} at="with" lineAt={['with', 'with', 'with', 'look', 'never']} />
      {S.on('robin') ? <div style={{position: 'absolute', left: g.colX(71) + 50, top: g.lineTop(3), lineHeight: `${g.lh}px`, fontFamily: mono, fontSize: 22, fontWeight: 700, color: GOLD, opacity: S.ease('robin', 10, 10)}}>{'⇒ ' + outs[0]}</div> : null}
      {S.on('never') ? <div style={{position: 'absolute', left: g.colX(71) + 50, top: g.lineTop(4), lineHeight: `${g.lh}px`, fontFamily: mono, fontSize: 22, fontWeight: 700, color: C.slate, opacity: S.ease('never', 10, 16)}}>{'⇒ ' + outs[1]}</div> : null}
      <Illus x={g.colX(71) + 50} y={650} t="for example" o={S.ease('with', 10, 10)} /></> : null}
    {S.on('nohash') ? <CompilerMessage text={NO_HASH_1} x={110} y={890} s={20} at="nohash" d={10} /> : null}
    {S.on('noeq') ? <CompilerMessage text={NO_EQ_1} x={900} y={890} s={20} at="noeq" d={10} /> : null}
    {S.on('nohash', 10) ? <Illus x={110} y={972} t="output trimmed" o={S.ease('nohash', 10, 10)} /> : null}
    {S.on('catch') ? <div style={{position: 'absolute', left: 1500, top: 770, opacity: S.ease('catch', 10)}}>
      <Lab x={0} y={0} s={24} c={C.text} w={340}>a catch, with an f32 inside: never a key</Lab>
    </div> : null}
  </>);
};

// ------------------------------------------------------------------ S0701 A blank to start from (snow on the form)
const DCELLS = (vals: {series: string; number: string; species: string; wing: string; rec: string}, vc: string[]): Cell[] => [
  {name: 'ring', w: 340, sub: [{name: 'series', v: vals.series, w: 130, vc: vc[0]}, {name: 'number', v: vals.number, w: 170, vc: vc[1]}]},
  {name: 'species', w: 220, v: vals.species, vc: vc[2]},
  {name: 'wing_mm', w: 190, v: vals.wing, vc: vc[3]},
  {name: 'recaptured', w: 220, v: vals.rec, vc: vc[4]},
];
const SNOW = '#eef4fb';
const FMX = 110, FMY = 236, FMW = 1700, FMH = 330, DS = 1.3;
export const S0701: React.FC = () => {
  const S = useS();
  const start = S.on('calls') ? S.at('calls') : 1e9;
  const stop = S.on('rest', 20) ? S.at('rest', 20) : S.f;
  const t = Math.max(0, (Math.min(S.f, stop) - start) / 30) * 0.55;
  const snowO = !S.on('calls') ? 0 : S.on('rest', 20) ? 1 - S.ease('rest', 24, 20) : S.ease('calls', 16);
  // each default settles on its own word: numbers on "zero", the string on "empty", the bool on "false", the char on "char"
  const at = (k: string) => S.on(k) ? S.ease(k, 18) : 0;
  const zero = at('zero'), empty = at('empty'), fls = at('false'), chr = at('char');
  const inkS = S.on('write') ? S.lin('write', 16) : 0, inkW = S.on('write') ? S.lin('write', 12, 12) : 0;
  const species = inkS > 0 ? '"robin"'.slice(0, Math.ceil(7 * inkS)) : '""';
  const wing = inkW > 0 ? '72.5'.slice(0, Math.ceil(4 * inkW)) : '0.0';
  const vals = {series: "'\\0'", number: '0', species, wing, rec: 'false'};
  const vc = [SNOW, SNOW, inkS > 0 ? GOLD : SNOW, inkW > 0 ? GOLD : SNOW, SNOW];
  const cells = DCELLS(vals, vc);
  const L = layStrip(cells, 0, DS);
  const sx = (FMW - L.w) / 2, sy = 120;
  const vo = [chr, zero, inkS > 0 ? 1 : empty, inkW > 0 ? 1 : zero, fls];
  return (<>
    <H at="def" color={TC.Default}>A blank to start from</H>
    <div style={{opacity: S.ease('def', 12)}}>
      <Fx x={FMX - 20} y={FMY - 40} w={FMW + 40} h={FMH + 60} effects={snowO > 0 ? [snowFall({time: Math.min(10, t), size: 4, speed: 90, wind: 18, flakes: 2600, opacity: snowO, seed: 11, sceneDepth: 3000})] : []}>
        <svg width={FMW + 40} height={FMH + 60} style={{position: 'absolute', left: 0, top: 0}}>
          <g transform="translate(20,40)">
            <Form x={0} y={0} w={FMW} h={FMH} title="RINGING RECORD · NEW CATCH" />
            <Strip cells={cells} x={sx} y={sy} s={DS} st={[{}, {vo: vo[2]}, {vo: vo[3]}, {vo: vo[4]}]} subSt={[[{vo: vo[0]}, {vo: vo[1]}]]} />
          </g>
        </svg>
      </Fx>
    </div>
    {S.on('char') ? <Lab x={FMX + sx + 20} y={FMY + FMH + 34} s={24} c={C.dim} o={S.ease('char', 10, 10)}>the zero character prints as \0</Lab> : null}
    {S.on('calls', 30) ? <Out x={110} y={640} t={DEFAULT_OUT1} s={20} o={S.ease('calls', 10, 30) * (1 - (S.on('write') ? S.ease('write', 10) : 0))} /> : null}
    {S.on('write', 10) ? <Out x={110} y={640} t={DEFAULT_OUT2} s={20} o={S.ease('write', 10, 10)} /> : null}
    {S.on('own') ? <><Lab x={110} y={700} s={24} c={C.dim} o={S.ease('own', 10)}>a field with no default of its own:</Lab><CompilerMessage text={DEFAULT_FIELD_MISSING_1} x={110} y={738} s={20} at="own" d={6} /></> : null}
    {S.on('update') ? <RustCard x={1180} y={680} s={24} code={DEFAULT_UPDATE} at="update" lineAt={['update', 'write', 'write', 'rest', 'rest']} hl={[{line: 3, at: 'rest', d: 6, color: C.orange}]} /> : null}
    <Illus x={1640} y={580} t="for example" o={S.ease('calls', 10, 30)} />
  </>);
};

// ------------------------------------------------------------------ S0702 Unwrap or default, and enums
export const S0702: React.FC = () => {
  const S = useS();
  const o1 = S.on('value') ? smooth(S.lin('value', 20)) : 0, o2 = S.on('none') ? smooth(S.lin('none', 20)) : 0;
  const rise1 = S.on('value', 12) ? S.sp('value', 12, {damping: 12}) : 0, rise2 = S.on('none', 14) ? S.sp('none', 14, {damping: 12}) : 0;
  const T1 = 330, T2 = 720, TY = 430;
  const mark = S.on('mark') ? S.sp('mark', 0, {damping: 11}) : 0;
  const clear = S.on('mark', 16) ? S.ease('mark', 14, 16) : 0;
  const g = rustGeom(110, 700, 24);
  return (<>
    <H at="opt" color={TC.Default}>Unwrap or default, and enums</H>
    <Svg>
      <Tin x={T1} y={TY} open={o1} label="Option<u32>" o={S.ease('opt', 12)} />
      <Tin x={T2} y={TY} open={o2} label="Option<u32>" floor="u32" o={S.ease('opt', 12, 6)} />
      <Tx x={T1} y={TY + 240} s={24} c={C.dim} w={700} o={S.ease('opt', 10, 10)}>a value</Tx>
      <Tx x={T2} y={TY + 240} s={24} c={C.dim} w={700} o={S.ease('opt', 10, 16)}>none</Tx>
      {rise1 > 0 ? <g transform={`translate(${T1},${lerp(TY + 20, TY - 150, rise1)})`}><rect x={-50} y={-32} width={100} height={64} rx={12} fill={rgba(GOLD, 0.16)} stroke={GOLD} strokeWidth={3} /><Tx x={0} y={12} s={34} c={GOLD} m>18</Tx></g> : null}
      {rise2 > 0 ? <g transform={`translate(${T2},${lerp(TY + 10, TY - 150, rise2)})`}><rect x={-50} y={-32} width={100} height={64} rx={12} fill={rgba(C.orange, 0.16)} stroke={C.orange} strokeWidth={3} /><Tx x={0} y={12} s={34} c={C.orange} m>0</Tx></g> : null}
      {S.on('none', 30) ? <Tx x={T2} y={TY - 204} s={24} c={C.orange} w={700} o={S.ease('none', 10, 30)}>u32's default</Tx> : null}
    </Svg>
    {S.on('weight') ? <><RustCard x={110} y={700} s={24} code={UNWRAP} at="weight" />
      <div style={{position: 'absolute', left: g.colX(43) + 50, top: g.lineTop(1), lineHeight: `${g.lh}px`, fontFamily: mono, fontSize: 24, fontWeight: 700, color: GOLD, opacity: S.ease('weight', 10, 16)}}>{'⇒ ' + UNWRAP_OUT}</div>
      <Lab x={110} y={830} s={24} c={C.dim} o={S.ease('weight', 10, 10)}>a weight never recorded</Lab></> : null}
    {/* enums: no obvious default until one is marked */}
    {S.on('enums') ? <div style={{position: 'absolute', left: 1080, top: 250, display: 'flex', gap: 24, opacity: S.ease('enums', 12)}}>
      {['Juvenile', 'Adult'].map((n, i) => <div key={n} style={{position: 'relative', width: 230, height: 76, borderRadius: 14, background: rgba(C.teal, 0.12), border: `3px solid ${rgba(C.teal, 0.7)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 32, fontWeight: 700, color: C.teal}}>
        {n}
        {i === 0 && mark > 0 ? <div style={{position: 'absolute', left: 120, top: lerp(-140, -62, mark), opacity: Math.min(1, mark * 2), display: 'flex', alignItems: 'flex-end'}}>
          <div style={{width: 4, height: 70, background: '#c8ccd3'}} />
          <div style={{position: 'absolute', left: 4, top: 0, background: C.orange, color: '#1b120c', fontFamily: mono, fontSize: 22, fontWeight: 700, padding: '4px 12px', borderRadius: '0 8px 8px 0', whiteSpace: 'nowrap'}}>#[default]</div>
        </div> : null}
      </div>)}
    </div> : null}
    {S.on('guess') ? <div style={{opacity: 1 - 0.75 * clear}}><CompilerMessage text={E0665_1} x={1000} y={380} s={20} at="guess" d={6} />
      {clear > 0 ? <div style={{position: 'absolute', left: 1010, top: 410, width: 760 * clear, height: 4, background: C.green}} /> : null}</div> : null}
    {S.on('mark', 10) ? <><RustCard x={1000} y={480} s={24} code={AGE_DEFAULT_ENUM} at="mark" d={10} hl={[{line: 2, at: 'mark', d: 20, color: C.orange}]} />
      <Lab x={1000} y={796} s={24} c={C.dim} o={S.ease('mark', 10, 34)}>its default prints:</Lab><Out x={1230} y={790} t={AGE_DEFAULT_OUT} s={24} c={C.teal} o={S.ease('mark', 10, 34)} /></> : null}
    {S.on('weight') ? <Illus x={1660} y={800} t="for example" o={S.ease('weight', 10, 10)} /> : null}
  </>);
};
