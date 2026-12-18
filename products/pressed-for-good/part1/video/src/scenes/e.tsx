// "Publishing".
import React from 'react';
import {shrinkwrap} from '@remotion/effects/shrinkwrap';
import {noise} from '@remotion/effects/noise';
import {C, FONT, H, Svg, useS, rgba} from '../kit';
import {TerminalCard, termGeom} from '../rustkit';
import {Fx, Illus, Lab, Tick} from '../motifs';
import {Hatch, JobSheet, Field} from './d';
import {Deck, DiscFace, Sleeve, Rack, Room, Pool, Tx, lerp, smooth, clamp01, mix, dk, lt, mono, wave, tracePath, needleAt, INK, INK2, PAPER, WOOD, WOOD2, STEEL, STEEL2, BRASS, RUST, Rec} from '../world';
import {PUB_OK} from '../code';

const VER = '0.1.0';
/** A sleeve on its own small svg, (pad) px of margin round it, for drawing inside an Fx canvas. */
const SleeveAlone: React.FC<{size: number; pad: number; rec?: Rec; version?: string; out?: number}> = ({size, pad, rec = 'gg', version, out = 0}) => (
  <svg width={size + 2 * pad} height={size + 2 * pad} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
    <Sleeve x={pad} y={pad} size={size} rec={rec} version={version} out={out} />
  </svg>
);
/** The notes that go into the sleeve with the record: a folded sheet with a few printed lines. */
const Notes: React.FC<{x: number; y: number; o?: number}> = ({x, y, o = 1}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    <rect x={6} y={8} width={190} height={250} fill="#000" opacity={0.3} /><rect width={190} height={250} fill={PAPER} />
    <rect width={190} height={34} fill={RUST} />
    {Array.from({length: 8}, (_, i) => <rect key={i} x={20} y={56 + i * 22} width={[150, 120, 140, 96, 150, 110, 132, 80][i]} height={8} fill={INK2} opacity={0.35} />)}
  </g>
);

