// "Cold open" and "Cleaning up".
import React from 'react';
import {lightLeak} from '@remotion/effects/light-leak';
import {C, FONT, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, rustGeom, termGeom} from '../rustkit';
import {Fx, Illus, Lab} from '../motifs';
import {DROP_MAIN, DROP_OUT, SCOPE_ILLUS} from '../code';
import {HutShell, Door, Window, Lamp, Stove, Register, Sink, Table, WallCard, tickAt, PencilHand, CordLine, doorHandle,
  DOOR, WIN, LAMPS, PIPE_X, SINK, Tx, lerp, smooth, cl, mix, keys, mono, CEIL} from '../world';

const OUT = DROP_OUT.split('\n');

// ------------------------------------------------------------------ S0001 Two lines nobody asked for
/** The point at length t along a polyline, and the part of it up to there. */
const along = (P: [number, number][], t: number) => {
  let left = t; const out: [number, number][] = [P[0]];
  for (let i = 1; i < P.length; i++) {
    const L = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]);
    if (left >= L) { out.push(P[i]); left -= L; continue; }
    const k = left / L; out.push([lerp(P[i - 1][0], P[i][0], k), lerp(P[i - 1][1], P[i][1], k)]); break;
  }
  return out;
};
const plen = (P: [number, number][]) => P.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - P[i][0], p[1] - P[i][1]), 0);
export const S0001: React.FC = () => {
  const S = useS();
  const CX = 80, CY = 270, CS = 30, TX = 1010, TY = 270, TS = 24;
  const g = rustGeom(CX, CY, CS), tg = termGeom(TX, TY, TS);
  const right = CX + Math.round(44 * CS * 0.6 + 72), bottom = CY + 9 * CS * 1.5 + 44;
  const r1 = S.ease('run', 18, 8);
  // the rule from println! to the first line
  const rule1 = (() => {
    if (r1 <= 0) return null;
    const x0 = g.colX(44) + 10, y0 = g.lineY(7), x1 = TX - 6, y1 = tg.lineY(1);
    const ex = lerp(x0, x1, r1), ey = lerp(y0, y1, r1);
    return <g><path d={`M${x0},${y0} C${x0 + 40},${y0} ${ex - 40},${ey} ${ex},${ey}`} stroke={C.gold} strokeWidth={3.5} fill="none" /><circle cx={x0} cy={y0} r={6} fill={C.gold} /><circle cx={ex} cy={ey} r={6} fill={C.gold} /></g>;
  })();
  // the two hanging rules: reach for the code, find no statement, run down and round to the closing brace
  const hang = (row: number, k: number) => {
    const x0 = TX - 6, y0 = tg.lineY(row), gx = right + 22 + k * 16, by = bottom + 26 + k * 14, bx = g.colX(0.5) + (k ? 8 : -8);
    const P: [number, number][] = [[x0, y0], [gx, y0], [gx, g.lineY(row === 2 ? 4 : 1)], [gx, by], [bx, by], [bx, g.lineY(8) + 22]];
    const reachL = plen(P.slice(0, 3)), all = plen(P);
    const L = reachL * S.ease('more', 22, 10 + k * 6) + (all - reachL) * S.ease('asks', 40, k * 6);
    if (L <= 0) return null;
    const Q = along(P, L), e = Q[Q.length - 1];
    const searching = S.on('more', 30) && !S.on('asks', 4);
    return <g key={row}>
      <path d={'M' + Q.map(p => p.join(',')).join(' L')} stroke={C.gold} strokeWidth={3.5} fill="none" strokeLinejoin="round" />
      <circle cx={x0} cy={y0} r={6} fill={C.gold} /><circle cx={e[0]} cy={e[1]} r={6} fill={C.gold} />
      {searching ? <Tx x={e[0] - 22} y={e[1] + 9} s={28} c={C.gold} o={S.ease('more', 10, 30)}>?</Tx> : null}
    </g>;
  };
  const putP = S.ease('put', 14);
  const und = S.ease('decide', 18);
  return (<>
    <RustCard code={DROP_MAIN} x={CX} y={CY} s={CS} at="code"
      hl={[{line: 1, at: 'two', out: 'prints', color: C.teal, from: 4, to: 5}, {line: 4, at: 'two', d: 6, out: 'prints', color: C.teal, from: 4, to: 5},
        {line: 7, at: 'prints', out: 'more', color: C.gold, from: 4, to: 44}, {line: 8, at: 'put', color: C.gold, from: 0, to: 1}]}
      dimLines={[{lines: [1, 2, 3, 4, 5, 6, 7], at: 'asks'}]} />
    <TerminalCard x={TX} y={TY} s={TS} at="code" d={8} cmdAt="code" lines={[
      {t: OUT[0], at: 'run', d: 4}, {t: OUT[1], at: 'three', c: C.text}, {t: OUT[2], at: 'three', d: 6, c: C.text}]} />
    <Svg>
      {rule1}
      {hang(2, 0)}{hang(3, 1)}
      {putP > 0 ? <circle cx={g.colX(0.5)} cy={g.lineY(8)} r={30 + 6 * Math.sin(S.f / 6)} fill="none" stroke={C.gold} strokeWidth={3} opacity={0.7 * putP} /> : null}
      {und > 0 ? [2, 3].map(r => <line key={r} x1={tg.colX(0)} x2={tg.colX(0) + (tg.colX(37) - tg.colX(0)) * und} y1={tg.lineTop(r) + tg.lh - 4} y2={tg.lineTop(r) + tg.lh - 4} stroke={C.gold} strokeWidth={3} />) : null}
    </Svg>
    <Lab x={TX} y={tg.lineTop(4) + 30} s={28} c={C.gold} o={S.ease('decide', 14, 10)}>what these do is up to you</Lab>
    <Lab x={g.colX(3)} y={bottom + 60} s={28} c={C.gold} o={putP}>Rust put two calls in here</Lab>
  </>);
};

