// "Making one".
import React from 'react';
import {tile} from '@remotion/effects/tile';
import {C, FONT, H, Svg, Ring, useS, rgba, interpolate, CL} from '../kit';
import {TerminalCard, CompilerMessage, termGeom, rustGeom} from '../rustkit';
import {Fx, Illus, Lab, Question, useGapDim, useAfterGap} from '../motifs';
import {TomlCard} from '../tomlcard';
import {Bench, Cam, FolderTree, Loaf, Peel, Room, Shelf, Slice, lerp, smooth, mix, clamp01, mono, WOOD, WOOD2, WOOD3, BRASS, BRICK2, LAMP, WALL, WALL2, FLOOR, STEEL} from '../world';
import {WS_TOP, WS_MEMBERS1, NO_RESOLVER_WARN, NEW_ADDER, TREE_ADDER, TOGETHER_BUILD} from '../code';

/** A bare stretch of the room's back wall, for close-ups. */
export const WallBg: React.FC<{light?: number; floor?: number}> = ({light = 1, floor = 930}) => (
  <g>
    <rect x={-60} y={160} width={2040} height={floor - 160} fill={mix('#1c1815', WALL2, light)} />
    {Array.from({length: 6}, (_, r) => Array.from({length: 32}, (_, c) => <rect key={r + '-' + c} x={c * 66 + (r % 2) * 33 - 40} y={floor - 26 - r * 26} width={62} height={22} fill={BRICK2} opacity={0.45 * light} />))}
    <rect x={-60} y={floor} width={2040} height={200} fill={FLOOR} />
    {Array.from({length: 26}, (_, i) => <line key={i} x1={i * 82 - 60} x2={i * 82 - 120} y1={floor} y2={floor + 200} stroke="#000" strokeOpacity={0.18} strokeWidth={3} />)}
    <rect x={-60} y={floor} width={2040} height={8} fill="#000" opacity={0.3} />
  </g>
);

// ------------------------------------------------------------------ S0201 The top file
export const S0201: React.FC = () => {
  const S = useS();
  const key = S.ease('make', 18), turn = smooth(S.lin('make', 16, 18));
  const card = S.on('make', 34);
  const CX = 790, CY = 380, s = 40;
  const g = rustGeom(CX, CY, s, 'Cargo.toml');
  const lift = interpolate(S.f, [S.at('falls'), S.at('falls', 14), S.at('falls', 70), S.at('falls', 86)], [0, 1, 1, 0], CL);
  const warn = interpolate(S.f, [S.at('falls', 10), S.at('falls', 18), S.at('falls', 66), S.at('falls', 74)], [0, 1, 1, 0], CL);
  const pale = S.ease('diff', 20);
  return (<>
    <Svg>
      <WallBg />
      {/* the front door, from inside, with its key */}
      <rect x={90} y={300} width={250} height={630} fill={WOOD3} />
      <rect x={104} y={314} width={222} height={616} fill="#5c3a22" />
      {[0, 1].map(i => <rect key={i} x={128} y={340 + i * 300} width={174} height={260} rx={4} fill="none" stroke={WOOD3} strokeWidth={6} />)}
      <rect x={300} y={600} width={26} height={64} rx={6} fill={BRASS} />
      <circle cx={313} cy={648} r={5} fill="#2a1d10" />
      <g transform={`translate(313,648) rotate(${-90 * turn}) scale(${0.6 + 0.4 * key})`} opacity={key}>
        <rect x={-4} y={-40} width={8} height={40} fill={BRASS} />
        <circle cx={0} cy={-52} r={16} fill="none" stroke={BRASS} strokeWidth={8} />
      </g>
      <rect x={150} y={250} width={130} height={40} rx={5} fill="#1b1410" stroke={BRASS} strokeWidth={2.5} />
      <text x={215} y={280} fontFamily={mono} fontSize={28} fontWeight={700} fill="#f3e6c8" textAnchor="middle">add</text>
      {/* the pale patch where a [package] table would hang */}
      <g opacity={pale}>
        <rect x={420} y={330} width={300} height={190} rx={6} fill="#f3efe6" opacity={0.07} stroke="#f3efe6" strokeOpacity={0.3} strokeWidth={3} strokeDasharray="10 8" />
        <text x={570} y={412} fontFamily={mono} fontSize={32} fontWeight={700} fill="#f3efe6" opacity={0.28} textAnchor="middle">[package]</text>
        <text x={570} y={464} fontFamily={FONT} fontSize={24} fontWeight={700} fill={C.dim} textAnchor="middle">not here</text>
      </g>
      {card ? <g>
        <circle cx={CX + 20} cy={CY - 6} r={10} fill={C.red} />
        <circle cx={CX + 20 + 15 * 0.6 * s + 30} cy={CY - 6} r={10} fill={C.red} />
      </g> : null}
    </Svg>
    {card ? <TomlCard x={CX} y={CY} s={s} at="make" d={34} code={WS_TOP} lineAt={['ws', 1e6]} w={Math.round(15 * s * 0.6 + 72)} /> : null}
    {/* the resolver line, which can be lifted off */}
    {S.on('res') ? <div style={{position: 'absolute', left: g.colX(0), top: g.lineTop(1) - 200 * lift, height: g.lh, lineHeight: `${g.lh}px`, fontFamily: mono, fontSize: s, whiteSpace: 'pre', opacity: S.ease('res', 10) * (1 - 0.6 * lift), transform: `rotate(${-4 * lift}deg)`}}>
      <span style={{color: '#f3e6c8'}}>resolver</span><span style={{color: '#cfd3dc'}}> = </span><span style={{color: C.gold, background: S.on('three') ? rgba(C.gold, 0.2 * S.ease('three', 10)) : undefined, borderRadius: 6}}>"3"</span>
    </div> : null}
    {S.on('ws') ? <Lab x={CX + 470} y={g.lineTop(0) + 10} s={26} c={C.teal} o={S.ease('ws', 12, 8)}>not a package: a workspace</Lab> : null}
    {S.on('res') ? <Lab x={CX + 470} y={g.lineTop(1) + 10} s={26} c={C.dim} o={S.ease('res', 12, 8) * (1 - warn)}>which versions to use</Lab> : null}
    {S.on('three') ? <Lab x={CX + 470} y={g.lineTop(1) + 44} s={26} c={C.gold} o={S.ease('three', 12, 8) * (1 - warn)}>3: the current one</Lab> : null}
    {warn > 0 ? <div style={{position: 'absolute', left: CX - 10, top: g.lineTop(1) - 8, opacity: warn}}>
      <CompilerMessage text={NO_RESOLVER_WARN} x={0} y={0} s={26} at={0} />
      <Illus x={0} y={100} t="output trimmed" />
    </div> : null}
    {S.on('make') ? <Lab x={100} y={190} s={30} c={C.dim} o={S.ease('make', 14)}>a folder called <span style={{fontFamily: mono, color: C.blue}}>add</span>, with a <span style={{fontFamily: mono, color: C.text}}>Cargo.toml</span></Lab> : null}
  </>);
};

