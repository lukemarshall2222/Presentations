// "When a release is bad" and the recap.
import React from 'react';
import {C, FONT, H, Svg, useS, Ring, rgba} from '../kit';
import {TerminalCard, termGeom} from '../rustkit';
import {Illus, Lab, Question, Tick, useGapDim} from '../motifs';
import {Band, Deck, Hand, Person, Pool, Rack, Room, Sleeve, Tx, lerp, smooth, clamp01, mix, dk, lt, mono, wave, tracePath, needleAt, INK, INK2, PAPER, WOOD, WOOD2, STEEL, STEEL2, BRASS, RUST, MUST} from '../world';
import {PIN_ERR, RUN_NEW, RUN_OLD, UNYANK_OUT, YANK_OUT} from '../code';

const Chip: React.FC<{x: number; y: number; o?: number; hl?: number; children: React.ReactNode}> = ({x, y, o = 1, hl = 0, children}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: mono, fontSize: 28, fontWeight: 600, color: C.text, background: '#1d2029', border: `2px solid ${hl > 0 ? mix(C.slate, C.gold, hl) : rgba(C.slate, 0.5)}`, borderRadius: 10, padding: '8px 16px', whiteSpace: 'pre', boxShadow: hl > 0 ? `0 0 ${24 * hl}px ${rgba(C.gold, 0.4 * hl)}` : undefined}}>{children}</div>
);

