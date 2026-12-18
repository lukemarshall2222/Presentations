// "The shape people see".
import React from 'react';
import {C, FONT, H, Svg, useS} from '../kit';
import {CompilerMessage, RustCard} from '../rustkit';
import {Illus, Lab} from '../motifs';
import {DocCard} from '../doccard';
import {paintRust} from '../rustkit';
import {BIN, Bin, BinDiv, BinRec, binTop, Hand, PageCard, PgCode, PgHead, PgList, PgText, PgTitle, Rail, Rec, Sleeve, INK, RUST, lerp, smooth, clamp01} from '../world';
import {ART_DESC, ART_OUTLINE, ART_RE, E0432_MIX, USE_LONG, USE_SHORT} from '../code';

const DIVS: BinDiv[] = [{x: 112, w: 410, label: 'kinds'}, {x: 558, w: 410, label: 'utils'}];
const RECS: BinRec[] = [{x: 167, size: 300, depth: 1, rec: 'pc'}, {x: 167, size: 300, depth: 2, rec: 'sc'}, {x: 613, size: 300, depth: 1, rec: 'mx'}];

/** The front page of art. re: how many of the three re-export lines are there (0..3, fractional while one arrives). */
const ArtPage: React.FC<{y: number; h: number; re?: number; hi?: number; o?: number}> = ({y, h, re = 0, hi = 0, o = 1}) => {
  const L = ART_RE.split('\n');
  return <PageCard x={1060} y={y} w={780} h={h} url="target/doc/art/index.html" o={o}>
    <div style={{position: 'absolute', left: 34, right: 34, top: 16}}>
      <PgTitle t="Crate art" s={36} /><div style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: INK, marginTop: 4}}>Art</div><PgText s={26}>{ART_DESC}</PgText>
      <div style={{height: 14 + 182 * clamp01(re), position: 'relative', overflow: 'hidden'}}>{re > 0 ? <div style={{position: 'absolute', left: 0, right: 0, top: 12}}><PgHead t="Re-exports" s={28} /><div style={{height: 8}} /><PgCode lines={L} s={23} link on={[0, 1, 2].map(i => clamp01(re * 1.0 - i))} /></div> : null}</div>
      <div style={{position: 'relative', marginTop: re > 0 ? 12 : 6}}><div style={{position: 'absolute', inset: '-8px -14px', border: `4px solid ${RUST}`, borderRadius: 10, opacity: hi}} /><PgHead t="Modules" s={28} /><PgList items={['kinds', 'utils']} s={26} /></div>
    </div>
  </PageCard>;
};

