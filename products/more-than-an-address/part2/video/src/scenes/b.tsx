// "The Drop trait".
import React from 'react';
import {brightness} from '@remotion/effects/brightness';
import {vignette} from '@remotion/effects/vignette';
import {C, H, Svg, useS, rgba, Ring} from '../kit';
import {RustCard, TerminalCard, rustGeom, termGeom} from '../rustkit';
import {Fx, Illus, Lab, Question, useGapDim, useAfterGap} from '../motifs';
import {Zones, Slot, Block, Line, slotDot, port, OWN} from '../memory';
import {R} from '../palette';
import {DROP_DEF, DROP_MAIN, DROP_OUT, DROP_COMMENTS, SCOPE_MAIN, SCOPE_OUT, KEEP_FN, KEEP_MAIN, KEEP_OUT} from '../code';
import {Passage, Walker, depth, Tx, lerp, smooth, cl, keys, mono, PARKA} from '../world';

// ------------------------------------------------------------------ S0201 Saying what to do
export const S0201: React.FC = () => {
  const S = useS();
  const X = 100, Y = 240, s = 30, g = rustGeom(X, Y, s);
  const t0 = S.at('trait', 14);
  const lineAt = [undefined, undefined, undefined, undefined, t0, t0 + 10, t0 + 20, t0 + 44, t0 + 28, t0 + 34, t0 + 38, t0 + 42];
  const L = DROP_DEF.split('\n');
  // the string: circled, struck through, replaced by two comments, then put back
  const circ = S.ease('only', 18) * (1 - S.lin('close', 8)) + S.ease('use', 14, 20);
  const strike = S.ease('close', 14) * (1 - S.lin('close', 8, 30));
  const swap = S.lin('close', 10, 24) * (1 - S.lin('use', 10));
  const C2 = DROP_COMMENTS.split('\n');
  const typed = S.lin('close', 30, 30);
  const sx0 = g.colX(12), sx1 = g.colX(58);
  return (<>
    <H at="trait">The Drop trait</H>
    <RustCard code={DROP_DEF} x={X} y={Y} s={s} at="trait" lineAt={lineAt}
      hl={[{line: 4, at: 'trait', d: 16, out: 'one', color: C.teal, from: 5, to: 9}, {line: 5, at: 'one', out: 'mut', color: C.blue, from: 7, to: 11}, {line: 5, at: 'mut', out: 'only', color: C.violet, from: 12, to: 21}]}>
      {/* the replacement lines, over the println! block */}
      {swap > 0 ? <div style={{position: 'absolute', left: 14, top: g.lineTop(6) - Y - 2, width: 1080, height: 4 * g.lh + 4, background: R.code, opacity: Math.min(1, swap * 1.5)}}>
        {C2.map((l, i) => <div key={i} style={{position: 'absolute', left: 18 + 8 * s * 0.6, top: i * g.lh, lineHeight: `${g.lh}px`, fontFamily: mono, fontSize: s, color: C.dim, fontStyle: 'italic', whiteSpace: 'pre'}}>{l.slice(0, Math.round(l.length * cl(typed * 2 - i)))}</div>)}
      </div> : null}
    </RustCard>
    <Svg>
      {circ > 0 ? <ellipse cx={(sx0 + sx1) / 2} cy={g.lineY(7)} rx={(sx1 - sx0) / 2 + 26} ry={g.lh * 0.72} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray={2000} strokeDashoffset={2000 * (1 - Math.min(1, circ))} /> : null}
      {strike > 0 ? <line x1={sx0} y1={g.lineY(7)} x2={lerp(sx0, sx1, strike)} y2={g.lineY(7)} stroke={C.red} strokeWidth={5} /> : null}
    </Svg>
    {swap > 0 ? <Illus x={1260} y={g.lineTop(7) + 4} o={swap} /> : null}
    {/* notes on the right */}
    <Lab x={1260} y={g.lineTop(5) - 70} s={28} c={C.blue} o={S.ease('one', 14) * (1 - 0.5 * S.lin('mut', 10))}>one method: drop</Lab>
    <Lab x={1260} y={g.lineTop(5) - 20} s={28} c={C.violet} o={S.ease('mut', 14)}>given a mutable reference</Lab>
    <Lab x={1260} y={g.lineTop(9) + 10} w={600} s={28} c={C.gold} o={S.ease('see', 14)}>printing, so we can see when it runs</Lab>
    <Lab x={1260} y={Y + 10} w={600} s={28} c={C.text} wt={600} o={S.ease('use', 14, 10)}>no use line: Drop is already in scope</Lab>
  </>);
};

