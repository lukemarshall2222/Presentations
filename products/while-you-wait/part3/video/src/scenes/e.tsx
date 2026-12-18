// Pinned, part one: a value that points into itself, moving it, Pin, the box moves.
import React from 'react';
import {tear} from '@remotion/effects/tear';
import {C, FONT, Svg, useS, rgba, Ring} from '../kit';
import {RustCard, TerminalCard, rustGeom} from '../rustkit';
import {Lab, Illus, Fx, useGapDim, Question} from '../motifs';
import {Backstage, Fig, Manager, Panel, TraitCard, Tx, track, knock, mono, lerp, smooth, clamp01, settle, mix, dk, lt, PAPER, INK, WOOD, WOOD2, WOODD, BRASS} from '../world';
import {SELF_REF, BOX_MOVES, BOX_MOVES_R, text} from '../code';

export const CELL_W = 260, CELL_H = 96;
type Cell = {addr: string; v: string; c?: string; o?: number; grey?: number; q?: number};
/** A column of memory cells; (x, y) = top left of the first cell. Addresses sit to the left. */
export const Cells: React.FC<{x: number; y: number; cells: Cell[]; frame?: string; frameO?: number; label?: string; s?: number}> = ({x, y, cells, frame, frameO = 1, label, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {frame ? <g opacity={frameO}>
      <rect x={-150} y={-70} width={CELL_W + 190} height={cells.length * CELL_H + 110} rx={20} fill={rgba(frame, 0.07)} stroke={frame} strokeWidth={4} />
      {label ? <Tx x={CELL_W / 2 - 20} y={-86} s={30} c={frame} w={800}>{label}</Tx> : null}
    </g> : null}
    {cells.map((c, i) => (
      <g key={i} opacity={c.o ?? 1}>
        <rect x={0} y={i * CELL_H} width={CELL_W} height={CELL_H - 8} rx={10} fill={mix('#232833', '#3a3d44', c.grey ?? 0)} stroke={mix(c.c ?? '#59606e', '#55575c', c.grey ?? 0)} strokeWidth={3} />
        <Tx x={-18} y={i * CELL_H + 56} s={26} m a="end" c={C.dim} w={500}>{c.addr}</Tx>
        <Tx x={CELL_W / 2} y={i * CELL_H + 62} s={40} m c={mix(c.c ?? C.text, '#7a7d84', c.grey ?? 0)}>{c.v}</Tx>
        {c.q ? <Tx x={CELL_W - 26} y={i * CELL_H + 40} s={30} c={C.dim} o={c.q} w={800}>?</Tx> : null}
      </g>
    ))}
  </g>
);
/** An arrow that leaves a cell's right side, swings out and comes back to another cell's right side (or anywhere). */
export const loopPath = (x1: number, y1: number, x2: number, y2: number, out = 120) => `M${x1},${y1} C${x1 + out},${y1} ${x2 + out},${y2} ${x2 + 12},${y2}`;
const Head: React.FC<{x: number; y: number; ang?: number; c?: string}> = ({x, y, ang = 180, c = C.gold}) => <polygon points="0,0 -24,-12 -24,12" fill={c} transform={`translate(${x},${y}) rotate(${ang})`} />;

// ------------------------------------------------------------------ S0301 A value that points into itself
export const S0301: React.FC = () => {
  const S = useS();
  const cs = 34, CX = 100, CY = 250;
  const g = rustGeom(CX, CY, cs);
  const box = S.ease('pack', 20);
  const line = S.ease('awaits', 18);
  const fly = (k: string, d = 0) => smooth(S.lin(k, 26, d));
  const MX = 1140, MY = 360;
  const cellY = (i: number) => MY + i * CELL_H + (CELL_H - 8) / 2;
  const v0 = fly('both', 0), v1 = fly('both', 8), v2 = fly('both', 16);
  const arr = S.ease('points', 30, 14);
  const fillLast = S.ease('points', 12);
  const L = 600;
  // where each item starts in the code
  const src = (line: number, col: number): [number, number] => [g.colX(col), g.lineY(line)];
  const flyer = (p: number, from: [number, number], to: [number, number], t: string, c: string) => p > 0 && p < 1 ? (
    <Tx x={lerp(from[0], to[0], p)} y={lerp(from[1], to[1], p) - Math.sin(p * Math.PI) * 80 + 14} s={40} m c={c}>{t}</Tx>
  ) : null;
  return (<>
    <RustCard code={SELF_REF} x={CX} y={CY} s={cs} w={560} at="pause"
      hl={[{line: 1, at: 'array', color: C.gold, from: 4, to: 18}, {line: 2, at: 'ref', color: C.teal, from: 4, to: 20}, {line: 3, at: 'awaits', color: C.violet, from: 4, to: 22}]} />
    <Illus x={CX} y={CY + 370} t="for example" o={S.ease('pause', 12)} />
    <Svg>
      {line > 0 ? <g opacity={line}>
        <path d={`M${CX - 20},${g.lineTop(4)} H${CX - 20 + 620 * line}`} stroke={C.violet} strokeWidth={4} strokeDasharray="14 8" />
        <Tx x={CX + 620} y={g.lineTop(4) + 8} s={26} a="start" c={C.violet} w={700} o={line}>paused here</Tx>
      </g> : null}
      <Cells x={MX} y={MY} frame={C.blue} frameO={box} label="the future" cells={[
        {addr: '0x10', v: v0 >= 1 ? '0' : '', c: C.gold},
        {addr: '0x11', v: v1 >= 1 ? '1' : '', c: C.gold},
        {addr: '0x12', v: v2 >= 1 ? (fillLast > 0.5 ? '0x11' : 'last') : '', c: v2 >= 1 && fillLast > 0.5 ? C.teal : C.text}]}
        s={1} />
      {flyer(v0, src(1, 16), [MX + CELL_W / 2, cellY(0)], '0', C.gold)}
      {flyer(v1, src(1, 19), [MX + CELL_W / 2, cellY(1)], '1', C.gold)}
      {flyer(v2, src(2, 8), [MX + CELL_W / 2, cellY(2)], 'last', C.text)}
      {v2 >= 1 && fillLast <= 0.5 ? null : null}
      {arr > 0 ? <g>
        <path d={loopPath(MX + CELL_W, cellY(2), MX + CELL_W, cellY(1), 150)} fill="none" stroke={C.teal} strokeWidth={6} strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - arr)} />
        {arr >= 1 ? <Head x={MX + CELL_W + 12} y={cellY(1)} c={C.teal} /> : null}
      </g> : null}
    </Svg>
    <Illus x={MX - 150} y={MY + 3 * CELL_H + 54} t="addresses: illustration" o={box} />
    <Lab x={MX - 150} y={MY + 3 * CELL_H + 104} s={26} wt={600} c={C.text} o={S.ease('points', 14, 46)}>a reference into itself</Lab>
  </>);
};

