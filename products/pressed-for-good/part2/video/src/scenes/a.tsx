// "Cold open" and "From one package to several".
import React from 'react';
import {thermalVision} from '@remotion/effects/thermal-vision';
import {C, FONT, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {TerminalCard, termGeom} from '../rustkit';
import {Fx, Illus, Lab} from '../motifs';
import {Bench, Cam, Dough, Fig, FolderTree, Loaf, OrderBook, Oven, Peel, Room, Scraper, Shopfront, Tag, lerp, smooth, mix, clamp01, mono, WOOD, WOOD2, WOOD3, LAMP, PAPER, INK} from '../world';
import {APART_ADDER, APART_COUNTER, APART_TREE} from '../code';

// ------------------------------------------------------------------ S0001 Compiled twice
/** The shop counter with its glass case; centre of the floor line at (x, y). */
const Counter: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x},${y})`}>
    <ellipse cx={0} cy={4} rx={340} ry={14} fill="#000" opacity={0.35} />
    <rect x={-320} y={-190} width={640} height={190} fill={WOOD2} />
    {[-1, 0, 1].map(k => <rect key={k} x={k * 210 - 90} y={-170} width={180} height={150} rx={4} fill="none" stroke={WOOD3} strokeWidth={6} />)}
    <rect x={-334} y={-206} width={668} height={20} rx={4} fill={WOOD} />
    <path d="M-300,-206 L-280,-330 L280,-330 L300,-206 Z" fill="#cfe0e6" opacity={0.12} stroke="#dbe8ee" strokeWidth={3} />
    <Loaf x={-150} y={-210} s={0.55} />
    <Loaf x={10} y={-210} s={0.55} tone={0.4} />
    <Loaf x={160} y={-210} s={0.55} />
    <path d="M-268,-318 L-200,-318 L-240,-214 L-290,-214 Z" fill="#fff" opacity={0.08} />
  </g>
);
export const S0001: React.FC = () => {
  const S = useS();
  const LX = 100, RX = 1010, TY = 200, s = 26;
  const g = termGeom(RX, TY, s), gl = termGeom(LX, TY, s);
  // the copy of the second 'Compiling add_one' line, drawn across onto the first
  const fly = smooth(S.lin('again', 30, 4));
  const flyOn = S.on('again', 4);
  const match = S.ease('again', 14, 36);
  const shop = S.ease('notice', 26);
  const q = S.lin('wait', 34);
  const bake = smooth(S.lin('wait', 30, 6));
  const queue = [0, 1, 2, 3].map(i => ({x: lerp(-160 - i * 90, 560 - i * 150, smooth(clamp01(q * 1.25 - i * 0.08))), c: ['#5a6a86', '#7a5a6a', '#4f6e66', '#6b6050'][i], hat: (['hair', 'cap', 'bun', 'hair'] as const)[i]}));
  const walking = q > 0 && q < 1;
  return (<>
    <TerminalCard x={LX} y={TY} s={s} at="two" title="/projects/adder" cmd="cargo build" cmdAt="first" lines={[{t: APART_ADDER[0], at: 'first', d: 44}, {t: APART_ADDER[1], at: 'fa'}]} rows={3} />
    <TerminalCard x={RX} y={TY} s={s} at="two" d={6} title="/projects/counter" cmd="cargo build" cmdAt="second" lines={[{t: APART_COUNTER[0], at: 'second', d: 44}, {t: APART_COUNTER[1], at: 'fc'}]} rows={3} />
    {S.on('two') ? <Illus x={LX} y={TY + 236} t="output trimmed" o={S.ease('two', 12, 10)} /> : null}
    {/* both lines lit once they match */}
    {match > 0 ? <>
      <div style={{position: 'absolute', left: gl.colX(0) - 8, top: gl.lineTop(1), width: 47 * s * 0.6 + 16, height: gl.lh, borderRadius: 6, border: `3px solid ${rgba(C.gold, 0.9 * match)}`, background: rgba(C.gold, 0.12 * match)}} />
      <div style={{position: 'absolute', left: g.colX(0) - 8, top: g.lineTop(1), width: 47 * s * 0.6 + 16, height: g.lh, borderRadius: 6, border: `3px solid ${rgba(C.gold, 0.9 * match)}`, background: rgba(C.gold, 0.12 * match)}} />
      <Lab x={LX + 230} y={TY + 236} s={24} c={C.gold} o={match}>the same line, to the letter</Lab>
    </> : null}
    {flyOn && fly < 1 ? (
      <div style={{position: 'absolute', left: lerp(g.colX(0), gl.colX(0), fly), top: lerp(g.lineTop(1), gl.lineTop(1), fly) - Math.sin(fly * Math.PI) * 60, height: g.lh, lineHeight: `${g.lh}px`, fontFamily: mono, fontSize: s, whiteSpace: 'pre', color: C.gold, textShadow: '0 4px 14px rgba(0,0,0,.8)'}}>{APART_COUNTER[0]}</div>
    ) : null}
    {/* the bakery counter below */}
    <div style={{position: 'absolute', inset: 0, opacity: shop, transform: `translateY(${(1 - shop) * 60}px)`}}>
      <Svg>
        <rect x={60} y={986} width={1800} height={14} rx={7} fill="#2a2220" />
        <Oven x={1650} y={990} s={0.62} fire={1} f={S.f} hot={0.15 * bake} />
        <Fig x={1390} y={990} s={0.72} color="#4a5a6e" hat="toque" apron flip hl={[-70 - 110 * bake, -160]} hr={[60 - 90 * bake, -170]} />
        {q > 0 ? <Peel x={lerp(1380, 1650, bake)} y={990 - 0.72 * 165} len={420} rot={0}>
          <Loaf x={10} y={-12} s={0.5} o={1 - smooth((bake - 0.85) / 0.15)} />
        </Peel> : null}
        <Counter x={980} y={990} />
        {queue.map((p, i) => <Fig key={i} x={p.x} y={990} s={0.66} color={p.c} hat={p.hat} walk={walking ? S.f / 4 + i : undefined} hl={walking ? undefined : [-60, -150]} hr={walking ? undefined : [60, -150]} />)}
      </Svg>
      {q > 0 ? <Lab x={1560} y={600} s={26} c="#ffd58a" o={S.ease('wait', 14, 20)}>add_one, in again</Lab> : null}
    </div>
  </>);
};

// ------------------------------------------------------------------ S0002 Title
export const S0002: React.FC = () => {
  const S = useS();
  const lamp = interpolate(S.f, [10, 14, 18, 22, 30], [0, 0.8, 0.35, 0.9, 1], CL);
  const sub = S.ease('sub', 20);
  const title = (
    <g opacity={0.25 + 0.75 * lamp}>
      <text x={940} y={580} fontFamily={FONT} fontSize={130} fontWeight={800} textAnchor="middle" fill="none" stroke="#3a1d08" strokeWidth={10}>Under One</text>
      <text x={940} y={580} fontFamily={FONT} fontSize={130} fontWeight={800} textAnchor="middle" fill={mix('#6a5a3a', '#f2c45e', lamp)}>Under One</text>
      <text x={940} y={730} fontFamily={FONT} fontSize={150} fontWeight={800} textAnchor="middle" fill="none" stroke="#3a1d08" strokeWidth={10}>Roof</text>
      <text x={940} y={730} fontFamily={FONT} fontSize={150} fontWeight={800} textAnchor="middle" fill={mix('#6a5a3a', '#ffd77a', lamp)}>Roof</text>
    </g>
  );
  const shadow = (
    <g opacity={0.55 * lamp} transform="translate(940,1000) scale(1.25,0.42) skewX(-14) translate(-940,-1000)">
      <text x={990} y={1143} fontFamily={FONT} fontSize={130} fontWeight={800} textAnchor="middle" fill="#1a0f06">Under One</text>
      <text x={1010} y={1286} fontFamily={FONT} fontSize={150} fontWeight={800} textAnchor="middle" fill="#1a0f06">Roof</text>
    </g>
  );
  return (<>
    <Svg>
      <g transform="translate(0,-110)">
        <Shopfront day={0} lamp={lamp} title={title}
          inside={<g opacity={lamp}><rect x={560} y={700} width={760} height={130} fill="#3a2418" /><Loaf x={700} y={760} s={0.6} /><Loaf x={1180} y={760} s={0.6} tone={0.4} /></g>}
          awning={<text x={930} y={352} fontFamily={FONT} fontSize={28} fontWeight={700} fill="#f6e6c4" textAnchor="middle" opacity={sub}>workspaces, shared tools, and your own cargo commands</text>} />
        <clipPath id="pave0002"><rect x={-100} y={1000} width={2120} height={200} /></clipPath>
        <g clipPath="url(#pave0002)">{shadow}</g>
      </g>
    </Svg>
  </>);
};

// ------------------------------------------------------------------ S0101 It grows
export const S0101: React.FC = () => {
  const S = useS();
  const BY = 700; // bench top
  const born = S.sp('pkg', 0, {damping: 16});
  const grow = smooth(S.lin('grows', 120));
  const w0 = lerp(320, 1180, grow);
  const cut1 = S.lin('split', 16), cut2 = S.lin('split', 16, 24);
  const part = smooth(S.lin('split', 26, 46));
  const round = smooth(S.lin('small', 30));
  const tog = smooth(S.lin('together', 30));
  const names = ['adder', 'add_one', 'add_two'];
  // scraper: down, up, across, down, up
  const scX = S.f < S.at('split', 24) ? 960 - 1180 / 6 : 960 + 1180 / 6;
  const scDown = Math.max(Math.sin(Math.PI * clamp01((S.f - S.at('split', -6)) / 22)), Math.sin(Math.PI * clamp01((S.f - S.at('split', 18)) / 22)));
  const split = S.on('split', 4);
  const pieceX = (i: number) => {
    const third = 1180 / 3, base = 960 + (i - 1) * third;
    const spread = 960 + (i - 1) * 470, close = 960 + (i - 1) * 330;
    return lerp(lerp(base, spread, part), close, tog);
  };
  return (<>
    <H at="pkg">A package grows</H>
    <Svg>
      <Bench x={960} y={BY + 240} w={1500} />
      {!split ? <g transform={`translate(0,${(1 - born) * 40})`} opacity={Math.min(1, born * 1.5)}>
        <Dough x={960} y={BY} w={w0} h={lerp(140, 230, grow)} label="adder" ls={lerp(34, 52, grow)} />
      </g> : names.map((n, i) => {
        const w = lerp(1180 / 3 - 18 * cut2, 330, round), h = lerp(230, 210, round);
        return <Dough key={n} x={pieceX(i)} y={BY} w={w} h={h} />;
      })}
      {S.on('split', -8) && S.f < S.at('split', 50) ? <Scraper x={scX} y={BY + 4 - (1 - scDown) * 300} s={1} /> : null}
      {/* cut lines while the pieces are still together */}
      {split && part < 0.05 ? [cut1, cut2].map((c, i) => c > 0 ? <line key={i} x1={960 + (i ? 1 : -1) * 1180 / 6} x2={960 + (i ? 1 : -1) * 1180 / 6} y1={BY - 230} y2={BY} stroke="#7a6a4a" strokeWidth={6} opacity={c} /> : null) : null}
      {/* tags */}
      {!split && S.on('pkg', 10) ? <Tag x={960 + w0 / 2 - 20} y={BY - lerp(140, 230, grow) - 10} t="Cargo.toml" s={26} rot={-6} o={S.ease('pkg', 14, 10) * (1 - S.lin('split', 6))} /> : null}
      {names.map((n, i) => {
        const p = S.sp('split', 50 + i * 10);
        if (!S.on('split', 50 + i * 10)) return null;
        return <g key={n} opacity={Math.min(1, p * 1.5)}>
          <Tag x={pieceX(i)} y={BY - 250 - (1 - p) * 40} t="Cargo.toml" s={24} rot={i % 2 ? 4 : -4} />
          <text x={pieceX(i)} y={BY - 80} fontFamily={mono} fontSize={40} fontWeight={700} fill="#8a7550" textAnchor="middle">{n}</text>
        </g>;
      })}
    </Svg>
    {S.on('usually') ? <Lab x={960 - 300} y={250} w={600} center s={28} c={C.dim} o={S.ease('usually', 14) * (1 - S.lin('split', 10))}>a library, a program, or both</Lab> : null}
    {S.on('small') ? <Lab x={0} y={250} w={1920} center s={30} c={C.text} o={S.ease('small', 16, 10)}>small pieces: easier to understand</Lab> : null}
    {S.on('together') ? <Lab x={0} y={300} w={1920} center s={30} c={C.gold} o={S.ease('together', 16, 20)}>but they belong together, and change together</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ the room, shared by S0102 and S0103
const L_OVEN = 210, L_BOOK = 500, B_ADDER = 860, WALL_X = 1500, B_COUNTER = 2140, R_BOOK = 2500, R_OVEN = 2790;
const RoomSvg: React.FC<{cx: number; cy: number; s: number; fx: number; fy: number; wall: number; roofs: number; bricked: number; book2: number; book2dx: number; label: number; f: number; hot?: number; lit?: number; ls?: number; loaves?: boolean}> = ({cx, cy, s, fx, fy, wall, roofs, bricked, book2, book2dx, label, f, hot = 0, lit = 0, ls = 50, loaves = true}) => (
  <Cam cx={cx} cy={cy} s={s} fx={fx} fy={fy}>
    <Room f={f} wall={wall} wallX={WALL_X} roofs={roofs} ls={ls}
      oven={{x: R_OVEN, label: label > 0.5 ? 'target' : undefined, hot}} oven2={{x: L_OVEN, bricked, fire: 1 - bricked}}
      book={{x: R_BOOK, label: label > 0.5 ? 'Cargo.lock' : undefined, lit}} book2={book2 > 0 ? {x: L_BOOK, open: book2, dx: book2dx, o: clamp01(book2 * 3)} : undefined}
      benches={[{x: B_ADDER, name: 'adder', w: 440, lit}, {x: B_COUNTER, name: 'counter', w: 440, lit}]}>
      {loaves ? <>
        <g opacity={1 - bricked}><Loaf x={L_OVEN} y={900 - 128} s={0.55} tone={hot} /></g>
        <Loaf x={R_OVEN} y={900 - 128} s={0.55} tone={hot} />
      </> : null}
    </Room>
  </Cam>
);

// ------------------------------------------------------------------ S0102 The cost of keeping them apart
export const S0102: React.FC = () => {
  const S = useS();
  const th = interpolate(S.f, [S.at('twice'), S.at('twice', 10), S.at('twice', 40), S.at('twice', 56)], [0, 1, 1, 0], CL);
  const room = S.ease('apart', 24, 6);
  const books = S.ease('drift', 18);
  const change = S.ease('drift', 16, 22);
  const lines = APART_TREE.map((t, i) => {
    const isT = /target$/.test(t), isL = /Cargo\.lock$/.test(t);
    return {t, lit: isT ? S.ease('target', 12) : isL ? S.ease('lock', 12) : 0};
  });
  const view = {cx: 1500, cy: 490, s: 0.45, fx: 1182, fy: 470};
  const FX = 470, FY = 180, FW = 1400, FH = 520;
  const svg = (
    <svg width={FW} height={FH} viewBox={`${FX} ${FY} ${FW} ${FH}`} style={{position: 'absolute', left: 0, top: 0}}>
      <RoomSvg {...view} wall={1} roofs={1} bricked={0} book2={1} book2dx={0} label={0} f={S.f} hot={th} />
    </svg>
  );
  return (<>
    <FolderTree x={90} y={206} root="projects" lines={lines} s={25} title="the real tree" o={S.ease('apart', 16)} />
    <div style={{position: 'absolute', left: FX, top: FY, width: FW, height: FH, opacity: room, transform: `translateY(${(1 - room) * 30}px)`}}>
      {th > 0 ? <Fx w={FW} h={FH} effects={[thermalVision({amount: th})]}><div style={{position: 'absolute', inset: 0, background: '#0d0f14'}} />{svg}</Fx> : svg}
    </div>
    {/* labels outside the drawing, so the heat camera leaves them alone */}
    {S.on('twice') ? <Lab x={720} y={196} w={1100} center s={28} c={C.gold} o={S.ease('twice', 12, 6)}>both ovens hot for the same loaf: add_one, twice</Lab> : null}
    {S.on('drift') ? <Svg>
      <g opacity={books} transform={`translate(0,${(1 - books) * 30})`}>
        <OrderBook x={620} y={730} w={520} h={230} s={26} title="adder" rowX={30} rows={[{t: 'rand 0.8.5'}]} />
        <OrderBook x={1320} y={730} w={520} h={230} s={26} title="counter" rowX={30} rows={[{t: 'rand 0.8.5', o: 1 - change}, {t: '', o: 0}]}>
          <text x={260 + 30} y={90 + 26 * 1.55 - 9} fontFamily={mono} fontSize={26} fontWeight={700} fill="#1f2a44" opacity={change}>rand 0.8.8</text>
        </OrderBook>
      </g>
    </Svg> : null}
    {S.on('drift') ? <><Illus x={1500} y={976 - 10} t="for example" o={books} /><Lab x={620} y={990 - 20} s={24} c={C.red} o={change}>the records drift apart</Lab></> : null}
  </>);
};

// ------------------------------------------------------------------ S0103 A workspace
export const S0103: React.FC = () => {
  const S = useS();
  const mv = smooth(S.lin(0, 40));
  const wall = 1 - S.lin('answer', 60, 6);
  const bricked = S.lin('folder', 40, 4);
  const close = S.ease('lock', 22);
  const away = smooth(S.lin('lock', 26, 24));
  const roofs = 1 - smooth(S.lin('roof', 30));
  const label = S.on('folder', 30) ? 1 : 0;
  const view = {cx: 1500, cy: lerp(490, 470, mv), s: lerp(0.45, 0.6, mv), fx: lerp(1182, 960, mv), fy: lerp(470, 600, mv)};
  return (<>
    <Svg>
      <RoomSvg {...view} wall={wall} roofs={roofs} bricked={bricked} book2={1 - close} book2dx={-260 * away} label={label} f={S.f} ls={40} lit={S.ease('still', 20) * 0.6} />
    </Svg>
    {S.on('folder', 30) ? <Lab x={1530} y={view.fy + (900 - view.cy) * view.s + 22} w={320} style={{textAlign: 'right'}} s={26} c={C.gold} o={S.ease('folder', 14, 30)}>one output folder</Lab> : null}
    {S.on('lock', 30) ? <Lab x={view.fx + (R_BOOK - view.cx) * view.s - 160} y={view.fy + (900 - view.cy) * view.s + 60} w={320} center s={26} c={C.gold} o={S.ease('lock', 14, 30)}>one lock file</Lab> : null}
    {S.on('roof') ? <div style={{position: 'absolute', left: 0, width: 1920, top: 190, textAlign: 'center', opacity: S.ease('roof', 14, 0), fontFamily: FONT, fontSize: 40, fontWeight: 700, color: C.text}}>
      workspace: one <span style={{fontFamily: mono, color: C.gold}}>target</span>, one <span style={{fontFamily: mono, color: C.gold}}>Cargo.lock</span>
    </div> : null}
  </>);
};
