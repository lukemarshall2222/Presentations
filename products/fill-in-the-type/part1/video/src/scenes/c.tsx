// "Generic structs" and "Generic enums": S0301–S0402.
import React from 'react';
import {C, FONT, H, Svg, Arrow, Ring, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, CompilerMessage, rustGeom, msgGeom} from '../rustkit';
import {Lab, Illus, Badge, Fx, Question, Tick, useGapDim, useAfterGap} from '../motifs';
import {MONO} from '../kit';
import {monoStack} from '../palette';
import {V, Bottle, Glass, Picker, Plant, Trellis, Tx, mixHex, Kind} from '../world';
import {POINT, POINT_LETS, WONT, E0308, POINT2, TWO_A, TWO_B, TWO_C, EIGHT, OPTION, RESULT, FILE_OPEN, FAMILY} from '../code';
import {skew} from '@remotion/effects/skew';

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const mn = monoStack(MONO);

// ------------------------------------------------------------------ S0301 Point<T>: one collar, two sockets
export const S0301: React.FC = () => {
  const S = useS();
  const X = 80, Y = 250, s = 36, LX = 80, LY = 590, ls = 28;
  const CX = 1400, TOP = 640, BASE = 900, HW = 330;
  const f = S.on('floats') ? S.ease('floats', 22, 4) : 0;
  const it = S.on('ints') ? S.ease('ints', 16) : 0;
  const rx = lerp(lerp(84, 104, it), 66, f), ry = rx * 0.3;
  const sx = [CX - 170, CX + 170];
  const drop = (k: string, d: number) => S.on(k, d) ? interpolate(S.f, [S.at(k, d), S.at(k, d + 14)], [0, 1], {...CL, easing: (t: number) => t * t}) : 0;
  const tag = S.on('single') ? 'T' : f > 0.5 ? 'float' : it > 0.3 ? 'integer' : 'T';
  const glow = S.on('single') ? S.ease('single', 14) : 0, glow2 = S.on('same') ? 0.5 + 0.5 * Math.cos((S.f - S.at('same')) / 9) * Math.exp(-(S.f - S.at('same')) / 40) : 0;
  const ring = mixHex(V.ironL, C.teal, Math.max(0.35, glow));
  const bot = (i: number) => {
    const inI = drop('ints', 18 + i * 10), outI = S.on('floats') ? S.ease('floats', 14) : 0, inF = drop('floats', 24 + i * 10);
    return <g key={i}>
      {inI > 0 && outI < 1 ? <g opacity={1 - outI}><Bottle x={sx[i]} y={TOP + lerp(-260, 22, inI) - outI * 160} w={176} h={300} ry={26} glass="#3a6b50" label={i ? '10' : '5'} labelS={54} labelC="#8a5a00" /></g> : null}
      {inF > 0 ? <Bottle x={sx[i]} y={TOP + lerp(-260, 14, inF)} w={112} h={330} ry={17} glass="#6d3448" cap="#c9a24a" label={i ? '4.0' : '1.0'} labelS={40} labelC="#8a5a00" /> : null}
    </g>;
  };
  return (<>
    <H at="structs">Generic structs</H>
    <RustCard x={X} y={Y} s={s} at="structs" d={4} w={640} code={POINT} hl={[{line: 0, at: 'declare', from: 12, to: 15, color: C.teal}, {line: 1, at: 'use', from: 7, to: 8, color: C.teal}, {line: 2, at: 'use', d: 6, from: 7, to: 8, color: C.teal}]} />
    <RustCard x={LX} y={LY} s={ls} at="one" code={POINT_LETS} hl={[{line: 0, at: 'ints', from: 14, to: 36, out: 'floats'}, {line: 1, at: 'floats', from: 12, to: 37, out: 'single'}]} />
    <Lab x={X + 660} y={rustGeom(X, Y, s).lineY(0) - 20} s={28} c={C.teal} o={S.on('declare') ? S.ease('declare', 12) : 0}>1 · declare it</Lab>
    <Lab x={X + 660} y={rustGeom(X, Y, s).lineY(1) + 8} s={28} c={C.teal} o={S.on('use') ? S.ease('use', 12) : 0}>2 · use it</Lab>
    <Svg>
      <g opacity={S.ease('structs', 18, 6)}>
        <ellipse cx={CX} cy={BASE + 8} rx={HW + 60} ry={16} fill="#000" opacity={0.35} />
        {/* top face, with the two sockets */}
        <path d={`M${CX - HW},${TOP + 52} L${CX - HW + 46},${TOP - 58} L${CX + HW - 46},${TOP - 58} L${CX + HW},${TOP + 52} Z`} fill={V.woodL} stroke={V.woodD} strokeWidth={5} strokeLinejoin="round" />
        <path d={`M${CX - HW + 26},${TOP + 10} H${CX + HW - 26} M${CX - HW + 40},${TOP - 26} H${CX + HW - 40}`} stroke={V.wood} strokeWidth={3} opacity={0.55} />
        {sx.map((x, i) => <g key={i}><ellipse cx={x} cy={TOP} rx={116} ry={36} fill={V.wood} /><ellipse cx={x} cy={TOP} rx={rx} ry={ry} fill="#120d09" /></g>)}
        {/* the collar: one band, two rings */}
        <path d={`M${sx[0] + rx + 8},${TOP} L${sx[1] - rx - 8},${TOP}`} stroke={mixHex(ring, '#000000', 0.35)} strokeWidth={24} /><path d={`M${sx[0] + rx + 8},${TOP - 3} L${sx[1] - rx - 8},${TOP - 3}`} stroke={ring} strokeWidth={15} />
        {sx.map((x, i) => <path key={i} d={`M${x - rx - 6},${TOP} a${rx + 6},${ry + 4} 0 0 1 ${2 * rx + 12},0`} fill="none" stroke={mixHex(ring, '#000000', 0.25)} strokeWidth={15} />)}
        {sx.map((_, i) => bot(i))}
        {sx.map((x, i) => <g key={i}><path d={`M${x - rx - 6},${TOP} a${rx + 6},${ry + 4} 0 0 0 ${2 * rx + 12},0`} fill="none" stroke={mixHex(ring, '#000000', 0.35)} strokeWidth={22} /><path d={`M${x - rx - 6},${TOP - 4} a${rx + 6},${ry + 4} 0 0 0 ${2 * rx + 12},0`} fill="none" stroke={ring} strokeWidth={13} />
          {glow > 0 ? <ellipse cx={x} cy={TOP} rx={rx + 8} ry={ry + 6} fill="none" stroke={C.teal} strokeWidth={30 + 20 * glow2} opacity={0.22 * glow} /> : null}</g>)}
        {/* front of the crate */}
        <path d={`M${CX - HW},${TOP + 52} H${CX + HW} L${CX + HW - 14},${BASE} H${CX - HW + 14} Z`} fill={V.wood} stroke={V.woodD} strokeWidth={5} strokeLinejoin="round" />
        {[1, 2].map(i => <path key={i} d={`M${CX - HW + i * 5},${TOP + 52 + i * 68} H${CX + HW - i * 5}`} stroke={V.woodD} strokeWidth={4} />)}
        <path d={`M${CX - HW + 30},${TOP + 78} q120,12 240,0 t300,6 M${CX - HW + 50},${TOP + 226} q160,-10 300,2 t220,-4`} stroke={V.woodL} strokeWidth={3} fill="none" opacity={0.5} />
        {sx.map((x, i) => <g key={i}><circle cx={x} cy={TOP + 152} r={40} fill={V.paper} stroke={V.woodD} strokeWidth={4} /><Tx x={x} y={TOP + 150} s={44} c={V.ink} mono>{i ? 'y' : 'x'}</Tx></g>)}
      </g>
    </Svg>
    <div style={{position: 'absolute', left: CX - 120, top: TOP - 34 + 66, width: 240, textAlign: 'center', opacity: S.ease('structs', 18, 6)}}><Badge t={tag} s={32} style={{background: '#14302c', boxShadow: `0 0 ${34 * glow}px ${rgba(C.teal, 0.7)}`}} /></div>
    <Lab x={LX} y={770} s={32} c={C.teal} o={glow}>one T: x and y have the same type</Lab>
    <Lab x={CX - 320} y={934} w={640} center s={26} o={S.on('single') ? S.ease('single', 14, 8) : 0}>one collar sizes both sockets</Lab>
  </>);
};

