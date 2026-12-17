// Cold open, title, and "Reading the arguments".
import React from 'react';
import {C, FONT, MONO, H, In, Svg, Ring, useS, rgba, interpolate, CL, rnd} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, termGeom, msgGeom, paintRust} from '../rustkit';
import {Lab, Illus, Val, Fx, Question, Tick, useGapDim, useAfterGap} from '../motifs';
import {monoStack, R} from '../palette';
import {POEM, PoemCard, poemGeom, poemSize} from '../poem';
import {W, lerp, Unicyclist, Clown, walk, type P2} from '../troupe';
import {Defs, Floor, HighStriker, TicketBooth, Bearer, Gateway, TinyCar, Stool, Candyfloss, FishBowl, Txt} from '../world';
import {ARGS_MAIN, E0283, DBG_OUT, CMD_NEEDLE, CMD_FF, FF_PANIC, FF_OS, CMD_WANT, cmd} from '../code';
import {fisheye} from '@remotion/effects/fisheye';

const mono = monoStack(MONO);
const M: React.FC<{c?: string; children: React.ReactNode}> = ({c, children}) => <span style={{fontFamily: mono, color: c}}>{children}</span>;

// ------------------------------------------------------------------ S0001 What grep does
export const S0001: React.FC = () => {
  const S = useS();
  const PX = 80, PY = 215, s = 26, g = poemGeom(PX, PY, s), sz = poemSize(s);
  const TX = 1270, TY = 950, TH = 700, top = TY - TH;
  const order = [0, 1, 2, 3, 5, 6, 7, 8], step = 14;
  const hitAt = (i: number) => S.at('match', 14 + i * step);
  const hs = [0.34, 0.27, 0.5, 0.4, 0.46, 1, 0.38, 0.3];
  const FROG = 5;
  let puck = 0, c: string = W.steel, hit = 0;
  order.forEach((_, i) => {
    const t = S.f - hitAt(i);
    if (t >= 0 && t < step) { const up = i === FROG ? 8 : 6; puck = t <= up ? hs[i] * Math.sin((t / up) * Math.PI / 2) : i === FROG ? -1 : hs[i] * (1 - ((t - up) / (step - up)) ** 2); c = i === FROG ? C.green : W.steel; hit = Math.max(hit, 1 - t / 7); }
  });
  const bell = hitAt(FROG) + 8, tb = S.f - bell;
  const swing = tb > 0 ? Math.sin(tb / 2.1) * 20 * Math.exp(-tb / 26) : 0;
  const lit = tb > 0 ? 1 : 0;
  const scan = S.on('read') ? S.lin('read', 40) : 0;
  const words = [['fast', 'fast'], ['safe', 'safe'], ['one', 'one binary'], ['every', 'cross-platform']];
  const pl = S.sp(bell, 3);
  return (<>
    <PoemCard x={PX} y={PY} s={s} at="card" hl={[{line: 6, at: bell, color: C.green}]} dimLines={order.map((l, i) => ({lines: [l], at: hitAt(i) + 4})).filter((_, i) => i !== FROG)} />
    {scan > 0 && scan < 1 ? <div style={{position: 'absolute', left: PX + 10, top: lerp(g.lineTop(0), g.lineTop(9) - g.lh, scan), width: sz.w - 20, height: g.lh, borderRadius: 6, background: rgba(C.blue, 0.28), borderLeft: `6px solid ${C.blue}`}} /> : null}
    <In at="card" d={10} x={PX} y={730} from="left"><div style={{display: 'flex', alignItems: 'center', gap: 20}}>
      <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.dim}}>the word</span><Val t="frog" s={40} /></div></In>
    <In at="rip" x={PX} y={846} from="left"><div style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim, lineHeight: 1.45}}>a full one in Rust: <M c={C.blue}>ripgrep</M>, by Andrew Gallant<br />{S.on('ours') ? <span style={{color: C.text, opacity: S.ease('ours', 12)}}>ours: much simpler</span> : ' '}</div></In>
    <Svg>
      <Defs /><Floor y={TY} x0={860} x1={1860} spot={[TX, 330]} />
      <HighStriker x={TX} y={TY} h={TH} puck={S.on('match') && S.f < hitAt(8) ? puck : 0} puckC={c} stuck={tb > 0} swing={swing} hit={hit} lit={lit} />
      {tb > 0 && tb < 20 ? [0, 1, 2, 3, 4, 5, 6].map(i => { const a = (-160 + i * 23) * Math.PI / 180, r0 = 66 + tb * 3, r1 = r0 + 26 * (1 - tb / 20); return <line key={i} x1={TX + Math.cos(a) * r0} y1={top + Math.sin(a) * r0} x2={TX + Math.cos(a) * r1} y2={top + Math.sin(a) * r1} stroke={C.gold} strokeWidth={6} strokeLinecap="round" opacity={1 - tb / 20} />; }) : null}
    </Svg>
    {/* each line drops on the pad as a strip of paper */}
    {order.map((l, i) => {
      const t = S.f - hitAt(i);
      if (t < -13 || t > 8) return null;
      const p = interpolate(t, [-13, 0], [0, 1], CL), w = POEM[l].length * 13.2 + 28;
      const x = lerp(PX + sz.w - w, TX - 96 - w, p), y = t <= 0 ? lerp(g.lineY(l) - 20, TY - 104, p) - Math.sin(p * Math.PI) * 130 : TY - 104;
      return <div key={i} style={{position: 'absolute', left: x, top: y, width: w, height: 40, boxSizing: 'border-box', borderRadius: 5, background: '#f1ead9', boxShadow: '0 8px 18px rgba(0,0,0,0.45)', fontFamily: mono, fontSize: 22, lineHeight: '40px', textAlign: 'center', color: '#2a2620', whiteSpace: 'pre', opacity: interpolate(t, [-13, -9, 3, 8], [0, 1, 1, 0], CL)}}>{POEM[l]}</div>;
    })}
    {tb > 3 ? <div style={{position: 'absolute', left: 830, top: top - 22, width: 366, height: 56, borderRadius: 8, background: '#f1ead9', border: `4px solid ${C.green}`, boxSizing: 'border-box', transform: `scale(${0.5 + 0.5 * pl})`, transformOrigin: '100% 50%', opacity: Math.min(1, pl * 1.5), fontFamily: mono, fontSize: 23, fontWeight: 700, color: '#2a2620', lineHeight: '48px', textAlign: 'center', whiteSpace: 'pre', boxShadow: `0 0 34px ${rgba(C.green, 0.45)}`}}>{POEM[6]}</div> : null}
    <In at="build" x={1450} y={330} from="right"><div style={{fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.dim}}>our version, in <span style={{color: C.orange}}>Rust</span></div></In>
    {words.map(([k, t], i) => (
      <In key={k} at={k} x={1450} y={404 + i * 92} from="right"><div style={{display: 'flex', alignItems: 'center', gap: 22}}>
        <div style={{width: 16, height: 16, borderRadius: 4, transform: 'rotate(45deg)', background: C.gold}} /><span style={{fontFamily: FONT, fontSize: 48, fontWeight: 800, color: C.text}}>{t}</span></div></In>
    ))}
  </>);
};

