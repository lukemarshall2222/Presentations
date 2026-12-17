// "Config".
import React from 'react';
import {C, FONT, H, In, Svg, Arrow, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom} from '../rustkit';
import {Lab, Illus, Val, Fx} from '../motifs';
import {W, lerp, Fig, Hair, Plain, walk} from '../troupe';
import {Defs, Floor, Bearer} from '../world';
import {Tightrope, PantoHorse, Tub, TubBack, Kernel, Caravan, Wagon, Brush} from '../animals';
import {mono, M, Shell, CodeLine} from '../bits';
import {TWO_VARS, QUERY_LINE, PATH_LINE, PARSE_FN, PARSE_CALL, CMD_THE_Q, THE_OUT4, STRUCT, CONFIG_MAIN, E0508, CLONES, IMPL_NEW, cmd} from '../code';
import {mirror} from '@remotion/effects/mirror';

// ------------------------------------------------------------------ S0401 Take the parsing out
export const S0401: React.FC = () => {
  const S = useS();
  const s = 24, LX = 60, LY = 225, g = rustGeom(LX, LY, s, 'x'), RX = 1068, r = rustGeom(RX, LY, s, 'x');
  const gy = 985, ry = 815, x0 = 250, x1 = 1640;
  const tv = TWO_VARS.split('\n'), pf = PARSE_FN.split('\n'), lw = 29 * s * 0.6;
  const fnIn = S.on('move') ? S.ease('move', 16, 30) : 0;
  // each line: lifted out of main, carried over the rope like a balancing pole, set down in the function
  const trip = [0, 1].map(i => {
    const d = 18 + i * 44, up = S.on('move', d) ? S.ease('move', 20, d) : 0, w = S.on('move', d) ? S.lin('move', 112, d + 18) : 0, dn = S.on('move', d + 130) ? S.ease('move', 20, d + 130) : 0;
    return {up, w, dn, x: lerp(x0 + 30, x1 - 30, w), on: S.on('move', d)};
  });
  const callP = S.on('call') ? S.ease('call', 18) : 0;
  const net = S.on('net') ? S.ease('net', 24) : 0;
  const walking = trip.filter(t => t.w > 0 && t.w < 1 && t.dn === 0);
  return (<>
    <H at="small" color={C.blue}>Take the parsing out</H>
    {S.on('small') ? <Shell x={LX} y={LY} w={49 * s * 0.6 + 72} h={46 + 44 + 5 * 36} title="src/main.rs · in main" o={S.ease('small', 14)} /> : null}
    {S.on('small') ? tv.map((l, i) => i > 2 ? <CodeLine key={i} x={g.colX(0)} y={g.lineTop(i)} s={s} t={l} o={S.ease('small', 14)} /> : null) : null}
    {callP > 0 ? <CodeLine x={g.colX(0)} y={g.lineTop(1)} s={s} t={PARSE_CALL.slice(0, Math.ceil(PARSE_CALL.length * S.lin('call', 34)))} /> : null}
    <Shell x={RX} y={LY} w={50 * s * 0.6 + 72} h={46 + 44 + 6 * 36} title="src/main.rs" o={fnIn} border={C.green} />
    {pf.map((l, i) => i === 1 || i === 2 || (i === 4) ? (i === 4 && S.on('fn', 10) ? <CodeLine key={i} x={r.colX(0)} y={r.lineTop(i)} s={s} t={l} o={S.ease('fn', 12, 10)} /> : null) : <CodeLine key={i} x={r.colX(0)} y={r.lineTop(i)} s={s} t={l} o={fnIn} />)}
    {S.on('fn') ? <div style={{position: 'absolute', left: r.colX(3) - 5, top: r.lineTop(0) + 1, width: 12 * r.cw + 10, height: r.lh - 2, borderRadius: 7, border: `3px solid ${C.green}`, boxSizing: 'border-box', opacity: S.ease('fn', 12) * (1 - 0.6 * callP)}} /> : null}
    <Svg><Defs />
      <g opacity={S.ease('small', 18)}><Floor y={gy} /><Tightrope x0={x0} x1={x1} y={ry} gy={gy} net={net} label={net > 0.5 ? 'run it after every step' : undefined} dips={walking.map(t => ({x: t.x, d: 20}))} /></g>
      {trip.map((t, i) => {
        if (!t.on || t.dn >= 0.6) return null;
        const a = t.up * (1 - Math.min(1, t.dn * 2)), ph = t.w * 26, moving = t.w > 0 && t.w < 1;
        const dip = 20 * Math.sin(Math.max(0, Math.min(1, t.w)) * Math.PI) * 0.8;
        return <Fig key={i} x={t.x} y={ry + 2 + dip} s={0.86} o={a} suit={i ? W.violet : W.teal} legs={W.cream} hat={<Hair bun />} rot={Math.sin(S.f / 8 + i) * 3 * (moving ? 1 : 0)}
          feet={moving ? walk(ph, 17, 10) : {L: [-8, 0], R: [10, 0]}} knee={{L: -1, R: -1}} hands={{L: [-70, -150], R: [70, -150]}} elbow={{L: 1, R: -1}} />;
      })}
    </Svg>
    {trip.map((t, i) => {
      const src = [g.colX(0) + 4 * g.cw, g.lineTop(i)], dst = [r.colX(0) + 4 * r.cw, r.lineTop(i + 1)], txt = (i ? PATH_LINE : QUERY_LINE).trim(), w = txt.length * s * 0.6;
      const px = t.x - w / 2, py = ry + 18 * Math.sin(Math.max(0, Math.min(1, t.w)) * Math.PI) - 158 + (t.w > 0 ? 0 : 0);
      const x = t.dn > 0 ? lerp(px, dst[0], t.dn) : lerp(src[0], px, t.up), y = t.dn > 0 ? lerp(py, dst[1], t.dn) : lerp(src[1], py, t.up);
      const air = t.up * (1 - t.dn);
      return S.on('small') ? <CodeLine key={i} x={x} y={y} s={s} t={txt} o={S.ease('small', 14)} chip={air > 0.06 ? rgba(i ? C.violet : C.teal, air) : undefined} style={{zIndex: 2, transform: air > 0.5 ? `rotate(${Math.sin(S.f / 8 + i) * 2.4}deg)` : undefined}} /> : null;
    })}
    {void lw}
    <TerminalCard x={672} y={552} s={20} w={576} at="again" title="Terminal" cmd={cmd(CMD_THE_Q)} lines={THE_OUT4.split('\n').map((t, i) => ({t, at: 'again' as const, d: 60 + i * 5, c: C.green}))} />
    {S.on('again') ? <><Illus x={1076} y={561} t="shortened" o={S.ease('again', 12)} />
      <Lab x={400} y={600} w={250} s={30} c={C.green} o={S.ease('again', 12, 76)} style={{textAlign: 'right'}}>same output<br />as before</Lab></> : null}
    {S.on('fuss') && !S.on('again') ? <Lab x={660} y={620} w={600} center s={32} c={C.dim} o={S.ease('fuss', 12)}>a lot of fuss, for two lines?</Lab> : null}
    <Illus x={1690} y={136} o={S.on('move') ? S.ease('move', 12) : 0} />
  </>);
};

