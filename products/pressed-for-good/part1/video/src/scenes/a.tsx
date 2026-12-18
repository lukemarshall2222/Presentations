// "Cold open" and "Two ways to build".
import React from 'react';
import {rings} from '@remotion/effects/rings';
import {C, FONT, H, In, Ring, Svg, useS, rgba, interpolate, CL, Chip} from '../kit';
import {TerminalCard, termGeom, rustGeom} from '../rustkit';
import {Fx, Lab, Question, useGapDim} from '../motifs';
import {TomlCard} from '../tomlcard';
import {Deck, Dial, DiscFace, Lathe, Person, Press, Reel, Room, Sleeve, Steam, Tx, needleAt, Pool, lerp, smooth, wave, mix, dk, mono, useUid, VINYL, STEEL, RUST, INK, BRASS, clamp01} from '../world';
import {FIN_DEV, FIN_REL, TOML_ONE} from '../code';

// ------------------------------------------------------------------ S0001 A release you can't take back
const Z = 1920 / 270, WW = 270, WH = 1080 / Z, LOOP = 15;
const WX = (c: number) => 135 + c * 345, WY = (r: number) => 128 + r * 226;
const WALLS = ['#3c4a52', '#54413a', '#3f4a3c', '#4a3f56', '#5a4b36', '#39475e', '#2a2c36', '#573d45', '#3d5350', '#4f4a3a', '#443a50', '#355058', '#5b4034', '#3b4434', '#4b3b3b'];
/** The trace behind the needle: history to the left, newest at (x, y). From frame bug on, the same half second over and over. */
const SkipTrace: React.FC<{x: number; y: number; f: number; start: number; bug: number; a?: number; v?: number; w?: number}> = ({x, y, f, start, bug, a = 95, v = 10, w = 7}) => {
  const val = (g: number) => { if (g < start) return 0; const q = g < bug ? g : bug - LOOP + ((g - bug) % LOOP); return wave(q * 0.16) * Math.min(1, (g - start) / 10); };
  const path = (f0: number, f1: number) => { let d = ''; for (let g = f1, i = 0; g >= f0; g -= 0.5, i++) { const X = x - (f - g) * v; if (X < -40) break; d += `${i ? 'L' : 'M'}${X.toFixed(1)},${(y - a * val(g)).toFixed(1)}`; } return d; };
  return <g fill="none" strokeLinejoin="round" strokeLinecap="round">
    <path d={path(f - 300, Math.min(f, bug))} stroke={C.gold} strokeWidth={w} />
    {f > bug ? <path d={path(Math.max(bug, f - 300), f)} stroke={C.red} strokeWidth={w * 1.15} /> : null}
    {f > bug ? [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(i => { const X = x - ((f - bug) % LOOP) * v - (i - 1) * LOOP * v; return X > -20 && i <= Math.floor((f - bug) / LOOP) + 1 ? <line key={i} x1={X} x2={X} y1={y - a - 18} y2={y + a + 18} stroke={C.red} strokeWidth={w * 0.5} strokeDasharray="10 12" opacity={0.6} /> : null; }) : null}
  </g>;
};
const home = {c: 2, r: 1};
export const S0001: React.FC = () => {
  const S = useS();
  const bug = S.at('bug'), stop = S.at('before', 34), f = Math.min(S.f, stop);
  const z = smooth(S.lin('cant', 76, -4));
  const sc = Math.pow(Z, 1 - z), u = (1 / sc - 1 / Z) / (1 - 1 / Z);
  const hx = WX(home.c) + WW / 2, hy = WY(home.r) + WH / 2, cx = lerp(hx, 960, u), cy = lerp(hy, 540, u);
  const inLoop = f >= bug ? (f - bug) % LOOP : 99, hop = inLoop < 6 ? Math.sin(Math.PI * inLoop / 6) : 0;
  const np = f < bug ? 0.1 + 0.25 * f / bug : 0.35 + 0.02 * (inLoop / LOOP);
  const id = useUid();
  const room = (wall: string, i: number, main: boolean, lit: number) => {
    const DX = main ? 960 : [900, 1040, 760][i % 3], DS = main ? 1.12 : 1.1, n = needleAt(np), nx = DX + n[0] * DS;
    return <>
      <Room wall={wall} y={860} lx={DX} ly={380} light={1.5} boards={main} />
      {main ? <><rect x={170} y={560} width={150} height={300} fill="#3b2a1e" /><circle cx={245} cy={470} r={90} fill="#ffcf87" opacity={0.18} /><path d="M195,520 L225,410 L265,410 L295,520 Z" fill="#ffd79a" /><rect x={239} y={520} width={12} height={40} fill={BRASS} /></> : i % 4 === 1 ? <Person x={330} y={960} s={1.7} color={['#7a5a86', '#8a5a36', '#4c6a8f'][i % 3]} bun={i % 2 > 0} /> : i % 4 === 2 ? <Person x={1640} y={960} s={1.7} color="#5f7a55" flip /> : null}
      <rect x={DX - 560} y={846} width={1150} height={300} fill="#3a281c" /><rect x={DX - 560} y={846} width={1150} height={14} fill="#6b4a32" />
      <Deck x={DX} y={620} s={DS} spin={f * 5} p={np} lift={hop * 0.8} version="1.0.1" lite={!main} glow={1} />
      <line x1={nx - 4} y1={312} x2={nx - 4} y2={620 + (n[1] - 46) * DS} stroke={f >= bug ? C.red : C.gold} strokeWidth={4} strokeDasharray="4 12" strokeLinecap="round" opacity={0.7} />
      {lit > 0 ? <SkipTrace x={nx - 4} y={300} f={f} start={main ? 6 : -999} bug={main ? bug : bug} w={main ? lerp(7, 20, z) : 20} /> : null}
    </>;
  };
  return (<>
    <Svg>
      <defs><pattern id={id} width={48} height={28} patternUnits="userSpaceOnUse"><rect width={48} height={28} fill="#4a2f2a" /><path d="M0,1 H48 M0,15 H48 M12,0 V14 M36,14 V28" stroke="#35211e" strokeWidth={2.4} /></pattern></defs>
      <g transform={`translate(960,540) scale(${sc}) translate(${-cx},${-cy})`}>
        {z > 0 ? <>
          <rect x={-60} y={-60} width={2040} height={930} fill={`url(#${id})`} /><rect x={-60} y={-60} width={2040} height={930} fill="#0d1020" opacity={0.42} />
          <rect x={-60} y={58} width={2040} height={26} fill="#6d4a42" /><rect x={-60} y={84} width={2040} height={8} fill="#000" opacity={0.4} />
          <rect x={-60} y={806} width={2040} height={30} fill="#5d4540" /><rect x={-60} y={836} width={2040} height={290} fill="#1b1d25" /><rect x={-60} y={836} width={2040} height={18} fill="#2e313c" />
        </> : null}
        {Array.from({length: 15}, (_, i) => {
          const c = i % 5, r = Math.floor(i / 5), main = c === home.c && r === home.r;
          if (!main && z <= 0) return null;
          const ord = [4, 9, 1, 12, 6, 10, 0, 0, 3, 13, 7, 2, 11, 5, 8][i], lit = main ? 1 : S.lin('others', 6, ord * 8 - 20);
          const X = WX(c), Y = WY(r);
          return <g key={i}>
            {z > 0 ? <><rect x={X - 14} y={Y - 14} width={WW + 28} height={WH + 28} fill="#d8cdb6" /><rect x={X - 24} y={Y + WH + 12} width={WW + 48} height={14} fill="#b9ad94" /><rect x={X - 14} y={Y - 30} width={WW + 28} height={16} fill="#8d7d6c" /></> : null}
            <svg x={X} y={Y} width={WW} height={WH} viewBox="0 0 1920 1080">{room(WALLS[i], i, main, lit)}{main ? null : <rect width={1920} height={1080} fill="#12141d" opacity={1 - lit} />}</svg>
            {z > 0 ? <><rect x={X} y={Y} width={WW} height={WH} fill="none" stroke="#000" strokeOpacity={0.4} strokeWidth={3} />{!main && lit < 0.5 ? <path d={`M${X + 30},${Y + WH} L${X + 110},${Y} h30 L${X + 60},${Y + WH} Z`} fill="#9fb4d8" opacity={0.08} /> : null}</> : null}
          </g>;
        })}
      </g>
    </Svg>
    {S.on('stays') ? <div style={{position: 'absolute', left: 0, right: 0, top: 892, textAlign: 'center', fontFamily: FONT, fontSize: 54, fontWeight: 800, color: C.text, opacity: S.ease('stays', 14), transform: `translateY(${(1 - S.sp('stays')) * 24}px)`}}><span style={{fontFamily: mono, color: C.gold, fontSize: 48}}>guessing_game 1.0.1</span>&nbsp; you can't delete it</div> : null}
  </>);
};

// ------------------------------------------------------------------ S0002 Title
export const S0002: React.FC = () => {
  const S = useS();
  const close = smooth(interpolate(S.f, [4, 18], [0, 1], CL)), open = smooth(interpolate(S.f, [30, 54], [0, 1], CL));
  const face = smooth(interpolate(S.f, [38, 62], [0, 1], CL)), cool = interpolate(S.f, [34, 120], [0, 1], CL);
  const k = lerp(0.2, 1, face), cy = lerp(690, 520, face), shake = S.f > 17 && S.f < 25 ? 4 * Math.sin(S.f * 2.6) * (25 - S.f) / 8 : 0;
  const top = lerp(lerp(60, 622, close), -560, open), low = lerp(0, 620, smooth(interpolate(S.f, [36, 62], [0, 1], CL)));
  const wax = mix('#d0572c', '#6b2420', cool), r = lerp(390, 420, face);
  const plate = (y: number, up: boolean) => <g transform={`translate(960,${y})`}>
    {up ? <><rect x={-95} y={-900} width={190} height={820} fill="#aab1bd" /><rect x={-95} y={-900} width={56} height={820} fill="#fff" opacity={0.28} /></> : null}
    <path d={`M-500,-100 A500,90 0 0 1 500,-100 L500,60 A500,90 0 0 1 -500,60 Z`} fill={STEEL} /><path d="M-500,-100 L-500,60 A500,90 0 0 0 -260,137 L-260,-23 Z" fill="#fff" opacity={0.16} /><path d="M500,-100 L500,60 A500,90 0 0 1 300,132 L300,-28 Z" fill="#000" opacity={0.22} /><path d="M-500,-100 A500,90 0 0 1 500,-100 A500,90 0 0 1 -500,-100 Z" fill={up ? '#a9b0bc' : '#646c7a'} />
    {[-380, -130, 130, 380].map(q => <circle key={q} cx={q} cy={62 + 72 * Math.sqrt(1 - (q / 500) ** 2)} r={9} fill="#2b2e36" />)}
  </g>;
  return (<>
    <Svg>
      <Room wall="#2a2430" y={900} lx={960} ly={520} light={1 + 0.5 * (1 - cool)} />
      <g transform={`translate(0,${low + shake})`}>{plate(820, false)}</g>
      <g transform={`translate(960,${cy + shake}) scale(1,${k})`}>
        {face < 1 ? <ellipse cx={0} cy={24 * (1 - face) / k} rx={r} ry={r} fill={dk(wax, 0.35)} /> : null}
        <circle r={r * 1.18} fill={wax} opacity={0.14 * (1 - cool) + 0.05} />
        <DiscFace x={0} y={0} r={r} wax={wax} labelR={0.62} grooves labelColor={open > 0 ? '#efe0b8' : '#e0a568'} label={open > 0 ? <g>
          <circle r={r * 0.55} fill="none" stroke={RUST} strokeWidth={3} opacity={0.7} />
          <text x={0} y={-42} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={104} fill={INK} letterSpacing={-2}>Pressed</text>
          <text x={0} y={106} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={104} fill={RUST} letterSpacing={-2}>for Good</text>
          <path d="M-100,146 H100" stroke={INK} strokeWidth={4} opacity={0.5} />
        </g> : <g />} />
      </g>
      <g transform={`translate(0,${shake})`}>{top > -480 ? plate(top, true) : null}</g>
      <Steam x={960} y={680} w={860} t={(S.f - 30) / 30} n={18} s={1.5} life={1.8} />
    </Svg>
    <div style={{position: 'absolute', left: 0, right: 0, top: 958, textAlign: 'center', fontFamily: FONT, fontSize: 42, fontWeight: 600, color: C.text, opacity: S.ease('sub', 16), transform: `translateY(${(1 - S.sp('sub')) * 20}px)`}}>preparing and publishing a Rust library</div>
  </>);
};

// ------------------------------------------------------------------ S0101 dev and release
export const S0101: React.FC = () => {
  const S = useS();
  const a = S.ease('build', 24), tl = S.lin('dev', 12), tr = S.lin('rel', 30);
  const cut = S.lin('dev', 16, 4), out1 = S.sp('dev', 20, {damping: 11});
  const REL = S.at('opt') - S.at('rel'), done = REL - 16; // the press opens just before "optimized"
  const down = smooth(S.lin('rel', 16, 22)) * (1 - smooth(S.lin('opt', 14, -18))), heat = S.lin('rel', 20, 24) * (1 - S.lin('opt', 40, -10));
  const out2 = smooth(S.lin('opt', 20, -6)), spin = S.f * (S.on('dev') ? 7 : 0), run = (S.on('dev') && S.f < S.at('dev', 34)) || (S.on('rel') && S.f < S.at('rel', done)) ? 1 : 0;
  const tape = (pts: string, len: number, p: number, dir: number) => p > 0 ? <g><path d={pts} fill="none" stroke="#5a3626" strokeWidth={13} strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - p)} /><path d={pts} fill="none" stroke="#a87a55" strokeWidth={4} strokeDasharray="22 26" strokeDashoffset={dir * S.f * 9 * run} opacity={p >= 1 ? 0.9 : 0} /></g> : null;
  const lit = S.ease('prof', 14), you = S.ease('you', 16), ppl = S.ease('people', 16);
  const TX = 400, TY = 728, ts = 25, g = termGeom(TX, TY, ts);
  return (<>
    <Svg>
      <rect x={60} y={640} width={1800} height={12} rx={6} fill="#3a3f4c" /><rect x={60} y={640} width={1800} height={3} fill="#fff" opacity={0.12} />
      {tape(`M860,318 C760,290 ${650 - 72 * cut},300 ${612 - 72 * cut},384`, 340, tl, 1)}{tape('M1060,318 C1150,296 1200,300 1250,330', 240, tr, -1)}
      {/* pools of light behind the two machines */}
      <Pool x={440} y={500} rx={460} ry={300} o={0.6 * you * (1 - 0.75 * ppl)} /><Pool x={1450} y={470} rx={480} ry={330} o={0.6 * ppl} />
      <g opacity={a} transform={`translate(0,${(1 - a) * 30})`}>
        <Reel x={960} y={350} r={118} rot={S.f * (run ? 6 : 0.6)} full={lerp(0.95, 0.8, S.lin('dev', 200))} />
        <rect x={905} y={490} width={110} height={54} rx={8} fill="#efe7d2" /><Tx x={960} y={528} s={34} c={INK} m>src</Tx>
        <path d="M930,600 L990,600 L1010,640 L910,640 Z" fill="#4b5260" /><rect x={950} y={544} width={20} height={60} fill="#4b5260" />
        <Lathe x={500} y={638} s={1} spin={spin} cut={cut} disc={out1 < 0.1} />
        <Press x={1400} y={638} s={0.93} down={down} heat={heat} disc={out2 < 0.02} />
      </g>
      {out1 > 0.01 ? <g transform={`translate(${lerp(500, 180, out1)},${lerp(510, 548, out1)}) scale(${lerp(0.6, 1, Math.min(1, out1))}) rotate(${lerp(-60, -8, out1)})`}><DiscFace x={0} y={0} r={90} rec="blank" wax="#3b3f4a" label={<g><path d="M-22,-6 q10,-8 20,0 t22,0" stroke={INK} strokeWidth={3} fill="none" /><Tx x={0} y={20} s={17} c={INK}>test</Tx></g>} /></g> : null}
      {out2 > 0.01 ? <g transform={`translate(${lerp(1400, 1746, out2)},${lerp(530, 534, out2)})`}><DiscFace x={0} y={0} r={104} rec="gg" rot={-30 + 30 * out2} /></g> : null}
      {S.on('opt', -18) ? <Steam x={1400} y={520} w={300} t={(S.f - S.at('opt', -18)) / 30} n={9} s={0.7} /> : null}
    </Svg>
    <H at="build">Two ways to build</H>
    <TerminalCard x={TX} y={TY} s={ts} at="build" d={30} cmd="cargo build" rows={4} w={1120} lines={[{t: FIN_DEV, at: 'dev', d: 24}, {t: '$ cargo build --release', at: 'rel', d: -4}, {t: FIN_REL, at: 'opt', d: -12}]}>
      {S.on('rel', -4) ? <div style={{position: 'absolute', left: g.colX(0) - TX, top: g.lineTop(2) - TY, lineHeight: `${g.lh}px`, fontFamily: mono, fontSize: ts, color: C.green}}>$</div> : null}
      {[{l: 1, c0: 14, c1: 17}, {l: 3, c0: 14, c1: 21}].map(q => lit > 0 ? <div key={q.l} style={{position: 'absolute', left: g.colX(q.c0) - TX - 5, top: g.lineTop(q.l) - TY + 2, width: ((q.c1 - q.c0) * g.cw + 10) * lit, height: g.lh - 4, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.14), borderRadius: 7, boxSizing: 'border-box'}} /> : null)}
    </TerminalCard>
    <Lab x={TX + 8} y={976} s={20} o={S.ease('dev', 12, 30)}>output trimmed; times vary, yours will differ</Lab>
    <Lab x={300} y={662} s={30} w={400} center c={C.gold} o={you}>for you, while it changes</Lab>
    <Lab x={1180} y={662} s={30} w={440} center c={C.gold} o={ppl}>for the people who run it</Lab>
  </>);
};