// ------------------------------------------------------------------ S0002 Title
export const S0002: React.FC = () => {
  const S = useS();
  const p = S.ease(0, 54), x = lerp(-160, 960, p), gy = 985;
  const left = Math.exp(-Math.max(0, S.f - 34) / 22);
  const wob = Math.sin(S.f / 5.2) * 9 * left + (1 - p) * 8;
  return (<>
    <div style={{position: 'absolute', left: 0, right: 0, top: 215, textAlign: 'center', fontFamily: FONT, fontSize: 170, fontWeight: 800, letterSpacing: -3, lineHeight: 1, color: C.text}}>Too Much in <span style={{color: C.gold}}>Main</span></div>
    {S.on('sub') ? <div style={{position: 'absolute', left: 0, right: 0, top: 418, textAlign: 'center', fontFamily: FONT, fontSize: 48, fontWeight: 600, color: C.dim, opacity: S.ease('sub', 18)}}>Build it, then take it apart</div> : null}
    <Svg><Defs /><Floor y={gy} x0={260} x1={1660} spot={[960, 420]} />
      <ellipse cx={x} cy={gy + 3} rx={64} ry={8} fill="#000" opacity={0.4} />
      <Unicyclist x={x} y={gy} s={1.45} roll={(x + 160) / 84} wob={wob} f={S.f * left + 8} /></Svg>
  </>);
};