// ------------------------------------------------------------------ S0501 cargo publish
export const S0501: React.FC = () => {
  const S = useS();
  const SX = 120, SY = 488, SZ = 300;                    // the sleeve on the bench
  const DX = 790, DY = 692, DS = 0.52;                   // the deck
  const HX = 640, HY = 300, HW = 380, HH = 240;          // the hatch
  const pk = smooth(S.lin('packs', 30));
  const u1 = smooth(S.lin('unpack', 18)), u2 = smooth(S.lin('unpack', 26, 20));
  const onDeck = u2 >= 1, play = S.lin('builds', 10), stopP = S.lin('alone', 14, 24), gone = S.lin('only', 14, -16);
  const spin = S.f > S.at('builds') ? (S.f - S.at('builds')) * 4.5 * (1 - stopP) + 0 : 0;
  const np = 0.08 + 0.2 * clamp01((S.f - S.at('builds', 10)) / 140);
  // the sleeve's path: on the bench; up and into the hatch on "upload"; dropped into a shop rack on "anyone"
  const mv = smooth(S.lin('up', 24)), into = smooth(S.lin('up', 18, 24)), drop = S.ease('anyone', 26, 8);
  const shop = smooth(S.lin('anyone', 18));
  const hc = [HX + HW / 2, HY + HH / 2];
  let sx = lerp(SX, hc[0] - 90, mv), sy = lerp(SY, hc[1] - 90, mv) - 60 * Math.sin(Math.PI * mv), k = lerp(1, 0.6, mv), so = 1;
  if (into > 0) { k = lerp(0.6, 0.22, into); sx = hc[0] - 150 * k; sy = hc[1] - 150 * k + 20 * into; so = 1 - into; }
  const RK = {x: 140, y: 860, w: 900}, slotX = 580, RS = 230;
  if (S.on('anyone', 8)) { k = RS / SZ; sx = slotX; sy = lerp(300, RK.y - RS, drop); so = Math.min(1, drop * 3); }
  const sw = S.ease('only', 30);
  const wrapped = S.on('only');
  const PAD = 24;
  // the terminal and its four lit words
  const TX = 1130, TY = 300, ts = 24, tg = termGeom(TX, TY, ts);
  const lineAt: [string, number][] = [['packs', 4], ['unpack', 4], ['builds', 10], ['alone', -6], ['up', 4], ['wait', 46]];
  const lit = [0, 1, 4, 5];
  const steps: [string, string][] = [['packs', 'packs your files into one archive'], ['unpack', 'unpacks it, and builds the packed copy'], ['alone', 'the packed copy works on its own'], ['up', 'uploads it, then waits until it can be found'], ['anyone', 'now anyone can add it to their project']];
  const cur = steps.filter(([c]) => S.on(c)).length - 1;
  const work = 1 - shop;
  const flyR = lerp(141, 300 * DS, u2), fx = lerp(SX + 190 * 0.9 + 150, DX, u2), fy = lerp(SY + 150, DY - 8 * DS, u2) - 120 * Math.sin(Math.PI * u2);
  return (<>
    <H at="pub">Publishing</H>
    <Svg>
      <g opacity={work}>
        <Pool x={560} y={560} rx={560} ry={300} o={0.5} c="#ffcf87" />
        {/* the bench */}
        <rect x={60} y={790} width={1020} height={28} rx={4} fill={WOOD} /><rect x={60} y={790} width={1020} height={5} fill="#fff" opacity={0.18} /><rect x={60} y={818} width={1020} height={12} fill={WOOD2} />
        {[90, 1020].map(q => <rect key={q} x={q} y={830} width={30} height={150} fill={WOOD2} />)}
      </g>
      {work > 0 ? <g opacity={work}><Hatch x={HX} y={HY} w={HW} h={HH} lit={1 + 0.6 * Math.max(0, Math.sin((S.f - S.at('wait')) / 6)) * (S.on('wait') && !S.on('wait', 50) ? 1 : 0)} /></g> : null}
      {work > 0 ? <g opacity={work}>
        <Deck x={DX} y={DY} s={DS} spin={spin} p={np} lift={onDeck ? 1 - play + stopP : 1} rec={onDeck && gone < 1 ? 'gg' : null} version={VER} glow={play * (1 - stopP)} />
        {onDeck && gone > 0 && gone < 1 ? <g opacity={1 - gone}><ellipse cx={DX} cy={DY - 10} rx={300 * DS} ry={300 * DS * 0.2} fill="#fff" opacity={0.15 * gone} /></g> : null}
        {play > 0 && stopP < 1 ? <path d={tracePath(DX - 220, DX + 160, 608, 15, u => wave(u * 9 + (S.f - S.at('builds')) * 0.12))} stroke={C.gold} strokeWidth={4} fill="none" opacity={play * (1 - stopP)} /> : null}
        {/* the notes go in with the record */}
        {pk < 1 ? <Notes x={lerp(SX + 360, SX + 60, pk)} y={lerp(SY + 40, SY + 30, pk)} o={1 - smooth(clamp01((pk - 0.7) / 0.3))} /> : null}
        {!wrapped ? <Sleeve x={SX} y={SY} size={SZ} rec="gg" version={VER} out={(1 - pk) * 1 + (u2 > 0 ? 0 : u1 * 0.9)} /> : null}
        {u2 > 0 && !onDeck ? <g transform={`translate(${fx},${fy}) scale(1,${lerp(1, 0.2, u2)})`}><DiscFace x={0} y={0} r={flyR} rec="gg" version={VER} /></g> : null}
      </g> : null}
      {shop > 0 ? <g opacity={shop}>
        <Pool x={590} y={700} rx={620} ry={260} o={0.6} c="#ffcf87" />
        <Rack x={RK.x} y={RK.y} w={RK.w} h={290}>
          {([['mc', 170], ['pc', 340], ['sc', 820]] as [Rec, number][]).map(([r, x]) => <Sleeve key={r} x={x} y={RK.y - RS + 6} size={RS} rec={r} rot={-2} />)}
        </Rack>
      </g> : null}
    </Svg>
    {/* the sleeve, sealed: shrinkwrap pulls tight over it on "only" (its only use) */}
    {wrapped && so > 0 ? <Fx x={sx - PAD} y={sy - PAD} w={SZ + 2 * PAD} h={SZ + 2 * PAD} style={{transform: `scale(${k})`, transformOrigin: `${PAD}px ${PAD}px`, opacity: so}}
      effects={[shrinkwrap({amount: sw, displacement: 4 * sw, highlightIntensity: 0.7, wrinkleDensity: 0.45, edgeTension: 0.5, seed: 7})]}>
      <SleeveAlone size={SZ} pad={PAD} rec="gg" version={VER} />
    </Fx> : null}
    {shop > 0 && drop >= 1 ? <Svg><g opacity={shop}><rect x={RK.x - 16} y={RK.y - 4} width={RK.w + 32} height={34} rx={5} fill={WOOD} /><rect x={RK.x - 16} y={RK.y - 4} width={RK.w + 32} height={5} rx={2} fill="#fff" opacity={0.22} /></g></Svg> : null}
    <TerminalCard x={TX} y={TY} s={ts} w={730} at="pub" cmd="cargo publish" cmdAt="pub" lines={PUB_OK.map((t, i) => ({t, at: lineAt[i][0], d: lineAt[i][1]}))} />
    {lit.map(i => S.on(lineAt[i][0], lineAt[i][1]) ? <div key={i} style={{position: 'absolute', left: tg.colX(3) - 7, top: tg.lineTop(i + 1) + 2, width: 9 * tg.cw + 14, height: tg.lh - 4, borderRadius: 7, border: `2.5px solid ${C.gold}`, background: rgba(C.gold, 0.12), opacity: S.ease(lineAt[i][0], 10, lineAt[i][1])}} /> : null)}
    <Illus x={TX + 730 - 330} y={TY + 46 + 44 + 7 * 36 + 16} t="example output, trimmed" o={S.ease('pub', 14, 20)} />
    {steps.map(([c, t], i) => i === cur || (i === cur - 1 && S.lin(steps[cur][0], 10) < 1) ? <Lab key={c} x={TX} y={740} w={730} s={32} c={C.text} o={i === cur ? S.ease(c, 12, 4) : 1 - S.lin(steps[cur][0], 10)}>{t}</Lab> : null)}
    {S.on('alone') && !S.on('only') ? <div style={{position: 'absolute', left: DX + 150, top: 540, opacity: 1 - S.lin('only', 10, -12)}}><Tick x={0} y={0} at="alone" s={56} /></div> : null}
    {S.on('wait') && !S.on('anyone') ? <Lab x={HX} y={HY + HH + 50} w={HW} center s={26} o={S.ease('wait', 10) * (1 - S.lin('anyone', 10))}>{S.on('wait', 50) ? 'found' : 'waiting' + '.'.repeat(1 + Math.floor((S.f - S.at('wait')) / 10) % 3)}</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0502 For good
/** The groove, very close: a few cut valleys running across, wobbling with the sound. */
const Grooves: React.FC<{o?: number; hl?: number}> = ({o = 1, hl = 0}) => {
  const ys = [400, 520, 640, 760, 880];
  const g = (y: number, i: number) => tracePath(60, 1860, y, 14, u => wave(u * 6 + i * 1.7, i), 8);
  return <g opacity={o}>
    <rect x={60} y={330} width={1800} height={640} rx={20} fill="#121216" />
    {ys.map((y, i) => <g key={i}>
      <path d={g(y - 22, i)} stroke="#2a2a32" strokeWidth={30} fill="none" />
      <path d={g(y, i)} stroke="#050507" strokeWidth={26} fill="none" />
      <path d={g(y + 12, i)} stroke="#5c5c6a" strokeWidth={4} fill="none" opacity={0.7} />
      <path d={g(y - 13, i)} stroke="#000" strokeWidth={3} fill="none" opacity={0.6} />
    </g>)}
    {hl > 0 ? <path d={g(640, 2)} stroke={C.gold} strokeWidth={4} strokeDasharray="14 12" fill="none" opacity={hl} /> : null}
  </g>;
};
const WALLS = ['#3c4a52', '#54413a', '#3f4a3c', '#4a3f56', '#5a4b36'];
const Paper: React.FC<{i: number; o: number}> = ({i, o}) => {
  // a different wallpaper for each era
  const c = lt(WALLS[i % WALLS.length], 0.12);
  const k = i % 4;
  return <g opacity={o * 0.55}>{k === 0 ? Array.from({length: 26}, (_, j) => <rect key={j} x={-40 + j * 80} y={0} width={24} height={800} fill={c} />)
    : k === 1 ? Array.from({length: 9 * 25}, (_, j) => <circle key={j} cx={30 + (j % 25) * 80 + (Math.floor(j / 25) % 2) * 40} cy={40 + Math.floor(j / 25) * 86} r={9} fill={c} />)
    : k === 2 ? Array.from({length: 24}, (_, j) => <path key={j} d={`M${j * 90},0 l45,60 l-45,60 l45,60 l-45,60 l45,60 l-45,60 l45,60 l-45,60 l45,60 l-45,60 l45,60 l-45,60 l45,60`} stroke={c} strokeWidth={6} fill="none" />)
    : Array.from({length: 12}, (_, j) => <rect key={j} x={0} y={j * 70} width={1920} height={10} fill={c} />)}</g>;
};
export const S0502: React.FC = () => {
  const S = useS();
  const rub = S.on('over', 8) ? S.lin('over', 12, 6) * (1 - S.lin('care', 16, 6)) : 0;
  const ex = 960 + 520 * Math.sin((S.f - S.at('over')) / 9), ey = 640 - 40 - 120 * (1 - rub);
  const t0 = S.at('over', 12), t1 = S.at('care', 10), crumbsN = Math.floor(clamp01((Math.min(S.f, t1) - t0) / (t1 - t0)) * 46);
  const sweep = S.lin('care', 24, 14);
  const view = smooth(S.lin('point', 30));
  const yrs = S.on('years') ? (S.f - S.at('years')) : 0;
  const grain = S.ease('years', 40) * (1 - S.lin('nolimit', 14));
  const cyc = (1 - Math.cos(yrs / 13)) / 2;                       // day (0) to evening (1) and back
  const era = Math.floor(yrs / (2 * Math.PI * 13));                // one era per full day-evening-day
  const eraP = clamp01((yrs - era * 2 * Math.PI * 13) / 12);
  const vanish = S.on('any') ? Math.sin(Math.PI * S.lin('any', 56, 6)) : 0;
  const rows = smooth(S.lin('nolimit', 16));
  const spin = S.f * 4.5;
  const sky = mix(mix('#8fb6d8', '#e7905a', cyc), '#273049', Math.max(0, cyc - 0.6) * 1.6);
  const light = lerp(1.6, 0.7, cyc);
  const DX = 1060, DY = 720, DS = 0.9, n = needleAt(0.4);
  const P = 64, tr = (u: number) => wave(((S.f + u) % P) * 0.11 + 2.3);   // the same tune, again and again
  const room = <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
    <Room wall={WALLS[era % WALLS.length]} y={860} lx={DX} ly={380} light={light} />
    {S.on('years') ? <Paper i={era} o={1} /> : null}
    {S.on('years') && era > 0 && eraP < 1 ? <g opacity={1 - eraP}><rect x={-60} y={-60} width={2040} height={920} fill={WALLS[(era - 1) % WALLS.length]} /><Paper i={era - 1} o={1} /></g> : null}
    <rect x={200} y={300} width={300} height={360} rx={6} fill="#3a281c" /><rect x={218} y={318} width={264} height={324} fill={sky} />
    <path d="M350,318 V642 M218,480 H482" stroke="#3a281c" strokeWidth={12} />
    <Pool x={350} y={480} rx={260} ry={260} o={0.5 * (1 - cyc)} c="#cfe3ff" />
    <rect x={DX - 560} y={846} width={1150} height={300} fill="#3a281c" /><rect x={DX - 560} y={846} width={1150} height={14} fill="#6b4a32" />
    <g opacity={1 - 0.75 * vanish}>
      <Deck x={DX} y={DY} s={DS} spin={spin} p={0.4} rec={vanish > 0.5 ? null : 'gg'} version={VER} glow={1} />
    </g>
    {vanish > 0.5 ? <ellipse cx={DX} cy={DY - 8 * DS} rx={300 * DS} ry={300 * DS * 0.2} fill="none" stroke={C.red} strokeWidth={4} strokeDasharray="12 10" /> : null}
    <line x1={DX + n[0] * DS} y1={430} x2={DX + n[0] * DS} y2={DY + (n[1] - 44) * DS} stroke={vanish > 0.5 ? C.red : C.gold} strokeWidth={4} strokeDasharray="4 12" opacity={0.7} />
    <path d={tracePath(DX + n[0] * DS - 700, DX + n[0] * DS, 420, vanish > 0.5 ? 0 : 70, u => tr(-((1 - u) * 140)), 4)} stroke={vanish > 0.5 ? C.red : C.gold} strokeWidth={7} fill="none" strokeLinejoin="round" />
  </svg>;
  return (<>
    {view < 1 ? <div style={{position: 'absolute', inset: 0, opacity: 1 - view}}>
      <Svg>
        <Grooves hl={S.ease('care', 16, 30)} />
        {Array.from({length: crumbsN}, (_, i) => { const r = (i * 7919) % 997 / 997, q = (i * 104729) % 991 / 991; const x = lerp(470, 1450, r), y = 640 + 24 + 40 * q + 30 * sweep * (1 + q); return <circle key={i} cx={x + 400 * sweep * (q - 0.3)} cy={y} r={5 + 4 * q} fill={i % 3 ? '#d98f9a' : '#b6717c'} opacity={1 - sweep} />; })}
        {rub > 0 || S.on('over') && !S.on('care', 22) ? <g transform={`translate(${ex},${ey}) rotate(-8)`} opacity={Math.min(1, S.lin('over', 10)) * (1 - S.lin('care', 10, 12))}>
          <rect x={-90} y={-130} width={180} height={150} rx={18} fill="#000" opacity={0.3} transform="translate(8,10)" />
          <rect x={-90} y={-130} width={180} height={150} rx={18} fill="#e59aa4" /><rect x={-90} y={-130} width={180} height={60} rx={12} fill="#2f5f8a" /><rect x={-90} y={-82} width={180} height={12} fill="#1c3b57" />
          <rect x={-90} y={-12} width={180} height={32} rx={14} fill="#c97a86" />
        </g> : null}
      </Svg>
      {S.on('care', 30) ? <Lab x={1380} y={890} s={26} o={S.ease('care', 14, 30) * (1 - view)}>the groove, as it was</Lab> : null}
    </div> : null}
    {view > 0 && rows < 1 ? <Fx x={0} y={0} w={1920} h={1080} style={{opacity: view * (1 - rows)}} effects={[noise({amount: 0.3 * grain, seed: Math.floor(S.f / 2)})]}>{room}</Fx> : null}
    {S.on('today') && rows < 1 ? <Lab x={180} y={700} w={340} center s={30} c={C.text} o={S.ease('today', 14) * (1 - rows)}>{S.on('years') ? (era === 0 ? 'later that day' : `${era} year${era > 1 ? 's' : ''} on`) : 'today'}</Lab> : null}
    {S.on('any') && vanish > 0.05 ? <Lab x={180} y={760} w={340} center s={26} c={C.red} o={Math.min(1, vanish * 2)}>if versions could vanish</Lab> : null}
    {S.on('today') && !S.on('years') ? <Lab x={560} y={300} s={26} o={S.ease('today', 14, 20)}>it builds today</Lab> : null}
    {S.on('years', 30) && rows < 1 ? <Lab x={560} y={300} s={26} o={S.ease('years', 14, 30) * (1 - rows)}>the same tune, years later</Lab> : null}
    {rows > 0 ? <Svg><g opacity={rows}>
      <Pool x={960} y={640} rx={900} ry={300} o={0.5} c="#ffcf87" />
      <Rack x={160} y={880} w={1600} h={330}>
        {['0.1.0', '0.1.1', '0.2.0', '0.3.0'].map((v, i) => { const p = i === 0 ? 1 : smooth(S.lin('nolimit', 14, 4 + i * 6)); return <Sleeve key={v} x={lerp(1900, 200 + i * 330, p)} y={880 - 280 + 4} size={280} rec="gg" version={v} rot={-2} o={p} />; })}
      </Rack>
      <Tx x={1640} y={760} s={64} c={C.dim} o={S.ease('nolimit', 10, 30)}>…</Tx>
    </g></Svg> : null}
    <H at="perm">For good</H>
    {S.on('over') ? <Lab x={100} y={200} s={34} c={C.text} o={S.ease('over', 14)}><span style={{fontFamily: mono, color: C.gold}}>0.1.0</span>: can't be overwritten{S.on('del') ? <span style={{opacity: S.ease('del', 12)}}>, can't be deleted</span> : null}</Lab> : null}
    {S.on('nolimit') ? <Lab x={100} y={252} s={34} c={C.text} o={S.ease('nolimit', 14, 10)}>new versions: as many as you like</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0503 The next number
/** One wheel of the numbering machine: rolls from a to b as p goes 0..1 (b > a rolls up, b < a rolls down). */
const Wheel: React.FC<{x: number; y: number; a: number; b: number; p: number; glow?: number}> = ({x, y, a, b, p, glow = 0}) => {
  const W = 120, Hh = 150, dir = b >= a ? 1 : -1, q = smooth(p);
  return <g transform={`translate(${x},${y})`}>
    <rect x={-W / 2 - 8} y={-Hh / 2 - 8} width={W + 16} height={Hh + 16} rx={14} fill="#1b1c21" />
    <defs><clipPath id={`w${x}`}><rect x={-W / 2} y={-Hh / 2} width={W} height={Hh} rx={8} /></clipPath><linearGradient id={`wg${x}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6c707a" /><stop offset="0.5" stopColor="#d9dce2" /><stop offset="1" stopColor="#6c707a" /></linearGradient></defs>
    <g clipPath={`url(#w${x})`}>
      <rect x={-W / 2} y={-Hh / 2} width={W} height={Hh} fill={`url(#wg${x})`} />
      {p > 0 && a !== b ? <>
        <text x={0} y={38 - dir * q * Hh} textAnchor="middle" fontFamily={mono} fontSize={108} fontWeight={800} fill={INK}>{a}</text>
        <text x={0} y={38 + dir * (1 - q) * Hh} textAnchor="middle" fontFamily={mono} fontSize={108} fontWeight={800} fill={INK}>{b}</text>
      </> : <text x={0} y={38} textAnchor="middle" fontFamily={mono} fontSize={108} fontWeight={800} fill={INK}>{p >= 1 ? b : a}</text>}
      <rect x={-W / 2} y={-Hh / 2} width={W} height={30} fill="#000" opacity={0.25} /><rect x={-W / 2} y={Hh / 2 - 30} width={W} height={30} fill="#000" opacity={0.25} />
    </g>
    {glow > 0 ? <rect x={-W / 2 - 12} y={-Hh / 2 - 12} width={W + 24} height={Hh + 24} rx={16} fill="none" stroke={C.gold} strokeWidth={5} opacity={glow} /> : null}
  </g>;
};
export const S0503: React.FC = () => {
  const S = useS();
  const CH: {c: string; to: number[]; label: string; sub: string; safe: boolean}[] = [
    {c: 'fix', to: [1, 2, 4], label: 'fix', sub: 'changes nothing else', safe: true},
    {c: 'add', to: [1, 3, 0], label: 'addition', sub: 'old code still works', safe: true},
    {c: 'brk', to: [2, 0, 0], label: 'breaking change', sub: 'can break their code', safe: false},
  ];
  const base = [1, 2, 3];
  const show = smooth(S.lin('msg', 24, -6));
  const sheetOut = smooth(S.lin('msg', 22, -8));
  // which change is running, and the wheels' state
  let from = base, to = base, p = 0, st = 0;
  for (const ch of CH) {
    if (!S.on(ch.c)) continue;
    const turn = S.lin(ch.c, 16, 4), back = S.lin(ch.c, 16, 80);
    st = Math.sin(Math.PI * S.lin(ch.c, 22, 26));
    if (back > 0) { from = ch.to; to = base; p = back; } else { from = base; to = ch.to; p = turn; }
  }
  const MX = 540, MY = 470, drop = 70 * st;
  const fields: Field[] = [{k: 'name', v: '"guessing_game"'}, {k: 'version', v: S.on('rel', 30) ? '"0.1.0"'.slice(0, Math.max(0, Math.ceil(7 * (1 - S.lin('rel', 16, 30))))) : '"0.1.0"'}];
  const ROW = (i: number) => 300 + i * 200;
  return (<>
    <H at="rel">The next number</H>
    {sheetOut < 1 ? <div style={{position: 'absolute', inset: 0, opacity: 1 - sheetOut, transform: `translateX(${-200 * sheetOut}px)`}}>
      <JobSheet x={200} y={250} s={0.9} rot={-2} fields={fields}>
        {S.on('which') ? <div style={{position: 'absolute', left: 170, top: 210, fontFamily: FONT, fontSize: 90, fontWeight: 800, color: C.blue, transform: `scale(${S.sp('which')})`}}>?</div> : null}
      </JobSheet>
      <TerminalCard x={1000} y={300} s={28} at="rel" d={40} cmd="cargo publish" lines={[]} />
      {S.on('which') ? <Lab x={1000} y={480} w={760} s={32} c={C.text} o={S.ease('which', 14)}>which number goes up?</Lab> : null}
    </div> : null}
    {show > 0 ? <>
      <Svg>
        <g opacity={show} transform={`translate(0,${(1 - show) * 60})`}>
          {/* the paper slip under the stamp */}
          <rect x={MX - 260} y={MY + 250} width={520} height={110} rx={4} fill="#000" opacity={0.3} transform="translate(6,8)" />
          <rect x={MX - 260} y={MY + 250} width={520} height={110} rx={4} fill={PAPER} />
          <g transform={`translate(0,${drop})`}>
            {/* handle */}
            <rect x={MX - 14} y={MY - 250} width={28} height={130} fill={STEEL} /><rect x={MX - 90} y={MY - 266} width={180} height={34} rx={17} fill={RUST} /><rect x={MX - 90} y={MY - 266} width={180} height={8} rx={4} fill="#fff" opacity={0.25} />
            {/* body */}
            <path d={`M${MX - 300},${MY - 130} L${MX + 300},${MY - 130} L${MX + 280},${MY + 150} L${MX - 280},${MY + 150} Z`} fill="#3a4250" />
            <path d={`M${MX - 300},${MY - 130} L${MX + 300},${MY - 130} L${MX + 298},${MY - 118} L${MX - 298},${MY - 118} Z`} fill="#fff" opacity={0.18} />
            <rect x={MX - 230} y={MY + 150} width={460} height={90} fill="#2a3039" /><rect x={MX - 210} y={MY + 222} width={420} height={18} fill="#14161b" />
            {[0, 1, 2].map(i => { const a = from[i], b = to[i]; return <Wheel key={i} x={MX - 170 + i * 170} y={MY + 8} a={a} b={b} p={a === b ? 1 : p} glow={S.on('msg') && !S.on('fix') ? Math.sin(Math.PI * S.lin('msg', 22, 10 + i * 12)) : 0} />; })}
            {[0, 1].map(i => <circle key={i} cx={MX - 85 + i * 170} cy={MY + 60} r={9} fill="#d9dce2" />)}
          </g>
          {/* what the stamp just printed */}
          {CH.map((ch, i) => { if (!S.on(ch.c, 36)) return null; const fly = S.ease(ch.c, 26, 50); return <g key={ch.c} opacity={S.lin(ch.c, 4, 36)} transform={`translate(${lerp(MX, 1640, fly)},${lerp(MY + 305, ROW(i) + 55, fly)}) scale(${lerp(1, 0.75, fly)}) translate(${-MX},${-(MY + 305)})`}>
            {fly > 0 ? <><rect x={MX - 180} y={MY + 250} width={360} height={110} rx={4} fill="#000" opacity={0.3} transform="translate(6,8)" /><rect x={MX - 180} y={MY + 250} width={360} height={110} rx={4} fill={PAPER} /></> : null}
            <text x={MX} y={MY + 332} textAnchor="middle" fontFamily={mono} fontSize={72} fontWeight={800} fill="#2b4877">{ch.to.join('.')}</text>
          </g>; })}
        </g>
      </Svg>
      <Illus x={MX - 300} y={200} t="for example" o={show} />
    </> : null}
    {CH.map((ch, i) => S.on(ch.c, 50) ? <div key={ch.c} style={{position: 'absolute', left: 1000, top: ROW(i) + 10, width: 450, textAlign: 'right', opacity: S.ease(ch.c, 14, 56)}}>
      <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 800, color: ch.safe ? C.text : C.gold}}>{ch.label} ⇒</div>
      <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim, marginTop: 4}}>{ch.sub}</div>
    </div> : null)}
    {S.on('tell') ? CH.map((ch, i) => ch.safe ? <div key={ch.c} style={{position: 'absolute', left: 1800, top: ROW(i) + 24}}><Tick x={0} y={0} at="tell" d={i * 8} s={52} /></div>
      : <div key={ch.c} style={{position: 'absolute', left: 1800, top: ROW(i) + 26, width: 52, height: 52, borderRadius: 26, border: `4px solid ${C.gold}`, boxSizing: 'border-box', textAlign: 'center', lineHeight: '44px', fontFamily: FONT, fontSize: 36, fontWeight: 900, color: C.gold, transform: `scale(${S.sp('tell', i * 8)})`}}>!</div>) : null}
    {S.on('tell') ? <Lab x={1000} y={920} w={860} s={26} o={S.ease('tell', 14, 30)}>below 1.0, the middle number marks a breaking change</Lab> : null}
  </>);
};
void FONT; void BRASS; void STEEL2; void dk; void Pool;