// ------------------------------------------------------------------ the empty workspace room, shared by S0202 and S0203
export const ADD = {adder: 820, addOne: 1500, oven: 2790, book: 2480, shelf: 1100};
export const WsRoom: React.FC<{cx: number; cy: number; s: number; fx: number; fy: number; f: number; light?: number; benches: {x: number; name: string; o?: number; dy?: number; lamp?: number; lit?: number}[]; fire?: number; labels?: number; bookLabel?: number; children?: React.ReactNode; ls?: number}> = ({cx, cy, s, fx, fy, f, light = 1, benches, fire = 0, labels = 0, bookLabel, children, ls = 44}) => (
  <Cam cx={cx} cy={cy} s={s} fx={fx} fy={fy}>
    <Room f={f} light={light} ls={ls}
      oven={{x: ADD.oven, fire, label: labels > 0 ? 'target' : undefined}} oven2={{x: 210, bricked: 1, fire: 0}}
      book={{x: ADD.book, open: 1, label: (bookLabel ?? labels) > 0 ? 'Cargo.lock' : undefined}}
      benches={benches.map(b => ({x: b.x, name: b.name, o: b.o, dy: b.dy, lamp: b.lamp, lit: b.lit, w: 420}))}>
      {children}
    </Room>
  </Cam>
);