// ------------------------------------------------------------------ S0101 Two hyphens
export const S0101: React.FC = () => {
  const S = useS();
  const X = 330, Y = 205, s = 38, g = termGeom(X, Y, s), full = cmd(CMD_WANT);
  const mid = g.colX(2 + 11), gy = 960;
  const bar = (k: string, c0: number, c1: number, col: string, t: string) => {
    if (!S.on(k)) return null;
    const p = S.ease(k, 16), a = g.colX(2 + c0), b = g.colX(2 + c1);
    return <><div style={{position: 'absolute', left: a, top: Y + 158, width: (b - a) * p, height: 7, borderRadius: 4, background: col}} />
      <Lab x={a} y={Y + 172} w={b - a} center s={30} c={col} o={p} style={{whiteSpace: 'nowrap', display: 'flex', justifyContent: 'center'}}>{t}</Lab></>;
  };
  const go = (k: string, d: number, dur: number, x0: number, x1: number) => { const p = S.on(k, d) ? S.ease(k, dur, d) : 0; return {x: lerp(x0, x1, p), ph: p > 0 && p < 0.985 ? lerp(x0, x1, p) / 22 : undefined, on: p > 0}; };
  const r = go('cargo', 0, 50, 60, mid - 250);
  const b = go('prog', 24, 60, mid, 1245), e = go('prog', 0, 60, mid, 1590);
  const fade = (x: number) => interpolate(Math.abs(x - mid), [0, 130], [1, 1], CL);
  const sp = S.sp('split');
  const hy = S.on('split') ? <div style={{position: 'absolute', left: g.colX(12) - 8, top: g.lineTop(0) + 2, width: 2 * g.cw + 16, height: g.lh - 4, borderRadius: 8, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.16), transform: `scale(${sp})`}} /> : null;
  return (<>
    <TerminalCard x={X} y={Y} s={s} w={1166} at="new" out="run" cmd="cargo new minigrep" lines={[]} title="Terminal" />
    <TerminalCard x={X} y={Y} s={s} at="run" cmd={full} lines={[]} title="the command we want" />
    {hy}
    {bar('cargo', 0, 9, C.blue, 'for Cargo')}{bar('prog', 13, full.length, C.gold, 'for our program')}
    <Svg><Defs />{S.on('run') ? <g opacity={S.ease('run', 16)}><Floor y={gy} /></g> : null}
      {S.on('split') ? <g transform={`translate(0,${(1 - S.sp('split', 4)) * 60})`} opacity={S.ease('split', 12)}><Gateway x={1070} y={gy} w={760} h={510} t="our program" /></g> : null}
      {/* run is kept on the near side; the two arguments walk past the booth and in */}
      {r.on ? <Bearer x={r.x} y={gy} t="run" ts={34} ph={r.ph} color={C.blue} suit={W.navy} legs="#2a2f3b" s={1.08} o={S.ease('cargo', 8)} /> : null}
      {e.on ? <Bearer x={e.x} y={gy} t="example-filename.txt" ts={27} ph={e.ph} suit={W.violet} s={1.08} o={S.ease('prog', 10) * fade(e.x)} /> : null}
      {b.on ? <Bearer x={b.x} y={gy} t="searchstring" ts={27} ph={b.ph} suit={W.teal} s={1.08} o={S.ease('prog', 10, 22) * fade(b.x)} high={-262} /> : null}
      {S.on('split') ? <g transform={`translate(0,${(1 - S.sp('split', 4)) * 60})`} opacity={S.ease('split', 12)}><TicketBooth x={mid} y={gy} s={1.08} /></g> : null}
    </Svg>
    <In at="lib" x={70} y={470} w={250} from="left" dim="hand"><div style={{padding: '18px 20px', borderRadius: 10, background: W.canvas, color: W.ink, fontFamily: FONT, boxShadow: '0 14px 30px rgba(0,0,0,0.45)', transform: 'rotate(-2deg)'}}>
      <div style={{fontFamily: mono, fontSize: 30, fontWeight: 700, color: W.redD}}>crates.io</div><div style={{fontSize: 24, fontWeight: 600, lineHeight: 1.25, marginTop: 6}}>libraries that read arguments for you</div></div></In>
    <In at="hand" x={70} y={650} w={250} from="left"><div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text, textAlign: 'center'}}>by hand, this time</div></In>
  </>);
};