// ------------------------------------------------------------------ S0002 Title
export const S0002: React.FC = () => {
  const S = useS();
  const open = smooth(S.lin(0, 46, 6));
  const leak = S.lin(0, 70, 10);
  const reveal = smooth(S.lin(0, 54, 18));
  const tp = S.sp('title', 0, {damping: 18, stiffness: 90});
  const sub = S.ease('sub', 20);
  return (<>
    <Svg>
      <g transform={`translate(960,540) scale(${1.02 + 0.03 * reveal}) translate(-960,-540)`}>
        <HutShell warm={0.15} />
        <Window light={0.7} />
        <Table />
        <Stove fire={0} damper={1} />
        {LAMPS.map(([x, y], i) => <Lamp key={i} x={x} y={y} on={0} />)}
        <Register names={[]} />
        <Sink />
        <Door open={open} light={1} />
        {/* the dark, lifting as the light comes in */}
        <rect x={-60} y={-60} width={2040} height={1200} fill="#05070b" opacity={lerp(0.93, 0.36, reveal)} />
        {/* the line of light round the closed door */}
        <rect x={DOOR.x - 3} y={DOOR.y - 3} width={DOOR.w + 6} height={DOOR.h + 3} fill="none" stroke="#dfe9ff" strokeWidth={4} opacity={0.8 * (1 - open)} />
        {/* the doorway stays bright over the dark */}
        <rect x={DOOR.x + DOOR.w * Math.cos(open * Math.PI * 0.46)} y={DOOR.y} width={DOOR.w * (1 - Math.cos(open * Math.PI * 0.46))} height={DOOR.h} fill="#cfe0f6" opacity={0.85 * open} />
      </g>
    </Svg>
    {leak > 0 ? (
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: 0.75 * Math.min(1, leak * 3), mixBlendMode: 'screen',
        WebkitMaskImage: `radial-gradient(ellipse ${520 + 700 * leak}px ${420 + 360 * leak}px at 300px 600px, black 25%, transparent 75%)`, maskImage: `radial-gradient(ellipse ${520 + 700 * leak}px ${420 + 360 * leak}px at 300px 600px, black 25%, transparent 75%)`}}>
        <Fx w={1920} h={1080} effects={[lightLeak({seed: 7, hueShift: 200, progress: lerp(0.2, 0.62, leak)})]}><div style={{width: 1920, height: 1080, background: '#1a2230'}} /></Fx>
      </div>
    ) : null}
    {tp > 0 ? <div style={{position: 'absolute', left: lerp(80, 480, tp), top: lerp(520, 330, tp), transform: `scale(${lerp(0.25, 1, tp)})`, transformOrigin: '0 50%', opacity: Math.min(1, tp * 2),
      fontFamily: FONT, fontSize: 150, fontWeight: 800, letterSpacing: -3, color: '#fff7e6', whiteSpace: 'nowrap', textShadow: '0 6px 30px rgba(0,0,0,0.85), 0 0 60px rgba(150,190,255,0.35)'}}>The Last One Out</div> : null}
    <Lab x={480} y={530} s={50} wt={600} c="#dfe7f3" o={sub} style={{textShadow: '0 4px 20px rgba(0,0,0,0.9)'}}>cleaning up, and sharing, in Rust</Lab>
  </>);
};

