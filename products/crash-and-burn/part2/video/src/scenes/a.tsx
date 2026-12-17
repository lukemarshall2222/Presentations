// Cold open, title, and "Propagating by hand".
import React from 'react';
import {C, FONT, MONO, H, In, Svg, Arrow, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, rustGeom} from '../rustkit';
import {Lab, Illus, Val} from '../motifs';
import {monoStack} from '../palette';
import {Chain, LEVELS, Slip, GinWheel, Bucket, PlanBoard, ChalkText, CHALK} from '../site';
import {NavLights} from '../ship';
import {SIG, MATCH_FN} from '../code';

// ------------------------------------------------------------------ S0001 Not your decision
export const S0001: React.FC = () => {
  const S = useS();
  const CX = 760, CY = 900, GAP = 230, W = 440;
  const [l0, l1] = LEVELS(CY, GAP);
  const land = S.sp('slip', 6, {damping: 13, stiffness: 120});
  const up = S.ease('up', 30);
  // the slip: falls into the labourer's hands, then travels up one level to the foreman's
  const sx = CX + 150, sy0 = l0 - 150, sy1 = l1 - 150;
  const sy = interpolate(land, [0, 1], [-140, sy0]) * (1 - up) + sy1 * up - Math.sin(up * Math.PI) * 60;
  const qp = S.on('q') ? S.sp('q') * (1 - S.lin('up', 10)) : 0;
  const ch = (k: string, d: number) => S.on('choices') ? S.ease('choices', 14, d) : 0;
  return (<>
    <Chain x={CX} y={CY} gap={GAP} w={W} />
    <Illus x={1560} y={120} />
    <Lab x={170} y={l0 - 92} s={30} c={C.blue} mono o={S.ease('slip', 14)}>read_username_from_file()</Lab>
    <Lab x={170} y={l0 - 44} s={24} c={C.dim} o={S.ease('slip', 14)}>the function, down where the problem is found</Lab>
    {S.on('q') ? <div style={{position: 'absolute', left: CX + 18, top: l0 - 228, fontFamily: FONT, fontSize: 96, fontWeight: 900, color: C.gold, opacity: qp, transform: `translateY(${Math.sin(S.f / 9) * 6}px) scale(${0.6 + 0.4 * qp})`}}>?</div> : null}
    {['crash', 'use a default name', 'look somewhere else'].map((t, i) => (
      <Lab key={t} x={170} y={300 + i * 64} s={32} c={C.text} o={ch(t, i * 6)} style={{transform: `translateX(${(1 - ch(t, i * 6)) * -20}px)`}}>
        <span style={{color: C.gold, fontWeight: 800}}>{i + 1}</span>  {t}</Lab>
    ))}
    <Lab x={170} y={240} s={24} c={C.dim} o={ch('h', 0)}>what the caller might want</Lab>
    {S.on('slip', 6) ? <Slip x={sx} y={sy} rot={-6 + 4 * up} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0002 Title
export const S0002: React.FC = () => {
  const S = useS();
  const lift = S.ease('title', 46);
  const top = interpolate(lift, [0, 1], [1150, 330]);
  const sub = 'Propagating errors, the ? operator, and when to panic';
  const n = Math.floor(sub.length * S.lin('sub', 36));
  const typed = sub.slice(0, n);
  const [a, b] = typed.includes('?') ? [typed.slice(0, typed.indexOf('?')), typed.slice(typed.indexOf('?') + 1)] : [typed, null];
  return (<>
    <GinWheel cx={960 - 46} y={110} turn={lift * 9} ropeTo={top - 48} />
    <Bucket cx={960} top={top}>
      <div style={{fontFamily: FONT, fontSize: 130, fontWeight: 800, color: C.text, letterSpacing: -1, marginTop: 8}}>Pass It Up</div>
    </Bucket>
    <div style={{position: 'absolute', left: 0, right: 0, top: 640, textAlign: 'center', fontFamily: FONT, fontSize: 46, fontWeight: 600, color: C.dim, whiteSpace: 'pre'}}>
      {a}{b !== null ? <><span style={{fontFamily: monoStack(MONO), color: C.gold, fontWeight: 700}}>?</span>{b}</> : null}
    </div>
  </>);
};

// ------------------------------------------------------------------ S0101 A function that returns Result
export const S0101: React.FC = () => {
  const S = useS();
  const s = 40, X = Math.round((1920 - (SIG.length * s * 0.6 + 72)) / 2), Y = 330;
  const g = rustGeom(X, Y, s);
  const gx = (g.colX(39) + g.colX(45)) / 2, rx = (g.colX(47) + g.colX(56)) / 2, ly = 590;
  const okP = S.on('ok') ? S.ease('ok', 16) : 0, errP = S.on('err') ? S.ease('err', 16) : 0;
  return (<>
    <H at="sig" color={C.teal}>A function that returns <span style={{fontFamily: monoStack(MONO), color: C.teal}}>Result</span></H>
    <RustCard x={X} y={Y} s={s} at="sig" type="sig" typeDur={44} code={SIG}
      hl={[{line: 0, at: 'ok', from: 39, to: 45, color: C.green}, {line: 0, at: 'err', from: 47, to: 56, color: C.red}]} />
    {S.on('ok') ? <>
      <Svg><line x1={gx} y1={g.lineTop(1) + 4} x2={gx} y2={ly - 50} stroke={rgba(C.green, 0.6)} strokeWidth={3} strokeDasharray="6 6" opacity={okP} /></Svg>
      <NavLights x={gx - 46 * 1.2} y={ly - 60} s={1.2} gap={(rx - gx) / 1.2} ok={okP} err={errP} o={okP} />
      <Lab x={gx - 210} y={ly + 120} w={420} center s={28} c={C.text} o={okP}>the username, as a <span style={{fontFamily: monoStack(MONO), color: C.teal}}>String</span></Lab>
    </> : null}
    {S.on('err') ? <>
      <Svg><line x1={rx} y1={g.lineTop(1) + 4} x2={rx} y2={ly - 50} stroke={rgba(C.red, 0.6)} strokeWidth={3} strokeDasharray="6 6" opacity={errP} /></Svg>
    </> : null}
    {['File::open', 'read_to_string'].map((t, i) => {
      if (!S.on('calls', i * 8)) return null;
      const p = S.sp('calls', i * 8);
      return (
        <div key={t} style={{position: 'absolute', left: rx - 300 + i * 320, top: interpolate(p, [0, 1], [700, 790]), opacity: Math.min(1, p * 1.6), width: 280, textAlign: 'center'}}>
          <div style={{fontFamily: monoStack(MONO), fontSize: 30, color: C.blue, fontWeight: 700}}>{t}</div>
          <div style={{display: 'inline-block', marginTop: 8, fontFamily: monoStack(MONO), fontSize: 24, color: C.teal, border: `2px solid ${rgba(C.red, 0.6)}`, background: rgba(C.red, 0.08), borderRadius: 8, padding: '2px 10px'}}>io::Error</div>
        </div>
      );
    })}
    <Lab x={rx - 300} y={910} w={600} center s={24} c={C.dim} o={S.on('calls') ? S.ease('calls', 14, 14) : 0}>both fallible calls fail with an io::Error</Lab>
  </>);
};

/** SVG path along a polyline, cut at fraction p of its length (for routes that draw themselves). */
const partial = (pts: number[][], p: number) => {
  const seg = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]));
  let left = seg.reduce((a, b) => a + b, 0) * p, d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < seg.length && left > 0; i++) {
    const t = Math.min(1, left / seg[i]); left -= seg[i];
    d += ` L${pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t},${pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t}`;
  }
  return d;
};