// ------------------------------------------------------------------ S0102 A series of values, then a collection
export const S0102: React.FC = () => {
  const S = useS();
  const X = 90, Y = 215, s = 27, g = rustGeom(X, Y, s, 'src/main.rs');
  const gy = 960, vals = ['"a"', '"b"', '"c"', '"d"', '"e"'];
  const carP = S.on('args') ? S.ease('args', 44) : 0, cx = lerp(-240, 310, carP);
  const tints = [W.teal, W.red, W.violet, W.navy, W.teal], hats = [W.gold, W.gold, W.red, W.gold, W.red];
  const sx = (i: number) => 905 + i * 190;
  const out = (i: number) => S.at('args', 56 + i * 24);
  const br = S.on('vec') ? S.sp('vec') : 0;
  const bx0 = lerp(700, 790, br), bx1 = lerp(1860, 1780, br);
  const shown = vals.filter((_, i) => S.f >= out(i)).length;
  return (<>
    <H at="code" color={C.blue}>A series of values, then a collection</H>
    <RustCard x={X} y={Y} s={s} at="code" title="src/main.rs" code={ARGS_MAIN}
      hl={[{line: 3, at: 'args', out: 'use', from: 28, to: 39, color: C.blue}, {line: 3, at: 'collect', out: 'use', from: 39, to: 49, color: C.gold}, {line: 3, at: 'vec', out: 'use', from: 14, to: 25, color: C.teal}, {line: 0, at: 'use', from: 0, to: 13, color: C.violet}, {line: 3, at: 'clear', from: 28, to: 37, color: C.blue}]} />
    <Svg><Defs />
      <g opacity={S.ease('code', 16)}><Floor y={gy} /></g>
      {S.on('args') ? sx && vals.map((_, i) => <g key={i} opacity={S.ease('args', 12, 10 + i * 4)}><Stool x={sx(i)} y={gy} n={i} c={W.navyD} /></g>) : null}
      {[4, 3, 2, 1, 0].map(i => {
        const v = vals[i], t = S.f - out(i);
        if (t < 0) return null;
        // up out of the roof, over, down, then across to its place
        const jump = Math.min(1, t / 16), run = interpolate(t, [16, 66], [0, 1], {...CL, easing: q => q < 0.5 ? 2 * q * q : 1 - 2 * (1 - q) * (1 - q)});
        const x = jump < 1 ? lerp(cx - 8, cx + 250, jump) : lerp(cx + 250, sx(i), run);
        const y = jump < 1 ? lerp(gy - 150, gy, jump) - Math.sin(jump * Math.PI) * 190 : gy;
        const sit = S.on('collect', i * 7) ? S.ease('collect', 12, i * 7) : 0;
        const moving = jump >= 1 && run < 0.99;
        const back = 26 * (1 - sit);
        return <g key={i}>
          <Clown x={x} y={y + (1 - sit) * (run > 0.99 ? 8 : 0)} s={0.98} tint={tints[i]} hat={hats[i]} hip={[0, lerp(-104 + (moving ? Math.abs(Math.sin(x / 26)) * 5 : 0), -84, sit)]}
            feet={moving ? walk(x / 26, 28, 16) : jump < 1 ? {L: [-22, -22], R: [22, -18]} : {L: [lerp(-17, -30, sit), 0], R: [lerp(17, 30, sit), 0]}} knee={moving ? {L: -1, R: -1} : undefined}
            hands={jump < 1 ? {L: [-62, -232], R: [62, -232]} : sit > 0 ? {L: [lerp(-39, -27, sit), lerp(-98, -84, sit)], R: [lerp(39, 27, sit), lerp(-98, -84, sit)]} : undefined}
            over={<g><rect x={-36} y={-168 + sit * 20} width={72} height={40} rx={7} fill="#20242d" stroke={C.gold} strokeWidth={2.5} /><Txt x={0} y={-140 + sit * 20} s={25} m c={C.gold}>{v}</Txt></g>} />
          {void back}
        </g>;
      })}
      {S.on('args') ? <TinyCar x={cx} y={gy} s={1.12} roll={cx / 37} bounce={S.on('args', 50) && shown < 5 ? Math.sin(S.f / 2.4) * 3 : 0} door={interpolate(S.f, [out(0) - 8, out(0), out(4) + 14, out(4) + 24], [0, 1, 1, 0], CL)} /> : null}
      {br > 0 ? <g fill="none" stroke={C.teal} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" opacity={Math.min(1, br * 1.5)}>
        <path d={`M${bx0 + 34},${690} L${bx0},${690} L${bx0},${gy + 22} L${bx0 + 34},${gy + 22}`} /><path d={`M${bx1 - 34},${690} L${bx1},${690} L${bx1},${gy + 22} L${bx1 - 34},${gy + 22}`} /></g> : null}
    </Svg>
    <Lab x={1085} y={625} w={400} center s={38} c={C.teal} mono o={br}>{'Vec<String>'}</Lab>
    <Illus x={1690} y={136} o={S.on('args') ? S.ease('args', 12) : 0} />
    {S.on('clear') ? <div style={{position: 'absolute', left: 1120, top: 262, opacity: S.ease('clear', 12)}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 26}}><Val t="env::args()" color={C.blue} s={36} /><span style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.green}}>from <M>std::env</M></span></div>
      <div style={{display: 'flex', alignItems: 'center', gap: 26, marginTop: 30, opacity: S.ease('clear', 14, 46)}}><Val t="args()" color={C.slate} s={36} /><span style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.dim}}>ours, or the library's?</span></div>
    </div> : null}
    {void g}
  </>);
};

