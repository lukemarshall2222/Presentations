// When optimization bites (S0201 to S0205).
import React from 'react';
import {C, FONT, MONO, H, rgba, useS, In, Ring} from '../kit';
import {Illus} from '../fx';
import {V, CODE} from '../values';
import {mkProj, camMix, Floor, BackWall, Layer, Cam, Proj, V3, Box} from '../world';
import {Drone, TagAt, TentTag, Label, Rig, Sweeper, Crate} from '../props';
import {Code, Pane, Steps, clamp01, ez, li, since, smooth, along, lerp, colourSvg, colour as colourSpans, pop, SYN} from '../motifs';

// ================================================================ S0201 Footprints out of order
const L8 = V.lines8 as string[], FP = V.footprints as number[];
export const S0201: React.FC = () => {
  const S = useS();
  const pr = mkProj({tx: 4.6, tz: 4.4, dist: 11.2, pitch: 60, fov: 44, cx: 680, cy: 600});
  const LZ = (i: number) => 1.5 + i * 0.82, X0 = 0.4, FS = 0.42;
  const stepDur = (S.at('gone') - S.at('steps')) / 7.6;
  const k = S.on('steps') ? clamp01(since(S, 'steps') / (stepDur * 7)) * 7 : 0; // footprints so far (fractional)
  const fpX = (l: number) => X0 + 6.3 + (l % 2) * 0.6; // where on line l the footprint lands
  const at = (j: number): [number, number] => [fpX(FP[j] - 1), LZ(FP[j] - 1)];
  let dx: number, dz: number;
  const goneT = ez(S, 'gone', 30);
  const hook: [number, number] = [11, 6.6];
  if (!S.on('steps')) [dx, dz] = [2.0, -0.6];
  else if (k < 7) { const j = Math.floor(k), u = smooth(k - j); const a = j === 0 ? [2.0, -0.6] : at(j - 1), b = at(Math.min(6, j)); dx = lerp(a[0], b[0], u); dz = lerp(a[1], b[1], u); }
  else { const a = at(6); dx = lerp(a[0], hook[0] - 2.3, goneT); dz = lerp(a[1], hook[1] + 0.1, goneT); }
  const vanish = li(S, 'regs', 20, 10);
  const hk = pr.p(hook[0] - 0.4 + 0.18, 1.5, hook[1]);
  return <>
    <BackWall pr={pr} />
    <Floor pr={pr} ppu={130} x0={-3} x1={14} z0={-2} z1={11} plates={false} stencils={false}>
      {L8.map((l, i) => <g key={i} opacity={i === 5 ? 1 - 0.75 * vanish : 1}>
        <text x={X0 - 0.2} y={LZ(i)} textAnchor="end" fontFamily={MONO} fontWeight={700} fontSize={FS} fill={C.addr}>{i + 1}</text>
        <text x={X0} y={LZ(i)} fontFamily={MONO} fontWeight={700} fontSize={FS} style={{whiteSpace: 'pre'}}>{colourSvg(l)}</text>
        {i === 5 ? <line x1={X0} x2={X0 + l.length * FS * 0.6} y1={LZ(i) - 0.15} y2={LZ(i) - 0.15} stroke={C.red} strokeWidth={0.04} opacity={vanish} /> : null}
      </g>)}
      {/* the route between footprints, and the footprints themselves */}
      {FP.map((l, j) => { if (k < j + 0.6) return null; const [x, z] = at(j); const prev = j ? at(j - 1) : null;
        return <g key={j}>
          {prev ? <line x1={prev[0]} y1={prev[1] - 0.15} x2={x} y2={z - 0.15} stroke={C.yellow} strokeWidth={0.05} strokeDasharray="0.15 0.1" opacity={0.8} /> : null}
          <ellipse cx={x} cy={z - 0.15} rx={0.32} ry={0.32} fill={rgba(C.yellow, 0.22)} stroke={C.yellow} strokeWidth={0.05} />
          <text x={x} y={z - 0.01} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={0.36} fill={C.yellow}>{j + 1}</text>
        </g>; })}
      {/* the variable rack: three hooks */}
      <rect x={hook[0] - 0.9} y={hook[1] - 0.12} width={2.6} height={0.24} rx={0.05} fill="#2a3037" />
    </Floor>
    <Layer>
      {/* the rack's post and hooks, x empty */}
      {['x', 'y', 'z'].map((v, i) => { const p = pr.p(hook[0] - 0.4 + i * 0.85, 1.5, hook[1]), b = pr.p(hook[0] - 0.4 + i * 0.85, 0, hook[1]), s = p[2];
        return <g key={v}>
          <line x1={b[0]} y1={b[1]} x2={p[0]} y2={p[1]} stroke="#56616c" strokeWidth={0.08 * s} />
          <path d={`M ${p[0]} ${p[1]} q ${0.18 * s} 0 ${0.18 * s} ${0.18 * s}`} fill="none" stroke="#c9d2da" strokeWidth={0.04 * s} />
          <text x={p[0]} y={p[1] - 0.15 * s} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={Math.max(26, 0.3 * s)} fill={C.text}>{v}</text>
          {v !== 'x' ? <TentTag x={p[0] + 0.18 * s} y={p[1] + 0.75 * s} h={Math.max(32, 0.45 * s)} t={v === 'y' ? '12' : '16'} /> : null}
        </g>; })}
      <Drone pr={pr} x={dx} y={1.6} z={dz} spot={[dx, dz]} k={0.9} />
    </Layer>
    {S.on('gone', 24) ? <div style={{position: 'absolute', left: hk[0] - 70, top: hk[1] + 0.12 * hk[2], opacity: li(S, 'gone', 10, 24), transform: `rotate(${4 * Math.sin(since(S, 'gone', 24) / 9) * Math.exp(-since(S, 'gone', 24) / 40)}deg)`, transformOrigin: '50% 0',
      background: '#eef0ea', color: '#20262c', fontFamily: FONT, fontWeight: 800, fontSize: 26, padding: '6px 12px', borderRadius: 6, whiteSpace: 'nowrap', boxShadow: '0 8px 20px rgba(0,0,0,0.5)'}}>optimized out</div> : null}
    <Illus at="steps" d={10} x={1290} y={656} t="order: for example" />
    {S.on('steps') ? <Label x={1290} y={600} mono s={28} c={C.yellow}>lines visited: {FP.slice(0, Math.min(7, Math.floor(k + 0.4))).join(' ')}</Label> : null}
    <Pane at="steps" x={1290} y={210} w={540} s={28}>optimized: steps move, variables live in registers, unused ones vanish</Pane>
    <Pane at="gone" x={1290} y={322} w={540} s={28}>debugger: <span style={{fontFamily: MONO}}>x</span> = optimized out</Pane>
    <Pane at="fault" x={1290} y={402} w={540} s={28}><b>Almost never the compiler's fault.</b></Pane>
    <Pane at="ub" x={1290} y={482} w={540} s={28}>Undefined behaviour: each compiler may choose.</Pane>
    <Illus x={1640} y={975} t="illustration" />
    <H>Faster, and harder to follow</H>
  </>;
};