// ------------------------------------------------------------------ S0302 Five and four point zero (pause): skew
const FX0 = 470, FY0 = 372, WIN = 200;
export const S0302: React.FC = () => {
  const S = useS();
  const dim = useGapDim(1), after = useAfterGap();
  void dim;
  const LX = 420, LY = 232, ls = 42, g = rustGeom(LX, LY, ls);
  const ms = 27, MX = 190, MY = 728;
  const a = S.on('first') ? interpolate(S.f, [S.at('first'), S.at('first', 20)], [0, 1], {...CL, easing: (t: number) => 1 - (1 - t) ** 3}) : 0;
  const it = S.on('then') ? S.ease('then', 14) : 0;
  const ln = S.on('lean') ? S.ease('lean', 30) : 0;
  const bump = S.on('lean', 20) ? Math.exp(-(S.f - S.at('lean', 20)) / 10) * Math.sin((S.f - S.at('lean', 20)) / 2.4) : 0;
  const wx = [FX0 + 250, FX0 + 590], wy = FY0 + 70;
  const Tile = ({t, w = 188}: {t: string; w?: number}) => (
    <div style={{position: 'absolute', inset: 0, borderRadius: 12, background: 'linear-gradient(160deg,#f3dfae,#d9ad55)', border: '5px solid #8a6420', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mn, fontSize: t.length > 1 ? 76 : 110, fontWeight: 700, color: '#3c2a08', width: w}}>{t}</div>);
  const px = lerp(1780, wx[1] + 26, ln), py = lerp(wy - 60, wy - 14, ln) + bump * 8;
  return (<>
    <H at="what">Two different values</H>
    <RustCard x={LX} y={LY} s={ls} at="line" type="line" typeDur={30} code={WONT} hl={[{line: 0, at: 'first', from: 27, to: 28, color: C.green}, {line: 0, at: 'lean', from: 33, to: 36, color: C.red}]} />
    {/* Point, as a frame with two square windows */}
    <div style={{opacity: S.on('what') ? S.ease('what', 16, 8) : 0}}>
      <div style={{position: 'absolute', left: FX0, top: FY0, width: 980, height: 330, borderRadius: 20, background: 'linear-gradient(180deg,#8b6b47,#6f5336)', border: '6px solid #4b3723', boxSizing: 'border-box', boxShadow: '0 20px 40px rgba(0,0,0,0.5)'}} />
      <div style={{position: 'absolute', left: FX0 + 26, top: FY0 + 124, width: 180, fontFamily: mn, fontSize: 36, fontWeight: 700, color: '#f3e4c8', textAlign: 'center'}}>Point</div>
      {wx.map((x, i) => <div key={i} style={{position: 'absolute', left: x, top: wy, width: WIN, height: WIN, background: '#14110d', border: '5px solid #3b2a1a', boxSizing: 'border-box', borderRadius: 6, boxShadow: 'inset 0 10px 22px rgba(0,0,0,0.8)'}} />)}
      {['x', 'y'].map((n, i) => <div key={n} style={{position: 'absolute', left: wx[i] - 60, top: FY0 + 14, width: WIN + 120, textAlign: 'center', fontFamily: mn, fontSize: 32, fontWeight: 700, color: '#f3e4c8', whiteSpace: 'pre'}}>{n}: <span style={{color: '#0d3b34', background: '#8fe0d4', borderRadius: 8, padding: '0 12px'}}>{it > 0.5 ? 'integer' : 'T'}</span></div>)}
    </div>
    {a > 0 ? <div style={{position: 'absolute', left: wx[0] + 6, top: lerp(wy - 260, wy + 6, a), width: 188, height: 188, transform: `scale(${1 + 0.25 * (1 - a)})`, opacity: Math.min(1, a * 4)}}><Tile t="5" /></div> : null}
    {ln > 0 ? <Fx x={Math.min(px - 60, 1920 - 330)} y={py} w={320} h={250} effects={[skew({x: 17 + 3 * bump, y: -7})]}>
      <div style={{position: 'absolute', left: 66, top: 31, width: 188, height: 188}}><Tile t="4.0" /></div>
    </Fx> : null}
    {S.on('lean') ? <Tick x={FX0 + 890} y={FY0 + 130} at="lean" d={26} s={66} cross /> : null}
    {S.on('first', 18) ? <Tick x={FX0 + 462} y={FY0 + 130} at="first" d={18} s={60} /> : null}
    <CompilerMessage x={MX} y={MY} s={ms} at="msg" text={E0308} stagger={4} />
    <Question at="q" y={770} x={300} w={1060}>There's one <span style={{fontFamily: mn, color: C.teal}}>T</span>, and both fields have that type.<br />Does this compile?</Question>
    <Ring x={1560} y={840} />
    {S.on('no') && after > 0 ? <div style={{position: 'absolute', right: 130, top: 140, fontFamily: FONT, fontSize: 56, fontWeight: 800, color: C.red, opacity: S.ease('no', 10)}}>No.</div> : null}
  </>);
};