// ------------------------------------------------------------------ S0103 Say which collection
export const S0103: React.FC = () => {
  const S = useS();
  const s = 36, X = 90, Y = 326, adv = s * 0.6, txt = {fontFamily: mono, fontSize: s, whiteSpace: 'pre' as const, position: 'absolute' as const, top: 22, lineHeight: `${s * 1.5}px`, color: R.ident};
  const W0 = 46 * adv + 72;
  const gone = S.on('out') ? S.ease('out', 24) : 0, backP = S.on('say', 10) ? S.ease('say', 22, 10) : 0;
  const a = gone * (1 - backP); // 1 while the annotation is off
  const ok = S.on('stick', 14) ? S.ease('stick', 14, 14) : 0;
  const stick = S.on('say', 26) ? S.ease('say', 26, 26) : 0, wind = S.on('stick', 6) ? S.ease('stick', 46, 6) : 0;
  const spin = S.on('line') ? 1 : 0;
  const col = ok > 0.5 ? C.green : a > 0.5 ? C.red : C.violet;
  const errO = S.on('say') ? 1 - S.lin('say', 12) : 1;
  return (<>
    <H at="line" color={C.teal}>Say which collection</H>
    <In at="line" x={X} y={Y} w={W0} h={s * 1.5 + 44}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: R.code, border: `2px solid ${rgba(col, 0.5)}`, borderTop: `5px solid ${col}`, boxShadow: ok > 0 ? `0 0 ${40 * ok}px ${rgba(C.green, 0.35)}` : '0 18px 44px rgba(0,0,0,0.45)'}} />
      <div style={{...txt, left: 32}}>{paintRust('let args')}</div>
      <div style={{...txt, left: 32 + 8 * adv, transform: `translate(${a * 40}px,${-a * 92}px) rotate(${a * -4}deg)`, transformOrigin: '50% 50%'}}>
        <span style={{display: 'inline-block', background: rgba(C.teal, 0.16 * Math.max(a, ok, S.on('rare') ? S.ease('rare', 12) : 0)), boxShadow: a > 0.05 ? `0 0 0 3px ${rgba(C.teal, 0.8 * a)}` : undefined, borderRadius: 8}}>{paintRust(': Vec<String>')}</span></div>
      <div style={{...txt, left: 32 + (21 - 13 * a) * adv}}>{paintRust(' = env::args().collect();')}</div>
    </In>
    {S.on('err') && errO > 0 ? <div style={{opacity: errO}}>
      <CompilerMessage text={E0283} x={60} y={566} s={23} at="err" stagger={4} />
      <Illus x={60} y={524} t="output trimmed" o={S.ease('err', 12)} />
    </div> : null}
    <Svg><Defs />{spin ? <g opacity={S.ease('line', 16)}><Floor y={960} x0={1270} x1={1860} /><Candyfloss x={1570} y={960} s={1.2} f={S.f} threads={S.on('spin') ? 1 : S.on('err') ? 0.75 : 0.45} stick={stick} wind={wind} /></g> : null}</Svg>
    {S.on('spin') && !S.on('say') ? <Lab x={1340} y={480} w={460} center s={28} c="#ffacd0" o={S.ease('spin', 12)}>nothing to gather on</Lab> : null}
    {/* what collect could build here; the one named stays lit */}
    <div style={{position: 'absolute', left: X, top: 530, opacity: S.ease('line', 14, 30) * (1 - S.lin('out', 10)) + (S.on('say') ? S.ease('say', 14, 10) : 0)}}>
      <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.dim, marginBottom: 22}}>{S.on('say') ? 'the one to build' : 'all of these can be collected'}</div>
      {['Vec<String>', 'VecDeque<String>', 'HashSet<String>', 'String'].map((t, i) => {
        const o = S.on('say') ? (i === 0 ? 1 : 1 - 0.8 * S.ease('say', 14, 12)) : S.ease('line', 12, 36 + i * 16);
        return <div key={t} style={{display: 'inline-block', marginRight: 24, opacity: o, transform: `translateY(${S.on('say') ? 0 : (1 - o) * 20}px)`}}><Val t={t} s={32} color={i === 0 && S.on('say') ? C.green : C.teal} /></div>;
      })}
    </div>
    <Illus x={1684} y={136} o={S.ease('line', 12)} />
  </>);
};