// ------------------------------------------------------------------ S0101 When you have to remember
const ITEMS = ['memory', 'files', 'connections', 'locks'];
const CARD = {x: 962, y: 296};
export const S0101: React.FC = () => {
  const S = useS();
  const f = S.f;
  const lineO = ITEMS.map((_, i) => S.ease('four', 12, i * 14));
  // the hand ticks three and goes
  const j = S.at('job'), c = S.at('call');
  const tk = [0, 1, 2].map(i => S.lin(i === 0 ? 'job' : 'call', 10, i === 0 ? 30 : (i - 1) * 34 + 10));
  const tgt = (i: number) => tickAt(CARD.x, CARD.y, i);
  const hx = keys(f, [[j - 10, 700], [j + 22, tgt(0)[0]], [c + 2, tgt(0)[0]], [c + 10, tgt(1)[0]], [c + 36, tgt(1)[0]], [c + 44, tgt(2)[0]], [c + 70, tgt(2)[0]], [c + 100, 500]]);
  const hy = keys(f, [[j - 10, 1000], [j + 22, tgt(0)[1]], [c + 2, tgt(0)[1]], [c + 10, tgt(1)[1]], [c + 36, tgt(1)[1]], [c + 44, tgt(2)[1]], [c + 70, tgt(2)[1]], [c + 100, 1200]]);
  const wig = (t: number) => t > 0 && t < 1 ? 6 * Math.sin(t * 9) : 0;
  // later visits: cards drop over one another, each with one box left empty
  const m = S.at('more');
  const runs = Array.from({length: 6}, (_, k) => m + k * 9);
  const pile = keys(f, [[S.at('forget', 20), 0.06], [S.at('first', 10), 0.12], [m, 0.14], [S.at('runs', 24), 0.9], [S.at('runs', 40), 1]]);
  const light = 1 - 0.85 * cl((pile - 0.3) / 0.7);
  return (<>
    <Svg>
      <HutShell warm={0.3} dark={0.45 * (1 - light)} />
      <Window light={light} pile={pile} />
      <Lamp x={LAMPS[1][0]} y={LAMPS[1][1]} on={0} />
      <Table />
      <Stove fire={0.2} f={f} />
      <Door open={0} />
      <WallCard x={CARD.x} y={CARD.y} lines={ITEMS} ticks={tk} lineO={lineO} o={S.ease('some', 14)} />
      {runs.map((t, k) => {
        if (f < t) return null;
        const p = smooth((f - t) / 7);
        const miss = [3, 1, 2, 0, 3, 2][k];
        return <g key={k} transform={`translate(0,${(1 - p) * -60})`} opacity={Math.min(1, p * 2)}>
          <WallCard x={CARD.x + 8 * Math.sin(k * 2.1)} y={CARD.y + 6 * Math.cos(k * 1.7)} rot={(k % 2 ? 1.6 : -1.3)} lines={ITEMS} ticks={ITEMS.map((_, i) => i === miss ? 0 : 1)} />
        </g>;
      })}
      {f > j - 10 && f < c + 100 ? <PencilHand x={hx + wig(tk[0]) + wig(tk[1]) + wig(tk[2])} y={hy} rot={92} /> : null}
    </Svg>
    <Lab x={CARD.x + 360} y={tickAt(CARD.x, CARD.y, 3)[1] - 18} s={26} c={C.gold} o={S.ease('forget', 14, 6) * (1 - S.lin('more', 8))} style={{background: 'rgba(16,18,22,.82)', padding: '2px 12px', borderRadius: 8}}>left for later</Lab>
  </>);
};