// ------------------------------------------------------------------ S0302 Move it, and the arrow stays behind
export const S0302: React.FC = () => {
  const S = useS();
  const OX = 360, NX = 1300, Y = 360;
  const cellY = (i: number) => Y + i * CELL_H + (CELL_H - 8) / 2;
  const mv = S.lin('copy', 40, 4);
  const lift = Math.sin(clamp01(mv) * Math.PI) * 60;
  const x = lerp(OX, NX, smooth(mv));
  const moved = mv >= 1;
  const grey = S.ease('free', 16);
  const seven = settle(S.f - S.at('ours'), 5);
  const tr = S.lin('ours', 16, 14);
  const oldEnd = [OX + CELL_W, cellY(1)];
  // the arrow: from the moving column's last cell back to the old 0x11
  const ax = x + CELL_W, ay = cellY(2) - lift;
  const arrow = (dim = 1) => <g opacity={dim}>
    <path d={`M${ax},${ay} C${ax + 120},${ay + 160} ${oldEnd[0] + 220},${oldEnd[1] + 320} ${oldEnd[0] + 12},${oldEnd[1]}`} fill="none" stroke={C.teal} strokeWidth={6} />
    <Head x={oldEnd[0] + 12} y={oldEnd[1]} ang={-160} c={C.teal} />
  </g>;
  const FXR = {x: 600, y: 300, w: 980, h: 560};
  return (<>
    <Svg>
      {/* the old place */}
      <Cells x={OX} y={Y} cells={[
        {addr: '0x10', v: moved ? '0' : '', grey: grey, q: grey},
        {addr: '0x11', v: seven > 0 ? '' : moved ? '1' : '', grey: grey, q: seven > 0 ? 0 : grey},
        {addr: '0x12', v: moved ? '0x11' : '', grey: grey, q: grey}]} />
      {seven > 0 ? <g transform={`translate(0,${(1 - seven) * -200})`}><Tx x={OX + CELL_W / 2} y={cellY(1) + 16} s={44} m c={C.red}>7</Tx></g> : null}
      {/* the moving column */}
      <g transform={`translate(${x - OX},${-lift})`}>
        <Cells x={OX} y={Y} frame={C.blue} label="the future" cells={[
          {addr: moved ? '0x40' : '0x10', v: '0', c: S.on('array') ? C.gold : C.text},
          {addr: moved ? '0x41' : '0x11', v: '1', c: S.on('array') ? C.gold : C.text},
          {addr: moved ? '0x42' : '0x12', v: '0x11', c: S.on('refm') ? C.teal : C.text}]} />
      </g>
      {!moved ? <g>
        <path d={loopPath(x + CELL_W, cellY(2) - lift, x + CELL_W, cellY(1) - lift, 150)} fill="none" stroke={C.teal} strokeWidth={6} />
        <Head x={x + CELL_W + 12} y={cellY(1) - lift} c={C.teal} />
      </g> : tr <= 0 ? arrow(1) : null}
      {S.on('old') && tr <= 0 ? <path d={`M${ax},${ay} C${ax + 120},${ay + 160} ${oldEnd[0] + 220},${oldEnd[1] + 320} ${oldEnd[0] + 12},${oldEnd[1]}`} fill="none" stroke={C.gold} strokeWidth={12} opacity={0.3 * S.ease('old', 10)} /> : null}
    </Svg>
    {tr > 0 ? <Fx {...FXR} effects={[tear({progress: 1.06 * smooth(tr), angle: 0, rotation: 5, jaggedness: 18})]}>
      <svg width={FXR.w} height={FXR.h} viewBox={`${FXR.x} ${FXR.y} ${FXR.w} ${FXR.h}`}>{arrow(1)}</svg>
    </Fx> : null}
    <Lab x={OX - 150} y={Y + 3 * CELL_H + 80} w={560} center s={26} wt={600} c={C.dim} o={S.ease('free', 14)}>the old place: free for anything else</Lab>
    <Illus x={OX - 150} y={Y + 3 * CELL_H + 130} t="addresses: illustration" o={S.ease('moved', 12)} />
    <Lab x={NX - 150} y={Y + 3 * CELL_H + 150} w={560} center s={28} wt={800} c={C.red} o={S.ease('never', 12)}>pointing at memory that isn't ours</Lab>
    <Lab x={100} y={200} s={30} wt={700} c={C.text} o={S.ease('moved', 14)}>a move copies the bytes to a new place</Lab>
  </>);
};

