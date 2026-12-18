import React from 'react';
import {C, FONT, MONO, H, T, In, Svg, Ring, rgba, useS, interpolate, CL, rnd, Arrow} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom} from '../rustkit';
import {R, monoStack} from '../palette';
import {TH, Fx, Illus, Note, Lanes} from '../series';
import {tvSignalOff} from '@remotion/effects/tv-signal-off';
import {H_, mix, seg, lerp, lp, path, Tx, Draw, Guy, Room, Door, Bricks, Carton, Shoes, Tag, Cap, House, KTable, Window, Shelf} from '../world';
import * as K from '../code';

// ------------------------------------------------------------------ S0001: two thousand runs, one square each
const ORDER = (() => { const a: number[] = Array.from({length: 2000}, (_, i) => i < 304 ? 1 : 0); for (let i = 1999; i > 0; i--) { const j = Math.floor(rnd('o' + i) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; })();
const PICK = 23 * 50 + 31; if (ORDER[PICK]) { ORDER[PICK] = 0; ORDER[ORDER.indexOf(0, PICK + 1)] = 1; }
export const S0001: React.FC = () => {
  const S = useS(); const cs = 18.4, gx = 100, gy = 120;
  const f0 = S.at('two'), f1 = S.at('cut', 60), nn = Math.floor(2062 * interpolate(S.f, [f0, f1], [0, 1], CL)), n = Math.min(2000, nn);
  let g = 0; for (let i = 0; i < n; i++) g += ORDER[i];
  const o = S.ease('mid', 26, -8), px = gx + (PICK % 50) * cs, py = gy + Math.floor(PICK / 50) * cs;
  const bx = lerp(px, 1090, o), by = lerp(py, 330, o), bw = lerp(cs - 3, 740, o), bh = lerp(cs - 3, 320, o);
  return (
    <>
      <Svg>
        {S.on('two') ? ORDER.map((v, i) => {
          if (i >= n) return <rect key={i} x={gx + (i % 50) * cs} y={gy + Math.floor(i / 50) * cs} width={cs - 3} height={cs - 3} rx={2} fill={rgba(C.line, 0.35)} />;
          const x = gx + (i % 50) * cs, fall = seg(nn - i, 0, 60), y = gy + Math.floor(i / 50) * cs - (1 - fall) * 26, a = cs - 3;
          return v ? <rect key={i} x={x} y={y} width={a} height={a} rx={2} fill={C.green} opacity={0.4 + 0.6 * fall} /> :
            <path key={i} d={`M${x},${y} h${a * 0.8} l${-a * 0.34},${a} h${-a * 0.46} z`} fill={C.red} opacity={(0.35 + 0.45 * fall) * (o > 0 && i !== PICK ? 1 - 0.35 * o : 1)} />;
        }) : null}
        {S.on('two') ? <><Tx x={gx} y={908} a="start" s={60} c={C.green} mono>{String(g)}</Tx><Tx x={gx} y={962} a="start" s={30} c={C.green}>printed everything</Tx>
          <Tx x={gx + 430} y={908} a="start" s={60} c={C.red} mono>{(n - g).toLocaleString('en-US')}</Tx><Tx x={gx + 430} y={962} a="start" s={30} c={C.red}>stopped early</Tx></> : null}
      </Svg>
      {S.on('two') ? null : <RustCard code={K.NOJOIN} x={100} y={210} s={34} at="run" d={4} />}
      {S.on('two') ? null : <In at="five" x={1220} y={330} w={600} from="right">
        <T s={30} c={C.dim} w={600}>should print</T><T s={170} w={800} c={C.gold} lh={1}>5 lines</T>
        <T s={34} c={C.dim} style={{marginTop: 24}}><span style={{color: TH.main}}>1 from main</span> + <span style={{color: TH.A}}>2</span> + <span style={{color: TH.B}}>2</span></T></In>}
      {S.on('two') ? <RustCard code={K.NOJOIN} x={1060} y={150} s={26} w={800} at="two" out="mid" /> : null}
      {S.on('mid', -8) ? <Svg><rect x={bx} y={by} width={bw} height={bh} rx={lerp(2, 16, o)} fill={mix(C.red, '#101216', o)} stroke={C.red} strokeWidth={4} /></Svg> : null}
      <TerminalCard x={1090} y={330} w={740} s={30} cmd="" at="mid" d={14} rows={5} stagger={5} title="one of the red ones" lines={K.RUN_CUT.map(t => t)}>
        {S.on('mid', 44) ? <div style={{position: 'absolute', left: 32 + 23 * 18, top: 46 + 22 + 4 * 45 + 5, width: 17, height: 35, background: '#e6e2d8'}} /> : null}
      </TerminalCard>
      <Note x={1060} y={930} w={800} at="full" right>measured on one ARM64 laptop, rustc 1.98.1</Note>
    </>
  );
};

// ------------------------------------------------------------------ S0002: the front door
export const S0002: React.FC = () => {
  const S = useS(); const DW = 600, DH = 850, dx = 960, dy = 130, a = S.ease('share', 46, -14) * 178;
  const strips: [string, string][] = [['main', TH.main], ['thread A', TH.A], ['thread B', TH.B]];
  const face: React.CSSProperties = {position: 'absolute', inset: 0, backfaceVisibility: 'hidden', boxSizing: 'border-box'};
  return (
    <>
      <Svg>
        <defs><radialGradient id="s2hall" cx={0.5} cy={0.25} r={0.85}><stop offset="0" stopColor="#ffe3a6" /><stop offset="0.45" stopColor="#b98a52" /><stop offset="1" stopColor="#4d3a2a" /></radialGradient><radialGradient id="s2v" cx={0.66} cy={0.45} r={0.75}><stop offset="0" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#0b0d12" stopOpacity={0.86} /></radialGradient></defs>
        <Bricks x={-30} y={-30} w={1980} h={1110} bw={96} bh={38} c="#7c4335" /><rect x={-30} y={-30} width={1980} height={1140} fill="url(#s2v)" />
        <rect x={dx - 40} y={dy - 44} width={DW + 80} height={DH + 44} fill={H_.cream} /><rect x={dx - 40} y={dy - 44} width={DW + 80} height={12} fill="#fff" opacity={0.5} /><rect x={dx - 14} y={dy - 14} width={DW + 28} height={DH + 14} fill="#b8ad95" />
        <rect x={dx} y={dy} width={DW} height={DH} fill="url(#s2hall)" /><rect x={dx} y={dy + DH - 150} width={DW} height={150} fill="#6b4a33" /><rect x={dx} y={dy + DH - 164} width={DW} height={14} fill={H_.skirt} />
        <path d={`M${dx + 300},${dy} v70`} stroke="#4d3a2a" strokeWidth={5} /><path d={`M${dx + 250},${dy + 110} q50,-70 100,0 z`} fill="#f5dc9a" /><circle cx={dx + 300} cy={dy + 116} r={18} fill="#fff6dc" />
        {a > 30 ? <><Guy x={dx + 120} y={dy + DH - 70} who="A" s={1.35} look={0.2} /><Guy x={dx + 480} y={dy + DH - 70} who="B" s={1.35} look={-0.2} /><Guy x={dx + 300} y={dy + DH - 34} who="main" s={1.45} hr={[62, -196 - 10 * Math.sin(S.f / 5)]} /></> : null}
        <rect x={dx - 60} y={dy + DH} width={DW + 120} height={34} fill="#8c929b" /><rect x={dx - 60} y={dy + DH} width={DW + 120} height={7} fill="#c4c9d0" />
        {/* the bell plate */}
        <rect x={1650} y={420} width={230} height={330} rx={16} fill={H_.brassD} /><rect x={1656} y={426} width={218} height={318} rx={12} fill={H_.brass} /><rect x={1656} y={426} width={218} height={60} rx={12} fill="#fff" opacity={0.15} />
        <circle cx={1765} cy={484} r={34} fill={H_.brassD} /><circle cx={1765} cy={482} r={25} fill={H_.cream} /><circle cx={1765} cy={482} r={25} fill="none" stroke="#b8ad95" strokeWidth={4} />
        <clipPath id="s2strip"><rect x={1670} y={540} width={190} height={200} /></clipPath>
        {strips.map(([n, c], i) => { const p = S.ease(0, 14, 6 + i * 11); return <g key={n}><rect x={1670} y={546 + i * 64} width={190} height={48} rx={5} fill="#4d3c16" /><g clipPath="url(#s2strip)"><g transform={`translate(${(1 - p) * 215},0)`}><rect x={1675} y={550 + i * 64} width={180} height={40} rx={3} fill={H_.paper} /><rect x={1675} y={550 + i * 64} width={12} height={40} fill={c === TH.main ? '#b9ad92' : c} /><Tx x={1772} y={570 + i * 64} s={28} c={H_.ink}>{n}</Tx></g></g></g>; })}
      </Svg>
      <div style={{position: 'absolute', left: dx, top: dy, width: DW, height: DH, perspective: 2600, perspectiveOrigin: '0% 45%'}}>
        <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transformOrigin: '0% 50%', transform: `rotateY(${-a}deg)`}}>
          <div style={{...face, background: `linear-gradient(90deg, #2c5a4d, #35695a)`}}>
            <svg width={DW} height={DH} viewBox={`0 0 ${DW} ${DH}`}>
              {[[60, 60, 200, 300], [340, 60, 200, 300], [60, 500, 200, 290], [340, 500, 200, 290]].map(([x, y, w, h], i) => <g key={i}><rect x={x} y={y} width={w} height={h} rx={6} fill="#1f4339" /><rect x={x + 8} y={y + 10} width={w - 16} height={h - 18} rx={4} fill="#326254" /><path d={`M${x + 8},${y + h - 8} h${w - 16}`} stroke="#5f9384" strokeWidth={4} /></g>)}
              <text x={300} y={258} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={120} fill={H_.brassD}>1</text><text x={298} y={255} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={120} fill={H_.brassL}>1</text>
              <rect x={195} y={402} width={210} height={58} rx={8} fill={H_.brassD} /><rect x={201} y={406} width={198} height={48} rx={6} fill={H_.brass} /><rect x={219} y={424} width={162} height={12} rx={3} fill="#3a2f14" />
              <circle cx={545} cy={432} r={26} fill={H_.brassD} /><circle cx={543} cy={429} r={20} fill={H_.brassL} />
            </svg>
          </div>
          <div style={{...face, transform: 'rotateY(180deg)', background: 'linear-gradient(90deg, #21453b, #2a564a)', border: `14px solid #1d3c33`, padding: '90px 48px', color: C.text}}>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 128, lineHeight: 1.02}}>Share<br />Without<br /><span style={{color: C.gold}}>Racing</span></div>
            <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 38, lineHeight: 1.3, marginTop: 44, color: '#d8e6df'}}>threads, ownership, locks and waiting in Rust</div>
          </div>
        </div>
      </div>
    </>
  );
};