// ================================================================ the rail cart (S0202, S0204)
const TRACK = {cx: 7.2, cz: 3.6, rx: 3.0, rz: 2.1};
const tAt = (u: number): [number, number] => [TRACK.cx + TRACK.rx * Math.cos(2 * Math.PI * u - Math.PI / 2), TRACK.cz + TRACK.rz * Math.sin(2 * Math.PI * u - Math.PI / 2) * -1];
const TAG: [number, number] = [TRACK.cx, TRACK.cz + TRACK.rz + 0.85];
const Track: React.FC = () => <g>
  <ellipse cx={TRACK.cx} cy={TRACK.cz} rx={TRACK.rx + 0.18} ry={TRACK.rz + 0.18} fill="none" stroke="#7d8995" strokeWidth={0.06} />
  <ellipse cx={TRACK.cx} cy={TRACK.cz} rx={TRACK.rx - 0.18} ry={TRACK.rz - 0.18} fill="none" stroke="#7d8995" strokeWidth={0.06} />
  {Array.from({length: 48}, (_, i) => { const a = (i / 48) * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a);
    return <line key={i} x1={TRACK.cx + (TRACK.rx - 0.3) * c} y1={TRACK.cz + (TRACK.rz - 0.3) * s} x2={TRACK.cx + (TRACK.rx + 0.3) * c} y2={TRACK.cz + (TRACK.rz + 0.3) * s} stroke="#4a3c2c" strokeWidth={0.09} />; })}
  <ellipse cx={TRACK.cx} cy={TRACK.cz} rx={TRACK.rx + 0.18} ry={TRACK.rz + 0.18} fill="none" stroke="#9aa6b2" strokeWidth={0.05} />
  <ellipse cx={TRACK.cx} cy={TRACK.cz} rx={TRACK.rx - 0.18} ry={TRACK.rz - 0.18} fill="none" stroke="#9aa6b2" strokeWidth={0.05} />