// ------------------------------------------------------------------ S0102 When the language does it
export const S0102: React.FC = () => {
  const S = useS();
  const f = S.f;
  const cam = smooth(S.lin('rust', 34, 4));
  const k = lerp(1, 0.62, cam), tx = lerp(0, 60, cam), ty = lerp(0, 250, cam);
  // the card is taken down as the camera pulls back
  const cardOut = smooth(S.lin('rust', 20));
  const cord = S.ease('compiler', 46, -10);
  // two visits: the door shuts at {scope}, opens at {nothing}, shuts again at {forget}
  const sc = S.at('scope'), no = S.at('nothing'), fg = S.at('forget');
  const shut = keys(f, [[sc, 0], [sc + 22, 1], [no, 1], [no + 18, 0], [fg - 8, 0], [fg + 14, 1]]);
  const open = 0.62 * (1 - shut);
  const each = (i: number) => keys(f, [[sc + 8 + i * 3, 0], [sc + 22 + i * 3, 1], [no + 4, 1], [no + 18, 0], [fg - 2 + i * 3, 0], [fg + 12 + i * 3, 1]]);
  const handle = doorHandle(open);
  const drops: [number, number][] = [[WIN.x + WIN.w / 2, WIN.y - 26], [LAMPS[1][0], LAMPS[1][1] - 64], [PIPE_X + 52, 380], [SINK.x + SINK.w / 2 + 40, SINK.y - 60]];
  const g = rustGeom(1330, 330, 28);
  const grey = S.lin('scope', 24, 4);
  const L = SCOPE_ILLUS.split('\n');
  return (<>
    <Svg>
      <clipPath id="s0102room"><rect x={0} y={0} width={1920} height={1080} rx={lerp(0, 40, cam)} /></clipPath>
      <g transform={`translate(${tx},${ty}) scale(${k})`}>
        <g clipPath="url(#s0102room)">
        <HutShell warm={0.5} />
        <Window light={1} shut={each(2)} />
        <Lamp x={LAMPS[1][0]} y={LAMPS[1][1]} on={1 - each(1)} f={f} />
        <Table />
        <Stove fire={0.55} damper={1 - each(3)} f={f} />
        <Sink open={1 - each(0)} f={f} />
        <Door open={open} />
        <CordLine handle={handle} drops={drops} pull={shut} p={cord} />
        {cardOut < 1 ? <g transform={`translate(0,${cardOut * 700})`} opacity={1 - cardOut}><WallCard x={CARD.x} y={CARD.y} lines={ITEMS} ticks={[1, 1, 1, 0]} /></g> : null}
        </g>
        <rect x={0} y={0} width={1920} height={1080} rx={40} fill="none" stroke={C.line} strokeWidth={6} opacity={cam} />
      </g>
    </Svg>
    <H at="compiler">Rust puts the call in</H>
    <RustCard code={SCOPE_ILLUS} x={1330} y={330} s={28} at="rust" d={20} lineAt={[undefined, undefined, undefined, 1e6, undefined]} />
    {grey > 0 ? <div style={{position: 'absolute', left: g.colX(4), top: g.lineTop(3), lineHeight: `${g.lh}px`, fontFamily: mono, fontSize: 28, whiteSpace: 'pre', color: C.dim, fontStyle: 'italic'}}>{L[3].trim().slice(0, Math.round(L[3].trim().length * grey))}</div> : null}
    <Illus x={1330} y={330 + 5 * 42 + 44 + 18} o={S.ease('rust', 12, 24)} />
    <Lab x={1330} y={700} w={440} s={28} c={C.text} wt={600} o={S.ease('nothing', 14)}>written once, for the type</Lab>
    <Lab x={1330} y={750} w={440} s={28} c={C.gold} wt={600} o={S.ease('forget', 14)}>nothing to forget at each use</Lab>
  </>);
};