// ------------------------------------------------------------------ S0402 Two values that belong together
export const S0402: React.FC = () => {
  const S = useS();
  const gy = 950, MX = 1350;
  // run on together, split; twice; then back for the costume
  const in1 = S.ease('tuple', 34), sp1 = S.on('apart') ? S.ease('apart', 26, 4) : 0, in2 = S.on('hint') ? S.ease('hint', 26, 2) : 0, sp2 = S.on('hint') ? S.ease('hint', 26, 58) : 0, join = S.on('one') ? S.ease('one', 28) : 0;
  const apart = sp1 * (1 - in2) + sp2 * (1 - join);
  const gap = (a: number) => 100 + a * 262;
  const qx = lerp(2050, MX, in1) + gap(apart), fx = lerp(2050 - 1600, MX, in1) - gap(apart);
  const d = (k: 'tuple' | 'apart' | 'hint' | 'one', a: number, b: number) => S.f > S.at(k, a) && S.f < S.at(k, b);
  const busy = d('tuple', 0, 28) || d('apart', 4, 24) || d('hint', 2, 22) || d('hint', 58, 78) || d('one', 0, 22);
  const ph = busy ? S.f / 3.2 : undefined;
  const drop = S.on('one') ? S.sp('one', 26, {damping: 13, stiffness: 110}) : 0, worn = S.on('one', 37);
  const trot = S.on('main') ? S.lin('main', 100) : 0, hx = MX + (trot > 0 ? Math.sin(trot * Math.PI * 2) * -110 : 0), trotting = trot > 0 && trot < 1;
  const str = S.on('struct') ? 1 : 0;
  return (<>
    <H at="tuple" color={C.teal}>Two values that belong together</H>
    <RustCard x={60} y={225} s={25} at="tuple" out="struct" code={PARSE_FN.split('\n')[0]} hl={[{line: 0, at: 'tuple', from: 36, to: 48, color: C.teal}, {line: 0, at: 'name', from: 3, to: 15, color: C.red}]} />
    <RustCard x={60} y={352} s={25} at="apart" out="struct" code={PARSE_CALL.trim()} hl={[{line: 0, at: 'apart', from: 4, to: 22, color: C.gold}]} />
    <Lab x={64} y={474} s={30} c={C.dim} o={S.on('hint') ? S.ease('hint', 12) * (1 - S.lin('struct', 8)) : 0}>joined, then split: something is missing</Lab>
    <Lab x={64} y={522} s={30} c={C.red} o={S.on('name') ? S.ease('name', 12) * (1 - S.lin('struct', 8)) : 0}>and the name doesn't say what it makes</Lab>
    {str ? <RustCard x={60} y={225} s={32} at="struct" d={4} title="src/main.rs" code={STRUCT} border={C.green} /> : null}
    <RustCard x={60} y={560} s={24} at="main" title="src/main.rs · in main" code={CONFIG_MAIN} w={760} hl={[{line: 2, at: 'main', d: 20, from: 33, to: 45, color: C.gold}, {line: 3, at: 'main', d: 40, from: 27, to: 43, color: C.gold}]} />
    {S.on('knows') ? <Lab x={64} y={850} w={760} s={30} c={C.green} o={S.ease('knows', 12)}>each name says what it's for</Lab> : null}
    <Svg><Defs />
      <g opacity={S.ease('tuple', 14)}><Floor y={gy} x0={880} spot={[MX, 430]} /></g>
      {!worn ? <>
        <Bearer x={fx} y={gy} t="file_path" s={1.22} ts={32} ph={ph} suit={W.violet} legs={W.violetD} flip={d('apart', 4, 24) || d('hint', 58, 78)} o={S.ease('tuple', 8)} high={lerp(-262, -250, join)} />
        <Bearer x={qx} y={gy} t="query" s={1.22} ts={32} ph={ph} suit={W.teal} legs={W.tealD} flip={d('tuple', 0, 28) || d('hint', 2, 22) || d('one', 0, 22)} o={S.ease('tuple', 8)} />
      </> : null}
      {S.on('one', 26) ? <g transform={`translate(0,${(1 - drop) * -640})`} opacity={Math.min(1, S.lin('one', 8, 26))}><PantoHorse x={hx} y={gy} s={1.28} ph={trotting ? trot * 34 : undefined} legs={worn} /></g> : null}
    </Svg>
    <Lab x={1150} y={978} w={400} center s={26} c={C.blue} mono o={S.on('main') ? S.ease('main', 12) : 0}>main</Lab>
    <Illus x={1690} y={136} o={S.ease('tuple', 12)} />
  </>);
};

// ------------------------------------------------------------------ S0403 Who owns the strings
const Str: React.FC<{t: string; cx: number; y: number; s?: number; color?: string; tx?: string; o?: number}> = ({t, cx, y, s = 44, color = C.gold, tx, o = 1}) => {
  const w = Math.round(t.length * s * 0.6 + 44), h = Math.round(s * 1.7);
  return <div style={{position: 'absolute', left: cx - w / 2, top: y, width: w, height: h, boxSizing: 'border-box', borderRadius: 12, background: '#2a2620', border: `3px solid ${color}`, fontFamily: mono, fontSize: s, fontWeight: 700, color, lineHeight: `${h - 6}px`, textAlign: 'center', whiteSpace: 'pre', transform: tx, opacity: o, boxShadow: '0 12px 26px rgba(0,0,0,0.4)'}}>{t}</div>;
};
export const S0403: React.FC = () => {
  const S = useS();
  const AX = 960, BY = 232, BH = 330, y1 = 320, y2 = 428, cx = 690; // string centres; the mirrored side is 2*AX - cx
  const pull = S.on('take') ? interpolate(S.f, [S.at('take', 4), S.at('take', 26), S.at('take', 44), S.at('take', 58)], [0, 1, 1, 0], CL) : 0;
  const tug = pull > 0.9 ? Math.sin(S.f / 1.6) * 3 : 0;
  const shown = S.on('copy') ? S.ease('copy', 30, 10) : 0, settle = S.on('clone') ? S.lin('clone', 22, 2) : 0;
  const flip = interpolate(settle, [0, 0.5, 1], [-1, 0.02, 1], CL), settled = settle > 0;
  const FX = 480, FW = 960, FY = 300, FH = 220;
  const kx = 250, tubY = 950;
  const drop = (i: number) => S.on('bytes', i * 26) ? S.ease('bytes', 22, i * 26) : 0;
  const hand = lerp(1100, 800, pull);
  const box = (x: number, w: number, t: React.ReactNode, sub: string, k: string, col: string) => <In at={k} x={x} y={BY} w={w} h={BH} from="pop"><div style={{position: 'absolute', inset: 0, borderRadius: 22, border: `3px solid ${rgba(col, 0.7)}`, background: rgba(col, 0.06)}} />
    <div style={{position: 'absolute', left: 26, top: 16, fontFamily: mono, fontSize: 32, fontWeight: 700, color: col}}>{t}<span style={{fontFamily: FONT, fontWeight: 600, fontSize: 24, color: C.dim, marginLeft: 18}}>{sub}</span></div></In>;
  return (<>
    <H at="own" color={C.gold}>Who owns the strings</H>
    {box(1010, 850, 'Config', S.on('copy') ? 'its own copies' : 'wants to own them', 'own', C.green)}
    {box(60, 850, 'args', 'already the owner', 'args', C.gold)}
    {/* the empty places in Config, until the copies come */}
    {S.on('own') ? [[y1, 160, 'query'], [y2, 310, 'file_path']].map(([y, w, t]) => <React.Fragment key={t as string}>
      <div style={{position: 'absolute', left: 2 * AX - cx - (w as number) / 2, top: y as number, width: w as number, height: 75, boxSizing: 'border-box', borderRadius: 12, border: `3px dashed ${rgba(C.green, 0.5)}`, opacity: S.ease('own', 14, 14) * (1 - Math.min(1, shown * 2))}} />
      <Lab x={1560} y={(y as number) + 18} s={28} c={C.dim} mono o={S.ease('own', 14, 14)}>{t}</Lab></React.Fragment>) : null}
    {S.on('args') ? <>
      <Lab x={110} y={y1 + 18} s={28} c={C.dim} mono o={S.ease('args', 14)}>args[1]</Lab><Lab x={110} y={y2 + 18} s={28} c={C.dim} mono o={S.ease('args', 14)}>args[2]</Lab>
      {!(shown > 0 && !settled) ? <><Str t={'"the"'} cx={cx + tug} y={y1} o={S.ease('args', 14)} /><Str t={'"poem.txt"'} cx={cx} y={y2} o={S.ease('args', 14)} /></> : null}
    </> : null}
    {/* Config reaching for the string, which stays put */}
    {pull > 0 ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><path d={`M1014,${y1 + 120} Q${hand + 120},${y1 + 90} ${hand + 40},${y1 + 40}`} fill="none" stroke={W.tealD} strokeWidth={40} strokeLinecap="round" /><path d={`M1014,${y1 + 116} Q${hand + 120},${y1 + 86} ${hand + 40},${y1 + 36}`} fill="none" stroke={W.teal} strokeWidth={24} strokeLinecap="round" />
      <circle cx={hand + 18} cy={y1 + 38} r={24} fill={W.skin} />{[-14, -2, 10].map(k => <path key={k} d={`M${hand + 12},${y1 + 38 + k} L${hand - 22},${y1 + 36 + k * 1.2}`} stroke={W.skin} strokeWidth={11} strokeLinecap="round" />)}</svg> : null}
    {/* the reflection: the real strings on the left half, mirrored across the frame's centre line */}
    {shown > 0 && !settled ? <div style={{position: 'absolute', left: FX, top: FY, width: FW / 2 + (FW / 2) * shown, height: FH, overflow: 'hidden'}}><Fx x={0} y={0} w={FW} h={FH} effects={[mirror({direction: 'horizontal', position: 0.5})]}>
      <Str t={'"the"'} cx={cx - FX} y={y1 - FY} /><Str t={'"poem.txt"'} cx={cx - FX} y={y2 - FY} />
    </Fx></div> : null}
    {settled ? <><Str t={'"the"'} cx={2 * AX - cx} y={y1} color={C.green} tx={`scaleX(${flip})`} /><Str t={'"poem.txt"'} cx={2 * AX - cx} y={y2} color={C.green} tx={`scaleX(${flip})`} /></> : null}
    {S.on('copy') ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: 1 - S.lin('cost', 14)}}><line x1={AX} y1={lerp(400, 226, S.ease('copy', 16))} x2={AX} y2={lerp(400, 570, S.ease('copy', 16))} stroke="#cfe9f5" strokeWidth={8} strokeLinecap="round" /><line x1={AX - 2} y1={lerp(400, 236, S.ease('copy', 16))} x2={AX - 2} y2={lerp(400, 560, S.ease('copy', 16))} stroke="#fff" strokeWidth={2.5} /></svg> : null}
    <CompilerMessage text={E0508} x={60} y={640} s={23} at="err" out="clone" />
    {S.on('err') ? <Illus x={60} y={598} t="output trimmed" o={S.ease('err', 12) * (1 - S.lin('clone', 8))} /> : null}
    <RustCard x={1010} y={600} s={28} w={850} at="clone" code={CLONES} hl={[{line: 0, at: 'clone', from: 23, to: 31, color: C.green}, {line: 1, at: 'clone', from: 27, to: 35, color: C.green}]} />
    <Svg><Defs />
      {S.on('once') ? <g opacity={S.ease('once', 14)}><Floor y={tubY} x0={60} x1={910} />
        <TubBack x={kx} y={tubY} />{[0, 1].map(i => { const p = drop(i); return p > 0 ? <Kernel key={i} x={kx - 24 + i * 46} y={lerp(590, tubY - 188, p * p)} r={1.35} rot={p * 300 + i * 90} /> : null; })}
        <Tub x={kx} y={tubY} /></g> : null}
    </Svg>
    {S.on('cost') && !S.on('once') ? <Lab x={64} y={660} w={840} s={34} c={C.text} o={S.ease('cost', 12)}>a clone costs some time, and some memory</Lab> : null}
    {S.on('once') ? <Lab x={420} y={720} w={490} s={32} c={C.text} o={S.ease('once', 12)}>the whole cost, once</Lab> : null}
    {S.on('bytes') ? <><Lab x={420} y={772} s={44} c={C.gold} o={S.ease('bytes', 12)} mono>3 + 8 = 11 bytes</Lab><Illus x={420} y={846} t="popcorn: illustration" o={S.ease('bytes', 12)} /></> : null}
    {S.on('ret') ? <Lab x={1014} y={770} w={846} s={32} c={C.green} o={S.ease('ret', 12)}>two strings, two owners:<br />no references to keep track of</Lab> : null}
    {S.on('beats') ? <Lab x={1014} y={876} w={846} s={32} c={C.text} o={S.ease('beats', 12)}>working, a little inefficient<br /><span style={{color: C.dim}}>beats never finished</span></Lab> : null}
    {void Arrow}
  </>);
};

