// "Your own cargo command" and "Recap".
import React from 'react';
import {C, FONT, Svg, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard} from '../rustkit';
import {Illus, Lab} from '../motifs';
import {BookStand, Cup, Cupboards, Jar, Loaf, MenuBoard, Oven, Shopfront, Spike, lerp, smooth, clamp01, mono, PAPER, INK, LAMP} from '../world';
import {NO_HELLO, HELLO_MAIN, HELLO_OUT, LIST3} from '../code';

/** The order slip: two words, pulled together by `join` (0..1) with a hyphen between them. */
const Order: React.FC<{x: number; y: number; join: number; s?: number; rot?: number; words?: string[]; o?: number}> = ({x, y, join, s = 40, rot = 0, words = ['cargo', 'hello'], o = 1}) => {
  const cw = s * 0.6, gapW = lerp(cw * 2.2, cw, join);
  const w1 = words[0].length * cw, w2 = words[1].length * cw, tot = w1 + gapW + w2;
  const W = Math.max(tot + 60, 340);
  return (
    <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}>
      <rect x={-W / 2 + 6} y={-44} width={W} height={92} fill="#000" opacity={0.3} />
      <rect x={-W / 2} y={-50} width={W} height={92} fill={PAPER} />
      <text x={-tot / 2} y={s * 0.35 - 4} fontFamily={mono} fontSize={s} fontWeight={700} fill={INK}>{words[0]}</text>
      <text x={-tot / 2 + w1} y={s * 0.35 - 4} fontFamily={mono} fontSize={s} fontWeight={700} fill={C.red} opacity={smooth((join - 0.5) / 0.5)}>-</text>
      <text x={tot / 2 - w2} y={s * 0.35 - 4} fontFamily={mono} fontSize={s} fontWeight={700} fill={INK}>{words[1]}</text>
    </g>
  );
};