</g>;
/** The cart, the flag's tag, the interrupt arm and the message panel. u: laps run (0 = at the tag); card: the card's value or null. */
const CartScene: React.FC<{pr: Proj; u: number; card: number | null; cardOff?: number; flag: number; arm: number; msg: number; reading: number; readCard: boolean}> = ({pr, u, card, cardOff = 0, flag, arm, msg, reading, readCard}) => {
  const [x, z] = tAt(u + 0.5), [x2, z2] = tAt(u + 0.5 + 0.004);
  const yaw = Math.atan2(-(z2 - z), x2 - x);
  const top = pr.p(x, 0.62, z), s = top[2];
  const tg = pr.p(TAG[0], 0, TAG[1]);
  const armBase = pr.p(TAG[0] + 1.3, 0, TAG[1] + 0.2), armTop = pr.p(TAG[0] + 1.3, 1.8, TAG[1] + 0.2);
  const ang = lerp(-70, 18, arm);
  const panel = pr.p(TRACK.cx - 0.4, 2.1, TRACK.cz - 0.6), ps = panel[2];
  const panelB = pr.p(TRACK.cx - 0.4, 0, TRACK.cz - 0.6);
  return <Layer>
    {/* the message panel on its post */}
    <line x1={panelB[0]} y1={panelB[1]} x2={panel[0]} y2={panel[1]} stroke="#56616c" strokeWidth={0.1 * ps} />
    <rect x={panel[0] - 1.7 * ps} y={panel[1] - 0.55 * ps} width={3.4 * ps} height={0.8 * ps} rx={0.1 * ps} fill={msg > 0 ? rgba(C.teal, 0.25 + 0.6 * msg) : '#14181c'} stroke="#3d454e" strokeWidth={3} />
    <text x={panel[0]} y={panel[1] - 0.03 * ps} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={Math.max(24, 0.3 * ps)} fill={msg > 0 ? '#e9fffb' : '#66717c'} style={{whiteSpace: 'pre'}}>Interrupt occurred!</text>
    {/* the flag's tag */}
    <TentTag x={tg[0]} y={tg[1]} h={Math.max(46, 0.75 * tg[2])} t={String(flag)} sub="global" />
    {/* the interrupt arm */}
    <line x1={armBase[0]} y1={armBase[1]} x2={armTop[0]} y2={armTop[1]} stroke="#56616c" strokeWidth={0.12 * armTop[2]} />
    <g transform={`translate(${armTop[0]},${armTop[1]}) rotate(${ang})`}>
      <rect x={-0.06 * armTop[2]} y={-0.06 * armTop[2]} width={1.4 * armTop[2]} height={0.12 * armTop[2]} rx={0.05 * armTop[2]} fill={C.red} />
      <circle r={0.11 * armTop[2]} fill="#3d454e" />
    </g>
    <text x={armTop[0] - 0.2 * armTop[2]} y={armTop[1] - 0.3 * armTop[2]} textAnchor="end" fontFamily={FONT} fontWeight={800} fontSize={28} fill={C.red}>interrupt</text>
    {/* the cart, with its card clipped to the front */}
    <Box pr={pr} x={x} y={0.12} z={z} w={0.9} h={0.42} d={0.6} c="#5d6b78" yaw={yaw} />
    {reading > 0 ? <line x1={top[0]} y1={top[1]} x2={readCard ? top[0] : tg[0]} y2={readCard ? top[1] - 0.6 * s : tg[1] - 0.6 * tg[2]} stroke={C.yellow} strokeWidth={3} strokeDasharray="8 6" opacity={reading} /> : null}
    {card !== null ? <g transform={`translate(${top[0]},${top[1] - 0.3 * s + cardOff * 4 * s}) rotate(${cardOff * 70})`} opacity={1 - cardOff}>
      <rect x={-0.32 * s} y={-0.55 * s} width={0.64 * s} height={0.5 * s} rx={0.05 * s} fill="#eef0ea" stroke="#9aa3ab" strokeWidth={2} />
      <text x={0} y={-0.17 * s} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={Math.max(26, 0.36 * s)} fill="#20262c">{card}</text>
      <rect x={-0.1 * s} y={-0.62 * s} width={0.2 * s} height={0.12 * s} fill="#9aa3ab" />
    </g> : null}
  </Layer>;
};
const LAP = 66; // frames a lap
export const S0202: React.FC = () => {
  const S = useS();
  const pr = mkProj({tx: 7.2, tz: 3.4, dist: 8.6, pitch: 40, fov: 44, cx: 1330, cy: 640});
  const u = S.on('loop') ? since(S, 'loop') / LAP : 0;
  const onceAt = S.at('once'), uOnce = Math.ceil((onceAt - S.at('loop')) / LAP); // the card is filled at the first pass after {once}
  const cardFrom = S.at('loop') + uOnce * LAP;
  const hasCard = S.f >= cardFrom;
  const flag = S.on('flip', 14) ? 1 : 0;
  const frac = u - Math.floor(u), passing = S.on('loop') && (frac < 0.08 || frac > 0.97) ? 1 : 0;
  const hl = S.on('never') ? [7] : S.on('flip') ? [1] : S.on('once') ? [5, 6] : S.on('opt') ? [5, 6, 7] : S.on('loop') ? [5, 6] : S.on('isr') ? [0, 1] : [];
  return <>
    <BackWall pr={pr} />
    <Floor pr={pr} ppu={90} x0={-4} x1={16} z0={-8} z1={10} plates={false} stencils={false}><Track /></Floor>
    <CartScene pr={pr} u={u} card={hasCard ? 0 : null} flag={flag} arm={ez(S, 'flip', 14)} msg={0} reading={passing} readCard={hasCard} />
    <Code x={100} y={230} w={700} text={CODE.flag} s={27} hl={hl} />
    {S.on('once') ? <Label x={1060} y={890} s={26} c={C.dim} o={li(S, 'once', 10)}>optimized: read once, kept on a card</Label> : null}
    {S.on('never') ? <Label x={1180} y={180} s={28} c={C.red} o={li(S, 'never', 10)}>never prints</Label> : null}
    <Illus x={1640} y={975} t="illustration" />
    <H>The flag that vanished</H>
  </>;
};