// ------------------------------------------------------------------ S0303 Two parameters: the picking crews
type Crew = {t: string; c: string};
const CREWS: Crew[] = [{t: 'T', c: C.teal}, {t: 'U', c: C.slate}, {t: 'V', c: C.blue}, {t: 'W', c: C.gold}, {t: 'K', c: C.violet}, {t: 'A', c: C.orange}, {t: 'B', c: C.green}, {t: 'C', c: '#d7a3c4'}];
export const S0303: React.FC = () => {
  const S = useS();
  const X = 80, Y = 240, s = 32, GX = 880, GW = 980;
  const many = S.on('many') ? S.lin('many', 60) : 0, split = S.on('pieces') ? S.ease('pieces', 34) : 0;
  const stage = S.on('each') ? 2 : S.on('floats') ? 1 : 0;
  const kT: Kind = stage === 1 ? 'dark' : 'pale', kU: Kind = stage === 0 ? 'pale' : 'dark';
  const full = (k: string, next?: string) => S.on(k) && !(next && S.on(next)) ? S.ease(k, 20, 6) : 0;
  const haul = Math.max(full('ints', 'floats'), full('floats', 'each'), full('each'));
  const reach = S.on('ints') ? 0.5 + 0.5 * Math.sin(S.f / 5) * (S.f < S.at('each', 40) ? 1 : 0) : 0;
  const ys = [560, 900]; // the two rows' ground lines
  const sc = lerp(1, 0.5, split);
  // on "smaller pieces" the whole field shrinks into the first of four plots
  const plots = [[GX, 236], [GX + 500, 236], [GX, 606], [GX + 500, 606]];
  const pair = (k: number) => CREWS.slice(k * 2, k * 2 + 2);
  const field = (kinds: [Kind, Kind], crews: Crew[], h: number, seed: string, names: string[]) => (
    <g>
      {[0, 1].map(r => <g key={r}>
        <Trellis x0={0} x1={GW} ground={ys[r] - 236} h={176} posts={[60, 350, 640, 930]} soil={34} />
        {[205, 495, 785].map((px, i) => <Plant key={i} x={px} ground={ys[r] - 236} h={176} span={270} seed={seed + r + i} s={0.5} grape={1} kind={kinds[r]} raw={S.on('ints') || seed !== 'm' ? 0 : 1} />)}
        <g transform={`translate(14,${ys[r] - 494}) scale(${seed === 'm' ? lerp(1, 1.75, split) : 1.75}) translate(-14,${494 - ys[r]})`}><rect x={14} y={ys[r] - 236 - 258} width={132} height={50} rx={10} fill={C.bg} stroke={crews[r].c} strokeWidth={3} /><Tx x={80} y={ys[r] - 236 - 233} s={30} c={crews[r].c} mono>{names[r]}</Tx></g>
        {[0, 1].map(i => <Picker key={i} x={[340, 700][i]} y={ys[r] - 236 + 26} s={0.98} shirt={crews[r].c} reach={reach} kind={kinds[r]} full={h} tag={crews[r].t} flip={i === 1} />)}
      </g>)}
    </g>
  );
  const lets: [string, string][] = [[TWO_A, 'ints'], [TWO_B, 'floats'], [TWO_C, 'each']];
  return (<>
    <H at="free">Two parameters</H>
    <RustCard x={X} y={Y} s={s} at="two" w={560} code={POINT2} hl={[{line: 0, at: 'two', d: 6, from: 13, to: 14, color: C.teal}, {line: 0, at: 'two', d: 6, from: 16, to: 17, color: C.slate}, {line: 1, at: 'two', d: 12, from: 7, to: 8, color: C.teal}, {line: 2, at: 'two', d: 12, from: 7, to: 8, color: C.slate}]} />
    {lets.map(([t, k], i) => <React.Fragment key={k}><RustCard x={X} y={510 + i * 100} s={22} w={744} at={k} code={t} border={C.green} /><Tick x={X + 694} y={534 + i * 100} at={k} d={12} s={36} /></React.Fragment>)}
    <Lab x={X} y={826} w={740} s={30} c={C.text} o={S.on('nothing') ? S.ease('nothing', 14) * (1 - (S.on('many') ? S.ease('many', 10) : 0)) : 0}><span style={{fontFamily: mn, color: C.teal}}>T</span> and <span style={{fontFamily: mn, color: C.slate}}>U</span> may be different. They don't have to be.</Lab>
    {S.on('many') ? <div style={{opacity: S.ease('many', 14) * (1 - 0.6 * split)}}>
      <RustCard x={X} y={820} s={28} at="many" code={EIGHT} border={C.gold} w={736} />
      <Illus x={X} y={928} />
    </div> : null}
    <Lab x={X + 200} y={926} s={28} c={C.gold} o={S.on('hard') ? S.ease('hard', 12) * (1 - split) : 0}>hard to read</Lab>
    <Lab x={X + 200} y={926} s={28} c={C.green} o={split}>smaller pieces</Lab>
    <Svg>
      <g opacity={S.ease('free', 18, 4)}>
        <g transform={`translate(${GX},236) scale(${lerp(1, 0.49, split)},${lerp(1, 0.49, split)})`}>
          {field([kT, kU], pair(0), haul, 'm', ['x: T', 'y: U'])}
          {/* the crowd */}
          {many > 0 && split < 1 ? CREWS.slice(2).flatMap((c, k) => [0, 1, 2].map(j => {
            const q = interpolate(many, [k * 0.13, k * 0.13 + 0.3], [0, 1], {...CL, easing: (t: number) => 1 - (1 - t) ** 3});
            if (q <= 0) return null;
            const tx = 40 + ((k * 3 + j) * 173) % 900, r = (k + j) % 2, jig = S.f < S.at('pieces') ? 4 * Math.sin(S.f / 3.5 + k * 2 + j) : 0;
            return <Picker key={`${k}${j}`} x={lerp(j % 2 ? 930 : 60, tx, q) + jig} y={ys[r] - 236 + 40 + ((k * 7 + j * 5) % 4) * 14} s={0.98} shirt={c.c} tag={c.t} flip={(k + j) % 2 === 0} o={Math.min(1, q * 2) * (1 - split)} reach={0.2} />;
          })) : null}
        </g>
        {split > 0 ? [1, 2, 3].map(k => <g key={k} opacity={split} transform={`translate(${plots[k][0] + (1 - split) * -120},${plots[k][1] + (1 - split) * -60}) scale(0.49)`}>{field(k % 2 ? ['dark', 'pale'] : ['pale', 'dark'], pair(k), 1, 'p' + k, [pair(k)[0].t, pair(k)[1].t])}</g>) : null}
        {split > 0 ? plots.map(([x, y], k) => <rect key={k} x={x - 12} y={y - 8} width={492 + 12} height={350} rx={16} fill="none" stroke={k ? rgba(C.slate, 0.5) : C.green} strokeWidth={k ? 3 : 4} strokeDasharray={k ? '12 9' : undefined} opacity={split} />) : null}
      </g>
    </Svg>
  </>);
  void sc;
};