// ------------------------------------------------------------------ S0701 Any program called cargo-something
export const S0701: React.FC = () => {
  const S = useS();
  const BX = 1300, BY = 200;
  const read = S.lin('type', 40, 10);
  const hi = [0, 1, 2].map(i => interpolate(read * 3.5, [i - 0.2, i + 0.3, i + 0.9, i + 1.1], [0, 1, 1, 0], CL));
  const join = smooth(S.lin('before', 30, 10));
  const carry = smooth(S.lin('name', 60, 20));
  const CW = 230, CX = 120, CY = 790;
  const ox = lerp(700, lerp(CX + CW / 2, CX + 3 * (CW + 30) + CW / 2, carry), smooth(S.lin('name', 20))), oy = lerp(520, CY - 70, smooth(S.lin('name', 20)));
  return (<>
    <Svg>
      <MenuBoard x={BX} y={BY} w={540} h={480} items={['build', 'run', 'test']} paint={[1, 1, 1]} hi={hi} />
      {S.on('more') ? <Order x={ox} y={oy} join={join} s={44} rot={-2 + 2 * join} o={S.ease('more', 14)} /> : null}
      {S.on('name') ? <g opacity={S.ease('name', 16)}>
        <Cupboards x={CX} y={CY} w={CW} h={180} gap={30} names={['/usr/local/bin', '/usr/bin', '/bin', '~/.cargo/bin']} doors={[0, 0, 0, 0]} />
      </g> : null}
    </Svg>
    {S.on('no') ? <Lab x={BX + 100} y={BY + 500} w={340} center s={30} c={C.red} o={S.ease('no', 12)}>✗ not on the board</Lab> : null}
    <TerminalCard x={100} y={200} s={26} at="type" cmd="cargo hello" cmdAt="type" title="Terminal" lines={[{t: NO_HELLO, at: 'no', c: C.red}]} />
    {S.on('no') ? <Illus x={100} y={392} t="output trimmed" o={S.ease('no', 12)} /> : null}
    {S.on('before') ? <Lab x={480} y={590} w={440} center s={28} c={C.gold} o={S.ease('before', 12, 30)}>the name of a program</Lab> : null}
    {S.on('runs') ? <Lab x={1160} y={CY + 30} w={700} s={30} c={C.text} o={S.ease('runs', 12)} style={{textAlign: 'right'}}>is there one on the path? then it runs</Lab> : null}
    {S.on('nobody') ? <Lab x={1160} y={CY + 80} w={700} s={26} c={C.dim} o={S.ease('nobody', 12)} style={{textAlign: 'right'}}>cargo itself is unchanged</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0702 One install later
export const S0702: React.FC = () => {
  const S = useS();
  const BX = 1320, BY = 200;
  const door = smooth(S.lin('install', 18));
  const put = smooth(S.lin('install', 24, 14));
  const paint = S.lin('list', 50, 10);
  const drop = [smooth(S.lin('args', 26, 6)), smooth(S.lin('args', 26, 18))];
  const CX = 980, CY = 230;
  return (<>
    <RustCard x={100} y={200} s={20} at="write" title="cargo-hello/src/main.rs" code={HELLO_MAIN} />
    <Svg>
      <Cupboards x={CX} y={CY} w={280} h={230} names={['~/.cargo/bin']} doors={[door]}
        inside={[<g key={0}><Jar x={lerp(CX + 140, CX + 140, put)} y={lerp(CY - 60, CY + 230 * 0.62, put)} s={0.5} o={S.on('install', 14) ? 1 : 0} /></g>]} lit={[S.ease('works', 12)]} />
      <MenuBoard x={BX} y={BY} w={520} h={560} items={['build', 'run', 'test', 'hello']} paint={[1, 1, 1, paint]} hi={[0, 0, 0, S.ease('list', 12, 60)]} />
      {[0, 1].map(i => <g key={i}>
        <Cup x={BX + 150 + i * 240} y={980} n={i + 1} s={0.85} />
        {drop[i] > 0 ? <text x={BX + 150 + i * 240} y={lerp(770, 858, drop[i])} fontFamily={mono} fontSize={32} fontWeight={700} fill={C.gold} textAnchor="middle" opacity={Math.min(1, drop[i] * 3)}>{['"hello"', '"world"'][i]}</text> : null}
      </g>)}
    </Svg>
    {S.on('install') ? <Lab x={CX} y={CY + 250} w={280} center s={24} c={C.dim} o={S.ease('install', 12, 20)}>cargo-hello, installed</Lab> : null}
    <TerminalCard x={100} y={520} s={24} at="works" d={-30} cmd="cargo hello world" cmdAt={S.at('works', -24)} title="Terminal" lines={HELLO_OUT.map((t, i) => ({t, at: i ? 'args' : 'works', d: i ? 0 : 10}))} />
    <TerminalCard x={100} y={760} s={20} at="list" cmd="cargo --list" cmdAt="list" title="Terminal (three of its lines)" lines={LIST3.map((t, i) => ({t, at: 'list', d: 20 + i * 4}))} />
    {S.on('list') ? <Illus x={100} y={960} t="for example: output trimmed" o={S.ease('list', 12, 20)} /> : null}
    {S.on('many') ? <Lab x={BX} y={BY + 580} w={520} center s={26} c={C.text} o={S.ease('many', 12)}>many tools you'll use are made this way</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0801 Under one roof
export const S0801: React.FC = () => {
  const S = useS();
  const items = ['one', 'says', 'install', 'extend'] as const;
  const glow = items.map(k => S.ease(k, 16));
  const sign = smooth(S.lin('you', 22)), door = 0.45 * smooth(S.lin('you', 22, 18));
  // what can be seen through the window, catching the light as each is named
  const G = (k: number, cx: number, cy: number, r: number) => glow[k] > 0 ? <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.8} fill={LAMP} opacity={0.32 * glow[k]} /> : null;
  const inside = (
    <g>
      <rect x={560} y={400} width={760} height={430} fill="#3a2a20" />
      <rect x={560} y={760} width={760} height={70} fill="#4a3326" />
      {G(0, 1200, 690, 140)}
      <Oven x={1220} y={800} s={0.42} fire={1} label="target" ls={52} />
      <BookStand x={1050} y={800} s={0.6} label="Cargo.lock" ls={40} />
      {G(1, 720, 700, 110)}
      <Spike x={650} y={790} s={0.7} ss={30} slips={[{t: 'rand', p: 1}]} />
      <Spike x={810} y={790} s={0.7} ss={30} slips={[{t: 'add_one', p: 1}]} />
      {G(2, 660, 480, 120)}
      {[0, 1].map(i => <g key={i}><rect x={590 + i * 76} y={430} width={66} height={90} rx={3} fill="#47301c" /><rect x={598 + i * 76} y={438} width={50} height={74} rx={2} fill="#6e4a2c" /><circle cx={641 + i * 76} cy={478} r={3} fill="#c9a45c" /></g>)}
      {G(3, 850, 500, 110)}
      <rect x={770} y={420} width={156} height={170} rx={5} fill="#6e4626" /><rect x={779} y={429} width={138} height={152} rx={3} fill="#1e2a24" />
      {['build', 'run', 'test', 'hello'].map((t, i) => <text key={t} x={848} y={462 + i * 34} fontFamily={mono} fontSize={24} fontWeight={700} fill="#f3efe6" textAnchor="middle">{t}</text>)}
    </g>
  );
  const LINES: {k: typeof items[number]; t: React.ReactNode}[] = [
    {k: 'one', t: <>one <span style={{fontFamily: mono, color: C.gold}}>target</span>, one <span style={{fontFamily: mono, color: C.gold}}>Cargo.lock</span></>},
    {k: 'says', t: <>say what you depend on</>},
    {k: 'install', t: <><span style={{fontFamily: mono, color: C.blue}}>cargo install</span></>},
    {k: 'extend', t: <><span style={{fontFamily: mono, color: C.blue}}>cargo-something</span></>},
  ];
  return (<>
    <Svg>
      <g transform="translate(160,-110)">
        <Shopfront day={1} lamp={0.7} door={door} sign={sign} inside={inside}
          title={<text x={940} y={395} fontFamily={FONT} fontSize={26} fontWeight={800} fill="#7a3e2e" textAnchor="middle" opacity={0}>.</text>}
          />
      </g>
    </Svg>
    <div style={{position: 'absolute', left: 60, top: 260, width: 560, padding: '24px 28px', boxSizing: 'border-box', background: 'rgba(16,18,22,.97)', borderRadius: 18, border: `2px solid ${rgba(C.slate, 0.3)}`, opacity: S.ease('one', 14)}}>
      {LINES.map((l, i) => <div key={i} style={{fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.text, lineHeight: 1.5, opacity: S.ease(l.k, 14), transform: `translateX(${(1 - S.ease(l.k, 14)) * -20}px)`}}>{l.t}</div>)}
    </div>
  </>);
};