// ------------------------------------------------------------------ S0104 The first value (pause)
export const S0104: React.FC = () => {
  const S = useS();
  const dim = useGapDim(0), after = useAfterGap();
  const X = 80, Y = 215, s = 28, gy = 958;
  const who = [{t: 'target/debug/minigrep', x: 420, suit: W.red, c: C.gold}, {t: 'needle', x: 1010, suit: W.teal, c: C.gold}, {t: 'haystack', x: 1440, suit: W.violet, c: C.gold}];
  const num = (i: number) => S.on('idx', i * 5) ? S.sp('idx', i * 5) : 0;
  return (<>
    <div style={{opacity: dim}}><H at="run" color={C.gold}>The first value</H></div>
    <TerminalCard x={X} y={Y} s={s} at="run" w={700} cmd={cmd(CMD_NEEDLE)} rows={S.on('ans') ? 6 : 1} lines={S.on('ans') ? DBG_OUT.split('\n').map((t, i) => ({t, at: 'ans', d: i * 4, c: i === 1 && S.on('first') ? C.gold : (i === 2 || i === 3) && S.on('idx') ? C.gold : undefined})) : []} />
    <Lab x={X + 6} y={after > 0 ? 574 : 364} s={21} c={C.dim} wt={600} o={S.ease('run', 14, 20) * dim * (after > 0 ? after : 1)}><M>-q</M>: hide Cargo's own lines</Lab>
    <Question at="q" y={520} w={1180} x={200}>How many values does <M c={C.text}>args</M> hold,<br />and what's the first one?</Question>
    <Ring x={1560} y={580} />
    <Svg><Defs />
      {S.on('first') ? <g opacity={S.ease('first', 14)}><Floor y={gy} /></g> : null}
      {S.on('first') ? who.map((w, i) => {
        const p = S.ease('first', 78, i * 12), x = lerp(w.x + 1500, w.x, p);
        if (x > 2060) return null;
        return <Bearer key={i} x={x} y={gy} t={w.t} s={1.06} ts={31} suit={w.suit} flip ph={p < 0.985 ? -x / 22 : undefined} color={w.c} bg={i === 0 ? '#3a1d1a' : '#20242d'} high={-266} />;
      }) : null}
    </Svg>
    {who.map((w, i) => num(i) > 0 ? <div key={i} style={{position: 'absolute', left: w.x + 60, top: gy - 108, transform: `scale(${num(i)})`, fontFamily: mono, fontWeight: 700, fontSize: 62, color: i === 0 ? C.dim : C.teal}}>{i}</div> : null)}
    {S.on('ans') ? <div style={{position: 'absolute', left: 850, top: 250, fontFamily: FONT, width: 960}}>
      <div style={{fontSize: 46, fontWeight: 800, color: C.text, opacity: S.ease('ans', 12)}}>three values</div>
      {S.on('first') ? <div style={{fontSize: 32, fontWeight: 600, color: C.text, marginTop: 14, opacity: S.ease('first', 12)}}>first: the name it was run by{S.on('c') ? <span style={{color: C.dim, opacity: S.ease('c', 12)}}> (as in C)</span> : null}</div> : null}
      {S.on('why') ? <div style={{fontSize: 28, fontWeight: 600, color: C.dim, marginTop: 14, lineHeight: 1.45, opacity: S.ease('why', 12)}}>print it, or act differently under another name</div> : null}
    </div> : null}
    {void rnd}
  </>);
};