// ------------------------------------------------------------------ S0202 Watch it run
export const S0202: React.FC = () => {
  const S = useS();
  const X = 90, Y = 240, s = 28, g = rustGeom(X, Y, s);
  const OUT = DROP_OUT.split('\n');
  // the marker goes down the gutter and waits on the brace
  const my = keys(S.f, [[S.at('make', 4), g.lineY(0)], [S.at('c'), g.lineY(1)], [S.at('d', -2), g.lineY(3)], [S.at('d', 6), g.lineY(4)], [S.at('print', 4), g.lineY(7)], [S.at('ends'), g.lineY(7)], [S.at('ends', 18), g.lineY(8)]]);
  const Z = {x: 960, y: 230, w: 860, h: 380};
  const cs = {x: 1150, y: 320, w: 380, h: 84}, ds = {x: 1150, y: 450, w: 380, h: 84};
  const o = S.at('out');
  const dE = S.lin(o, 14, 2), cE = S.lin(o, 14, 34);
  const tg = termGeom(960, 650, 24);
  // the box inset: its own drop frees the block
  const bx = S.ease('box', 16);
  const bs = {x: 300, y: 820, w: 110, h: 84}, bb = {x: 560, y: 810, w: 330, h: 104, cells: [{t: 'on the heap', c: R.str}]};
  const reel = S.ease('box', 24, 46), gone = S.ease('box', 20, 64);
  return (<>
    <H at="make">Watch it run</H>
    <RustCard code={DROP_MAIN} x={X} y={Y} s={s} at="make"
      hl={[{line: 7, at: 'print', out: 'ends', color: C.gold, from: 4, to: 44}, {line: 8, at: 'ends', d: 18, color: C.gold, from: 0, to: 1}]} />
    <Svg>
      <polygon points={`${X - 30},${my - 14} ${X - 6},${my} ${X - 30},${my + 14}`} fill={C.gold} opacity={S.ease('make', 10)} />
      <Zones stack={Z} o={S.ease('make', 14, 10)} />
      <Slot {...cs} name="c" s={30} p={S.sp('c')} val={'"my stuff"'} empty={cE} ghost={cE * 0.6} lit={S.ease('c', 8) * (1 - S.lin('d', 10))} />
      <Slot {...ds} name="d" s={30} p={S.sp('d')} val={'"other stuff"'} empty={dE} ghost={dE * 0.6} lit={S.ease('d', 8) * (1 - S.lin('print', 10))} />
      {/* each empties with a puff towards the terminal */}
      {[[ds, 2], [cs, 34]].map(([b, d], i) => { const q = S.lin(o, 20, d as number); const B = b as typeof cs; return q > 0 && q < 1 ? <circle key={i} cx={B.x + B.w / 2} cy={B.y + B.h / 2} r={30 + 80 * q} fill="none" stroke={C.gold} strokeWidth={4} opacity={1 - q} /> : null; })}
      {/* the box inset */}
      {bx > 0 ? <g opacity={bx}>
        <Slot {...bs} name="b" s={30} ptr={reel < 0.5} />
        <Block {...bb} s={28} ghost={gone} />
        <Line from={slotDot(bs)} to={port(bb, 'l')} b={S.ease('box', 18, 8)} a={reel} />
      </g> : null}
    </Svg>
    <TerminalCard x={960} y={650} s={24} at="make" d={20} cmdAt="make" lines={[{t: OUT[0], at: 'print', d: 6}, {t: OUT[1], at: o, d: 12, c: C.text}, {t: OUT[2], at: o, d: 44, c: C.text}]} />
    <Lab x={110} y={735} s={26} c={C.dim} o={bx}>a box's own drop frees what it points to</Lab>
    <Lab x={680} y={930} s={24} c={C.dim} o={gone}>freed</Lab>
  </>);
};

