// "Cold open" and "Test first".
import React from 'react';
import {C, FONT, H, In, Svg, useS, rgba, interpolate, CL, Chip, rnd} from '../kit';
import {RustCard, TerminalCard, rustGeom, termGeom} from '../rustkit';
import {Lab} from '../motifs';
import {CaseFile, DeskTop, Fig, Flame, Match, MugWall, Portrait, TestCard, Tx, mono, mix, lerp, smooth, PAPER, INK, MANILA, NEVER} from '../world';
import {PANIC_MAIN, TEST_MOD, T_FAILED, T_UNIMPL, EMPTY_VEC, T_EMPTY} from '../code';

const R4 = ['main', 'Config', 'run', 'search'];

// ------------------------------------------------------------------ S0001 Where we start
export const S0001: React.FC = () => {
  const S = useS();
  const drop = S.sp('drop', 0, {damping: 13, stiffness: 120}), open = S.ease('drop', 34, 70);
  const t1 = S.lin('config', 26, -4), t2 = S.lin('fail', 26, -2), away = smooth(S.lin('missing', 30));
  const turn = -1 + open + t1 + t2;
  const fx = lerp(lerp(680, 960, open), 575, away), fy = lerp(300, 330, away), fs = lerp(1, 0.86, away);
  const ch = [S.ease('main', 14), S.ease('config', 14), S.ease('run', 14), S.ease('missing', 14)];
  const col = [C.blue, C.teal, C.blue, C.red];
  return (<>
    <DeskTop lx={lerp(960, 760, away)} ly={560} />
    <div style={{position: 'absolute', inset: 0, transform: `translateY(${(1 - drop) * -900}px) rotate(${(1 - drop) * -9}deg)`, transformOrigin: '50% 60%'}}>
      <CaseFile x={fx} y={fy} s={fs} turn={turn} run={S.ease('run', 16)} searchHead={S.ease('missing', 16)} rot={lerp(-1.2, 0, open)}
        search={<><span style={{fontFamily: mono, color: '#a33b34', opacity: S.ease('missing', 16, 40)}}>unimplemented!()</span></>} />
    </div>
    {/* the program in four names */}
    {R4.map((n, i) => {
      const x = 960 - 590 + i * 320, p = ch[i];
      const empty = i === 3;
      return p > 0 ? (
        <React.Fragment key={n}>
          {i ? <div style={{position: 'absolute', left: x - 92, top: 150, width: 64, textAlign: 'center', fontFamily: mono, fontSize: 46, fontWeight: 700, color: C.dim, opacity: p}}>⇒</div> : null}
          <div style={{position: 'absolute', left: x, top: 140, width: 220, height: 80, boxSizing: 'border-box', borderRadius: 14, background: empty ? 'rgba(20,18,20,.85)' : C.panel, border: `3px ${empty ? 'dashed' : 'solid'} ${col[i]}`, fontFamily: mono, fontSize: 36, fontWeight: 700, color: col[i], textAlign: 'center', lineHeight: '74px', opacity: p, transform: `translateY(${(1 - p) * -26}px)`}}>{n}</div>
        </React.Fragment>
      ) : null;
    })}
    {S.on('panic') ? <>
      <TerminalCard x={1092} y={500} s={22} at="panic" d={-6} cmd="" lines={PANIC_MAIN.split('\n').map((t, i) => ({t, at: 'panic', d: i * 8, c: C.red}))} />
      <Lab x={1096} y={676} s={22} o={S.ease('panic', 12, 14)}>the number in brackets is a thread id: yours will differ</Lab>
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0002 Title
const Matchbook: React.FC<{open: number; taken: number}> = ({open, taken}) => {
  const c = Math.cos(open * Math.PI * 0.86);
  return (
    <g>
      <rect x={-196} y={10} width={392} height={320} rx={8} fill="#000" opacity={0.45} />
      {/* back and matches */}
      <rect x={-200} y={0} width={400} height={318} rx={6} fill="#7c2420" />
      {open > 0.2 ? Array.from({length: 11}, (_, i) => i === 7 && taken > 0 ? null : <Match key={i} x={-165 + i * 33} y={lerp(66, 34, 1) + (i % 2) * 6} s={0.9} />) : null}
      {/* striking strip and front fold */}
      <rect x={-200} y={196} width={400} height={122} rx={6} fill="#8f2c26" /><rect x={-200} y={196} width={400} height={10} fill="#6a1d1a" />
      <rect x={-186} y={262} width={372} height={42} rx={3} fill="#3a3230" />
      {Array.from({length: 60}, (_, i) => <circle key={i} cx={-182 + 364 * rnd('sa' + i)} cy={266 + 34 * rnd('sb' + i)} r={1.6} fill="#6b5f5a" />)}
      <rect x={-24} y={220} width={48} height={9} rx={4} fill="#c9ccd4" />
      {/* the cover, hinged at the top */}
      <g transform={`translate(0,0) scale(1,${c})`}>
        <path d={`M-200,0 L200,0 L200,222 L-200,222 Z`} fill={c > 0 ? '#a2322b' : '#d8cbb0'} />
        {c > 0 ? <>
          <rect x={-182} y={18} width={364} height={186} fill="none" stroke="#e7b35a" strokeWidth={4} />
          <text x={0} y={104} fontFamily={FONT} fontWeight={800} fontSize={50} fill="#f2d08a" textAnchor="middle">ALL-NIGHT</text>
          <text x={0} y={158} fontFamily={FONT} fontWeight={700} fontSize={36} fill="#f2d08a" textAnchor="middle" letterSpacing={8}>CAFÉ</text>
        </> : null}
        <rect x={-200} y={0} width={400} height={222} fill="#000" opacity={0.35 * Math.sin(open * Math.PI * 0.86)} />
      </g>
    </g>
  );
};
export const S0002: React.FC = () => {
  const S = useS();
  const open = S.ease(0, 14, 2), tk = smooth(S.lin(0, 12, 8)), fl = S.at('flare', 4);
  const strike = interpolate(S.f, [fl - 7, fl], [0, 1], CL), rise = smooth(interpolate(S.f, [fl, fl + 18], [0, 1], CL));
  const lit = interpolate(S.f, [fl, fl + 3, fl + 9, fl + 20], [0, 1.25, 0.82, 1], CL), red = interpolate(S.f, [fl + 8, fl + 30], [1, 0.55], CL);
  const flick = lit * (1 + 0.03 * Math.sin(S.f / 3.7) + 0.02 * Math.sin(S.f / 1.9));
  // the match: out of the book, along the strip, then up under the title
  const mx = lerp(lerp(612, 430, tk), 706, strike), my = lerp(lerp(747, 960, tk), 941, strike);
  const X = lerp(mx, 1180, rise), Y = lerp(my, 720, rise), rot = lerp(lerp(-4, -78, tk), 0, rise);
  return (<>
    <DeskTop light={0.15 + 0.2 * lit} ly={560} />
    <div style={{position: 'absolute', left: -60, top: -60, width: 2040, height: 1200, background: `radial-gradient(circle at ${X + 60}px ${Y}px, rgba(255,120,60,${0.55 * flick}), rgba(230,60,40,${0.24 * flick}) 26%, rgba(120,20,20,${0.1 * flick}) 52%, transparent 74%)`}} />
    <Svg><g transform="translate(560,720) rotate(-4) scale(0.82)"><Matchbook open={open} taken={tk} /></g></Svg>
    {S.f >= fl ? <div style={{position: 'absolute', left: 0, width: 1920, top: 190, textAlign: 'center', fontFamily: FONT, fontSize: 210, fontWeight: 800, letterSpacing: -2, lineHeight: 1.1, opacity: Math.min(1, lit),
      color: 'transparent', backgroundImage: 'linear-gradient(180deg, #7d2a25 8%, #e5533f 46%, #ffc27a 92%)', backgroundClip: 'text', WebkitBackgroundClip: 'text', filter: `drop-shadow(0 0 ${36 * flick}px rgba(255,80,50,.5))`}}>Red First</div> : null}
    <Lab x={0} y={440} w={1920} center s={52} wt={600} c="#f6ddc0" o={S.ease('sub', 24)}>A search, written test first</Lab>
    <Svg><Match x={X} y={Y} s={lerp(0.74, 1.15, rise)} rot={rot} burn={S.f > fl ? 0.4 * rise : 0} /><Flame x={X} y={Y + 8} s={0.95} f={S.f} p={interpolate(S.f, [fl - 1, fl + 4, fl + 12], [0, 1.25, 1], CL)} red={red} />
      {S.f >= fl - 3 && S.f < fl + 10 ? Array.from({length: 14}, (_, i) => { const a = rnd('k' + i) * 6.28, q = (S.f - fl + 3) * (6 + 9 * rnd('l' + i)); return <circle key={i} cx={X + Math.cos(a) * q} cy={Y + Math.sin(a) * q} r={3.2} fill="#ffd9a0" opacity={1 - (S.f - fl + 3) / 13} />; }) : null}
    </Svg>
  </>);
};

// ------------------------------------------------------------------ S0101 Four steps
const FL1 = 585, FL2 = 935; // floor lines
const STN = [{x: 340, y: FL1}, {x: 860, y: FL1}, {x: 780, y: FL2}, {x: 470, y: FL2}];
export const S0101: React.FC = () => {
  const S = useS();
  const a = (k: string, d = 0) => S.at(k, d);
  // the round, as (frame, x, y) knots
  const K: [number, number, number][] = [
    [0, 175, FL1], [a('start', 20), 175, FL1], [a('one', 8), 340, FL1], [a('two', -78), 340, FL1], [a('two', 8), 860, FL1], [a('two', 32), 860, FL1],
    [a('two', 66), 1105, FL1], [a('two', 98), 925, FL2], [a('three', 10), 780, FL2], [a('four', -50), 780, FL2], [a('four', 4), 470, FL2], [a('back', 14), 470, FL2],
    [a('back', 40), 335, FL2], [a('back', 82), 150, FL1], [a('back', 116), 340, FL1], [1e5, 340, FL1]];
  let i = 0; while (i < K.length - 2 && S.f >= K[i + 1][0]) i++;
  const [f0, x0, y0] = K[i], [f1, x1, y1] = K[i + 1], q = Math.max(0, Math.min(1, (S.f - f0) / Math.max(1, f1 - f0)));
  const moving = Math.abs(x1 - x0) > 1, x = lerp(x0, x1, q), y = lerp(y0, y1, q), left = x1 < x0 - 1 || (!moving && i > 6 && i < 12);
  const done = [S.sp('one', 14), S.sp('two', 14), S.sp('three', 16), S.sp('four', 10)].map((v, k) => S.on(['one', 'two', 'three', 'four'][k], 8) ? v : 0);
  const again = S.on('back', 116) ? S.sp('back', 116) : 0;
  const keyTurn = [0, 1, 2, 3].reduce((m, k) => Math.max(m, S.on(['one', 'two', 'three', 'four'][k], 8) && !moving ? 1 : 0), 0);
  // dial sweep: a quarter per station, closed on the way back to the first
  const sweep = 90 * (S.ease('one', 24, 10) + S.ease('two', 24, 10) + S.ease('three', 24, 10)) + 90 * smooth(S.lin('back', 110, 6)) * 1;
  const DX = 1520, DY = 600, r = 236;
  const pol = (deg: number, rr: number): [number, number] => [DX + rr * Math.sin(deg * Math.PI / 180), DY - rr * Math.cos(deg * Math.PI / 180)];
  const arc = (d: number, rr: number) => { const [ax, ay] = pol(0, rr), [bx, by] = pol(Math.min(359.9, d), rr); return `M${ax},${ay} A${rr},${rr} 0 ${d > 180 ? 1 : 0} 1 ${bx},${by}`; };
  const TXT = [['write a test', 'that fails'], ['just enough', 'code to pass'], ['refactor,', 'still passing'], ['back to', 'step one']];
  const CC = [C.red, C.green, C.blue, C.gold];
  const stair = (ax: number, ay: number, bx: number, by: number) => Array.from({length: 9}, (_, k) => { const t0 = k / 9; return <rect key={k} x={Math.min(lerp(ax, bx, t0), lerp(ax, bx, t0 + 1 / 9))} y={lerp(ay, by, t0 + 1 / 9) - 0} width={Math.abs(bx - ax) / 9 + 1} height={14} fill="#586075" />; });
  return (<>
    <H at="start" color={C.red}>Test-driven development</H>
    <Svg>
      {/* the building, in section */}
      <rect x={66} y={250} width={1128} height={FL2 - 250 + 34} fill="#12141a" />
      <path d="M50,252 L80,226 L1180,226 L1210,252 Z" fill="#3a4050" />
      <rect x={80} y={268} width={1100} height={FL1 - 268} fill="#262b38" /><rect x={80} y={FL1 + 26} width={1100} height={FL2 - FL1 - 26} fill="#222733" />
      {[0, 1].map(fl => Array.from({length: 5}, (_, k) => [402, 922, 718, 408].slice(fl * 2, fl * 2 + 2).some(px => Math.abs(px - 222 - k * 190 - (fl ? 45 : 0)) < 88) ? null : <g key={`${fl}${k}`}>
        <rect x={180 + k * 190 + (fl ? 45 : 0)} y={(fl ? FL1 + 26 : 268) + 40} width={84} height={104} fill="#141c2c" stroke="#353c4c" strokeWidth={6} />
        <path d={`M${222 + k * 190 + (fl ? 45 : 0)},${(fl ? FL1 + 26 : 268) + 40} v104 M${180 + k * 190 + (fl ? 45 : 0)},${(fl ? FL1 + 26 : 268) + 92} h84`} stroke="#353c4c" strokeWidth={4} /></g>))}
      <rect x={80} y={FL1} width={1100} height={26} fill="#3a4050" /><rect x={66} y={FL2} width={1128} height={30} fill="#3a4050" />
      {/* stairwells */}
      <path d={`M1130,${FL1} L1180,${FL1} L1180,${FL1 + 26} L900,${FL1 + 26} L900,${FL1} Z`} fill="#222733" /><path d={`M120,${FL1} L350,${FL1} L350,${FL1 + 26} L120,${FL1 + 26} Z`} fill="#222733" />
      <rect x={300} y={FL1} width={60} height={26} fill="#3a4050" /><rect x={880} y={FL1} width={20} height={26} fill="#3a4050" /><rect x={1104} y={FL1} width={80} height={26} fill="#3a4050" /><rect x={80} y={FL1} width={74} height={26} fill="#3a4050" />
      {stair(1105, FL1 - 12, 925, FL2)}{stair(150, FL1 - 12, 335, FL2)}
      <path d={`M1105,${FL1 - 74} L925,${FL2 - 74} M150,${FL1 - 74} L335,${FL2 - 74}`} stroke="#7a8298" strokeWidth={6} />
      {Array.from({length: 5}, (_, k) => <path key={k} d={`M${1105 - k * 45},${FL1 - 74 + k * 87.5} v70 M${150 + k * 46},${FL1 - 74 + k * 87.5} v70`} stroke="#7a8298" strokeWidth={3} />)}
      {/* the four stations */}
      {STN.map((p, k) => {
        const dn = k === 0 ? Math.max(done[0], again) : done[k], px = p.x + (k < 2 ? 62 : -62);
        return <g key={k}>
          {dn > 0 ? <circle cx={px} cy={p.y - 176} r={130} fill={rgba(CC[k], 0.1 * Math.min(1, dn))} /> : null}
          <rect x={px - 34} y={p.y - 168} width={68} height={84} rx={6} fill="#4a5164" stroke="#6f788f" strokeWidth={3} />
          <circle cx={px} cy={p.y - 112} r={15} fill="#1a1d26" /><rect x={px - 3} y={p.y - 124} width={6} height={24} rx={2} fill="#d9b25e" transform={`rotate(${90 * dn},${px},${p.y - 112})`} />
          <rect x={px - 22} y={p.y - 218} width={44} height={42} rx={5} fill={dn > 0 ? CC[k] : '#2c3240'} /><Tx x={px} y={p.y - 187} s={32} c={dn > 0 ? C.bg : C.dim} w={800}>{k + 1}</Tx>
        </g>;
      })}
      {/* lantern light, then the watchman */}
      <clipPath id="bld"><rect x={80} y={268} width={1100} height={FL2 - 268} /></clipPath>
      <path clipPath="url(#bld)" d={`M${x + (left ? -40 : 40)},${y - 92} L${x + (left ? -300 : 300)},${y - 190} L${x + (left ? -300 : 300)},${y - 2} Z`} fill="#ffd98a" opacity={0.13} />
      <Fig x={x} y={y - 2} s={0.56} color="#3f4d70" hat="cap" hatColor="#26304a" flip={left} walk={moving ? S.f * 0.34 : undefined}
        hr={[118, -176]} hl={keyTurn ? [-64, -150] : undefined}>
        <rect x={96} y={-156} width={44} height={58} rx={6} fill="#20232c" /><rect x={102} y={-147} width={32} height={40} rx={3} fill="#ffe3a0" /><path d="M100,-156 q18,-26 36,0" stroke="#20232c" strokeWidth={5} fill="none" />
        <circle cx={-34} cy={-158} r={21} fill="#a9834a" /><circle cx={-34} cy={-158} r={15} fill={PAPER} />
      </Fig>
      {/* the watch-clock he carries, close up */}
      <circle cx={DX} cy={DY + 10} r={r + 46} fill="#000" opacity={0.35} /><path d={`M${DX - 62},${DY - r - 26} q0,-62 62,-62 q62,0 62,62`} fill="none" stroke="#7a5430" strokeWidth={26} />
      <circle cx={DX} cy={DY} r={r + 42} fill="#6b4726" /><circle cx={DX} cy={DY} r={r + 30} fill="#8a6036" /><circle cx={DX} cy={DY} r={r + 14} fill="#caa05a" /><circle cx={DX} cy={DY} r={r + 4} fill="#5d4522" />
      <circle cx={DX} cy={DY} r={r} fill={PAPER} />
      {Array.from({length: 48}, (_, k) => { const [ax, ay] = pol(k * 7.5, r - 6), [bx, by] = pol(k * 7.5, r - (k % 4 ? 15 : 24)); return <line key={k} x1={ax} y1={ay} x2={bx} y2={by} stroke="#8d8165" strokeWidth={k % 4 ? 2 : 4} />; })}
      <path d={`M${DX - r + 28},${DY} H${DX + r - 28} M${DX},${DY - r + 28} V${DY + r - 28}`} stroke="#cfc3a2" strokeWidth={3} />
      {sweep > 0.5 ? <path d={arc(sweep, r - 12)} fill="none" stroke={C.red} strokeWidth={14} opacity={0.85} /> : null}
      {TXT.map((t, k) => {
        const [tx, ty] = pol(45 + k * 90, 124), p = done[k];
        return p > 0 ? <g key={k} opacity={Math.min(1, p)} transform={`translate(${tx},${ty}) scale(${1.35 - 0.35 * Math.min(1, p)})`}>
          <circle cx={0} cy={-44} r={22} fill={mix(CC[k], '#000000', 0.25)} /><Tx x={0} y={-34} s={28} c="#fff" w={800}>{k + 1}</Tx>
          <Tx x={0} y={8} s={25} c={INK}>{t[0]}</Tx><Tx x={0} y={38} s={25} c={INK}>{t[1]}</Tx></g> : null;
      })}
      <circle cx={DX} cy={DY} r={11} fill="#5d4522" />
    </Svg>
    <In at="way" x={1238} y={900} w={564} style={{textAlign: 'center'}}><span style={{fontFamily: FONT, fontSize: 27, fontWeight: 600, color: C.dim}}>one way of many; it helps shape the code</span></In>
    <In at="without" x={1238} y={944} w={564} from="pop" style={{textAlign: 'center'}}><Chip color={C.green} size={27}>nothing written without a test</Chip></In>
  </>);
};

// ------------------------------------------------------------------ S0102 Say what you want
export const S0102: React.FC = () => {
  const S = useS();
  const X = 70, Y = 222, s = 24, g = rustGeom(X, Y, s, 'src/lib.rs');
  const st = [0, 1, 2, 3].map(i => S.sp('expect', i * 13, {damping: 16, stiffness: 110}) * (S.on('expect', i * 13) ? 1 : 0));
  const board = S.ease('test', 22, 14);
  const sl = S.ease('slash', 14), close = smooth(S.lin('slash', 26, 62));
  const BX = 1060;
  return (<>
    <H at="test" color={C.red}>Say what you want first</H>
    <TestCard strLines={[8, 9, 10]} x={X} y={Y} s={s} at="test" title="src/lib.rs" code={TEST_MOD}
      lineAt={TEST_MOD.split('\n').map((_, i) => i <= 2 || i === 17 ? undefined : i === 4 || i === 5 || i === 16 ? 'attr' : i === 6 ? 'query' : i >= 7 && i <= 10 ? 'text' : i >= 12 && i <= 15 ? 'expect' : undefined)}
      hl={[{line: 4, at: 'attr', color: C.orange, from: 4, to: 11, out: 'query'}, {line: 6, at: 'query', from: 20, to: 26, color: C.gold, out: 'expect'}, {line: 9, at: 'inside', from: 15, to: 19, color: C.gold, out: 'slash'},
        {line: 13, at: 'expect', d: 20, from: 12, to: 43, color: C.gold, out: 'slash'}, {line: 7, at: 'slash', from: 24, to: 25, color: C.red}]} />
    {/* the identikit board */}
    {board > 0 ? <Svg style={{opacity: board}}>
      <g transform={`translate(0,${(1 - board) * 40})`}>
        <path d={`M${BX + 60},250 L${BX - 10},985 M${BX + 620},250 L${BX + 690},985`} stroke="#5b4530" strokeWidth={22} strokeLinecap="round" />
        <rect x={BX} y={206} width={680} height={590} rx={10} fill="#6f5338" /><rect x={BX + 16} y={222} width={648} height={558} rx={4} fill="#3c4a45" />
        <rect x={BX - 22} y={792} width={724} height={26} rx={5} fill="#7e6042" />
        {/* empty registration frame */}
        <rect x={BX + 135} y={252} width={410} height={512} fill="#2d3935" stroke="#8fa39b" strokeWidth={3} strokeDasharray="12 10" />
        {[128, 208, 326].map(c => <line key={c} x1={BX + 135} x2={BX + 545} y1={264 + c * 1.02} y2={264 + c * 1.02} stroke="#8fa39b" strokeWidth={2} strokeDasharray="6 8" opacity={0.7} />)}
        {[[40, 300, 'hats'], [40, 470, 'eyes'], [576, 380, 'chins'], [576, 560, 'lines']].map(([dx, dy, t], i) => <g key={i}><rect x={BX + +dx - 2} y={+dy} width={72} height={94} rx={4} fill="#58483a" /><rect x={BX + +dx + 6} y={+dy + 8} width={56} height={24} fill={PAPER} opacity={0.85} /><rect x={BX + +dx + 8} y={+dy + 38} width={56} height={46} fill="#e2d7bb" opacity={0.5} /><Tx x={BX + +dx + 34} y={+dy + 27} s={19} c={INK}>{t}</Tx></g>)}
        <Portrait x={BX + 146} y={264} s={1.02} p={st} />
      </g>
    </Svg> : null}
    <Lab x={BX} y={830} w={680} center s={28} c={C.text} o={S.ease('expect', 14, 46) * (1 - S.ease('slash', 10))}>a description of the answer, before anyone looks</Lab>
    {/* what the backslash does */}
    {sl > 0 ? <div style={{position: 'absolute', left: BX, top: 834, width: 680, height: 150, opacity: sl, background: 'rgba(18,20,26,.94)', border: `2px solid ${rgba(C.slate, 0.4)}`, borderRadius: 12, boxSizing: 'border-box', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 20, top: 12, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim}}>contents</div>
      <div style={{position: 'absolute', left: 230, top: 14 + 40 * (1 - close), fontFamily: mono, fontSize: 25, lineHeight: '40px', whiteSpace: 'pre', color: '#e8d48a'}}>{'Rust:\nsafe, fast, productive.\nPick three.'}</div>
      <div style={{position: 'absolute', left: 226, top: 16, height: 36 * (1 - close), width: 360, background: rgba(C.red, 0.2), borderLeft: `5px solid ${C.red}`, overflow: 'hidden', fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.red, lineHeight: '34px', paddingLeft: 12, boxSizing: 'border-box'}}>an empty first line</div>
    </div> : null}
  </>);
};

// ------------------------------------------------------------------ S0103 Fail for the right reason
export const S0103: React.FC = () => {
  const S = useS();
  const s = 21, X = 60;
  const mv = S.sp('second', 24, {damping: 18, stiffness: 90}), wall = S.ease('second', 20, 30);
  return (<>
    <H at="first" color={C.red}>Fail for the right reason</H>
    <TerminalCard x={X} y={222} s={s} at="first" cmd="cargo test" style={{filter: S.on('second') ? `brightness(${1 - 0.5 * S.lin('second', 12)})` : undefined}} rows={5}
      w={950} lines={[{t: T_FAILED, at: 'first', d: 34}, {t: '', at: 'first'}, ...T_UNIMPL.split('\n').map((t, i) => ({t, at: 'unimpl', d: -6 + i * 8, c: C.red}))]} />
    <Lab x={X + 660} y={233} s={21} o={S.ease('first', 12, 40)}>output trimmed</Lab>
    <RustCard x={X} y={482} s={30} at="enough" title="src/lib.rs, the body of search" code={EMPTY_VEC} w={560} hl={[{line: 0, at: 'enough', d: 20, color: C.gold}]} />
    <TerminalCard x={X} y={632} s={s} w={950} at="second" cmd="cargo test" rows={7}
      lines={[{t: T_FAILED, at: 'second', d: 30}, {t: '', at: 'second'}, ...T_EMPTY.split('\n').map((t, i) => ({t, at: i < 2 ? 'second' : i === 2 ? 'left' : 'none', d: i < 2 ? 44 + i * 8 : -4, c: i < 2 ? C.red : C.text}))]} />
    <Lab x={X + 640} y={568} s={21} o={S.ease('unimpl', 12, 14)}>thread id: yours will differ</Lab>
    <Svg>
      {wall > 0 ? <MugWall x={1456} y={318} s={0.94} o={wall} /> : null}
      <g transform={`translate(${(S.on('second', 24) ? 1 - mv : 1) * 210},${(1 - S.ease('first', 18, 8)) * 60})`} opacity={S.ease('first', 14, 8)}>
        <rect x={1044} y={360} width={388} height={492} fill="#000" opacity={0.3} /><Portrait x={1036} y={354} s={1.02} id="p3" />
        <Tx x={1230} y={332} s={26} c={C.dim} o={1 - S.lin('second', 10, 20)}>the answer we described</Tx></g>
      {S.on('left') ? <Tx x={1036} y={896} s={32} c={C.text} m a="start" o={S.ease('left', 12)}>left: one line</Tx> : null}
      {S.on('none') ? <Tx x={1456} y={896} s={32} c={C.red} m a="start" o={S.ease('none', 10)}>right: none</Tx> : null}
    </Svg>
    <In at="none" d={12} x={1036} y={926} from="pop"><Chip color={C.red} size={28}>red, for the reason we want</Chip></In>
  </>);
};
void INK; void MANILA; void NEVER; void termGeom;