// ------------------------------------------------------------------ S0105 When an argument isn't text
export const S0105: React.FC = () => {
  const S = useS();
  const BX = 985, BY = 418, BR = 176;
  // the argument's card: in from the left, behind the bowl, out on the right
  const p1 = S.on('warn') ? S.ease('warn', 40, 8) : 0, p2 = S.on('bad') ? S.ease('bad', 34) : 0, p3 = S.on('os') ? S.ease('os', 44, 24) : 0;
  const cx = lerp(lerp(lerp(-200, 380, p1), BX, p2), 1490, p3), cw = 250, ch = 124, cy = BY - 6;
  const card = (x: number, y: number) => (
    <div style={{position: 'absolute', left: x - cw / 2, top: y - ch / 2, width: cw, height: ch, borderRadius: 14, background: 'linear-gradient(180deg,#f4ecd9,#ddd0b4)', border: `5px solid ${W.goldD}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontWeight: 700, fontSize: 50, color: W.ink}}>{'"\\xFF"'}</div>);
  const D = 2 * BR;
  const inBowl = Math.abs(cx - BX) < BR + cw / 2;
  const fov = inBowl ? 2.75 * interpolate(Math.abs(cx - BX), [0, BR + cw / 2], [1, 0.75], CL) : 0.02;
  const panicO = S.on('byte') ? 1 : 0;
  return (<>
    <H at="warn" color={C.red}>When an argument isn't text</H>
    {card(cx, cy)}
    <Lab x={cx - 200} y={cy - 108} w={400} center s={26} c={C.dim} o={(1 - S.lin('bad', 8)) * p1}>an argument: one byte, 0xFF</Lab>
    {/* what the bowl shows: the same card through the fisheye, on an opaque ground */}
    <div style={{position: 'absolute', left: BX - BR, top: BY - BR, width: D, height: D, borderRadius: BR, background: '#152029'}} />
    <div style={{position: 'absolute', left: BX - BR, top: BY - BR, width: D, height: D, borderRadius: BR, overflow: 'hidden'}}><Fx x={0} y={0} w={D} h={D} effects={inBowl ? [fisheye({fieldOfView: fov, center: [0.5, 0.5], radius: 1, zoom: 0.62})] : []}>
      <div style={{position: 'absolute', inset: 0, borderRadius: BR, background: 'radial-gradient(circle at 40% 35%, #23384a, #121a22)', overflow: 'hidden'}}>{card(cx - (BX - BR), cy - (BY - BR))}</div>
    </Fx></div>
    <Svg><Defs /><FishBowl x={BX} y={BY} r={BR} f={S.f} /></Svg>
    {p3 > 0.5 ? <Lab x={1490 - 220} y={cy + 78} w={440} center s={36} c={C.teal} mono o={interpolate(p3, [0.6, 1], [0, 1], CL)}>OsString</Lab> : null}
    <Illus x={1700} y={136} t="for example" o={S.ease('warn', 12)} />
    {panicO ? <><Lab x={70} y={622} s={30} c={C.red} mono o={S.ease('byte', 10)}>env::args</Lab>
      <Lab x={470} y={630} s={22} c={C.dim} w={474} o={S.ease('byte', 10)} style={{textAlign: 'right'}}>panics; message shortened</Lab>
      <TerminalCard x={60} y={670} s={21.5} w={886} at="byte" cmd={cmd(CMD_FF)} lines={[{t: FF_PANIC, c: C.red}]} /></> : null}
    {S.on('val') ? <><Lab x={984} y={622} s={30} c={C.green} mono o={S.ease('val', 10)}>env::args_os</Lab>
      <TerminalCard x={974} y={670} s={21.5} w={886} at="val" cmd={cmd(CMD_FF)} lines={FF_OS.split('\n').map((t, i) => ({t, c: i === 2 ? C.green : undefined}))} /></> : null}
    {S.on('more') ? <Lab x={62} y={874} w={884} s={28} c={C.text} o={S.ease('more', 12)}>differs by platform, more work: we'll stay with <M c={C.blue}>env::args</M></Lab> : null}
    {void msgGeom}{void Tick}
  </>);
};
export type _P = P2;