// ------------------------------------------------------------------ S0203 Last made, first dropped
export const S0203: React.FC = () => {
  const S = useS();
  const f = S.f;
  const m = S.at('made'), dr = S.at('dropped'), rv = S.at('reverse'), sf = S.at('safe'), my = S.at('may');
  const TC = 0.26, TD = 0.7;
  // where the walker is (depth) and which way they face
  const t = keys(f, [[0, -0.12], [m - 4, TC], [m + 12, TC], [dr - 12, TD], [dr + 22, TD], [rv + 20, 0.52], [sf + 10, 0.4], [my + 10, TC + 0.02], [my + 30, TC + 0.02], [my + 62, -0.2]]);
  const moving = Math.abs(keys(f + 1, [[0, -0.12], [m - 4, TC], [m + 12, TC], [dr - 12, TD], [dr + 22, TD], [rv + 20, 0.52], [sf + 10, 0.4], [my + 10, TC + 0.02], [my + 30, TC + 0.02], [my + 62, -0.2]]) - t) > 1e-4;
  const out = f > dr - 6;
  const cOn = S.ease('made', 10, -2) * (1 - S.lin(my, 10, 28));
  const dOn = S.ease(dr, 10, -14) * (1 - S.lin('dropped', 10, 10));
  const amt = keys(f, [[dr + 8, 0], [dr + 20, -0.13], [my + 30, -0.13], [my + 42, -0.27]]);
  const d = depth(Math.max(-0.12, t)), ws = d.s * 1.3;
  const wx = d.left + 260 * d.s;
  // hand to the lamp when lighting or putting out
  const reachC = (f > m - 8 && f < m + 12) || (f > my + 18 && f < my + 34);
  const reachD = (f > dr - 20 && f < dr + 16);
  const lampFor = (tt: number) => { const q = depth(tt); return [(q.left + 52 * q.s - wx) / ws, (q.floor - 360 * q.s - d.floor) / ws] as [number, number]; };
  const hl = reachC ? lampFor(TC) : reachD ? lampFor(TD) : undefined;
  // the walk-out route lit by c: a glow on the floor from c to the door
  const route = S.ease('may', 20) * (1 - S.lin(my, 12, 28));
  return (<>
    <Fx w={1920} h={1080} effects={[brightness({amount: amt})]}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
        <Passage lamps={[{t: TC, on: cOn}, {t: TD, on: dOn}]} f={f}>
          {route > 0 ? <path d={`M${depth(TC).left + 200},${depth(TC).floor} L${depth(-0.15).left + 300},1080 L${depth(-0.15).left + 700},1080 L${depth(TC).left + 380},${depth(TC).floor} Z`} fill="#ffd08a" opacity={0.25 * route} /> : null}
          {t > -0.12 ? <Walker x={wx} y={d.floor} s={ws} color={PARKA[1]} back={!out} walk={moving ? f / 4.2 : undefined} hl={out ? undefined : hl} hr={out ? hl && [-hl[0], hl[1]] as any : undefined} /> : null}
        </Passage>
      </svg>
    </Fx>
    <Svg>
      {[['c', TC], ['d', TD]].map(([n, tt]) => { const q = depth(tt as number); return <Tx key={n as string} x={q.left + 52 * q.s} y={q.floor - 360 * q.s - 110 * q.s - 12} s={Math.max(26, 52 * q.s)} m c={C.gold}>{n as string}</Tx>; })}
    </Svg>
    <div style={{position: 'absolute', left: 1240, top: 760, padding: '18px 28px', background: rgba('#0e1016', 0.82), borderRadius: 16, border: `2px solid ${rgba(C.gold, 0.5)}`, opacity: S.ease('made', 14, 30)}}>
      <div style={{fontFamily: mono, fontSize: 34, color: C.text, lineHeight: 1.5}}>made:{'    '}<span style={{color: C.gold}}>c, d</span></div>
      <div style={{fontFamily: mono, fontSize: 34, color: C.text, lineHeight: 1.5, opacity: S.ease('dropped', 14, 20)}}>dropped: <span style={{color: C.red}}>d, c</span></div>
    </div>
    <Lab x={1240} y={700} s={26} c={C.dim} o={S.ease('may', 14)}>d may be using c: c goes last</Lab>
  </>);
};