// ================================================================ S0203 Pause: one word
const FLAGL = CODE.flag.split('\n');
export const S0203: React.FC = () => {
  const S = useS();
  const slot = <span style={{display: 'inline-block', width: 230, height: 40, verticalAlign: 'middle', border: `3px dashed ${C.yellow}`, borderRadius: 8, marginRight: 14, background: rgba(C.yellow, 0.08)}} />;
  return <>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <defs><radialGradient id="lamp1" cx="0.5" cy="0.45" r="0.55"><stop offset="0" stopColor="#f4f7fa" stopOpacity={0.16} /><stop offset="1" stopColor="#f4f7fa" stopOpacity={0} /></radialGradient></defs>
      <polygon points="770,0 850,0 1280,1000 340,1000" fill="#f4f7fa" opacity={0.035} />
      <ellipse cx={810} cy={600} rx={720} ry={430} fill="url(#lamp1)" />
      <rect x={770} y={0} width={80} height={28} rx={6} fill="#3d454e" />
    </svg>
    <Code x={250} y={250} w={1120} text={CODE.flag} s={34} lh={1.32} replace={{0: <>{slot}{colourSpans(FLAGL[0])}</>}} />
    <Pane at="mem" x={250} y={900} w={1120} s={34} center>Which one word makes the loop read the flag every time?</Pane>
    <Ring x={1640} y={560} r={90} />
    <Illus x={1640} y={975} t="illustration" />
    <H>Pause: one word</H>
  </>;
};