// ------------------------------------------------------------------ S0102 opt-level
/** A disc whose grooves come from the rings effect, with its own label and arm, seen from above. */
const RaceDisc: React.FC<{x: number; y: number; r: number; lvl: number; rot: number; p: number; o: number}> = ({x, y, r, lvl, rot, p, o}) => {
  // the arm swings about a pivot at the top right; its length reaches the groove along the 45° line
  const q = lerp(r * 0.97, r * 0.4, p), th = -0.12, tx = x + q * Math.cos(th), ty = y + q * Math.sin(th), px = x + r * 1.28, py = y - r * 0.92;
  return <>
    <Fx x={x - r} y={y - r} w={2 * r} h={2 * r} effects={[rings({colors: ['#15161b', '#2c2f38', '#15161b', '#23252d'], thickness: 4.5, gap: 0, maskToSourceAlpha: true})]}><div style={{width: 2 * r, height: 2 * r, borderRadius: r, background: VINYL}} /></Fx>
    <Svg><DiscFace x={x} y={y} r={r} rot={rot} grooves={false} labelColor={lvl ? '#e6ac3f' : '#9aa3b5'} label={<g><text x={0} y={r * 0.115} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={r * 0.36} fill={INK}>{lvl}</text></g>} />
      <circle cx={px + 4} cy={py + 8} r={34} fill="#000" opacity={0.4} /><circle cx={px} cy={py} r={34} fill="#4b5260" /><circle cx={px} cy={py} r={20} fill={STEEL} />
      <line x1={px} y1={py} x2={tx + 10} y2={ty - 16} stroke="#d5d9e2" strokeWidth={11} strokeLinecap="round" /><line x1={px} y1={py} x2={px + (px - tx) * 0.16} y2={py + (py - ty) * 0.16} stroke={STEEL} strokeWidth={24} strokeLinecap="round" />
      <g transform={`translate(${tx},${ty}) rotate(${Math.atan2(ty - py, tx - px) * 180 / Math.PI - 90})`}><rect x={-13} y={-34} width={26} height={42} rx={5} fill={RUST} /><rect x={-13} y={-34} width={9} height={42} rx={4} fill="#fff" opacity={0.25} /></g></Svg>
  </>;
};
export const S0102: React.FC = () => {
  const S = useS();
  const t0 = S.at('loop', 4), L0 = 58, L3 = 15; // 1.9 s and 0.5 s at 30 frames a second
  const p0 = clamp01((S.f - t0) / L0), p3 = clamp01((S.f - t0) / L3);
  const up = smooth(S.lin('many', 24)), discs = S.ease('many', 24, 14);
  const sweep = S.on('hard') ? Math.min(4, (S.f - S.at('hard')) / 14) : -1;
  const X = [560, 1360], Y = 590, r = 225;
  const fig = (x: number, at: string, lab: string, v: string, c: string) => S.on(at) ? <div style={{position: 'absolute', left: x, top: 610, width: 420, textAlign: 'center', opacity: S.ease(at, 10), transform: `translateY(${(1 - S.sp(at)) * 24}px)`}}>
    <div style={{fontFamily: mono, fontSize: 92, fontWeight: 700, color: c}}>{v}</div><div style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.dim}}>{lab}</div></div> : null;
  return (<>
    <H at={0} sub={S.on('many') ? undefined : 'how hard the compiler works to make the program fast'}><span style={{fontFamily: mono}}>opt-level</span></H>
    {up < 1 ? <div style={{position: 'absolute', inset: 0, opacity: 1 - up, transform: `translateY(${-60 * up}px)`}}>
      {[0, 1, 2, 3].map(i => { const e = S.sp('range', i * 5), on = sweep >= i; const w = 310; return S.on('range', i * 5) ? <div key={i} style={{position: 'absolute', left: 310 + i * 330, top: 330, width: w, height: 230, opacity: Math.min(1, e * 1.5), transform: `translateY(${(1 - e) * 30}px)`}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 20, background: C.panel, border: `3px solid ${on ? C.gold : C.line}`}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 18, textAlign: 'center', fontFamily: mono, fontSize: 104, fontWeight: 700, color: on ? C.gold : C.dim}}>{i}</div>
        {/* passes over the code: more work at each level */}
        <div style={{position: 'absolute', left: 30, right: 30, bottom: 30, display: 'flex', gap: 10, justifyContent: 'center'}}>{i === 0 ? <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim, lineHeight: '18px'}}>no extra work</div> : Array.from({length: i * 2}, (_, j) => <div key={j} style={{width: 28, height: 18, borderRadius: 5, background: sweep >= i + j / (i * 2) - 0.02 ? C.gold : C.line}} />)}</div>
      </div> : null; })}
      {fig(420, 'six', 'to build, level 0', '5.8 s', C.text)}{fig(1080, 'nine', 'to build, level 3', '8.8 s', C.text)}
      {S.on('takes') ? <Lab x={700} y={800} w={520} center s={26} o={S.ease('takes', 14)}>one larger program, built from nothing</Lab> : null}
      {S.on('six') ? <Lab x={700} y={840} w={520} center s={24} o={S.ease('six', 14, 10)}>measured on one laptop</Lab> : null}
    </div> : null}
    {discs > 0 ? <div style={{position: 'absolute', inset: 0, opacity: 1}}>
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${(1 - discs) * 620}px)`}}>
        {[0, 1].map(i => <RaceDisc key={i} x={X[i]} y={Y} r={r} lvl={i * 3} rot={((i ? p3 : p0) - 1) * (i ? L3 : L0) * 6.2} p={i ? p3 : p0} o={1} />)}
      </div>
      <div style={{position: 'absolute', left: 100, top: 222, fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.dim, opacity: discs}}>a small loop, run twice at its true speed</div>
      {[0, 1].map(i => { const p = i ? p3 : p0, L = i ? L3 : L0, s = Math.max(0, Math.min(L, S.f - t0)) / 30, done = p >= 1; return S.on('loop', 4) ? <div key={i} style={{position: 'absolute', left: X[i] - 200, top: Y + 238, width: 400, textAlign: 'center', fontFamily: mono, fontSize: 64, fontWeight: 700, color: done ? (i ? C.green : C.gold) : C.dim}}>{done ? (i ? '0.5 s' : '1.9 s') : s.toFixed(1) + ' s'}</div> : null; })}
      {[{x: X[0], t: '[profile.dev] opt-level = 0', k: 13}, {x: X[1], t: '[profile.release] opt-level = 3', k: 17}].map((q, i) => S.on('def', i * 34) ? <div key={i} style={{position: 'absolute', left: q.x - 330, top: 938, width: 660, textAlign: 'center', fontFamily: mono, fontSize: 31, fontWeight: 700, opacity: S.ease('def', 12, i * 34), transform: `translateY(${(1 - S.sp('def', i * 34)) * 20}px)`}}><span style={{color: C.teal}}>{q.t.slice(0, q.k)}</span><span style={{color: '#f3e6c8'}}>{q.t.slice(q.k, -1)}</span><span style={{color: C.gold}}>{q.t.slice(-1)}</span></div> : null)}
      <Lab x={1590} y={236} s={22} o={S.ease('loop', 12)}>measured on one laptop</Lab>
    </div> : null}
  </>);
};

// ------------------------------------------------------------------ S0103 Change one line (pause)
export const S0103: React.FC = () => {
  const S = useS(), dim = useGapDim(0.2);
  const a = S.ease('over', 20), v1 = S.sp('one', 22, {damping: 9, stiffness: 170}), lit1 = S.ease('one', 12, 16) * (1 - S.lin('q', 12)), lit3 = S.ease('still', 14), near = S.ease('near', 14);
  const LX = 400, RX = 1520;
  const flag = (x: number, t: string, d: number) => S.on('sep', d) ? <div style={{position: 'absolute', left: x - 260, top: 872, width: 520, textAlign: 'center', opacity: S.ease('sep', 10, d), transform: `translateY(${(1 - S.sp('sep', d)) * 20}px)`}}><Chip mono color={C.gold} size={30}>{t}</Chip></div> : null;
  return (<>
    <H at="over">Change one line</H>
    <div style={{position: 'absolute', inset: 0, opacity: dim}}>
      <Svg>
        <g opacity={a}>
          <rect x={120} y={544} width={560} height={10} rx={5} fill="#3a3f4c" /><rect x={1240} y={544} width={560} height={10} rx={5} fill="#3a3f4c" />
          <Lathe x={LX} y={542} s={0.82} spin={Math.min(S.f, S.at('q')) * 2} cut={0.3} /><Press x={RX} y={542} s={0.64} down={0} />
          <Dial x={LX} y={704} r={84} v={Math.max(0, Math.min(1.08, v1))} lit={lit1} /><Dial x={RX} y={704} r={84} v={3} lit={lit3} />
        </g>
      </Svg>
      <Lab x={LX - 290} y={676} s={38} mono c={C.text} o={a}>dev</Lab><Lab x={RX + 142} y={676} s={38} mono c={C.text} o={a}>release</Lab>
      {S.on('slow') ? <div style={{position: 'absolute', left: LX + 146, top: 664, fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim, opacity: S.ease('slow', 12) * Math.max(1 - S.lin('one', 10), near), width: 190}}>the loop runs in<br /><span style={{fontFamily: mono, fontSize: 46, fontWeight: 700, color: near > 0.5 ? C.green : C.gold}}>{near > 0.5 ? '0.5 s' : '1.9 s'}</span></div> : null}
    </div>
    <div style={{position: 'absolute', inset: 0, opacity: Math.max(dim, 0.8)}}>
      <TomlCard x={734} y={262} s={40} w={452} at="toml" code={TOML_ONE} type="toml" typeDur={Math.max(30, S.at('one', 16) - S.at('toml'))} />
      {S.on('others') ? <Lab x={734} y={470} w={452} center s={26} o={S.ease('others', 12)}>every other default stays</Lab> : null}
    </div>
    {flag(LX, 'dev: -C opt-level=1', 0)}{flag(RX, 'release: -C opt-level=3', 12)}
    {S.on('near') ? <Lab x={690} y={836} w={540} center s={28} o={near} c={C.text}>On this loop, level 1 is already about as quick as level 3.<br /><span style={{fontSize: 22, color: C.dim}}>measured on one laptop</span></Lab> : null}
    <Question at="q" x={420} y={836} w={1080}>What level does <span style={{fontFamily: mono, color: C.blue}}>cargo build --release</span> use now?</Question>
    <Ring x={960} y={670} />
  </>);
};
void rustGeom; void In; void Sleeve;