// ------------------------------------------------------------------ S0303 So don't move it
/** A wooden stage flat with the future's cells painted on it, a brace behind on the right, and the stage screw through the brace's foot. */
export const Flat: React.FC<{x: number; y: number; screw: number; shake?: number; lit?: number; arrow?: number}> = ({x, y, screw, shake = 0, lit = 0, arrow = 1}) => {
  const W = 320, Hh = 420;
  const turns = screw * 3, depth = smooth(screw) * 70;
  const sx = x + W + 150, sy = y; // the screw, at the brace foot
  const bar = Math.cos(turns * Math.PI * 2);
  return (
    <g>
      {/* brace */}
      <path d={`M${x + W - 30},${y - Hh + 40} L${sx + 10},${y - 6}`} stroke={WOODD} strokeWidth={22} strokeLinecap="round" />
      <path d={`M${x + W - 30},${y - Hh + 40} L${sx + 10},${y - 6}`} stroke={WOOD2} strokeWidth={14} strokeLinecap="round" />
      <rect x={sx - 40} y={y - 22} width={110} height={22} rx={4} fill={WOOD} stroke={WOODD} strokeWidth={3} />
      {/* screw: the shaft goes down as it turns */}
      <rect x={sx + 6} y={y - 130 + depth} width={12} height={110 - depth * 0.9} fill="#8b92a3" />
      {Array.from({length: 6}, (_, i) => { const yy = y - 120 + depth + i * 16; return yy < y - 24 ? <path key={i} d={`M${sx + 4},${yy} l16,6`} stroke="#5d6370" strokeWidth={3} /> : null; })}
      <g transform={`translate(${sx + 12},${y - 132 + depth})`}>
        <rect x={-70 * Math.abs(bar) - 6} y={-14} width={140 * Math.abs(bar) + 12} height={22} rx={8} fill="#5d6370" />
        <circle cx={0} cy={-3} r={18} fill="#8b92a3" stroke="#5d6370" strokeWidth={3} />
        <text x={0} y={5} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={18} fill="#1b1e25" opacity={clamp01(Math.abs(bar) * 2)}>Pin</text>
      </g>
      {/* the flat */}
      <g transform={`translate(${shake},0)`}>
        <rect x={x + 8} y={y - Hh + 8} width={W} height={Hh} fill="#000" opacity={0.3} />
        <rect x={x} y={y - Hh} width={W} height={Hh} fill="#d9cdb0" stroke={WOOD} strokeWidth={10} />
        <path d={`M${x + 5},${y - Hh * 0.5} H${x + W - 5}`} stroke="#c4b693" strokeWidth={3} />
        <Tx x={x + W / 2} y={y - Hh + 54} s={26} c="#4a5a7a" w={800}>the future</Tx>
        {[0, 1, 2].map(i => <g key={i}><rect x={x + 90} y={y - Hh + 82 + i * 92} width={170} height={78} rx={8} fill="#c4d2e6" stroke="#4a5a7a" strokeWidth={3} />
          <text x={x + 175} y={y - Hh + 134 + i * 92} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={30} fill="#33425e">{['0', '1', '0x11'][i]}</text>
          <text x={x + 80} y={y - Hh + 128 + i * 92} textAnchor="end" fontFamily={mono} fontSize={20} fill="#6a6e78">{['0x10', '0x11', '0x12'][i]}</text></g>)}
        <g opacity={arrow}><path d={`M${x + 260},${y - Hh + 305} C${x + 312},${y - Hh + 305} ${x + 312},${y - Hh + 213} ${x + 268},${y - Hh + 213}`} fill="none" stroke="#2f7f75" strokeWidth={5} />
        <polygon points={`${x + 262},${y - Hh + 213} ${x + 280},${y - Hh + 204} ${x + 280},${y - Hh + 222}`} fill="#2f7f75" /></g>
        {lit > 0 ? <rect x={x - 6} y={y - Hh - 6} width={W + 12} height={Hh + 12} fill="none" stroke={C.gold} strokeWidth={5} opacity={lit} /> : null}
      </g>
    </g>
  );
};
export const S0303: React.FC = () => {
  const S = useS();
  const P = {x: 60, y: 420, w: 1800, h: 580}, FL = 950, FX = 1000;
  const screw = clamp01((S.f - S.at('dont', 20)) / (S.at('wrapper', 10) - S.at('dont', 20)));
  const hand = track(S.f, [[0, 1900], [S.at('dont', -16), 1900], [S.at('dont', 18), 1590], [S.at('stays', 40), 1590], [S.at('stays', 70), 1800]]);
  const turning = screw > 0 && screw < 1;
  const lean = S.ease('stays', 18) * (1 - S.ease('only', 14));
  const push = lean > 0.5 ? Math.sin(S.f * 0.9) * 1.2 : 0;
  const mgr = track(S.f, [[0, 2080], [S.at('only'), 2080], [S.at('only', 40), 1600], [S.at('only', 70), 1600], [S.at('only', 92), 1400]]);
  const check = S.on('only', 40) && !S.on('only', 70);
  const rap = knock(S.f, S.at('only', 96), 2, 7);
  return (<>
    <TraitCard x={100} y={190} s={22} dimSelf={1 - S.ease('self', 12)} litSelf={S.ease('self', 12, 4)} o={S.ease('fix', 14)} />
    {S.on('self') ? <Lab x={1270} y={240} s={28} wt={700} c={C.gold} o={S.ease('self', 12, 8)} style={{whiteSpace: 'normal', width: 560}}>poll only takes a pinned future</Lab> : null}
    {S.on('await') ? <Lab x={1270} y={290} s={26} wt={600} c={C.dim} o={S.ease('await', 12)} style={{whiteSpace: 'normal', width: 560}}>and await pins it for you</Lab> : null}
    <Svg>
      <Panel {...P} o={S.ease('fix', 14)}>
        <Backstage x0={P.x} x1={P.x + P.w} top={P.y} floor={FL} />
        <Flat x={FX} y={FL} screw={screw} shake={push} lit={S.ease('stays', 10) * (1 - S.ease('only', 10))} />
        {/* someone leans on it from the left: it doesn't budge */}
        {lean > 0 ? <Fig x={lerp(380, FX - 76, lean)} y={FL} s={0.78} color="#5d6f5a" turn={1} lean={lean * 16} hl={[96, -250]} hr={[110, -290]} walk={lean < 1 ? S.f * 0.4 : undefined} /> : null}
        <Fig x={hand.x} y={FL} s={0.78} color="#56607a" turn={-1} flip={false} lean={turning ? -12 : 0} hl={turning ? [-140 + Math.sin(S.f * 0.5) * 24, -165] : undefined} hr={turning ? [-118 - Math.sin(S.f * 0.5) * 24, -175] : undefined} walk={hand.moving ? S.f * 0.4 : undefined} />
        <Manager x={mgr.x} y={FL} s={0.78} flip turn={1} lean={check ? 22 : 0} walk={mgr.moving ? S.f * 0.4 : undefined} hr={check ? [110, -60] : rap > 0 || S.on('only', 92) ? [130 - rap * 14, -230] : undefined} />
      </Panel>
    </Svg>
    {S.on('pin') ? <div style={{position: 'absolute', left: 110, top: 450, opacity: S.ease('pin', 14)}}>
      <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 800, color: C.text}}><span style={{fontFamily: mono, color: C.teal}}>Pin</span>: this value won't move again</div>
      <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim, marginTop: 8, opacity: S.ease('wrapper', 12)}}>a wrapper round a pointer, as in <span style={{fontFamily: mono, color: C.text}}>Pin&lt;&amp;mut T&gt;</span> or <span style={{fontFamily: mono, color: C.text}}>Pin&lt;Box&lt;T&gt;&gt;</span></div>
      <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim, marginTop: 4, opacity: S.ease('promise', 12)}}>a promise about what it points to: it stays put until it's dropped</div>
    </div> : null}
    {S.on('fix') && !S.on('dont') ? <Lab x={110} y={450} s={30} wt={700} c={C.dim} o={S.ease('fix', 12, 10) * (1 - S.lin('dont', 8))}>fix every address after each move? That costs time, every move.</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0304 The box moves (pause)
const Torch: React.FC<{x: number; y: number; rot?: number; beam?: number; bx?: number; by?: number}> = ({x, y, rot = 0, beam = 1, bx, by}) => (
  <g>
    {beam > 0 && bx !== undefined && by !== undefined ? <path d={`M${x + 30},${y + 20} L${bx},${by - 90} L${bx},${by + 90} Z`} fill="#ffe2a0" opacity={0.18 * beam} /> : null}
    <g transform={`translate(${x},${y}) rotate(${rot})`}>
      <path d="M-14,-30 Q0,-56 14,-30" stroke="#8b92a3" strokeWidth={5} fill="none" />
      <rect x={-40} y={-26} width={74} height={52} rx={10} fill="#3a3f4a" stroke="#1d2027" strokeWidth={3} />
      <path d="M34,-26 L58,-36 V36 L34,26 Z" fill="#555c69" stroke="#1d2027" strokeWidth={3} />
      <ellipse cx={58} cy={0} rx={8} ry={34} fill="#ffe9b0" opacity={0.5 + 0.5 * beam} />
    </g>
  </g>
);
export const S0304: React.FC = () => {
  const S = useS();
  const dimG = useGapDim();
  const P = {x: 60, y: 470, w: 1800, h: 530}, FL = 960;
  const H1 = 300, H2 = 560, HY = 640, FLX = 1480;
  const mv = smooth(S.lin('no', 40, 4));
  const tx = lerp(H1, H2, mv), ty = HY + 44 - Math.sin(mv * Math.PI) * 120;
  const swing = Math.sin(mv * Math.PI) * 12;
  const bx = FLX - 10, by = FL - 230 + swing * 6;
  const plate = S.ease('heap', 14);
  const cross = S.ease('no', 12, 46);
  return (<>
    <RustCard code={BOX_MOVES} x={100} y={190} s={26} at="boxpin" hl={[{line: 0, at: 'b1', color: C.gold, from: 4, to: 6}, {line: 2, at: 'b2', color: C.gold, from: 0, to: 12}]} />
    {S.on('compare') ? <TerminalCard x={1180} y={190} s={26} w={680} at="compare" cmd="cargo run" lines={[{t: text(BOX_MOVES_R)[0], at: 'compare', d: 26, c: C.green}]} /> : null}
    <Svg>
      <g opacity={dimG}>
        <Panel {...P} o={S.ease('boxpin', 14)}>
          <Backstage x0={P.x} x1={P.x + P.w} top={P.y} floor={FL} />
          {/* the hook rail */}
          <rect x={180} y={HY - 50} width={520} height={20} rx={6} fill={WOOD} stroke={WOODD} strokeWidth={3} />
          {[H1, H2].map((hx, i) => <g key={i}><path d={`M${hx},${HY - 30} v24 q0,16 -14,16`} stroke="#9aa3b5" strokeWidth={6} fill="none" strokeLinecap="round" />
            <Tx x={hx} y={HY - 72} s={30} m c={C.gold}>{i ? 'b2' : 'b1'}</Tx></g>)}
          {cross > 0 ? <path d={`M${H1 - 40},${HY - 100} L${H1 + 40},${HY - 56}`} stroke={C.red} strokeWidth={6} strokeLinecap="round" opacity={cross} /> : null}
          {/* the flat, screwed down, far right, with its address plate */}
          <rect x={FLX} y={FL - 360} width={240} height={360} fill="#d9cdb0" stroke={WOOD} strokeWidth={10} />
          <path d={`M${FLX + 240},${FL - 330} L${FLX + 330},${FL - 8}`} stroke={WOOD2} strokeWidth={14} strokeLinecap="round" />
          <circle cx={FLX + 334} cy={FL - 20} r={14} fill="#8b92a3" stroke="#5d6370" strokeWidth={3} />
          <Tx x={FLX + 120} y={FL - 250} s={30} c="#4a5a7a" w={800}>"data"</Tx>
          <Tx x={FLX + 120} y={FL - 210} s={22} c="#6a6e78" w={600}>a String's data</Tx>
          <rect x={FLX + 40} y={FL - 130} width={160} height={50} rx={6} fill={BRASS} stroke={plate > 0 ? C.gold : '#8a6c34'} strokeWidth={plate > 0 ? 5 : 2} />
          <text x={FLX + 120} y={FL - 96} textAnchor="middle" fontFamily={mono} fontSize={24} fontWeight={700} fill="#3a2a10">0x6a20</text>
          <Tx x={FLX + 120} y={FL - 40} s={22} c="#5a5e68" w={700}>on the heap</Tx>
          <Torch x={tx} y={ty} rot={-swing * 0.4} bx={bx} by={by} />
        </Panel>
      </g>
    </Svg>
    <Illus x={FLX - 30} y={492} t="address: illustration" o={dimG * S.ease('boxpin', 12)} />
    {S.on('heap') ? <Lab x={760} y={540} s={30} wt={700} c={C.text} o={S.ease('heap', 12)}>same address as before</Lab> : null}
    {S.on('about') ? <Lab x={760} y={590} s={26} wt={600} c={C.dim} o={S.ease('about', 12)} style={{whiteSpace: 'normal', width: 640}}>pinning is about the thing at the end of the pointer, not the pointer</Lab> : null}
    <Question at="q" x={1180} y={190} w={460}>The box moved. Did the data inside it move?</Question>
    <Ring x={1760} y={300} r={64} />
  </>);
};
void [PAPER, INK, lt, dk, Manager, rgba];