// ------------------------------------------------------------------ S0101: thin inside walls
export const S0101: React.FC = () => {
  const S = useS(); const z = S.ease('inside', 44, -6);
  const sc = lerp(1, 1.46, z), cx = 960, cy = lerp(620, 672, z), tr = `translate(${960},${lerp(630, 617, z)}) scale(${sc}) translate(${-cx},${-cy})`;
  const ball = (() => { const t = S.f - S.at('apart', 8); if (t < 0 || z > 0.9) return null; const hit = 22; const hx = 645; return t < hit ? [lerp(400, hx, t / hit), 660 - 130 * Math.sin((t / hit) * Math.PI * 0.8)] : [hx - (t - hit) * 7, 606 + Math.min(220, 0.45 * (t - hit) ** 2)]; })();
  const openA = S.ease('more', 18), openB = S.ease('more', 18, 10), sh = S.ease('share', 30), one = S.ease('single', 14);
  const bed = (open: number, el: React.ReactNode, lit: number) => <><rect x={14} y={34} width={122} height={166} fill="#0000" />{el}{open < 0.98 ? <g transform={`translate(22,34) scale(${Math.cos(open * 1.35)},1)`}><rect width={112} height={170} fill="#4c6b62" /><rect x={12} y={14} width={38} height={60} fill="#38524b" /><rect x={62} y={14} width={38} height={60} fill="#38524b" /><rect x={12} y={92} width={38} height={60} fill="#38524b" /><rect x={62} y={92} width={38} height={60} fill="#38524b" /><circle cx={100} cy={88} r={6} fill={H_.brass} /></g> : null}{void lit}</>;
  const kit = <><g transform="translate(40,50)"><rect width={90} height={64} rx={4} fill="#26323a" /><rect x={6} y={6} width={36} height={52} fill="#3f515b" /><rect x={48} y={6} width={36} height={52} fill="#3f515b" /></g><g transform="translate(360,40)"><Window x={0} y={0} w={70} h={78} /></g></>;
  const small = (x: number, wall: string, lit: number) => <House id={`s11h${x}`} x={x} y={460} w={400} h={430} roof={1} rooms={[{x: 0, y: 0, w: 195, h: 205, wall, lit}, {x: 205, y: 0, w: 195, h: 205, wall: '#4a4152', lit: lit * 0.3}, {x: 0, y: 217, w: 400, h: 213, wall: '#46503f', lit: lit * 0.7, el: <><Guy x={130} y={198} who="C" c="#7a8798" s={0.62} look={0.5} /><KTable x={270} y={198} w={150} h={58} /></>}]} />;
  const w = 490, hx = 715, hy = 400;
  const spots: [string, number, number][] = [['main', 82, 1], ['A', 245, openA], ['B', 408, openB]];
  return (
    <>
      <Svg>
        <defs><clipPath id="s11c"><rect x={60} y={222} width={1800} height={790} rx={26} /></clipPath><linearGradient id="s11s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#121a2b" /><stop offset="1" stopColor="#25314a" /></linearGradient></defs>
        <g clipPath="url(#s11c)">
          <rect x={60} y={222} width={1800} height={800} fill="url(#s11s)" />{Array.from({length: 46}, (_, i) => <circle key={i} cx={80 + rnd('x' + i) * 1760} cy={230 + rnd('y' + i) * 260} r={1 + rnd('r' + i) * 1.6} fill="#fff" opacity={0.5} />)}
          <g transform={tr}>
            <rect x={-200} y={932} width={2400} height={300} fill="#2a3b2d" /><rect x={-200} y={932} width={2400} height={8} fill="#3e5741" />
            {small(150, '#4c4538', S.ease('many', 14))}{small(1370, '#3d4b55', S.ease('many', 14, 12))}
            <House id="s11m" x={hx} y={hy} w={w} h={490} t={30} rooms={[
              {x: 0, y: 0, w: 157, h: 205, lit: one, wall: '#4f5a52', el: sh < 0.5 ? bed(1, <Guy x={78} y={198} who="main" s={0.68} o={one} />, 1) : null},
              {x: 166, y: 0, w: 157, h: 205, lit: openA, wall: '#5a4a40', el: bed(openA, sh < 0.5 ? <Guy x={78} y={198} who="A" s={0.68} /> : null, 1)},
              {x: 332, y: 0, w: 158, h: 205, lit: openB, wall: '#40506a', el: bed(openB, sh < 0.5 ? <Guy x={78} y={198} who="B" s={0.68} /> : null, 1)},
              {x: 0, y: 217, w: 490, h: 273, lit: 0.35 + 0.65 * Math.max(one, z), wall: '#46535c', el: <>{kit}
                {sh >= 0.5 ? <><Guy x={92} y={256} who="main" s={0.72} look={0.8} hr={[92, -108]} /><Guy x={402} y={256} who="B" s={0.72} look={-0.8} hl={[-92, -108]} /><Guy x={245} y={238} who="A" s={0.72} hl={[-20, -104]} hr={[20, -104]} /></> : null}
                <KTable x={245} y={262} w={300} h={82} label={z > 0.5 ? 'memory' : undefined} s={30} /></>}]} />
            {ball ? <><circle cx={ball[0]} cy={ball[1]} r={15} fill="#d9443e" /><path d={`M${ball[0] - 13},${ball[1] - 5} q13,8 26,0`} stroke="#fff" strokeWidth={3} fill="none" /></> : null}
            {S.on('apart', 28) && z < 0.5 ? <path d="M636,566 l-30,-20 M630,604 l-38,0 M636,640 l-28,20" stroke={C.gold} strokeWidth={5} strokeLinecap="round" opacity={1 - S.lin('apart', 20, 44)} /> : null}
          </g>
        </g>
        {S.on('many') ? [[350, 0], [960, 5], [1570, 10]].map(([x, d]) => <g key={x} opacity={(1 - seg(z, 0, 0.4)) * S.lin('many', 10, d)}><Cap x={x} y={965} t="process" n={8} c={C.teal} s={30} /></g>) : null}
        {z > 0.6 ? <g opacity={seg(z, 0.6, 1)}><Cap x={250} y={300} t="one process" n={11} c={C.teal} s={32} /></g> : null}
        {S.on('single', 6) ? <g opacity={S.lin('single', 10, 6)}><Cap x={330} y={470} t="thread: main" n={12} c={TH.main} s={30} /><path d={sh < 0.5 ? 'M440,470 C520,470 590,440 660,410' : 'M440,470 C540,480 640,640 730,740'} stroke={TH.main} strokeWidth={4} fill="none" strokeLinecap="round" /></g> : null}
        {S.on('more', 14) ? <g opacity={S.lin('more', 10, 14)}><Cap x={1620} y={470} t="more threads" n={12} c={TH.B} s={30} /></g> : null}
        {S.on('share', 20) ? <g opacity={S.lin('share', 12, 20)}><Cap x={1600} y={860} t="one memory, shared" n={18} c={C.gold} s={32} /></g> : null}
      </Svg>
      <H>Thin inside walls</H><Illus x={1640} y={140} />
    </>
  );
};