// ------------------------------------------------------------------ S0202 The first member
export const S0202: React.FC = () => {
  const S = useS();
  const carry = smooth(S.lin('new', 40, 14));
  const land = S.at('new', 54);
  const bounce = S.f >= land ? Math.max(0, Math.sin((S.f - land) / 3) * Math.exp(-(S.f - land) / 6)) * 10 : 0;
  const lamp = smooth(S.lin('new', 30, 56));
  const lit = interpolate(S.f, [S.at('new', 86), S.at('new', 90), S.at('new', 94), S.at('new', 100)], [0, 0.8, 0.3, 1], CL);
  const benchX = lerp(-300, ADD.adder, carry), dy = -70 * Math.sin(carry * Math.PI) * (1 - carry * 0.3) - bounce;
  const view = {cx: 1500, cy: 520, s: 0.56, fx: 960, fy: 740};
  return (<>
    <Svg>
      <defs><clipPath id="r0202"><rect x={40} y={420} width={1840} height={590} /></clipPath></defs>
      <g clipPath="url(#r0202)">
        <WsRoom {...view} f={S.f} light={0.55} benches={S.on('new', 14) ? [{x: benchX, name: 'adder', dy, lamp, lit}] : []} />
        {S.f >= land && S.f < land + 18 ? Array.from({length: 8}, (_, i) => {
          const q = (S.f - land) / 18, sx = view.fx + (ADD.adder - view.cx) * view.s, sy = view.fy + (900 - view.cy) * view.s;
          return <circle key={i} cx={sx + (i < 4 ? -1 : 1) * (60 + 90 * q + i * 6)} cy={sy - 8 - 20 * q * (i % 3)} r={6 + 6 * q} fill="#d8cfb8" opacity={0.5 * (1 - q)} />;
        }) : null}
      </g>
    </Svg>
    <TerminalCard x={100} y={196} s={24} at="new" d={-6} cmd="cargo new adder" cmdAt="new" lines={[{t: NEW_ADDER[0], at: 'sees'}, {t: NEW_ADDER[1], at: 'writes', d: -10}]} title="/projects/add" />
    {S.on('sees') ? <Illus x={100} y={410} t="output trimmed" o={S.ease('sees', 12)} /> : null}
    <TomlCard x={1150} y={196} s={30} at="new" d={-6} code={WS_MEMBERS1} lineAt={[undefined, undefined, 'writes']} hl={[{line: 2, at: 'writes', d: 4, color: LAMP, from: 10, to: 19}]} />
    {S.on('writes') ? <Lab x={1150} y={440} s={26} c={LAMP} o={S.ease('writes', 12, 10)}>a lit lamp means a member</Lab> : null}
    {S.on('you') ? <Lab x={1520} y={440} s={26} c={C.dim} o={S.ease('you', 12)}>written for you</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0203 From inside (pause)
export const S0203: React.FC = () => {
  const S = useS();
  const dim = useGapDim(0.12), after = useAfterGap();
  const tgt = S.ease('target', 16), lck = S.ease('lock', 16);
  const lines = TREE_ADDER.map((t, i) => ({t, at: i === 0 ? lck : i === 6 ? tgt : 1, lit: i === 6 ? Math.max(0.6 * tgt * (1 - S.lin('none', 10)), after) : i === 0 ? 0.6 * lck * (1 - S.lin('none', 10)) : (i >= 2 && i <= 5 ? S.ease('none', 10) * (1 - S.lin('step', 10)) * 0.5 : 0), c: (i >= 2 && i <= 5 && S.on('none') && !S.on('step')) ? undefined : undefined}));
  const mk = S.ease('step', 30, 8);
  const peel = smooth(S.lin('top', 70, 6));
  const fire = Math.max(S.ease('build', 20), 0);
  const view = {cx: 1700, cy: 500, s: 0.44, fx: 1280, fy: 470};
  const reach = lerp(ADD.adder + 60, ADD.oven, peel);
  const pick = smooth(S.lin('top', 14));
  return (<>
    <div style={{position: 'absolute', inset: 0, opacity: dim}}>
      <Svg>
        <defs><clipPath id="r0203"><rect x={700} y={180} width={1160} height={540} /></clipPath></defs>
        <g clipPath="url(#r0203)">
          <WsRoom {...view} ls={56} f={S.f} benches={[{x: ADD.adder, name: 'adder', lamp: 1, lit: 1}]} fire={fire} labels={tgt} bookLabel={lck}>
            {!S.on('top') ? <Loaf x={ADD.adder} y={660} s={0.6} /> : null}
            {S.on('top') ? <Peel x={reach} y={660 - 30 * pick + 30 * peel - 40 * Math.sin(peel * Math.PI) - (peel > 0.98 ? 0 : 0)} len={reach - 520} rot={0}>
              <Loaf x={0} y={-4} s={0.55} />
            </Peel> : null}
          </WsRoom>
        </g>
      </Svg>
      {S.on('none') ? <Lab x={720} y={740} s={26} c={C.dim} o={S.ease('none', 12) * (1 - S.lin('q', 10))}>no <span style={{fontFamily: mono}}>target</span> inside <span style={{fontFamily: mono}}>adder</span></Lab> : null}
    </div>
    <FolderTree x={90} y={226} root="add" lines={lines} s={28} title="the real tree" marker={{line: lerp(-1, 2, mk), p: mk, label: 'you are here'}} />
    {S.on('step') ? <Lab x={90} y={620} s={26} c={C.gold} o={S.ease('step', 14, 20)}><span style={{fontFamily: mono}}>add/adder $ cargo build</span></Lab> : null}
    {after > 0 ? <Lab x={720} y={740} s={30} c={C.gold} o={after}>add/target: one output folder, wherever you stand</Lab> : null}
    <Question at="q" x={90} y={800} w={1300}>Built from inside <span style={{fontFamily: mono, color: C.blue}}>adder</span>: into <span style={{fontFamily: mono}}>add/adder/target</span>, or <span style={{fontFamily: mono}}>add/target</span>?</Question>
    <Ring x={1640} y={870} />
  </>);
};

// ------------------------------------------------------------------ S0204 Why only one
const SX = 1340, SY = 440; // the shelf's left end
const ShelfLoaf: React.FC<{cut?: number}> = ({cut = 0}) => (
  <g>
    <Shelf x={SX} y={SY} w={340} />
    <Loaf x={SX + 170 - 30 * cut} y={SY} s={0.95} cut={cut} />
  </g>
);
export const S0204: React.FC = () => {
  const S = useS();
  const tiled = interpolate(S.f, [S.at('each'), S.at('each', 16)], [0, 1], CL) * (1 - S.lin('one', 18));
  const drop = smooth(S.lin('one', 18)) * 120;
  const cut = S.ease('takes', 16);
  const s1 = smooth(S.lin('takes', 36, 14)), s2 = smooth(S.lin('takes', 36, 26));
  const BYL = 980;
  const sliceAt = (p: number, tx: number) => ({x: lerp(SX + 280, tx, p), y: lerp(SY - 4, BYL - 240, p) - Math.sin(p * Math.PI) * 160});
  const a = sliceAt(s1, 360), b = sliceAt(s2, 1040);
  const g = termGeom(100, 236, 24);
  const once = S.ease('once', 14);
  const scene = (
    <Svg><ShelfLoaf cut={cut} /></Svg>
  );
  return (<>
    <H at="why">Why only one output folder</H>
    {tiled > 0 ? <div style={{position: 'absolute', inset: 0, opacity: tiled, transform: `translateY(${drop}px)`}}>
      <Fx x={0} y={220} w={1920} h={780} effects={[tile({vertical: false})]}><div style={{position: 'absolute', left: 0, top: -220, width: 1920, height: 1080}}><Svg>{[-180, 0, 180, 360].map(dy => <g key={dy} transform={`translate(0,${dy})`}><ShelfLoaf /></g>)}</Svg></div></Fx>
    </div> : null}
    {scene}
    {S.on('each') ? <Lab x={0} y={930} w={1920} center s={30} c={C.gold} o={tiled}><span style={{background: 'rgba(16,18,22,.92)', padding: '8px 22px', borderRadius: 12}}>one output folder each: a copy of everything, everywhere</span></Lab> : null}
    <Svg>
      <g opacity={S.ease('one', 20, 10)}>
        <Bench x={360} y={BYL} w={420} name="adder" />
        <Bench x={1040} y={BYL} w={420} name="counter" />
      </g>
      {S.on('takes', 14) ? <Slice x={a.x} y={a.y} s={0.9} /> : null}
      {S.on('takes', 26) ? <Slice x={b.x} y={b.y} s={0.9} /> : null}
    </Svg>
    {S.on('takes') ? <Lab x={SX - 40} y={SY + 120} w={420} center s={28} c={C.text} o={S.ease('takes', 14, 30)}>compiled once, shared by all</Lab> : null}
    <TerminalCard x={100} y={236} s={24} at="same" title="/projects  (the same three, as a workspace)" cmd="cargo build" lines={TOGETHER_BUILD.map((t, i) => ({t, at: 'same', d: 26 + i * 10}))} />
    {once > 0 ? <>
      <div style={{position: 'absolute', left: g.colX(0) - 8, top: g.lineTop(1), width: 47 * 24 * 0.6 + 16, height: g.lh, borderRadius: 6, border: `3px solid ${rgba(C.gold, 0.9 * once)}`, background: rgba(C.gold, 0.12 * once)}} />
      <Lab x={100} y={484} s={26} c={C.gold} o={once}>Compiling add_one: once</Lab>
      <Illus x={440} y={486} t="output trimmed" o={once} />
    </> : null}
  </>);
};