// ------------------------------------------------------------------ S0401 You've been using one: the demijohn
export const S0401: React.FC = () => {
  const S = useS();
  const X = 80, Y = 262, s = 44, g = rustGeom(X, Y, s);
  const CX = 1370, BASE = 948, R0 = 252, CY = BASE - R0 - 22;
  const some = S.on('some') ? S.ease('some', 44) : 0, none = S.on('none') ? S.ease('none', 26) : 0;
  const steps: [string, number, string, string][] = [['i32', 0, '#d7a63c', '42'], ['char', 26, V.dark, "'y'"], ['String', 52, V.wine, '"hello"']];
  let k = -1; steps.forEach(([, d], i) => { if (S.on('what', d)) k = i; });
  const split = S.on('once') ? S.ease('once', 26) : 0;
  // full, then the same jar empty; refilled for the three types; at the end half is shown full, half empty
  const what = S.on('what') ? S.ease('what', 14) : 0;
  const level = Math.max(some * (1 - none), what) * 0.8;
  const col = k < 0 ? V.wine : mixHex(k === 0 ? V.wine : steps[k - 1][2], steps[k][2], S.ease('what', 14, steps[k][1]));
  const jar = `M${CX - 58},${CY - R0 - 92} L${CX - 58},${CY - R0 - 6} C${CX - 70},${CY - R0 + 26} ${CX - R0},${CY - R0 + 60} ${CX - R0},${CY + 16} C${CX - R0},${CY + R0 * 0.82} ${CX - 170},${BASE} ${CX - 120},${BASE} L${CX + 120},${BASE} C${CX + 170},${BASE} ${CX + R0},${CY + R0 * 0.82} ${CX + R0},${CY + 16} C${CX + R0},${CY - R0 + 60} ${CX + 70},${CY - R0 + 26} ${CX + 58},${CY - R0 - 6} L${CX + 58},${CY - R0 - 92} Z`;
  const ly = BASE - level * (2 * R0);
  const ty = k < 0 ? 'T' : steps[k][0];
  return (<>
    <H at="used">You've used one already</H>
    <RustCard x={X} y={Y} s={s} at="used" d={4} w={620} code={OPTION} hl={[{line: 1, at: 'some', from: 4, to: 12, color: C.gold, out: 'none'}, {line: 2, at: 'none', from: 4, to: 9, color: C.blue, out: 'idea'}, {line: 0, at: 'once', from: 12, to: 13, color: C.teal}, {line: 1, at: 'once', from: 9, to: 10, color: C.teal}]} />
    <Lab x={X + 10} y={610} w={720} s={36} c={C.text} o={S.on('idea') ? S.ease('idea', 14) : 0}>“There may be a value here”</Lab>
    <Lab x={X + 10} y={664} w={720} s={30} o={what}>is the same idea, whatever the value is</Lab>
    {steps.map(([t, d, c, v], i) => S.on('what', d) ? <div key={t} style={{position: 'absolute', left: X + 10 + i * 220, top: 738, opacity: S.ease('what', 12, d) * (k === i || split > 0 ? 1 : 0.55)}}><Badge t={t} s={34} color={mixHex(c, '#ffffff', 0.35)} /></div> : null)}
    <Lab x={X + 10} y={840} s={36} c={C.teal} o={split}>written once, for every type</Lab>
    <Svg>
      <ellipse cx={CX} cy={BASE + 8} rx={220} ry={18} fill="#000" opacity={0.4} />
      <g opacity={S.ease('used', 18, 6)}>
        <clipPath id="jar"><path d={jar} /></clipPath>
        <path d={jar} fill={rgba('#b9d8cf', 0.12)} />
        <g clipPath="url(#jar)">
          <rect x={CX - R0} y={ly} width={2 * R0 * (1 - split * 0.5)} height={BASE - ly + 4} fill={col} opacity={0.92} />
          {level > 0.02 ? <ellipse cx={CX - split * R0 * 0.5} cy={ly} rx={R0 * (1 - 0.5 * split)} ry={17} fill={mixHex(col, '#ffffff', 0.3)} /> : null}
          {S.on('some') && some < 1 && level > 0 ? <rect x={CX - 8} y={CY - R0 - 92} width={16} height={Math.max(0, ly - CY + R0 + 92)} fill={col} /> : null}
          {split > 0 ? <rect x={CX} y={CY - R0 - 92} width={R0 + 10} height={2 * R0 + 130} fill="#12171a" opacity={0.75 * split} /> : null}
        </g>
        {split > 0 ? <line x1={CX} y1={CY - R0 - 60} x2={CX} y2={BASE} stroke="#dcebe5" strokeWidth={4} strokeDasharray="12 9" opacity={split} /> : null}
        <path d={jar} fill="none" stroke="#a9cdbf" strokeWidth={7} strokeLinejoin="round" />
        <path d={`M${CX - R0 + 42},${CY + 60} C${CX - R0 + 30},${CY - 70} ${CX - R0 + 80},${CY - 150} ${CX - 120},${CY - R0 + 70}`} stroke="#fff" strokeWidth={16} opacity={0.28} fill="none" strokeLinecap="round" />
        <path d={`M${CX + R0 - 46},${CY + 90} C${CX + R0 - 36},${CY} ${CX + R0 - 52},${CY - 70} ${CX + R0 - 86},${CY - 110}`} stroke="#fff" strokeWidth={8} opacity={0.18} fill="none" strokeLinecap="round" />
        <rect x={CX - 72} y={CY - R0 - 106} width={144} height={22} rx={8} fill="#8fb5a7" stroke="#5d8071" strokeWidth={4} />
        <path d={`M${CX - 46},${CY - R0 - 106} L${CX - 36},${CY - R0 - 150} L${CX + 36},${CY - R0 - 150} L${CX + 46},${CY - R0 - 106} Z`} fill="#c79a63" stroke="#8a6438" strokeWidth={4} transform={`translate(0,${S.on('some') ? -70 * Math.sin(Math.PI * Math.min(1, some * 1.02)) : 0})`} />
        {/* wicker foot */}
        <path d={`M${CX - 196},${BASE - 58} Q${CX},${BASE - 22} ${CX + 196},${BASE - 58} L${CX + 152},${BASE + 8} H${CX - 152} Z`} fill={V.woodL} stroke={V.woodD} strokeWidth={4} />
        {Array.from({length: 13}, (_, i) => <path key={i} d={`M${CX - 180 + i * 30},${BASE - 52 + 26 * Math.sin((Math.PI * (i + 0.2)) / 12.4)} L${CX - 138 + i * 23},${BASE + 6}`} stroke={V.woodD} strokeWidth={3.5} opacity={0.6} />)}
        <path d={`M${CX - 178},${BASE - 34} Q${CX},${BASE + 2} ${CX + 178},${BASE - 34}`} stroke={V.woodD} strokeWidth={3.5} fill="none" opacity={0.6} />
        {/* neck label */}
        <path d={`M${CX + 56},${CY - R0 - 50} L${CX + 128},${CY - R0 - 24}`} stroke="#c9b48a" strokeWidth={4} />
      </g>
      {S.on('some') ? <Arrow x1={g.colX(13)} y1={g.lineY(1)} x2={split > 0 ? CX - R0 - 14 : CX - R0 - 14} y2={CY + 40} at="some" d={6} color={C.gold} w={5} bend={-20} out={split > 0 ? undefined : 'none'} /> : null}
      {S.on('none') && !S.on('what') ? <Arrow x1={g.colX(10)} y1={g.lineY(2)} x2={CX - R0 - 14} y2={CY + 90} at="none" d={6} color={C.blue} w={5} bend={-10} /> : null}
    </Svg>
    <div style={{position: 'absolute', left: CX + 124, top: CY - R0 - 56, opacity: S.ease('used', 14, 12)}}><Badge t={ty} s={40} style={{background: '#14302c'}} /></div>
    <Lab x={CX - R0 - 4} y={CY + 10} w={R0 - 10} center s={36} c="#fff" mono o={split} style={{textShadow: '0 2px 8px #000'}}>Some(T)</Lab>
    <Lab x={CX + 10} y={CY + 10} w={R0 - 10} center s={36} c={C.text} mono o={split}>None</Lab>
  </>);
};