// ================================================================ S0204 Answer: volatile
export const S0204: React.FC = () => {
  const S = useS();
  const camA: Cam = {tx: 7.2, tz: 3.4, dist: 8.6, pitch: 40, fov: 44, cx: 1330, cy: 640}, camB: Cam = {tx: -3.2, tz: 4.6, dist: 11.5, pitch: 50, fov: 44, cx: 960, cy: 600};
  const pr = mkProj(S.on('pack') ? camMix(camA, camB, ez(S, 'pack', 40)) : camA);
  // the cart: the card falls away on {vol}; the next pass reads the real tag (1) and the panel lights
  const u = 1.6 + since(S, 't0') / LAP;
  const nPass = Math.ceil(1.6 + (S.at('vol', 28) - S.at('t0')) / LAP), passAt = S.at('t0') + Math.round((nPass - 1.6) * LAP); // the first pass at the tag once the card is gone
  const frac = u - Math.floor(u), passing = frac < 0.08 || frac > 0.97 ? 1 : 0;
  const lit = S.f >= passAt + 2 ? li(S, passAt + 2, 8) : 0;
  const cardOff = clamp01(since(S, 'vol', 10) / 18);
  // the two bays: globals (swept, chalked 0) and a function's locals (never swept)
  const GB = {x0: -8.5, x1: -4.5, z0: 3, z1: 6}, LB = {x0: -3.5, x1: 0.5, z0: 3, z1: 6};
  const sweepT = clamp01(since(S, 'glob') / 70);
  const swx = lerp(GB.x0 - 0.6, GB.x1 + 0.6, sweepT);
  const OLD = ['7', '5', '0', '-1', '88', '213', '40', '3', '19', '612', '2', '77'];
  const land = ez(S, 'layout', 26);
  return <>
    <BackWall pr={pr} />
    <Floor pr={pr} ppu={80} x0={-12} x1={16} z0={-8} z1={10} plates={false} stencils={false}>
      <Track />
      {[GB, LB].map((b, bi) => <g key={bi} opacity={li(S, 'pack', 16, 10)}>
        <rect x={b.x0} y={b.z0} width={b.x1 - b.x0} height={b.z1 - b.z0} fill={bi ? '#3b4148' : '#424a52'} />
        {Array.from({length: 5}, (_, i) => <line key={'a' + i} x1={b.x0 + i} x2={b.x0 + i} y1={b.z0} y2={b.z1} stroke={rgba(C.chalk, 0.5)} strokeWidth={0.04} />)}
        {Array.from({length: 4}, (_, i) => <line key={'b' + i} x1={b.x0} x2={b.x1} y1={b.z0 + i} y2={b.z0 + i} stroke={rgba(C.chalk, 0.5)} strokeWidth={0.04} />)}
        <text x={(b.x0 + b.x1) / 2} y={b.z0 - 0.3} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={0.42} fill={C.chalk}>{bi ? "a function's locals" : 'globals and statics'}</text>
      </g>)}
      {/* scuffs in the local bay */}
      {S.on('pack') ? Array.from({length: 9}, (_, i) => <ellipse key={i} cx={LB.x0 + 0.4 + ((i * 37) % 36) / 10} cy={LB.z0 + 0.3 + ((i * 53) % 25) / 10} rx={0.35} ry={0.12} fill="#22262a" opacity={0.6 * li(S, 'pack', 16, 10)} transform={`rotate(${i * 40} ${LB.x0 + 0.4 + ((i * 37) % 36) / 10} ${LB.z0 + 0.3 + ((i * 53) % 25) / 10})`} />) : null}
      {/* chalked zeros behind the sweeper */}
      {S.on('glob') ? Array.from({length: 12}, (_, i) => { const cx = GB.x0 + 0.5 + (i % 4), cz = GB.z0 + 0.62 + Math.floor(i / 4); return swx > cx + 0.2 ? <text key={i} x={cx} y={cz} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={0.5} fill={C.chalk}>0</text> : null; }) : null}
    </Floor>
    <CartScene pr={pr} u={u} card={cardOff < 1 ? 0 : null} cardOff={cardOff} flag={1} arm={1} msg={lit} reading={passing * (1 - li(S, 'pack', 10))} readCard={cardOff < 0.5} />
    <Layer>
      {/* old tags lying about in the local bay */}
      {S.on('pack') ? OLD.map((t, i) => { const cx = LB.x0 + 0.5 + (i % 4), cz = LB.z0 + 0.5 + Math.floor(i / 4); const p = pr.p(cx, 0, cz);
        return <TentTag key={i} x={p[0]} y={p[1]} h={Math.max(30, 0.42 * p[2])} t={t} rot={((i * 47) % 16) - 8} o={li(S, 'pack', 16, 16) * (i === 5 && land > 0 ? 1 - land : 1)} />; }) : null}
      {S.on('glob') ? <Sweeper pr={pr} x={swx} z={(GB.z0 + GB.z1) / 2} heading={0} /> : null}
      {S.on('layout') ? (() => { const cx = LB.x0 + 1.5, cz = LB.z0 + 1.5; const p = pr.p(cx + 0.5, 0, cz + 0.6);
        return <g><Crate pr={pr} x={cx} y={lerp(2.5, 0, land)} z={cz} w={0.7} h={0.45} d={0.7} c="#7d8995" />
          {land > 0.95 ? <TentTag x={p[0]} y={p[1]} h={Math.max(52, 0.6 * p[2])} t={OLD[5]} sub="count" /> : null}</g>; })() : null}
    </Layer>
    <Code x={100} y={230} w={700} text={CODE.flag} s={27} out="pack" hl={[0]} replace={{0: <><span style={{color: SYN.kw, background: rgba(C.yellow, 0.25), borderRadius: 6, padding: '0 4px', display: 'inline-block', transform: `translateY(${(1 - ez(S, 'vol', 12)) * -60}px)`, opacity: li(S, 'vol', 6)}}>volatile</span> {colourSpans(FLAGL[0])}</>}} />
    <Pane at="vol" d={20} x={100} y={760} w={700} s={28} out="pack"><span style={{fontFamily: MONO, color: SYN.kw}}>volatile</span>: this can change behind your back; read it every time</Pane>
    <Pane at="glob" d={20} x={100} y={830} s={28}>global or <span style={{fontFamily: MONO}}>static</span>: starts at 0</Pane>
    <Pane at="loc" x={1060} y={830} s={28}>local: starts as whatever was there</Pane>
    <Illus x={1640} y={975} t="illustration" />
    <H>Answer: volatile</H>
  </>;
};