// ------------------------------------------------------------------ S0301 Tidy for you
export const S0301: React.FC = () => {
  const S = useS();
  const a = S.ease('art', 22), rise = smooth(S.lin('holds', 34, -6)) * (1 - smooth(S.lin('stranger', 40, -4))), pg = S.ease('stranger', 18, 18);
  const pull = (c: string, d = 0) => 26 * Math.sin(Math.PI * clamp01((S.f - S.at(c, d)) / 26));
  const gh = S.ease('there', 14) * (0.75 + 0.25 * Math.sin(S.f / 9));
  const recs = RECS.map((r, i) => ({...r, up: i === 0 ? pull('holds', 34) : i === 1 ? pull('holds', 62) : pull('mix'), ghost: gh}));
  return (<>
    <H at="art">A library called <span style={{fontFamily: "'JetBrains Mono', monospace"}}>art</span></H>
    <Svg><g opacity={a} transform={`translate(0,${(1 - a) * 40})`}><Bin rise={rise} divs={DIVS} recs={recs} title="art" /></g></Svg>
    {S.on('kinds', -40) ? <><RustCard x={1060} y={280} s={25} w={780} at="kinds" d={-40} out="stranger" title="src/lib.rs" code={ART_OUTLINE} lineAt={[undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined]}
      hl={[{line: 0, at: 'kinds', from: 0, to: 15, out: 'utils'}, {line: 1, at: 'holds', d: 30, from: 4, to: 31, out: 'utils'}, {line: 2, at: 'holds', d: 58, from: 4, to: 33, out: 'utils'}, {line: 5, at: 'utils', from: 0, to: 15}, {line: 6, at: 'mix', from: 4, to: 35}]} /><Illus x={1680} y={290} t="trimmed" o={S.ease('kinds', 10, -30) * (1 - S.lin('stranger', 8))} /></> : null}
    {pg > 0 ? <ArtPage y={290} h={400} hi={S.ease('two', 12)} o={pg} /> : null}
    {S.on('there') ? <Lab x={1060} y={778} w={780} center s={30} o={S.ease('there', 14)}>the colours and <span style={{fontFamily: 'JetBrains Mono, monospace', color: C.text}}>mix</span>: one click further in</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0302 Awkward for them
type P3 = [number, number];
export const S0302: React.FC = () => {
  const S = useS();
  const RISE = 1, rest: P3 = [1010, 960];
  const K: {at: string; p: P3; d?: number}[] = [
    {at: 'a', p: [300, 640]}, {at: 'a2', p: [300, binTop(350, 0, 1) - 4]}, {at: 'a3', p: [300, binTop(300, 1, 1) + 4]},
    {at: 'b', p: [745, 640]}, {at: 'b2', p: [745, binTop(350, 0, 1) - 4]}, {at: 'b3', p: [745, binTop(300, 1, 1) + 4]},
    {at: 'guess', p: [530, 730], d: 0}];
  let pos: P3 = rest; let hop = 0;
  K.forEach((k, i) => { const from: P3 = i ? K[i - 1].p : rest, t = smooth(S.lin(k.at, 14, -6)); if (t > 0) { pos = [lerp(from[0], k.p[0], t), lerp(from[1], k.p[1], t)]; hop = Math.sin(Math.PI * t) * (i === 0 || i === 3 ? 0 : 1); } });
  const grab = S.on('guess', 16), close = S.f > S.at('guess', 22), away = S.ease('help', 24, -6);
  const up = (c: string, off: string) => 34 * smooth(S.lin(c, 10, 8)) * (1 - smooth(S.lin(off, 12, -6)));
  const recs = RECS.map((r, i) => ({...r, up: i === 0 ? up('a3', 'b') : i === 2 ? up('b3', 'guess') : 0}));
  // the two lines arrive token by token, with the hand's steps
  const cut = [[['a', 7], ['a2', 14], ['a3', 99]], [['b', 7], ['b2', 14], ['b3', 99]]] as [string, number][][];
  const n = (i: number) => cut[i].reduce((m, [c, k]) => S.on(c, -2) ? k : m, 0);
  const steps = (i: number) => (S.on(cut[i][1][0]) ? 1 : 0) + (S.on(cut[i][2][0]) ? 1 : 0);
  return (<>
    <H at="learn">Awkward for them</H>
    <Svg><Bin rise={RISE} divs={DIVS} recs={recs} title="art">
      {S.on('a', -10) && away < 1 ? <Hand x={pos[0]} y={pos[1] - 12 * hop + away * 500} s={1.05} pose={close ? 'fist' : grab ? 'reach' : S.on('a3', 6) && !S.on('b') || S.on('b3', 6) && !S.on('guess', -4) ? 'reach' : 'point'} sleeve="#7a5a86" arm={560} /> : null}
      {S.on('guess', 20) && !S.on('help') ? [0, 1, 2, 3].map(i => { const an = -2.6 + i * 0.7, e = S.ease('guess', 10, 20); return <line key={i} x1={pos[0] + Math.cos(an) * (96 + 14 * e)} y1={pos[1] + Math.sin(an) * (90 + 14 * e)} x2={pos[0] + Math.cos(an) * (96 + 44 * e)} y2={pos[1] + Math.sin(an) * (90 + 44 * e)} stroke={C.red} strokeWidth={7} strokeLinecap="round" />; }) : null}
    </Bin></Svg>
    <DocCard x={1060} y={250} s={31} w={640} at="learn" d={10} title="src/main.rs" code={USE_LONG} own={(l, i) => <>{paintRust(l.slice(0, n(i)))}</>} />
    {[0, 1].map(i => steps(i) ? <Lab key={i} x={1724} y={326 + i * 46.5} s={26}>{steps(i) === 1 ? '1 step' : '2 steps'}</Lab> : null)}
    {S.on('guess') ? <RustCard x={1060} y={440} s={31} w={640} at="guess" d={-4} code={USE_SHORT.split('\n')[1]} border={S.on('none') ? C.red : C.violet} /> : null}
    {S.on('none') ? <CompilerMessage x={1060} y={556} s={24} w={720} at="none" text={E0432_MIX} /> : null}
    {S.on('none') ? <Illus x={1646} y={812} t="trimmed" o={S.ease('none', 10, 16)} /> : null}
    {S.on('help') ? <><Lab x={BIN.x} y={952} w={BIN.w} center s={28} c={C.text} o={S.ease('help', 14)}>the modules help the people inside</Lab><Lab x={1060} y={890} w={720} center s={28} c={C.text} o={S.ease('help', 14, 70)}>from outside, they're in the way</Lab></> : null}
  </>);
};

// ------------------------------------------------------------------ S0303 pub use
export const CV = 178, CX3 = [128, 372, 616], CY3 = BIN.bottom - 18 - CV;
const ORDER: Rec[] = ['pc', 'sc', 'mx'];
/** The gold thread from a cover on the rail up to the record it shows. */
const Thread: React.FC<{x1: number; y1: number; x2: number; y2: number; p: number; o?: number}> = ({x1, y1, x2, y2, p, o = 1}) => <path d={`M${x1},${y1} C${x1},${y1 - 150} ${x2},${y1 - 60} ${x2},${y1 - 210} L${x2},${y2}`} fill="none" stroke={C.gold} strokeWidth={3.5} strokeDasharray="700 700" strokeDashoffset={700 * (1 - p)} opacity={o} />;
export const S0303: React.FC = () => {
  const S = useS();
  const cue = ['pub', 'second', 'as'] as const, t = cue.map((c, i) => smooth(S.lin(c, 26, i ? 2 : 34)));
  const src = [RECS[0], RECS[1], RECS[2]], anchor = [446, 456, 890];
  const pg = S.ease('lines', 18), re = S.on('names') ? 1 + 2 * S.lin('names', 30) : 0;
  return (<>
    <H at="move"><span style={{fontFamily: 'JetBrains Mono, monospace'}}>pub use</span></H>
    <Svg><Bin rise={1} divs={DIVS} recs={RECS} title={undefined}>
      <Rail p={S.ease('move', 16, 20)} />
      {src.map((r, i) => <Thread key={i} x1={CX3[i] + CV / 2} y1={CY3} x2={anchor[i]} y2={binTop(r.size, r.depth, 1) + 62} p={S.lin(cue[i], 18, i ? 24 : 54)} />)}
      {src.map((r, i) => t[i] > 0 ? (() => { const y0 = binTop(r.size, r.depth, 1), q = t[i]; return <g key={i} opacity={Math.min(1, q * 4)}><Sleeve x={lerp(r.x, CX3[i], q)} y={lerp(y0, CY3, q) - 60 * Math.sin(Math.PI * q)} size={lerp(r.size, CV, q)} rec={r.rec} /></g>; })() : null)}
    </Bin></Svg>
    <DocCard x={1060} y={230} s={28} w={780} at="pub" d={-6} title="src/lib.rs" code={ART_RE} own={(l, i) => { const c = cue[i], k = Math.floor(l.length * S.lin(c, 20, i ? -14 : 6)); return <>{paintRust(l.slice(0, k))}</>; }} />
    {S.on('one') ? <Lab x={1064} y={470} s={28} o={S.ease('one', 12) * (1 - S.lin('lines', 8))}>a <b style={{color: C.gold}}>re-export</b>: one thing, public in two places</Lab> : null}
    {pg > 0 ? <ArtPage y={462} h={488} re={re} o={pg} /> : null}
    {S.on('move') ? <Lab x={BIN.x} y={958} w={BIN.w} center s={27} o={S.ease('move', 14, 24)}>nothing inside moves</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0304 Two shapes
export const S0304: React.FC = () => {
  const S = useS();
  const m = smooth(S.lin('inside', 46)), cueS = ['pc', 'mix'] as const;
  const take = (c: string, off: string) => smooth(S.lin(c, 12)) * (1 - smooth(S.lin(off, 12, -4)));
  const tk = [take('pc', 'mix'), 0, take('mix', 'long')];
  // inside, after the change: utils on the left, kinds cut into two narrower cards (made up, tagged)
  const divs: BinDiv[] = [
    {x: lerp(558, 112, m), w: lerp(410, 262, m), label: 'utils'}, ...(m < 0.5 ? [{x: lerp(112, 558, m), w: 410, label: 'kinds', o: 1 - smooth(m * 2.4 - 0.6)}] : []),
    ...(m > 0.2 ? [{x: lerp(200, 402, m), w: lerp(200, 270, m), label: 'primary', o: smooth(m * 2.4 - 0.5)}, {x: lerp(330, 700, m), w: lerp(200, 270, m), label: 'secondary', o: smooth(m * 2.4 - 0.5)}] : [])];
  const longT = smooth(S.lin('long', 22, 10)), longB = smooth(S.lin('two', 16, -4)), lift = longT * (1 - longB);
  const recs: BinRec[] = [{x: lerp(167, 412, m), size: lerp(300, 250, m), depth: 1, rec: 'pc', up: 36 * smooth(S.lin('long', 12, 34)) * (1 - longB)}, {x: lerp(167, 710, m), size: lerp(300, 250, m), depth: m > 0.5 ? 1 : 2, rec: 'sc', up: m > 0.5 ? 0 : 0}, {x: lerp(613, 118, m), size: lerp(300, 250, m), depth: 1, rec: 'mx'}];
  // the second record comes forward a row as its new card arrives
  const scTop = lerp(binTop(300, 2, 1), binTop(250, 1, 1), m), back = recs.filter(r => r.rec !== 'sc');
  const anchor = [[lerp(446, 655, m), binTop(lerp(300, 250, m), 1, 1) + 56], [lerp(456, 953, m), scTop + 56], [lerp(890, 357, m), binTop(lerp(300, 250, m), 1, 1) + 56]];
  const out = S.ease('outside', 16) * (1 - S.lin('pass', 12)), pass = smooth(S.lin('pass', 34, 4)), own = S.ease('own', 12);
  const hand: {x: number; y: number; o: number}[] = [{x: CX3[0] + CV / 2, y: CY3, o: tk[0]}, {x: CX3[2] + CV / 2, y: CY3, o: tk[2]}];
  const typed = (i: number) => (l: string) => paintRust(l.slice(0, Math.floor(l.length * S.lin(cueS[i], 16, -10))));
  return (<>
    <H at="short">Two shapes</H>
    <Svg>
      <Bin rise={1} divs={divs} recs={m > 0 ? [...back, {...recs[1], depth: m > 0.5 ? 1 : 2, up: binTop(recs[1].size, m > 0.5 ? 1 : 2, 1) - scTop}] : recs} title={undefined}>
        <Rail glow={Math.max(out, own)} />
        {ORDER.map((r, i) => <Thread key={r} x1={CX3[i] + CV / 2} y1={CY3} x2={anchor[i][0]} y2={anchor[i][1]} p={1} o={1 - tk[i] * 0.7} />)}
        {ORDER.map((r, i) => <Sleeve key={r} x={CX3[i]} y={CY3 - 56 * tk[i]} size={CV} rec={r} />)}
        {pass > 0 ? <Sleeve x={lerp(1180, 858, pass)} y={CY3 - 70 * Math.sin(Math.PI * pass) + lerp(-60, 0, pass) + 26} size={CV - 26} rec="other" /> : null}
        {hand.map((h, i) => h.o > 0 ? <g key={i}><Hand x={h.x + 20} y={lerp(1230, h.y + 148 - 56, h.o)} s={0.95} pose="grip" sleeve="#7a5a86" arm={460} /></g> : null)}
        {lift > 0 ? <Hand x={lerp(300, 250, 0) + 30} y={lerp(1100, binTop(300, 1, 1) - 6, longT) + 700 * longB} s={1.0} pose="reach" sleeve="#7a5a86" arm={760} /> : null}
      </Bin>
    </Svg>
    <DocCard x={1100} y={250} s={32} w={720} at="short" d={6} title="src/main.rs" code={USE_SHORT} own={(l, i) => <>{typed(i)(l)}</>} />
    {S.on('long') ? <><RustCard x={1100} y={460} s={32} w={720} at="long" code={USE_LONG} /><Lab x={1700} y={424} s={26} c={C.green} o={S.ease('long', 12, 14)}>both work</Lab></> : null}
    {S.on('inside') ? <Lab x={1100} y={646} w={720} s={36} o={S.ease('inside', 14)} c={C.text}>inside: <span style={{color: C.dim}}>yours to arrange</span></Lab> : null}
    {S.on('outside') ? <Lab x={1100} y={706} w={720} s={36} o={S.ease('outside', 14)} c={C.text}>outside: <span style={{color: C.gold}}>what people rely on</span></Lab> : null}
    {S.on('pass') ? <Lab x={1100} y={800} w={720} s={28} o={S.ease('pass', 14, 10)}>a type from another library, passed on</Lab> : null}
    <Illus x={BIN.x + 4} y={236} o={S.ease('inside', 12)} />
  </>);
};