// ------------------------------------------------------------------ S0204 Three values, one inner block (pause)
export const S0204: React.FC = () => {
  const S = useS();
  const dim = useGapDim();
  const X = 90, Y = 230, s = 26, g = rustGeom(X, Y, s);
  const OUT = SCOPE_OUT.split('\n');
  const bars = [
    {n: 'first', top: 1, bot: 7, x: 1270, c: C.teal, at: 'own', d: 20, k: 3, dy: 8},
    {n: 'second', top: 3, bot: 4, x: 1380, c: C.gold, at: 'own', d: 0, k: 1, dy: 0},
    {n: 'third', top: 5, bot: 7, x: 1490, c: C.violet, at: 'own', d: 34, k: 2, dy: -8},
  ];
  return (<>
    <H at="harder">Three values, one inner block</H>
    <div style={{opacity: dim}}>
      <RustCard code={SCOPE_MAIN} x={X} y={Y} s={s} at="harder"
        hl={[{line: 1, at: 'first', out: 'second', color: C.teal, from: 4, to: 60}, {line: 3, at: 'second', out: 'third', color: C.gold, from: 8, to: 68},
          {line: 5, at: 'third', out: 'q', color: C.violet, from: 4, to: 60}]} />
    </div>
    <Illus x={X} y={Y + 8 * s * 1.5 + 44 + 14} t="for example" o={S.ease('harder', 12, 20) * dim} />
    <Svg>
      {bars.map((b, i) => {
        const p = S.ease(b.at, 22, b.d);
        if (p <= 0) return null;
        const y0 = g.lineTop(b.top) + 6, y1 = g.lineTop(b.bot) + g.lh - 6 + b.dy;
        const nAt = b.k === 1 ? 'own' : 'wait', nd = b.k === 1 ? 10 : (b.k - 2) * 10, num = S.sp(nAt, nd);
        return <g key={i}>
          <rect x={b.x - 9} y={y0} width={18} height={(y1 - y0) * p} rx={9} fill={b.c} opacity={0.9} />
          <Tx x={b.x} y={y0 - 14} s={22} c={b.c} o={p}>{b.n}</Tx>
          {S.on(nAt, nd) ? <g transform={`translate(${b.x + 34},${y1}) scale(${num})`}><circle r={20} fill={b.c} /><Tx x={0} y={9} s={26} c="#111">{b.k}</Tx></g> : null}
        </g>;
      })}
    </Svg>
    <Question at="q" x={160} y={760} w={1100}>In what order are first, second and third dropped?</Question>
    <Ring x={1660} y={470} />
    <Lab x={1490} y={300} s={34} c={C.gold} o={S.ease('ans', 14)}>second, third, first</Lab>
    <TerminalCard x={X} y={Y + 8 * s * 1.5 + 44 + 70} s={24} at="ans" d={16} cmdAt="ans" lines={OUT.map((t, i) => ({t, at: 'ans', d: [24, 30, 32, 40][i], c: i === 1 ? C.dim : C.text}))} />
  </>);
};