// ================================================================ S0205 Four ways to poke it
const PROBES = [<>mark shared variables <span style={{fontFamily: MONO}}>volatile</span></>, 'make suspects global for now (they start at 0)', 'add spare room at the ends of arrays', 'slow it down'];
export const S0205: React.FC = () => {
  const S = useS();
  const pr = mkProj({tx: 4.6, tz: 4.6, dist: 11, pitch: 27, fov: 44, cx: 600, cy: 690});
  const rigP = pr.p(2.4, 0, 2.6), rs = rigP[2];
  const fixed = S.on('p3', 40);
  const lamp = fixed ? 1 - li(S, 'p3', 8, 40) : 1;
  const swing = ['p1', 'p2', 'p3', 'p4'].map(k => ez(S, k, 22));
  // the array row on the floor: six squares, then (after the third probe) a spare, then the neighbour
  const AX = 0.8, AZ = 5.4, spare = ez(S, 'p3', 20, 16);
  const nbX = AX + 6 + spare;
  const hit1 = S.on('p1', 6) && !S.on('p3', 16);
  const hit2 = S.on('p3', 36);
  return <>
    <BackWall pr={pr} />
    <Floor pr={pr} ppu={90} x0={-4} x1={16} z0={-8} z1={10} plates={false} stencils={false}>
      {Array.from({length: 6}, (_, i) => <g key={i}><rect x={AX + i} y={AZ} width={1} height={1} fill="#424a52" stroke={C.chalk} strokeWidth={0.04} />
        <text x={AX + i + 0.5} y={AZ + 0.62} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={0.3} fill={C.chalk}>[{i}]</text></g>)}
      <text x={AX} y={AZ - 0.25} fontFamily={MONO} fontWeight={700} fontSize={0.4} fill={C.chalk}>buf</text>
      {spare > 0 ? <rect x={AX + 6} y={AZ} width={spare} height={1} fill={rgba(C.teal, 0.35)} stroke={C.teal} strokeWidth={0.05} /> : null}
      <rect x={nbX} y={AZ} width={1} height={1} fill="#4d4f3e" stroke={C.chalk} strokeWidth={0.04} />
      <text x={nbX + 0.5} y={AZ + 0.62} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={0.3} fill={C.chalk}>count</text>
      {/* the scorch: one write past the end */}
      {S.on('p1', 6) ? <ellipse cx={nbX + 0.5} cy={AZ + 0.5} rx={0.42} ry={0.36} fill="#141414" opacity={0.7 * (hit2 ? 1 - li(S, 'p3', 10, 36) : li(S, 'p1', 6, 6))} /> : null}
      {hit2 ? <ellipse cx={AX + 6.5} cy={AZ + 0.5} rx={0.4} ry={0.34} fill="#141414" opacity={0.7 * li(S, 'p3', 6, 36)} /> : null}
    </Floor>
    <Layer>
      <Rig x={rigP[0]} y={rigP[1]} s={rs} lamp={lamp} />
      {swing.map((w, i) => { const base = [rigP[0] + (2.3 + i * 0.5) * rs, rigP[1] - (2.7 - i * 0.35) * rs]; const tip = [rigP[0] + (0.25 + i * 0.12) * rs, rigP[1] - (1.6 - i * 0.12) * rs];
        const a0 = -150 + i * 8, a1 = Math.atan2(tip[1] - base[1], tip[0] - base[0]) * 180 / Math.PI, L = Math.hypot(tip[0] - base[0], tip[1] - base[1]);
        const ang = lerp(a0, a1, w), ex = base[0] + Math.cos(ang * Math.PI / 180) * L, ey = base[1] + Math.sin(ang * Math.PI / 180) * L;
        if (w <= 0) return null;
        return <g key={i} opacity={Math.min(1, w * 3)}>
          <line x1={base[0]} y1={base[1]} x2={ex} y2={ey} stroke="#9aa6b2" strokeWidth={0.07 * rs} strokeLinecap="round" />
          <circle cx={base[0]} cy={base[1]} r={0.1 * rs} fill="#3d454e" stroke="#9aa6b2" strokeWidth={3} />
          <circle cx={ex} cy={ey} r={0.06 * rs} fill={i === 2 ? C.teal : C.yellow} />
          <text x={base[0] + 0.16 * rs} y={base[1] - 0.12 * rs} fontFamily={MONO} fontWeight={800} fontSize={30} fill={C.yellow}>{i + 1}</text>
        </g>; })}
      {hit1 ? (() => { const p = pr.p(nbX + 0.5, 0, AZ + 0.5); const f = since(S, 'p1', 6); return f < 16 ? <circle cx={p[0]} cy={p[1]} r={10 + f * 3} fill="none" stroke={C.orange} strokeWidth={4} opacity={1 - f / 16} /> : null; })() : null}
      {hit2 ? (() => { const p = pr.p(AX + 6.5, 0, AZ + 0.5); const f = since(S, 'p3', 36); return f < 16 ? <circle cx={p[0]} cy={p[1]} r={10 + f * 3} fill="none" stroke={C.orange} strokeWidth={4} opacity={1 - f / 16} /> : null; })() : null}
      {S.on('dig') ? (() => { const p = pr.p(AX + 3, 0, AZ - 0.2); const d = ez(S, 'dig', 16); return <TentTag x={p[0]} y={p[1] - (1 - d) * 120} h={56} t="dig here" mono={false} w={150} o={Math.min(1, d * 2)} />; })() : null}
    </Layer>
    <Steps x={1240} y={210} w={600} s={27} items={PROBES} keys={['p1', 'p2', 'p3', 'p4']} lit={fixed ? 2 : -1} />
    <Pane at="dig" x={1240} y={690} w={600} s={30}><b>If one helps, dig there.</b></Pane>
    <Pane at="heis" x={1240} y={790} w={600} s={28}>Heisenbug: gone when you add a print</Pane>
    <Illus x={1640} y={975} t="illustration" />
    <H>Four ways to poke it</H>
  </>;
};