// ------------------------------------------------------------------ S0102 Two matches and an early return
export const S0102: React.FC = () => {
  const S = useS();
  const X = 110, Y = 190, s = 28;
  const g = rustGeom(X, Y, s);
  const W = 59 * s * 0.6 + 72;
  const exitP = S.on('exit') ? S.ease('exit', 24, 6) : 0;
  const reset = S.on('read') ? S.ease('read', 14) : 0;
  const grey = exitP * (1 - reset);
  // the early-exit route: from the end of the return arm, right past the card, up and out of the top, to the caller
  const ex0 = g.colX(32), ey0 = g.lineY(5), ex1 = X + W + 50, ey1 = Y - 40, CBX = 1340, CBY = ey1;
  const lastP = S.on('last') ? S.ease('last', 26, 8) : 0;
  const vy = interpolate(lastP, [0, 1], [g.lineTop(11), 790]), vx = interpolate(lastP, [0, 1], [g.colX(17), 1340]);
  return (<>
    <RustCard x={X} y={Y} s={s} at="body" type="body" typeDur={70} code={MATCH_FN}
      hl={[{line: 5, at: 'exit', color: C.red}, ...[10, 11, 12, 13].map(l => ({line: l, at: 'last', color: C.gold}))]} />
    {grey > 0 ? <div style={{position: 'absolute', left: X + 4, top: g.lineTop(6), width: W - 8, height: g.lineTop(15) - g.lineTop(6) + 18, background: rgba('#1b1e25', 0.78 * grey), borderRadius: 8}} /> : null}
    {S.on('exit') ? <>
      <Svg><path d={partial([[ex0, ey0], [ex1, ey0], [ex1, ey1], [CBX, ey1]], exitP)} fill="none" stroke={C.red} strokeWidth={5} strokeDasharray="14 12" strokeLinecap="round" opacity={1 - 0.45 * reset} /></Svg>
      <div style={{position: 'absolute', left: CBX, top: CBY - 50, width: 460, height: 100, borderRadius: 18, border: `3px solid ${rgba(C.slate, 0.8)}`, background: rgba(C.slate, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18, opacity: S.ease('exit', 12)}}>
        <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.dim}}>caller</span>
        {exitP > 0.95 ? <Val t="Err(e)" color={C.red} s={30} /> : null}
      </div>
      <Lab x={ex1 + 20} y={g.lineY(5) - 70} s={26} c={C.red} o={exitP * (1 - 0.5 * reset)}>return Err(e): leave now</Lab>
    </> : null}
    {S.on('last') ? <>
      <div style={{position: 'absolute', left: vx, top: vy, opacity: Math.min(1, lastP * 3)}}>
        <Val t={<><span style={{color: C.green}}>Ok(username)</span><span style={{color: C.dim}}>  or  </span><span style={{color: C.red}}>Err(e)</span></>} s={30} />
      </div>
      <Lab x={1340} y={870} s={28} c={C.gold} o={interpolate(lastP, [0.8, 1], [0, 1], CL)}>the function's value</Lab>
      <Lab x={1340} y={910} s={24} c={C.dim} o={interpolate(lastP, [0.8, 1], [0, 1], CL)}>the last expression: no return needed</Lab>
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0103 The caller decides
export const S0103: React.FC = () => {
  const S = useS();
  const BX = 640, BY = 170, BW = 1180, BH = 600;
  const sx = 150, sy = 300; // start of the routes, inside the board
  const dest = [{k: 'panic', t: 'panic', y: 130}, {k: 'def', t: 'default name', y: 300}, {k: 'else', t: 'look elsewhere', y: 470}];
  const upP = S.on('up') ? S.ease('up', 26) : 0;
  return (<>
    <In at="board" from="fade"><PlanBoard x={BX} y={BY} w={BW} h={BH} title="site office · planning board" /></In>
    <Illus x={BX + BW - 190} y={BY + 26} />
    {S.on('board') ? <svg style={{position: 'absolute', left: BX, top: BY, overflow: 'visible'}} width={BW} height={BH}>
      {dest.map(d => {
        if (!S.on(d.k)) return null;
        const p = S.ease(d.k, 16);
        const x2 = 600, y2 = d.y + 20;
        const path = `M${sx + 70},${sy} C${sx + 260},${sy} ${x2 - 220},${y2} ${x2 - 20},${y2}`;
        return <path key={d.k} d={path} fill="none" stroke={CHALK} strokeOpacity={0.85} strokeWidth={5} strokeLinecap="round" strokeDasharray="600" strokeDashoffset={600 * (1 - p)} />;
      })}
      <circle cx={sx + 70} cy={sy} r={12} fill={CHALK} opacity={S.ease('board', 12)} />
    </svg> : null}
    {dest.map(d => <ChalkText key={d.k} x={BX + 610} y={BY + d.y} at={d.k} d={8} s={50}>{d.t}</ChalkText>)}
    {S.on('up') ? <div style={{position: 'absolute', left: interpolate(upP, [0, 1], [BX + sx - 120, BX + sx - 200]), top: interpolate(upP, [0, 1], [BY + BH + 160, BY + sy - 34]), opacity: Math.min(1, upP * 3)}}>
      <Val t={<><span style={{color: C.teal}}>Result</span></>} s={34} color={C.teal} />
    </div> : null}
    <Lab x={BX + sx - 210} y={BY + sy + 44} s={22} c={C.dim} o={interpolate(upP, [0.8, 1], [0, 1], CL)}>from the function</Lab>
    <TerminalCard x={110} y={820} at="ferris" cmd="cargo run -q" title="Terminal · hello.txt contains ferris" w={720} lines={[{t: 'Ok("ferris")', c: C.green}]} />
  </>);
};