// ------------------------------------------------------------------ S0601 Pulled from the shelf
export const S0601: React.FC = () => {
  const S = useS(), dim = useGapDim(0.18);
  const SZ = 180;
  // the shop: 1.0.1 goes under the counter on "yank"
  const lift = smooth(S.lin('yank', 18, 4)), under = smooth(S.lin('yank', 22, 22)), handOut = smooth(S.lin('yank', 14, 46));
  const y101 = 600 - SZ + 6;
  const px = lerp(1250, 1515, under), py = lerp(y101 - 70 * lift, 676, under), pz = lerp(SZ, 116, under);
  const cust = smooth(S.lin('brand', 26)), take = smooth(S.lin('new', 22, 4)), carry = smooth(S.lin('new', 22, 28));
  const play = S.on('old') ? S.lin('old', 12) : 0, spin = S.on('old') ? (S.f - S.at('old')) * 4.5 : 0;
  const tickOld = S.on('built');
  const handX = px + pz / 2, handY = lift < 1 ? py - 6 : py - 6;
  return (<>
    <H at="back">Pulled from the shelf</H>
    <Svg>
      <g opacity={dim}>
        {/* the split */}
        <line x1={960} y1={200} x2={960} y2={1000} stroke={C.slate} strokeOpacity={0.35} strokeWidth={3} strokeDasharray="10 10" />
        {/* left: a living room, a copy of 1.0.1 already at home */}
        <Pool x={480} y={560} rx={460} ry={300} o={0.55} c="#ffcf87" />
        <Rack x={110} y={600} w={300} h={210} wood="#7a5236">
          <Sleeve x={130} y={600 - SZ + 6} size={SZ} rec="gg" version="1.0.1" rot={-3} />
        </Rack>
        <rect x={90} y={780} width={800} height={22} rx={4} fill={WOOD} /><rect x={90} y={802} width={800} height={10} fill={WOOD2} />
        <Deck x={690} y={690} s={0.42} spin={spin} p={0.15 + 0.1 * clamp01((S.f - S.at('old', 12)) / 200)} lift={1 - play} version="1.0.1" glow={play} />
        {play > 0 ? <path d={tracePath(520, 760, 560, 18, u => wave(u * 8 + spin * 0.03))} stroke={C.gold} strokeWidth={4} fill="none" opacity={play} /> : null}
        {/* right: the shop */}
        <Pool x={1420} y={560} rx={460} ry={300} o={0.55} c="#ffcf87" />
        <Rack x={1030} y={600} w={420} h={210}>
          {take < 1 || carry === 0 ? <Sleeve x={lerp(1050, 1610, carry)} y={y101 - 40 * take + lerp(0, -40, carry)} size={SZ} rec="gg" version="1.0.0" rot={-2} /> : null}
          {under === 0 ? <Sleeve x={px} y={py} size={SZ} rec="gg" version="1.0.1" rot={-2} /> : null}
        </Rack>
        {cust > 0 ? <Person x={lerp(2000, 1700, cust)} y={790} s={1.0} color="#5f7a55" hair="#3a2a22" hl={take > 0 ? [lerp(-76, -150, take * (1 - carry)), lerp(-132, -210, take * (1 - carry))] : [-60, -150]} hr={[60, -150]} /> : null}
        {carry > 0 ? <Sleeve x={lerp(1050, 1500, carry)} y={lerp(y101 - 40, 520, carry)} size={SZ * lerp(1, 0.8, carry)} rec="gg" version="1.0.0" rot={lerp(-2, 6, carry)} /> : null}
        {/* the counter, with the space under it */}
        <rect x={1000} y={640} width={860} height={26} rx={4} fill={WOOD} /><rect x={1000} y={640} width={860} height={5} fill="#fff" opacity={0.2} />
        <rect x={1000} y={666} width={860} height={134} fill={WOOD2} />
        <rect x={1460} y={680} width={230} height={110} rx={4} fill="#000" opacity={0.18} />
        {under > 0 ? <Sleeve x={px} y={py} size={pz} rec="gg" version="1.0.1" rot={lerp(-2, 0, under)} dim={0.45 * under} /> : null}
        <rect x={1000} y={790} width={860} height={12} fill="#000" opacity={0.3} />
        {S.on('yank') && handOut < 1 ? <g opacity={1 - handOut}><Hand x={handX} y={(under > 0 ? py : py) - 10 - 340 * handOut} rot={180} pose="grip" sleeve="#4c6a8f" arm={500} s={0.9} /></g> : null}
      </g>
    </Svg>
    {S.on('marks') ? <Lab x={1000} y={820} w={840} s={26} o={S.ease('marks', 14) * (1 - S.lin('q', 10, -8))}>yanked: nobody new starts using it</Lab> : null}
    {S.on('last') ? <Lab x={100} y={210} s={30} c={C.text} o={S.ease('last', 14)}>a project built last month</Lab> : null}
    {S.on('lock') ? <Chip x={100} y={262} o={S.ease('lock', 14)} hl={S.on('exact') ? Math.min(1, S.ease('exact', 12)) : 0}>Cargo.lock: <span style={{color: C.gold}}>1.0.1</span></Chip> : null}
    {S.on('exact') ? <Lab x={100} y={334} s={24} o={S.ease('exact', 14, 10) * dim}>the exact versions it used</Lab> : null}
    {S.on('brand') ? <Lab x={1000} y={210} s={30} c={C.text} o={S.ease('brand', 14)}>a brand-new project</Lab> : null}
    {S.on('brand') ? <Chip x={1000} y={262} o={S.ease('brand', 14, 10)}>guessing_game = <span style={{color: C.gold}}>"1.0"</span></Chip> : null}
    <Question at="q" x={480} y={840} w={960}>Which version does each one get?</Question>
    <Ring x={960} y={560} />
    {tickOld ? <TerminalCard x={100} y={830} s={26} w={420} at="built" cmd="cargo run -q" lines={[{t: RUN_OLD, at: 'built', d: 20, c: C.gold}]} /> : null}
    {S.on('built') ? <div style={{position: 'absolute', left: 560, top: 860}}><Lab x={0} y={0} s={26} c={C.text}>built yesterday</Lab><div style={{position: 'absolute', left: 230, top: -8}}><Tick x={0} y={0} at="built" d={10} s={40} /></div><Lab x={0} y={44} s={26} c={C.text} o={S.ease('built', 12, 30)}>builds today</Lab><div style={{position: 'absolute', left: 230, top: 36}}><Tick x={0} y={0} at="built" d={36} s={40} /></div></div> : null}
    {S.on('new') ? <TerminalCard x={1000} y={830} s={26} w={420} at="new" d={20} cmd="cargo run -q" lines={[{t: RUN_NEW, at: 'new', d: 40, c: C.gold}]} /> : null}
    {S.on('new') ? <Lab x={1460} y={870} w={400} s={26} c={C.text} o={S.ease('new', 14, 44)}>the best one left</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0602 The command
export const S0602: React.FC = () => {
  const S = useS();
  const SZ = 300, RY = 690, X0 = 130, X1 = 500;
  const band = smooth(S.lin('cmd', 22, 4)) * (1 - smooth(S.lin('undo', 20, 4)));
  const reach = smooth(S.lin('insist', 16));
  const tug = S.on('insist', 16) && !S.on('undo') ? Math.max(0, Math.sin(Math.PI * ((S.f - S.at('insist', 16)) % 16) / 16)) * (S.f < S.at('insist', 64) ? 1 : 0) : 0;
  const pull = smooth(S.lin('undo', 22, 26));
  const sy = RY - SZ + 6 - 170 * pull - 6 * tug;
  const handY = sy + 30;
  const TX = 1000, TY = 230, ts = 24, tg = termGeom(TX, TY, ts);
  const EX = 100, EY = 790, es = 24, eg = termGeom(EX, EY, es);
  const errLines = PIN_ERR.split('\n');
  return (<>
    <H at="cmd">The command</H>
    <Svg>
      <Pool x={500} y={540} rx={480} ry={300} o={0.55} c="#ffcf87" />
      <Rack x={X0 - 30} y={RY} w={760} h={340}>
        <Sleeve x={X0} y={RY - SZ + 6} size={SZ} rec="gg" version="1.0.0" rot={-2} />
        {pull < 0.4 ? <Sleeve x={X1} y={sy} size={SZ} rec="gg" version="1.0.1" rot={-2}><Band p={band} /></Sleeve> : null}
      </Rack>
      {pull >= 0.4 ? <Sleeve x={X1} y={sy} size={SZ} rec="gg" version="1.0.1" rot={lerp(-2, 4, pull)}><Band p={band} /></Sleeve> : null}
      {S.on('insist') ? <Hand x={X1 + 150} y={lerp(-400, handY, reach)} rot={180} pose="grip" sleeve="#7a5a86" arm={560} s={0.95} /> : null}
      {S.on('insist', 16) && !S.on('undo') ? <Tx x={X1 + 150} y={260} s={56} c={C.red} o={S.lin('insist', 8, 30) * (1 - S.lin('undo', 8))}>✗</Tx> : null}
    </Svg>
    {S.on('insist') ? <Chip x={1000} y={590} o={S.ease('insist', 14, 6) * (1 - S.lin('undo', 10))}>guessing_game = <span style={{color: C.gold}}>"=1.0.1"</span></Chip> : null}
    <TerminalCard x={TX} y={TY} s={ts} w={860} at="cmd" cmd="cargo yank --version 1.0.1" cmdAt="cmd" lines={[{t: YANK_OUT, at: 'cmd', d: 50}, {t: '$ cargo yank --version 1.0.1 --undo', at: 'undo', d: 2}, {t: UNYANK_OUT, at: 'undo', d: 30}]} />
    {S.on('undo', 2) ? <div style={{position: 'absolute', left: tg.colX(0), top: tg.lineTop(2), lineHeight: `${tg.lh}px`, fontFamily: mono, fontSize: ts, color: C.green, background: '#14161c', opacity: S.lin('undo', 6, 2)}}>$</div> : null}
    {S.on('with') ? <div style={{position: 'absolute', left: tg.colX(29) - 6, top: tg.lineTop(2) + 2, width: 6 * tg.cw + 12, height: tg.lh - 4, borderRadius: 7, border: `2.5px solid ${C.gold}`, opacity: S.ease('with', 8)}} /> : null}
    <Illus x={TX + 860 - 210} y={TY + 46 + 44 + 4 * 36 + 14} t="example output" o={S.ease('cmd', 14, 30)} />
    {S.on('why') ? <TerminalCard x={EX} y={EY} s={es} w={1300} at="why" cmd="cargo run -q" lines={errLines.map((t, i) => ({t, at: 'why', d: 18 + i * 6, c: i === 0 ? C.red : undefined}))} /> : null}
    {S.on('is') ? <div style={{position: 'absolute', left: eg.colX(2) - 6, top: eg.lineTop(2) + 2, width: 23 * eg.cw + 12, height: eg.lh - 4, borderRadius: 7, border: `2.5px solid ${C.gold}`, background: rgba(C.gold, 0.1), opacity: S.ease('is', 10)}} /> : null}
    {S.on('undo') ? <Lab x={X1 - 20} y={RY + 60} w={360} center s={26} c={C.text} o={S.ease('undo', 14, 30)}>the band comes off</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0603 What a yank won't do
const CODE = ['4', '7', '1', '9'];
export const S0603: React.FC = () => {
  const S = useS();
  const spin = S.f * 4.5, DX = 470, DY = 760, DS = 0.66, n = needleAt(0.35);
  const door = smooth(S.lin('fix', 24));
  const swapOut = smooth(S.lin('change', 14, 2)), swapIn = smooth(S.lin('change', 14, 18));
  const typed = S.on('away', -14) ? Math.min(4, Math.floor((S.f - S.at('away', -14)) / 4) + 1) : 0;
  const shake = S.on('away', 4) ? 7 * Math.sin((S.f - S.at('away', 4)) / 2) * (1 - S.lin('away', 18, 4)) : 0;
  const deny = S.on('away', 4);
  const left = lerp(1, 0.4, door);
  const tx0 = 120, tx1 = DX + n[0] * DS;
  // the code rides on the trace, one digit at a time
  const digits = CODE.map((d, i) => ({d, x: lerp(tx0 + 80, tx1 - 80, i / 3), o: S.ease('pw', 10, i * 8)}));
  const LX = 1400, LY = 560;     // the lock box on the door
  return (<>
    <H at="warn">What a yank won't do</H>
    <Svg>
      <g opacity={left}>
        <Pool x={DX} y={620} rx={460} ry={300} o={0.55} c="#ffcf87" />
        <rect x={60} y={860} width={840} height={22} rx={4} fill={WOOD} /><rect x={60} y={882} width={840} height={10} fill={WOOD2} />
        <Deck x={DX} y={DY} s={DS} spin={spin} p={0.35} rec="gg" version="1.0.1" band glow={1} />
        <line x1={tx1} y1={560} x2={tx1} y2={DY + (n[1] - 44) * DS} stroke={C.gold} strokeWidth={4} strokeDasharray="4 12" opacity={0.7} />
        <path d={tracePath(tx0, tx1, 560, 40, u => wave(u * 10 - S.f * 0.12))} stroke={C.gold} strokeWidth={6} fill="none" strokeLinejoin="round" />
        {digits.map(g => g.o > 0 ? <text key={g.d + g.x} x={g.x} y={500 - 14 * (1 - g.o)} textAnchor="middle" fontFamily={mono} fontSize={80} fontWeight={800} fill={C.gold} opacity={g.o}>{g.d}</text> : null)}
      </g>
      {/* the door */}
      <g opacity={lerp(0.45, 1, door)}>
        <Pool x={1440} y={600} rx={420} ry={420} o={0.6 * door} c="#ffcf87" />
        <rect x={1100} y={250} width={600} height={740} fill="#2a1d16" /><rect x={1130} y={270} width={540} height={720} fill="#5b3c2b" />
        {[0, 1].map(i => <rect key={i} x={1175} y={310 + i * 330} width={450} height={290} rx={6} fill="none" stroke="#3f2a1f" strokeWidth={10} />)}
        {/* the lock box: a keypad above, the barrel below */}
        <rect x={LX + 20} y={LY - 150} width={220} height={330} rx={16} fill="#000" opacity={0.35} />
        <rect x={LX} y={LY - 160} width={220} height={330} rx={16} fill={STEEL2} /><rect x={LX} y={LY - 160} width={220} height={10} rx={5} fill="#fff" opacity={0.15} />
        <rect x={LX + 24} y={LY - 136} width={172} height={50} rx={6} fill="#10161a" />
        <text x={LX + 110} y={LY - 98} textAnchor="middle" fontFamily={mono} fontSize={34} fontWeight={700} fill={deny ? C.red : C.green}>{CODE.slice(0, typed).join('') || '····'}</text>
        {Array.from({length: 9}, (_, i) => <rect key={i} x={LX + 36 + (i % 3) * 52} y={LY - 70 + Math.floor(i / 3) * 44} width={44} height={36} rx={6} fill="#c9ced8" />)}
        <circle cx={LX + 196} cy={LY - 150} r={7} fill={deny ? C.red : '#334'} />
        {/* barrel */}
        <g transform={`translate(${LX + 110 + 160 * swapOut * (1 - swapIn)},${LY + 110})`} opacity={swapIn > 0 ? 1 : 1 - swapOut}>
          <circle r={34} fill={swapIn > 0 ? BRASS : '#9aa1ad'} stroke="#000" strokeOpacity={0.35} strokeWidth={4} />
          <rect x={-5} y={-20} width={10} height={40} rx={4} fill="#1a1a1e" /><circle r={34} fill="none" stroke="#fff" strokeOpacity={0.25} strokeWidth={3} />
        </g>
        {swapOut > 0 && swapIn < 1 ? <g transform={`translate(${LX + 110 + 160 * swapOut + 120 * swapIn},${LY + 110 + 80 * swapIn})`} opacity={1 - swapIn}><circle r={34} fill="#9aa1ad" /><rect x={-5} y={-20} width={10} height={40} rx={4} fill="#1a1a1e" /></g> : null}
        {/* handle */}
        <g transform={`rotate(${shake},${LX - 40},${LY + 30})`}><rect x={LX - 160} y={LY + 18} width={150} height={26} rx={13} fill={BRASS} /><circle cx={LX - 40} cy={LY + 30} r={26} fill={lt(BRASS, 0.1)} /></g>
      </g>
    </Svg>
    <Illus x={120} y={380} t="illustration" o={S.ease('pw', 10)} />
    {S.on('pw') ? <Lab x={tx0} y={620} s={26} c={C.text} o={S.ease('pw', 12, 30)}>a password, still in the code</Lab> : null}
    {S.on('nothing') ? <Lab x={100} y={210} s={32} c={C.text} o={S.ease('nothing', 14)}><span style={{fontFamily: mono, color: C.gold}}>yank</span>: hides a version from new projects</Lab> : null}
    {S.on('read') ? <Lab x={100} y={260} s={32} c={C.text} o={S.ease('read', 14)}>it does not delete the code</Lab> : null}
    {S.on('change') ? <Lab x={1100} y={196} w={600} center s={26} c={C.text} o={S.ease('change', 12, 20)}>new lock, new code</Lab> : null}
    {deny ? <div style={{position: 'absolute', left: LX - 120, top: LY - 140}}><Tick x={0} y={0} at="away" d={6} s={60} cross /></div> : null}
  </>);
};

// ------------------------------------------------------------------ S0701 Get it right, then let it go
export const S0701: React.FC = () => {
  const S = useS();
  const LINES: [string, string][] = [['write', 'document it'], ['way', 'shape it'], ['say', 'describe it'], ['pub', 'publish it']];
  const glint = (c: string) => S.on(c) ? Math.sin(Math.PI * S.lin(c, 40, 4)) * 0.9 + 0.25 * S.lin(c, 10, 4) : 0;
  const gBack = glint('write'), gRail = glint('way'), gCard = glint('say'), gEdge = glint('pub');
  const go = smooth(S.lin('better', 26));
  const band = smooth(S.lin('yank', 16));
  const down = smooth(S.lin('yank', 28, 14));
  const sway = 5 * Math.sin(S.f / 40);
  // the record, whole: sleeve, its printed back, the disc, a licence card, the rail it stands on
  const SZ = 380, X = 360, Y = 360;
  const k = lerp(1, 220 / SZ, go), ox = lerp(X, 560, go), oy = lerp(Y, 960 - 220 + 6, go);
  const RS = 220;
  return (<>
    <Svg>
      <Pool x={560} y={560} rx={600} ry={400} o={0.55 * (1 - 0.7 * down)} c="#ffcf87" />
      {go > 0 ? <g opacity={go}>
        <Rack x={140} y={960} w={760} h={250}>
          <Sleeve x={160} y={960 - RS + 6} size={RS} rec="gg" version="1.0.0" rot={-2} />
          <Sleeve x={370 - 10} y={960 - RS + 6} size={RS} rec="gg" version="1.0.1" rot={-2} dim={0.25 * band}><Band p={band} /></Sleeve>
        </Rack>
      </g> : null}
      <g transform={`translate(${ox},${oy}) scale(${k}) rotate(${sway * (1 - go)},${SZ / 2},${SZ / 2})`}>
        {/* the printed back, peeking out behind */}
        {go < 1 ? <g transform={`rotate(-8,0,${SZ})`} opacity={1 - go}>
          <rect x={-70} y={-20} width={SZ} height={SZ} fill="#000" opacity={0.3} transform="translate(6,8)" /><rect x={-70} y={-20} width={SZ} height={SZ} fill={PAPER} />
          {Array.from({length: 9}, (_, i) => <rect key={i} x={-46} y={20 + i * 34} width={[70, 50, 60, 40, 66, 44, 58, 30, 52][i]} height={9} fill={INK2} opacity={0.4} />)}
          <rect x={-70} y={-20} width={SZ} height={SZ} fill="none" stroke={C.gold} strokeWidth={8} opacity={gBack} />
        </g> : null}
        <Sleeve x={0} y={0} size={SZ} rec="gg" out={0.42 * (1 - go)} />
        {/* the sealed edge: a line of shine round the wrap */}
        <rect x={2} y={2} width={SZ - 4} height={SZ - 4} fill="none" stroke="#fff" strokeOpacity={0.12 + 0.7 * gEdge} strokeWidth={4 + 4 * gEdge} />
        <path d={`M${SZ * 0.55},0 L${SZ},0 L${SZ},${SZ * 0.45} Z`} fill="#fff" opacity={0.05 + 0.2 * gEdge} />
        {/* the licence card, tucked in the front */}
        {go < 1 ? <g transform={`translate(${-40},${SZ - 90}) rotate(-10)`} opacity={1 - go}>
          <rect width={150} height={92} rx={8} fill="#000" opacity={0.3} transform="translate(5,6)" /><rect width={150} height={92} rx={8} fill="#efe7d2" />
          <Tx x={75} y={56} s={36} c={INK} m>MIT</Tx>
          <rect width={150} height={92} rx={8} fill="none" stroke={C.gold} strokeWidth={6} opacity={gCard} />
        </g> : null}
      </g>
      {/* the rail it stands on, catching the light on "pub use" */}
      {go < 1 ? <g opacity={1 - go}>
        <rect x={X - 60} y={Y + SZ + 6} width={SZ + 260} height={26} rx={6} fill={BRASS} /><rect x={X - 60} y={Y + SZ + 6} width={SZ + 260} height={6} rx={3} fill="#fff" opacity={0.3 + 0.6 * gRail} />
        <rect x={X - 60} y={Y + SZ + 6} width={SZ + 260} height={26} rx={6} fill="none" stroke={C.gold} strokeWidth={5} opacity={gRail} />
      </g> : null}
      {/* lights down on the shop */}
      {down > 0 ? <rect x={0} y={0} width={1920} height={1080} fill="#07080b" opacity={0.55 * down} /> : null}
    </Svg>
    <H at="so">Get it right, then let it go</H>
    <div style={{position: 'absolute', left: 1180, top: 300}}>
      {LINES.map(([c, t], i) => S.on(c) ? <div key={c} style={{fontFamily: FONT, fontSize: 52, fontWeight: 800, color: C.text, lineHeight: 1.6, opacity: S.ease(c, 14), transform: `translateX(${(1 - S.ease(c, 14)) * 30}px)`}}>{t}{i < 3 ? <span style={{color: C.dim}}>;</span> : null}</div> : <div key={c} style={{height: 52 * 1.6}} />)}
    </div>
  </>);
};
void dk; void Room; void RUST; void MUST; void PAPER; void STEEL; void Ring;