// ------------------------------------------------------------------ S0102: main returns, and everything goes off
export const S0102: React.FC = () => {
  const S = useS(); const off = S.lin('ret', 12, 18), sy = interpolate(S.f, [S.at('ret', 32), S.at('ret', 42)], [1, 0.006], CL), sx = interpolate(S.f, [S.at('ret', 42), S.at('ret', 50)], [1, 0], CL), dead = S.on('ret', 50);
  const PX = 1000, PY = 225, PW = 860, PH = 780, last = K.RUN_CUT[4];
  return (
    <>
      <H>Two threads, and main</H>
      <RustCard code={K.NOJOIN} x={100} y={235} s={28} w={850} at={0} d={4} hl={[{line: 1, at: 'spawn', out: 'ends'}, {line: 1, at: 'twice', out: 'main'}, {line: 2, at: 'twice', d: 6, out: 'main'}, {line: 5, at: 'ends', out: 'twice'}, {line: 9, at: 'ends', out: 'twice'}, {line: 3, at: 'main', out: 'ret'}, {line: 4, at: 'ret', color: C.red}]} />
      {dead ? <div style={{position: 'absolute', left: PX, top: PY, width: PW, height: PH, borderRadius: 24, background: '#08090c', border: `2px solid ${rgba(C.slate, 0.25)}`}} /> : null}
      {!dead ? <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${sx},${sy})`, transformOrigin: `${PX + PW / 2}px ${PY + PH / 2}px`}}>
        <Fx x={PX} y={PY} w={PW} h={PH} effects={off > 0 ? [tvSignalOff({amount: off * 0.6})] : []}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 24, background: '#13161c', border: `2px solid ${rgba(C.slate, 0.3)}`, boxSizing: 'border-box'}} />
          <div style={{position: 'absolute', left: -PX, top: -PY, width: 1920, height: 1080}}>
            <Lanes x={1020} y={250} w={800} rowH={104} lw={110} t1={10} at="spawn" rows={[{t: 'main', c: TH.main}, {t: 'A', c: TH.A}, {t: 'B', c: TH.B}]} bars={[
              {row: 0, a: 0, b: 2.6, at: 'spawn', t: 'spawn'}, {row: 1, a: 1.6, b: 7.5, at: 'twice', dur: 110}, {row: 2, a: 2.9, b: 7.5, at: 'twice', d: 8, dur: 110},
              {row: 0, a: 2.7, b: 7.5, at: 'main', dur: 50, t: 'println!'}, {row: 0, a: 7.5, b: 8.2, at: 'ret', dur: 14}]}>
              <line x1={1130 + 690 * 0.82} x2={1130 + 690 * 0.82} y1={258} y2={556} stroke={rgba(TH.main, 0.6)} strokeWidth={3} strokeDasharray="7 8" /><Tx x={1130 + 690 * 0.82 + 24} y={302} s={44} mono c={TH.main}>{'}'}</Tx>
            </Lanes>
            <TerminalCard x={1060} y={600} w={740} s={29} cmd="" at="main" rows={5} lines={[{t: K.RUN_CUT[0], at: 'main', d: 10}, {t: K.RUN_CUT[1], at: 'main', d: 20}, {t: K.RUN_CUT[2], at: 'main', d: 28}, {t: K.RUN_CUT[3], at: 'main', d: 36}, {t: K.RUN_CUT[4], at: 'main', d: 42}]} />
          </div>
        </Fx>
      </div> : null}
      {S.on('ret', 24) && S.f < S.at('ret', 86) ? <div style={{position: 'absolute', left: 1092, top: 600 + 46 + 22 + 4 * 43.5, height: 43.5, lineHeight: '43.5px', fontFamily: monoStack(MONO), fontSize: 29, whiteSpace: 'pre', color: R.termText, opacity: 1 - S.lin('ret', 16, 68), textShadow: '0 0 14px rgba(255,240,200,0.8)'}}>{last}</div> : null}
      {S.on('ret', 80) ? <div style={{position: 'absolute', left: PX, top: PY + 300, width: PW, textAlign: 'center', opacity: S.lin('ret', 14, 80)}}><T s={46} w={800} center>returning from <span style={{fontFamily: MONO, color: TH.main}}>main</span><br />exits the program</T></div> : null}
      <In at="why" x={100} y={770} w={620} out="first"><T s={46} w={800} c={C.gold} lh={1.15}>Why does the output stop halfway?</T></In>
      <Ring x={840} y={840} />
      <In at="first" x={100} y={770} w={850}><T s={46} w={800} c={C.green}>main finished first.</T></In>
    </>
  );
};

// ------------------------------------------------------------------ S0103: shoes on the rack
export const S0103: React.FC = () => {
  const S = useS(); const a = S.ease('join', 26), b = S.ease('join', 26, 34), open = S.ease('now', 26), s1 = S.ease('order', 30), s2 = S.ease('order', 30, 12);
  const RX = 1010, RY = 225, fy = 625;
  const perm1 = [0, 1, 4, 3, 2], perm2 = [4, 0, 1, 2, 3];
  const term = (x: number, perm: number[], p: number, title: string) => S.on('now') ? (
    <TerminalCard x={x} y={700} w={600} s={26} cmd="" at="now" rows={5} title={title} lines={[]}>
      {K.RUN_A.map((t, i) => { const y = lerp(i, perm[i], p), lift = Math.sin(p * Math.PI) * (i % 2 ? 14 : -10), th = /Thread|another/.test(t); return <div key={i} style={{position: 'absolute', left: 26, top: 46 + 22 + y * 39, padding: '0 8px', height: 37, lineHeight: '37px', borderRadius: 6, fontFamily: monoStack(MONO), fontSize: 26, whiteSpace: 'pre', color: th ? R.termText : TH.main, background: p > 0 ? rgba(C.slate, 0.16) : undefined, transform: `translateX(${lift}px)`, opacity: S.lin('now', 8, i * 4)}}>{t}</div>; })}
    </TerminalCard>) : null;
  const place = (x: number, p: number, c: string, sx: number) => { const q = lp([sx, fy - 4], [x, 466], p); return p > 0 ? <Shoes x={q[0]} y={q[1] - Math.sin(p * Math.PI) * 70} c={c} s={0.95} /> : null; };
  return (
    <>
      <H>Wait for them</H>
      <RustCard code={K.JOIN} x={100} y={235} s={29} w={870} at={0} d={4} hl={[{line: 1, at: 'handle', from: 8, to: 10, out: 'join'}, {line: 2, at: 'handle', from: 8, to: 10, out: 'join'}, {line: 4, at: 'join', color: TH.A, out: 'order'}, {line: 5, at: 'join', d: 34, color: TH.B, out: 'order'}]} />
      <Svg>
        <Room id="s13" x={RX} y={RY} w={840} h={440} floor={60} lx={0.4}>
          <Window x={RX + 60} y={RY + 60} w={110} h={130} />
          {/* the rack */}
          <rect x={RX + 60} y={466} width={420} height={14} rx={4} fill={H_.woodL} /><rect x={RX + 60} y={556} width={420} height={14} rx={4} fill={H_.woodL} /><path d={`M${RX + 68},440 v184 h14 v-184 z M${RX + 458},440 v184 h14 v-184 z`} fill={H_.woodD} />
          <Tag x={RX + 170} y={586} t="t1" s={26} c={H_.ink} bg={mix(TH.A, '#ffffff', 0.35)} /><Tag x={RX + 370} y={586} t="t2" s={26} bg={mix(TH.B, '#ffffff', 0.35)} />
          {place(RX + 170, a, TH.A, RX + 520)}{place(RX + 370, b, TH.B, RX + 560)}
          <Door x={RX + 650} y={RY + 70} w={140} h={310} open={open} hinge="r" c="#35695a" inside="#1c2740" insideEl={<><circle cx={RX + 745} cy={RY + 120} r={16} fill="#e8e3cf" /><rect x={RX + 650} y={RY + 320} width={140} height={60} fill="#2a3b2d" /></>} />
          <Guy x={RX + lerp(570, 640, open)} y={fy + 22} who="main" s={1.12} coat shoes look={open > 0.5 ? 0.9 : -0.8} walk={open > 0.02 && open < 0.98 ? open * 3 : 0} hr={open > 0.3 ? [66, -120] : [40, -92]} />
          {a > 0.95 ? <Cap x={RX + 150} y={518} t="t1.join() ✓" n={12} mono s={26} c={TH.A} /> : null}{b > 0.95 ? <Cap x={RX + 392} y={518} t="t2.join() ✓" n={12} mono s={26} c={TH.B} /> : null}
        </Room>
      </Svg>
      {!S.on('now', 4) ? <TerminalCard x={100} y={700} w={600} s={26} cmd="" at={0} d={10} out="now" rows={5} stagger={0} title="without join" lines={K.RUN_CUT.map(t => ({t, c: C.dim}))} /> : null}
      {term(100, perm1, s1, 'one run')}{term(730, perm2, s2, 'another run')}
      {S.on('whole') ? <In at="whole" x={1370} y={715} w={480} from="right"><T s={32} w={700}>Each line stays whole.</T><T s={27} c={C.dim} style={{marginTop: 6}}><span style={{fontFamily: MONO}}>println!</span> locks the output</T></In> : null}
      <In at="id" x={1370} y={850} w={480} from="right"><T s={32} w={700}>Each thread's ID is unique.</T><T s={27} c={C.dim} style={{marginTop: 6}}>not always consecutive</T></In>
    </>
  );
};

// ------------------------------------------------------------------ S0104: a string, or the box itself
export const S0104: React.FC = () => {
  const S = useS(); const noMove = S.on('leave') && !S.on('fix', 10), bor = S.ease('borrow', 24), gone = S.ease('outlive', 26), back = S.ease('fix', 14), carry = S.ease('fix', 60, 26);
  const X = 1010, Y = 225, W = 840, HH = 440, lf = Y + HH - 34, uf = lf - 130, shelfY = lf - 190;
  const clear = gone * (1 - back), first = S.ease('move', 46), boxMoved = S.on('leave') ? 0 : first;
  const p = S.on('fix', 20) ? carry : boxMoved, base: [number, number] = [X + 150, shelfY];
  const ax = S.on('fix', 20) || !S.on('leave') ? (p < 0.35 ? lerp(X + 640, X + 250, seg(p, 0, 0.3)) : lerp(X + 250, X + 640, seg(p, 0.4, 1))) : X + 640;
  const floorAt = (x: number) => x < X + 330 ? lf : x > X + 480 ? uf : lf - Math.floor(((x - X - 330) / 150) * 5 + 0.5) * 26;
  const ay = floorAt(ax), has = p > 0.36, g = [ax, ay - 118];
  return (
    <>
      <H>Move it in</H>
      <RustCard key={noMove ? 'n' : 'm'} code={noMove ? K.NOMOVE : K.MOVE} x={100} y={235} s={30} w={870} at={0} d={noMove || S.on('leave') ? -60 : 4} hl={[{line: 1, at: 'move', from: 14, to: 18, out: 'leave'}, {line: 1, at: 'fix', d: 10, from: 14, to: 18, color: C.green}, {line: 2, at: 'borrow', from: 13, to: 21, color: C.red, out: 'fix'}]} dimLines={[{lines: [0], at: S.on('leave') ? 'fix' : 'move'}].filter(() => !noMove && (S.on('fix', 40) || (first > 0.5 && !S.on('leave'))))} />
      <Svg>
        <Room id="s14" x={X} y={Y} w={W} h={HH} floor={34} lx={0.75}>
          <rect x={X + 480} y={uf} width={W - 480} height={200} fill={H_.floorD} /><rect x={X + 480} y={uf} width={W - 480} height={12} fill={H_.floorL} />
          {[0, 1, 2, 3, 4].map(i => <g key={i}><rect x={X + 330 + i * 30} y={lf - (i + 1) * 26} width={160 - i * 30} height={(i + 1) * 26} fill={H_.wood} /><rect x={X + 328 + i * 30} y={lf - (i + 1) * 26} width={34} height={7} fill={H_.woodL} /></g>)}
          <Tx x={X + 170} y={Y + 46} s={28} c={TH.main}>main's room</Tx><Tx x={X + 660} y={Y + 46} s={28} c={TH.A}>the new thread's room</Tx>
          {clear < 1 ? <g opacity={1 - clear}><Shelf x={X + 50} y={shelfY} w={200} />{has && !(noMove) ? null : <Carton x={base[0]} y={base[1]} w={170} h={86} label="numbers" />}<Guy x={X + 290} y={lf} who="main" s={0.82} look={-0.5} /></g> : null}
          {clear > 0 ? <g opacity={clear}><rect x={X} y={Y + 70} width={326} height={HH - 70} fill="#0b0d12" opacity={0.55} />{Array.from({length: 16}, (_, i) => <path key={i} d={`M${X - 60 + i * 34},${Y + HH} l110,-380`} stroke={C.red} strokeWidth={3} opacity={0.22} />)}<Tx x={X + 165} y={Y + 190} s={40} c={C.red}>gone</Tx></g> : null}
          {bor > 0 && back < 1 && S.on('leave') ? <g opacity={1 - back}><Draw p={bor} c="#f2ead8" w={5} d={clear < 0.5 ? `M${X + 611},${uf - 102} C${X + 520},${uf - 60} ${X + 330},${shelfY - 20} ${X + 236},${shelfY - 44}` : `M${X + 611},${uf - 102} C${X + 570},${uf - 30} ${X + 490},${uf - 20} ${X + 440},${uf + 40} C${X + 420},${uf + 70} ${X + 400},${lf - 20} ${X + 350},${lf - 14}`} />{clear < 0.5 && bor > 0.95 ? <rect x={X + 222} y={shelfY - 60} width={20} height={30} rx={5} fill="none" stroke="#f2ead8" strokeWidth={5} /> : null}</g> : null}
                    <Guy x={ax} y={ay} who="A" s={0.8} look={has || noMove ? (p > 0.99 ? 0 : 0.7) : -0.8} walk={p > 0.01 && p < 0.99 ? p * 9 : 0} hl={noMove ? [-36, -128] : has ? [-58, -100] : [-60, -110]} hr={has && !noMove ? [58, -100] : [40, -92]} mouth={clear > 0.5 ? 'o' : 'smile'} />
          {has && !noMove ? <><Carton x={ax} y={ay - 52} w={160} h={74} label="numbers" /><circle cx={ax - 78} cy={ay - 84} r={10} fill="#c98f67" /><circle cx={ax + 78} cy={ay - 84} r={10} fill="#c98f67" /></> : null}
        </Room>
      </Svg>
      <CompilerMessage text={K.E0373_TRIM} x={100} y={690} s={26} at="outlive" d={10} out="fix" />
      {S.on('fix') ? <CompilerMessage text={K.E0373_HELP_TRIM} x={100} y={690} s={28} at="fix" d={4} /> : null}
      <Illus x={S.on('fix') ? 1600 : 1500} y={714} t="output trimmed" at="outlive" d={14} />
      <In at="move" x={100} y={750} w={1700} out="leave"><T s={46} w={800}><span style={{fontFamily: MONO, color: C.violet}}>move</span>: the thread owns what it captures</T></In>
      <In at="leave" d={12} x={100} y={750} w={1700} out="outlive"><T s={46} w={800} c={C.red}>without it, the closure only borrows</T></In>
      <In at="static" x={1500} y={790} w={360} from="right" out="fix"><T s={54} w={800} c={C.orange} mono>'static</T><T s={28} c={C.dim}>could be kept forever</T></In>
    </>
  );
};

// ------------------------------------------------------------------ S0105: a basket over the banister
export const S0105: React.FC = () => {
  const S = useS(); const X = 1060, Y = 225, W = 790, HH = 780, uf = Y + 330, lf = Y + HH - 70;
  const second = S.on('empty'), d1 = S.ease('join', 30), d2 = S.ease('err', 26), p = second ? d2 : d1, take = S.ease('five', 14, 4) * (second ? 0 : 1), crack = S.ease('unwrap', 22);
  const bx = X + 430, by = lerp(uf + 30, lf - 250, p), shown = second ? S.on('empty', 20) : S.on('ret');
  return (
    <>
      <H>Getting an answer back</H>
      <RustCard code={K.AVERAGE} x={100} y={235} s={28} w={920} at={0} d={4} hl={[{line: 4, at: 'ret', color: TH.A, out: 'join'}, {line: 6, at: 'join', color: TH.main, out: 'empty'}, {line: 4, at: 'empty', color: C.red, out: 'err'}, {line: 6, at: 'unwrap', from: 22, to: 31, color: C.red}]} />
      <TerminalCard x={100} y={635} w={920} s={26} cmd="" rows={4} at="five" lines={[{t: K.AVG_OUT, at: 'five', c: C.green}, {t: 'with an empty list:', at: 'empty', c: C.dim}, {t: K.AVG_PANIC, at: 'empty', d: 40, c: C.red}, {t: K.AVG_ERR, at: 'unwrap', d: 8, c: C.red}]} />
      <In at="builder" x={100} y={895} w={920} h={108}><div style={{height: '100%', boxSizing: 'border-box', borderRadius: 18, background: rgba(C.blue, 0.1), border: `2px solid ${rgba(C.blue, 0.5)}`, display: 'flex', alignItems: 'center', gap: 22, padding: '0 28px', fontFamily: FONT, fontSize: 28, fontWeight: 600}}><span style={{fontFamily: MONO, color: C.teal, fontSize: 30}}>thread::Builder</span><span>name</span><span style={{color: C.dim}}>·</span><span>stack size</span><span style={{color: C.dim}}>·</span><span style={{fontFamily: MONO, fontSize: 27}}>io::Result</span></div></In>
      <Svg>
        <Room id="s15" x={X} y={Y} w={W} h={HH} floor={70} lx={0.55}>
          <Window x={X + 70} y={uf + 110} w={130} h={170} />
          <rect x={X} y={uf} width={540} height={34} fill={H_.floorD} /><rect x={X} y={uf} width={540} height={10} fill={H_.floorL} />
          <Guy x={X + 330} y={uf} who="A" s={1.12} look={0.5} tilt={6} hl={[60, -116]} hr={[92, -122]} eyes={1} />
          {[0, 1, 2, 3, 4, 5, 6, 7].map(i => <rect key={i} x={X + 26 + i * 66} y={uf - 104} width={13} height={104} rx={4} fill={H_.cream} />)}<rect x={X} y={uf - 118} width={530} height={17} rx={8} fill={H_.woodD} /><rect x={X} y={uf - 118} width={530} height={6} rx={3} fill={H_.woodL} /><rect x={X + 505} y={uf - 140} width={28} height={174} rx={6} fill={H_.woodD} />
          {shown ? <g>
            <path d={`M${bx},${uf - 130} L${bx},${by - 64}`} stroke={H_.cream} strokeWidth={5} /><path d={`M${bx - 52},${by} Q${bx},${by - 128} ${bx + 52},${by}`} fill="none" stroke={H_.woodL} strokeWidth={8} />
            {!second && take < 1 ? <g transform={`translate(${lerp(0, 66, take)},${lerp(0, 4, take)})`}><rect x={bx - 36} y={by - 48} width={72} height={56} rx={5} fill={H_.paper} /><Tx x={bx} y={by - 22} s={32} mono c={H_.ink}>500</Tx></g> : null}
            {second ? <><path d={`M${bx - 44},${by + 2} q4,-44 40,-46 l-8,18 l14,10 l-10,18 z`} fill="#e7edf0" /><path d={`M${bx + 4},${by - 48} q40,2 42,50 h-32 l-12,-14 l12,-14 z`} fill="#cfd9de" /><path d={`M${bx - 30},${by - 8} q6,-24 24,-28`} stroke={C.blue} strokeWidth={4} fill="none" /></> : null}
            <path d={`M${bx - 58},${by - 4} h116 l-14,62 q-44,12 -88,0 z`} fill={H_.wood} />{[0, 1, 2].map(i => <path key={i} d={`M${bx - 55 + i * 4},${by + 10 + i * 18} h${110 - i * 8}`} stroke={H_.woodD} strokeWidth={4} strokeDasharray="13 8" strokeDashoffset={i * 10} />)}<rect x={bx - 62} y={by - 9} width={124} height={13} rx={6} fill={H_.woodL} />
            {second ? <Tag x={bx - 108} y={by + 24} t="Err" s={30} bg={mix(C.red, '#ffffff', 0.5)} /> : null}
          </g> : null}
          {S.on('join') ? <><Guy x={X + 590} y={lf + 46} who="main" s={1.3} look={-0.4} hl={second ? lp([-44, -74], [-70, -170], S.ease('err', 16, 10)) : take >= 1 ? [-56, -140] : [-66, -196]} hr={[42, -92]} mouth={crack > 0.2 ? 'o' : 'smile'} />
            {take >= 1 && !second ? <g><rect x={X + 466} y={lf - 190} width={78} height={58} rx={5} fill={H_.paper} transform={`rotate(-6 ${X + 505} ${lf - 160})`} /><Tx x={X + 505} y={lf - 160} s={34} mono c={H_.ink} rot={-6}>500</Tx></g> : null}</> : null}
          <rect x={X + 24} y={lf + 12} width={150} height={40} rx={8} fill="#0b0d12" opacity={0.6} /><Tx x={X + 99} y={lf + 32} s={26} c={TH.main}>main</Tx><rect x={X + 24} y={Y + 24} width={150} height={40} rx={8} fill="#0b0d12" opacity={0.6} /><Tx x={X + 99} y={Y + 44} s={26} c={TH.A}>thread t</Tx>
          <Draw p={crack} c="#0b0d12" w={13} d={`M${X + 190},${lf + 34} l70,-18 l46,30 l80,-40 l60,38 l90,-34 l70,30 l90,-26 l90,16`} /><Draw p={crack} c={C.red} w={5} d={`M${X + 190},${lf + 34} l70,-18 l46,30 l80,-40 l60,38 l90,-34 l70,30 l90,-26 l90,16`} />
        </Room>
        {S.on('result') && !second ? <g opacity={S.lin('result', 10)}><Cap x={X + 385} y={lf - 110} t="Result" n={6} mono s={34} c={C.teal} /></g> : null}
      </Svg>
    </>
  );
};
void Arrow; void Note;