// ------------------------------------------------------------------ S0402 Two types in one enum: the vat
export const S0402: React.FC = () => {
  const S = useS();
  const X = 80, Y = 250, s = 42, FL = 962, CX = 1370, top = 300, bot = 730;
  const ok = S.on('ok') ? S.ease('ok', 40, 8) : 0, er = S.on('err') ? S.ease('err', 40, 8) : 0;
  const tf = S.on('file') ? S.ease('file', 14) : 0, ti = S.on('io') ? S.ease('io', 14) : 0;
  const cure = S.on('cure') ? 1 : 0, dup = S.on('dup') ? S.ease('dup', 14) : 0, same = S.on('same') ? S.ease('same', 26) : 0;
  const taps = [CX - 210, CX + 210];
  const run = (k: string) => S.on(k) && S.f < S.at(k, 50) ? interpolate(S.f, [S.at(k, 4), S.at(k, 12), S.at(k, 42), S.at(k, 50)], [0, 1, 1, 0], CL) : 0;
  const tw = (y: number) => 330 + ((y - top) / (bot - top)) * -34; // half-width at y: wider at the top
  return (<>
    <H at="two">Two types in one enum</H>
    <RustCard x={X} y={Y} s={s} at="two" d={4} w={620} code={RESULT} hl={[{line: 1, at: 'ok', from: 4, to: 9, color: C.green}, {line: 2, at: 'err', from: 4, to: 10, color: C.red}]} />
    <RustCard x={60} y={590} s={20.5} at="open" code={FILE_OPEN} w={925} hl={[{line: 0, at: 'file', from: 26, to: 30, color: C.green}, {line: 0, at: 'io', from: 32, to: 41, color: C.red}]} />
    {/* three names that differ only in a type, folding into one */}
    {cure ? FAMILY.map((t, i) => { const a = S.ease('cure', 14, i * 7); const x = lerp(X + i * 270, X + 270, same), o = a * (1 - interpolate(same, [0.6, 1], [0, 1], CL)); return o <= 0 ? null : <div key={t} style={{position: 'absolute', left: x, top: 760, width: 250, textAlign: 'center', opacity: o}}><Badge t={t} s={32} color={C.slate} /></div>; }) : null}
    <Lab x={X} y={838} w={790} center s={30} c={C.gold} o={dup * (1 - same)}>the same thing, three times</Lab>
    {same > 0.6 ? <div style={{position: 'absolute', left: X + 270, top: 752, width: 250, textAlign: 'center', transform: `scale(${0.8 + 0.2 * interpolate(same, [0.6, 1], [0, 1], CL)})`, opacity: interpolate(same, [0.6, 0.9], [0, 1], CL)}}><Badge t="Crate<T>" s={40} /></div> : null}
    <Lab x={X} y={838} w={790} center s={30} c={C.teal} o={same}>written once, with a type parameter</Lab>
    <Illus x={X + 306} y={896} o={cure ? S.ease('cure', 14) : 0} />
    <Svg>
      <g opacity={S.ease('two', 18, 6)}>
        <path d={`M1060,${FL + 4} H1760`} stroke={V.ironD} strokeWidth={8} strokeLinecap="round" />
        {[-250, 250].map(d => <path key={d} d={`M${CX + d - 26},${bot - 10} h52 l-6,${FL - bot + 10} h-40 Z`} fill={V.woodD} stroke="#33261a" strokeWidth={3} />)}
        {/* staves */}
        <path d={`M${CX - tw(top)},${top} L${CX - tw(bot)},${bot} Q${CX},${bot + 44} ${CX + tw(bot)},${bot} L${CX + tw(top)},${top} Z`} fill={V.wood} stroke={V.woodD} strokeWidth={5} />
        {Array.from({length: 15}, (_, i) => { const u = Math.sin(((i + 1) / 16 - 0.5) * Math.PI); return <path key={i} d={`M${CX + u * tw(top)},${top + 8} L${CX + u * tw(bot)},${bot + 22 * Math.cos(u * 1.5)}`} stroke={V.woodD} strokeWidth={3.5} opacity={0.75} />; })}
        <path d={`M${CX - tw(top)},${top} L${CX - tw(bot)},${bot} Q${CX - 190},${bot + 30} ${CX - 150},${bot + 32} L${CX - 170},${top} Z`} fill="#fff" opacity={0.08} /><path d={`M${CX + 190},${top} L${CX + 170},${bot + 30} Q${CX + 240},${bot + 24} ${CX + tw(bot)},${bot} L${CX + tw(top)},${top} Z`} fill="#000" opacity={0.2} />
        {[360, 520, 690].map(y => <g key={y}><path d={`M${CX - tw(y) - 3},${y} Q${CX},${y + 46} ${CX + tw(y) + 3},${y}`} fill="none" stroke={V.iron} strokeWidth={18} /><path d={`M${CX - tw(y) - 3},${y - 5} Q${CX},${y + 41} ${CX + tw(y) + 3},${y - 5}`} fill="none" stroke={V.ironL} strokeWidth={3} opacity={0.7} /></g>)}
        {/* one lid */}
        <ellipse cx={CX} cy={top} rx={tw(top) + 14} ry={44} fill={V.woodL} stroke={V.woodD} strokeWidth={6} /><ellipse cx={CX} cy={top - 8} rx={tw(top) - 20} ry={32} fill="none" stroke={V.wood} strokeWidth={4} /><path d={`M${CX - 60},${top - 8} q60,-66 120,0`} fill="none" stroke={V.iron} strokeWidth={14} strokeLinecap="round" />
        {/* the type plate */}
        <rect x={CX - 176} y={430} width={352} height={72} rx={12} fill={V.paper} stroke={V.ink} strokeWidth={4} /><Tx x={CX} y={465} s={40} c="#1f5f55" mono>{'Result<T, E>'}</Tx>
        {/* taps */}
        {taps.map((x, i) => { const open = Math.max(run(i ? 'err' : 'ok')); return <g key={x}>
          <circle cx={x} cy={636} r={24} fill="#8a7030" stroke="#5a4718" strokeWidth={4} /><path d={`M${x - 14},628 h28 v44 q0,14 -6,20 h-16 q-6,-6 -6,-20 Z`} fill="#c9a24a" stroke="#6f5720" strokeWidth={4} /><g transform={`translate(${x},622) rotate(${i ? 90 * open : -90 * open})`}><rect x={-7} y={-36} width={14} height={38} rx={6} fill="#c9a24a" stroke="#6f5720" strokeWidth={3} /><rect x={-26} y={-46} width={52} height={15} rx={7} fill={i ? C.red : C.green} /></g>
          {open > 0 ? <rect x={x - 6} y={690} width={12} height={(FL - 100 - 690) * Math.min(1, open * 1.2)} fill={i ? '#8f8a2e' : '#c8435f'} rx={5} /> : null}
        </g>; })}
        <Glass id="ok402" x={taps[0]} y={FL} s={1.08} level={0.7 * ok} c="#b5304e" /><Glass id="er402" x={taps[1]} y={FL} s={1.08} level={0.7 * er} c="#8f8a2e" />
        {er > 0 ? [0, 1, 2, 3, 4].map(i => <circle key={i} cx={taps[1] - 26 + i * 13} cy={FL - 84 - ((i * 17) % 40) * er} r={4} fill="#d8d37a" opacity={er} />) : null}
      </g>
    </Svg>
    <div style={{position: 'absolute', left: CX - 110, top: 786, width: 220, textAlign: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 700}}>
      <div style={{color: C.green, opacity: ok}}>← it worked</div><div style={{color: C.red, opacity: er, marginTop: 6}}>it didn't →</div></div>
    {[['Ok(T)', C.green, ok, 'T = File', tf, taps[0] - 330], ['Err(E)', C.red, er, 'E = io::Error', ti, taps[1] + 66]].map(([t, c, o, t2, o2, x]: any, i) => <div key={i} style={{position: 'absolute', left: x, top: 806, width: 250, textAlign: i ? 'left' : 'right', opacity: o}}>
      <Badge t={t} s={34} color={c} /><div style={{marginTop: 12, opacity: o2}}><Badge t={t2} s={23} color={C.teal} /></div></div>)}
  </>);
};
void msgGeom;