// ------------------------------------------------------------------ S0404 A function that belongs to Config
export const S0404: React.FC = () => {
  const S = useS();
  const gy = 950, cX = 1370, wagP = S.on('attach') ? S.ease('attach', 52) : 0, wx = lerp(-320, 805, wagP);
  const click = S.on('attach', 50) ? S.sp('attach', 50, {damping: 8, stiffness: 220}) : 0;
  const paint = S.on('new') ? S.ease('new', 24, -6) : 0, name = S.on('new') ? S.lin('new', 18, 22) : 0;
  const bx = cX + lerp(-150, 150, S.on('new', 20) ? name * 0.5 + 0.22 : paint), by = gy - 200 + Math.sin(S.f / 2.6) * (paint > 0 && name < 1 ? 16 : 0);
  const pull = S.on('write') ? S.ease('write', 60) * -14 : 0;
  const ppl = cX + 292;
  return (<>
    <H at="exists" color={C.teal}>A function that belongs to <M c={C.teal}>Config</M></H>
    <RustCard x={60} y={225} s={24} at="impl" title="src/main.rs" code={IMPL_NEW} hl={[{line: 0, at: 'impl', from: 0, to: 13, color: C.teal}, {line: 1, at: 'new', from: 7, to: 10, color: C.gold}]} />
    {S.on('string') || S.on('write') ? <div style={{position: 'absolute', left: 900, top: 262, display: 'flex', flexDirection: 'column', gap: 26}}>
      <div style={{opacity: S.on('string') ? S.ease('string', 14) : 0, transform: `translateY(${S.on('string') ? (1 - S.ease('string', 14)) * -24 : 0}px)`}}><Val t={<><span style={{color: C.teal}}>String</span><span style={{color: C.text}}>::</span><span style={{color: C.blue}}>new</span><span style={{color: C.text}}>()</span></>} color={C.slate} s={42} /></div>
      <div style={{opacity: S.on('write') ? S.ease('write', 14) : 0}}><Val t={<><span style={{color: C.teal}}>Config</span><span style={{color: C.text}}>::</span><span style={{color: C.blue}}>new</span><span style={{color: C.text}}>(&args)</span></>} color={C.green} s={42} /></div>
    </div> : null}
    <Lab x={1440} y={314} s={28} c={C.dim} o={S.on('assoc') ? S.ease('assoc', 12) : 0}>an associated<br />function</Lab>
    <Svg><Defs />
      <g opacity={S.ease('exists', 14)}><Floor y={gy} spot={[1100, 700]} />
        {wagP > 0 ? <Wagon x={wx + pull} y={gy} s={1.04} roll={(wx + pull) / 48} t="impl Config" /> : null}
        <Caravan x={cX + pull + (click > 0 ? (1 - click) * 10 : 0)} y={gy} s={1.02} roll={pull / 47} old="parse_config" neu="new" paint={paint} name={name} />
        {S.on('impl') ? (() => { const p = S.ease('impl', 34, 10), px = lerp(2060, ppl, p) , leave = S.on('assoc') ? S.ease('assoc', 44, 6) : 0, x = lerp(px, 2080, leave), mv = (p > 0 && p < 0.98) || (leave > 0 && leave < 0.98), act = paint > 0 && name < 1;
          return x < 2040 ? <><Plain x={x} y={gy} s={1.12} suit={W.gold} legs={W.navy} flip={leave === 0} feet={mv ? walk(S.f / 4, 26, 14) : undefined} knee={mv ? {L: -1, R: -1} : undefined} lean={act ? 14 : 0}
            hands={leave === 0 ? {R: act ? [96, -208] : [62, -170], L: [-36, -92]} : undefined} elbow={{L: 1, R: -1}} />
            {leave === 0 ? (act ? <Brush x={bx} y={by - 12} rot={Math.atan2(gy - 224 - (by - 12), x - 112 - bx) * 180 / Math.PI - 90} len={Math.hypot(gy - 224 - (by - 12), x - 112 - bx)} c={name > 0 ? W.redD : '#fbf3de'} /> : <Brush x={x - 66} y={gy - 222} rot={12} />) : null}</> : null; })() : null}
      </g>
    </Svg>
    <Illus x={1690} y={136} o={S.ease('exists', 12)} />
  </>);
};