// ------------------------------------------------------------------ S0205 Handed over (pause)
export const S0205: React.FC = () => {
  const S = useS();
  const dim = useGapDim();
  const MX = 100, MY = 260, KX = 1000, KY = 260, s = 28;
  const gm = rustGeom(MX, MY, s), gk = rustGeom(KX, KY, s);
  const OUT = KEEP_OUT.split('\n');
  const gv = S.at('gave'), en = S.at('ends');
  const slide = smooth(S.lin(gv, 30, 4));
  const vx = lerp(MX + 770, gk.colX(6), slide), vy = lerp(gm.lineY(1) - 26, KY + 3 * s * 1.5 + 44 + 22, slide) - Math.sin(slide * Math.PI) * 160;
  const goneV = S.ease(en, 14, 8);
  // the bright area follows the value, then opens out again
  const amount = keys(S.f, [[gv, 0], [gv + 20, 0.92], [en + 14, 0.92], [en + 40, 0]]);
  const cx = lerp(0.24, 0.7, slide), cy = lerp(0.36, 0.3, slide);
  const radius = keys(S.f, [[gv, 0.6], [gv + 20, 0.24], [en + 14, 0.24], [en + 40, 0.9]]);
  return (<>
    <H at="move">Handed over</H>
    <Fx w={1920} h={760} y={200} effects={[vignette({amount, radius, feather: 0.42, roundness: 1, center: [cx, cy * 1080 / 760 - 200 / 760]})]}>
      <div style={{position: 'absolute', left: 0, top: -200, width: 1920, height: 1080}}>
        <RustCard code={KEEP_MAIN} x={MX} y={MY} s={s} at="move" hl={[{line: 4, at: 'pass', out: 'q', color: C.blue, from: 4, to: 12}, {line: 5, at: 'pass', d: 30, out: 'q', color: C.gold, from: 4, to: 28}]} />
        <RustCard code={KEEP_FN} x={KX} y={KY} s={s} at="pass" hl={[{line: 2, at: en, color: C.gold, from: 0, to: 1}]} />
        {/* the value */}
        {slide > 0.98 && goneV < 1 ? <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}><line x1={gk.colX(8.5)} y1={KY + 3 * s * 1.5 + 44} x2={gk.colX(8.5)} y2={vy + 2} stroke={C.gold} strokeWidth={3} opacity={1 - goneV} /></svg> : null}
        {goneV < 1 ? <div style={{position: 'absolute', left: vx, top: vy, transform: `scale(${1 - 0.6 * goneV})`, fontFamily: mono, fontSize: 26, fontWeight: 700, color: C.gold, background: rgba(C.gold, 0.12), border: `2px solid ${rgba(C.gold, 0.7)}`, borderRadius: 10, padding: '4px 12px', whiteSpace: 'nowrap', opacity: S.ease('move', 12, 20) * (1 - goneV)}}>"some data"</div> : null}
      </div>
    </Fx>
    <div style={{position: 'absolute', left: 0, top: 200, width: 1920, height: 760, background: '#0b0d11', opacity: 1 - dim, pointerEvents: 'none'}} />
    <Lab x={KX} y={KY - 52} s={24} c={C.dim} o={S.ease('pass', 12, 10) * dim}>passes it to keep</Lab>
    <TerminalCard x={MX} y={640} s={24} at="ans" d={16} cmdAt="ans" lines={[{t: OUT[0], at: gv, d: 36}, {t: OUT[1], at: en, d: 12}, {t: OUT[2], at: 'owner', d: 0}]} />
    <Illus x={MX + 800} y={652} t="for example" o={S.ease('ans', 12, 6)} />
    <Question at="q" x={160} y={760} w={1180}>Which comes first: the Dropping line, or end of main?</Question>
    <Ring x={1660} y={800} />
  </>);
};
