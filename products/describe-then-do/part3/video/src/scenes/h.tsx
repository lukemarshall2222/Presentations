// Partial, at a price: a pane of glass, `shatter` (S0501); a bucket at a time, the well at evening (S0502).
import React from 'react';
import {shatter} from '@remotion/effects/shatter';
import {C, FONT, MONO, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {LeanCard, leanGeom, Info, Nope} from '../lean';
import {Illus, Lab, Fx, Tick} from '../motifs';
import {Well, Bucket, Pellet, bucketSlot, WG, W, lerp, smooth} from '../world';
import {PR} from '../scoop';
import {LEN_STEPS, LEN, LENP, EVAL_LEN, EVAL_LENP, EVAL_OUT, RFL_LEN, RFL_LENP, RFL_MSG} from '../code';

// ------------------------------------------------------------------ S0501 Partial, at a price
const LC = {x: 80, y: 240, s: 28, w: 760}, PC = {x: 1000, y: 240, s: 28, w: 760};
const EX_Y = 424, PANE_Y = 500, PANE_H = 58;
/** A pane of glass, PANE_H tall, w wide, sagging by sag px at its middle; drawn at (0, 0). */
const Pane: React.FC<{w: number; sag?: number; o?: number; children?: React.ReactNode; lit?: number}> = ({w, sag = 0, o = 1, lit = 0}) => {
  const h = PANE_H;
  const d = `M4,0 Q${w / 2},${2 * sag} ${w - 4},0 L${w - 4},${h} Q${w / 2},${h + 2 * sag} 4,${h} Z`;
  return (
    <svg width={w} height={h + Math.max(0, 2 * sag) + 4} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: o}}>
      <defs><linearGradient id={`pg${w}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d8f1ff" stopOpacity={0.5} /><stop offset="0.5" stopColor="#9fd3f0" stopOpacity={0.3} /><stop offset="1" stopColor="#d8f1ff" stopOpacity={0.42} /></linearGradient></defs>
      <path d={d} fill={`url(#pg${w})`} stroke={rgba('#d8f1ff', 0.7)} strokeWidth={2} />
      <path d={`M14,7 Q${w / 2},${7 + 2 * sag} ${w - 14},7`} fill="none" stroke="#ffffff" strokeOpacity={0.5} strokeWidth={2} />
      {lit > 0 ? <path d={d} fill="none" stroke={rgba(C.green, lit)} strokeWidth={3} /> : null}
    </svg>
  );
};
export const S0501: React.FC = () => {
  const S = useS();
  const e = (k: string, dur: number, d = 0) => (S.on(k, d) ? S.ease(k, dur, d) : 0);
  const gL = leanGeom(LC.x, LC.y, LC.s), gP = leanGeom(PC.x, PC.y, PC.s);
  // the concepts, before the panes
  const listL = S.on('hatch') ? 1 - S.ease('hatch', 12) : 1;
  const listR = S.on('price') ? 1 - S.ease('price', 12) : 1;
  const listR2 = S.on('len') ? 1 - S.ease('len', 12) : 1;
  // len's computation, step by step, lighting the arm it goes through
  const steps = [...LEN_STEPS.map((t, i) => ({t, arm: i < 3 ? 3 : 2})), {t: '3', arm: 0}];
  const STEP = 20, s0 = S.at('len', 40);
  const k = S.f < s0 ? -1 : Math.min(steps.length - 1, Math.floor((S.f - s0) / STEP));
  const lenHl = [{at: 'cover', a: 2, b: 3, c: C.green, until: 'rec'}, {at: 'rec', a: 3, b: 3, c: C.green, until: 'hatch'},
    ...steps.slice(0, 4).map((st, i) => ({at: s0 + i * STEP, a: st.arm, b: st.arm, c: C.teal, until: s0 + (i + 1) * STEP}))];
  const paneL = e('len', 16, 16);
  const held = e('three', 12);
  // lenP: the sealed body, the pane that sags and breaks
  const seal = e('proofs', 16);
  const paneP = e('copy', 18);
  const sag = S.on('copy', 24) ? interpolate(S.f, [S.at('copy', 24), S.at('cant')], [0, 16], {...CL, easing: (t: number) => t * t}) : 0;
  const tShat = S.on('cant') ? (S.f - S.at('cant')) / 30 : 0;
  const shards = S.on('cant') ? 1 - interpolate(S.f, [S.at('cant', 8), S.at('cant', 24)], [0, 1], CL) : 1;
  const wontRim = S.on('wont') ? interpolate(S.f, [S.at('wont'), S.at('wont', 10), S.at('wont', 60), S.at('wont', 80)], [0, 1, 1, 0], CL) : 0;
  const line = (on: string, t: React.ReactNode, c = C.text, i = 0) => (S.on(on) ? <div key={on} style={{opacity: S.ease(on, 12), transform: `translateY(${(1 - S.ease(on, 14)) * 10}px)`, color: c, marginBottom: 14}}>{t}</div> : null);
  const mono = (t: string, c: string) => <span style={{fontFamily: MONO, color: c}}>{t}</span>;
  return (<>
    <H color={C.violet}>Partial, at a price</H>
    <LeanCard x={LC.x} y={LC.y} w={LC.w} s={LC.s} lines={LEN} at="math" hl={lenHl} title={undefined} />
    <Illus x={LC.x + LC.w - 150} y={LC.y - 38} t="for example" />
    <LeanCard x={PC.x} y={PC.y} w={PC.w} s={PC.s} lines={LENP} at="hatch" marks={[{at: 'hatch', line: 1, a: 0, b: 7, c: C.violet}]}
      border={wontRim > 0 ? rgba(C.red, 0.3 + 0.7 * wontRim) : C.line} />
    {/* every case covered; recursion on a smaller piece */}
    {S.on('cover') && !S.on('hatch') ? <Tick x={LC.x + LC.w + 20} y={gL.line(2) + 10} at="cover" d={8} s={44} /> : null}
    {S.on('rec') && !S.on('hatch') ? <Svg style={{opacity: S.ease('rec', 10)}}>
      <line x1={gL.col(9)} y1={gL.under(3)} x2={gL.col(11)} y2={gL.under(3)} stroke={C.green} strokeWidth={3} />
      <line x1={gL.col(19)} y1={gL.under(3)} x2={gL.col(21)} y2={gL.under(3)} stroke={C.green} strokeWidth={3} />
    </Svg> : null}
    {listL > 0 ? <div style={{position: 'absolute', left: LC.x, top: 470, width: 800, fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.text, opacity: listL}}>
      {line('value', 'every expression must have a value')}
      {line('cover', <>✓ every {mono('match', C.violet)} covers every case</>, C.text)}
      {line('rec', <>✓ recursion on smaller pieces: {mono('xs', C.green)} is shorter</>)}
      {line('proof', '… or a proof that it stops', C.dim)}
    </div> : null}
    {listR > 0 ? <div style={{position: 'absolute', left: PC.x, top: 470, width: 840, fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.text, opacity: listR}}>
      {line('hatch', <>{mono('partial', C.violet)}: the escape hatch</>)}
      {line('feline', <>for data that may never end, like feline's {mono('dump', C.blue)}</>, C.dim)}
    </div> : null}
    {S.on('price') && listR2 > 0 ? <div style={{position: 'absolute', left: PC.x, top: 470, width: 840, fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.text, opacity: listR2}}>
      {line('price', 'The price:', C.red)}
      {line('types', 'types can be computed, so the type checker runs code')}
      {line('wont', <>but never a {mono('partial', C.violet)} function: it could loop forever</>)}
      {line('proofs', 'and proofs can\'t look inside one')}
    </div> : null}
    {/* lenP's body, sealed */}
    {seal > 0 ? <div style={{position: 'absolute', left: PC.x + 10, top: gP.line(2) - 2, width: PC.w - 20, height: 2 * gP.lh + 4, opacity: seal, transform: `translateX(${(1 - seal) * 40}px)`,
      borderRadius: 10, background: 'linear-gradient(180deg, #3a3f48, #262a31)', border: `2px solid ${C.slate}`, boxShadow: 'inset 0 2px 0 rgba(255,255,255,0.12)'}}>
      {[[14, 12], [PC.w - 46, 12], [14, 2 * gP.lh - 22], [PC.w - 46, 2 * gP.lh - 22]].map(([x, y], i) => <div key={i} style={{position: 'absolute', left: x, top: y, width: 10, height: 10, borderRadius: 5, background: '#8b93a3'}} />)}
      <svg width={40} height={44} style={{position: 'absolute', left: (PC.w - 20) / 2 - 150, top: gP.lh - 22}}>
        <path d="M10,20 L10,13 A10,10 0 0 1 30,13 L30,20" fill="none" stroke="#c9d1e0" strokeWidth={4} />
        <rect x={5} y={20} width={30} height={22} rx={4} fill="#c9d1e0" />
      </svg>
      <div style={{position: 'absolute', left: (PC.w - 20) / 2 - 100, top: gP.lh - 18, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: '#c9d1e0', letterSpacing: 2}}>SEALED</div>
    </div> : null}
    {/* the examples, the panes */}
    <LeanCard x={LC.x} y={EX_Y} w={LC.w} s={24} lines={RFL_LEN} at="len" marks={held > 0 ? [{at: 'three', line: 1, a: 31, b: 34, c: C.green}] : []} />
    {paneL > 0 ? <div style={{position: 'absolute', left: LC.x, top: PANE_Y + (1 - paneL) * 30, width: LC.w, height: PANE_H, opacity: paneL}}>
      <Pane w={LC.w} lit={held} />
      <div style={{position: 'absolute', left: 20, top: 0, lineHeight: `${PANE_H}px`, fontFamily: MONO, fontSize: 24, color: C.text}}>len [1, 2, 3]</div>
      {k >= 0 ? <div style={{position: 'absolute', left: 250, width: 360, top: 0, textAlign: 'center', lineHeight: `${PANE_H}px`, fontFamily: MONO, fontSize: 24, color: C.teal}}>{k < steps.length - 1 ? `= ${steps[k].t}` : ''}</div> : null}
      <div style={{position: 'absolute', right: 24, top: 0, lineHeight: `${PANE_H}px`, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: k === steps.length - 1 ? C.green : C.gold}}>3</div>
    </div> : null}
    {S.on('len', 40) ? <Illus x={LC.x} y={PANE_Y + PANE_H + 60} t="illustration: the steps" o={S.ease('len', 10, 40)} /> : null}
    {held > 0 ? <Tick x={LC.x + LC.w + 20} y={PANE_Y + 6} at="three" s={44} /> : null}
    {held > 0 ? <Lab x={LC.x} y={PANE_Y + PANE_H + 16} s={26} c={C.green} wt={600} o={held}>computed through the arms: the pane holds</Lab> : null}
    <LeanCard x={PC.x} y={EX_Y} w={PC.w} s={24} lines={RFL_LENP} at="copy" />
    {paneP > 0 ? <Fx x={PC.x} y={PANE_Y} w={PC.w} h={430} style={{opacity: shards}}
      effects={tShat > 0 ? [shatter({time: tShat, pattern: 'glass', repetitions: 10, origin: [0.5, 0.07], center: [0.5, 0.08], radius: 0.55, depth: 0.04, strength: 3.5, gravity: 5, rotationSpeed: 0.6, randomness: 0.3, viscosity: 0.05, seed: 11})] : []}>
      <div style={{position: 'absolute', left: 0, top: (1 - paneP) * 30, width: PC.w, height: PANE_H, opacity: paneP}}>
        <Pane w={PC.w} sag={sag} />
        <div style={{position: 'absolute', left: 20, top: sag * 0.3, lineHeight: `${PANE_H}px`, fontFamily: MONO, fontSize: 24, color: C.text}}>lenP [1, 2, 3]</div>
        <div style={{position: 'absolute', left: 300, width: 160, top: sag, textAlign: 'center', lineHeight: `${PANE_H}px`, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.red, opacity: S.on('copy', 24) ? S.ease('copy', 10, 24) : 0}}>= ?</div>
        <div style={{position: 'absolute', right: 24, top: sag * 0.3, lineHeight: `${PANE_H}px`, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.gold}}>3</div>
      </div>
    </Fx> : null}
    {S.on('copy', 24) && !S.on('cant') ? <Lab x={PC.x} y={PANE_Y + PANE_H + 22} s={26} c={C.dim} wt={600} o={S.ease('copy', 12, 24)}>nothing to rest on: the body is sealed</Lab> : null}
    <Nope x={PC.x} y={PANE_Y} w={PC.w} s={22} msg={RFL_MSG} at={S.at('cant', 24)} />
    {S.on('cant', 22) ? <Illus x={PC.x + PC.w - 250} y={PANE_Y + 10} t="output trimmed" o={S.ease('cant', 10, 22)} /> : null}
    {/* both still run */}
    <Info x={LC.x} y={790} w={520} s={24} title={EVAL_LEN[0]} paint={false} lines={[{t: EVAL_OUT[0], c: C.gold} as any]} at="runs" />
    <Info x={PC.x} y={790} w={520} s={24} title={EVAL_LENP[0]} paint={false} lines={[{t: EVAL_OUT[0], c: C.gold} as any]} at="runs" d={8} />
    {S.on('runs', 30) ? <Lab x={LC.x} y={930} s={28} c={C.text} w={1700} o={S.ease('runs', 12, 30)}>Both programs run. Only the proof can't see inside <span style={{fontFamily: MONO, color: C.violet}}>lenP</span>.</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0502 A bucket at a time
const EW = {x: 660, y: 660, s: 0.78};
const TIPX = 330, TIPY = WG.troughTop - 128, TIPA = 112, DIPY = 200;
export const S0502: React.FC = () => {
  const S = useS();
  const f0 = S.at('so', 6), fl = S.at('loop', 4), END = S.dur;
  // one slow trip: up, swing, tip, back; then down again, still paying out at the end
  let bx = 0, by = DIPY, tilt = 0;
  const T = {up: 54, swing: 24, tip: 14, hold: 12, untip: 12, back: 26};
  const t1 = f0 + T.up, t2 = t1 + T.swing, t3 = t2 + T.tip, t4 = t3 + T.hold, t5 = t4 + T.untip, t6 = t5 + T.back;
  const f = S.f;
  if (f < f0) by = DIPY;
  else if (f < t1) by = lerp(DIPY, WG.hangY, smooth((f - f0) / T.up));
  else if (f < t2) { const k = smooth((f - t1) / T.swing); bx = lerp(0, TIPX, k); by = lerp(WG.hangY, TIPY, k) - 40 * Math.sin(Math.PI * k); }
  else if (f < t5) { bx = TIPX; by = TIPY; tilt = f < t3 ? TIPA * smooth((f - t2) / T.tip) : f < t4 ? TIPA : TIPA * (1 - smooth((f - t4) / T.untip)); }
  else if (f < t6) { const k = smooth((f - t5) / T.back); bx = lerp(TIPX, 0, k); by = lerp(TIPY, WG.hangY, k) - 30 * Math.sin(Math.PI * k); }
  else if (f < fl) by = WG.hangY;
  else { const k = (f - fl) / Math.max(1, END - fl); by = lerp(WG.hangY, DIPY - 10, k < 0.15 ? (k * k) / 0.3 : k - 0.075); }
  const N = 20;
  const pourAt = t2 + Math.round(T.tip * 0.55);
  const carried = f < pourAt ? N : 0;
  // pellets poured into the trough, then running off down the channel
  const trough: React.ReactNode[] = [];
  if (f >= pourAt) {
    for (let i = 0; i < N; i++) {
      const d0 = pourAt + i * 0.6, land = d0 + 12;
      const col = i % 12, row = Math.floor(i / 12);
      const tx = WG.troughX0 + 24 + col * 22 + row * 11, ty = -WG.troughWall - PR - row * 18;
      const sx = TIPX + 70, sy = TIPY + 40;
      let x: number, y: number, o = 1;
      if (f < d0) continue;
      if (f < land) { const k = (f - d0) / 12; x = lerp(sx, tx, k); y = lerp(sy, ty, k * k); }
      else {
        const run = Math.max(0, f - (t5 + 6 + i * 2.2)) / 40;
        if (run <= 0) { x = tx; y = ty; }
        else { const k = Math.min(1, run); x = lerp(tx, WG.troughX1 + 200, k); y = lerp(ty, WG.troughTop + 70, k); o = 1 - smooth(Math.max(0, (k - 0.7) / 0.3)); }
      }
      trough.push(<Pellet key={i} x={x} y={y} r={PR} o={o} />);
    }
  }
  // the pile still at the bottom of the shaft
  const pile = Array.from({length: 30}, (_, i) => { const row = Math.floor(i / 10), col = i % 10; return <Pellet key={i} x={-100 + col * 22 + (row % 2) * 9} y={WG.D - 20 - row * 19} r={PR} />; });
  const a = tilt * Math.PI / 180, hy = -26 - WG.bh / 2;
  const hx = bx - hy * Math.sin(a), hY = by + WG.bh / 2 + hy * Math.cos(a);
  const drumTurn = (by - WG.hangY) / (2 * Math.PI * WG.drumR) / 3;
  const evening = S.ease('so', 40);
  // the slate, chalked
  const chalk = S.on('args') ? S.ease('args', 22, 6) : 0;
  const items = [{at: 'streams', t: 'streams, a block at a time'}, {at: 'files', t: 'files, closed for you'}, {at: 'args', t: 'arguments in, an exit code out'}, {at: 'loop', t: <>one <span style={{fontFamily: MONO, color: C.violet}}>partial</span> loop</>}];
  const [cx, cy] = [EW.x + (WG.troughX1 + 200) * EW.s, EW.y + (WG.troughTop + 86) * EW.s];
  return (<>
    <H color={C.gold}>A bucket at a time</H>
    <Svg>
      <g transform={`translate(${EW.x},${EW.y}) scale(${EW.s})`}>
        <Well x={0} y={0} s={1} mode="cut" ropeTo={[hx, hY]} drumTurn={drumTurn} channel evening={evening}
          shaft={<g>{pile}</g>} troughFill={<g>{trough}</g>}>
          <Bucket x={bx} y={by} tilt={tilt}>
            {Array.from({length: carried}, (_, i) => { const p = bucketSlot(i, PR - 1); return <Pellet key={i} x={p.x} y={p.y} r={PR - 1} />; })}
          </Bucket>
        </Well>
      </g>
    </Svg>
    <Lab x={cx + 16} y={cy - 22} s={26} c={C.dim} wt={700}>standard output</Lab>
    {/* the slate */}
    {S.on('args') ? <div style={{position: 'absolute', left: 100, top: 470, width: 230, height: 150, opacity: S.ease('args', 10), borderRadius: 8, background: '#2b3236', border: `10px solid ${W.wood}`, boxShadow: '0 10px 24px rgba(0,0,0,0.45)'}}>
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '"Comic Sans MS", ' + FONT, fontSize: 44, fontWeight: 700, color: '#e9ece6', clipPath: `inset(0 ${(1 - chalk) * 100}% 0 0)`, letterSpacing: 2}}>exit 0</div>
    </div> : null}
    <div style={{position: 'absolute', left: 1230, top: 250, width: 640, fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text}}>
      {items.map((it, i) => S.on(it.at) ? <div key={i} style={{opacity: S.ease(it.at, 12), transform: `translateX(${(1 - S.ease(it.at, 14)) * 30}px)`, marginBottom: 18, display: 'flex', gap: 16, alignItems: 'center'}}>
        <span style={{width: 12, height: 12, borderRadius: 6, background: C.gold, display: 'inline-block', flexShrink: 0}} />{it.t}</div> : null)}
    </div>
    {S.on('desc') ? <Lab x={1230} y={520} s={28} c={C.dim} w={620} o={S.ease('desc', 14)} wt={600}>all written as descriptions, carried out by the run-time system</Lab> : null}
    {S.on('bucket') ? <div style={{position: 'absolute', left: 1230, top: 790, width: 640, fontFamily: FONT, fontSize: 64, fontWeight: 800, color: C.text, opacity: S.ease('bucket', 18), transform: `translateY(${(1 - S.ease('bucket', 20)) * 16}px)`}}>A bucket at a time.</div> : null}
  </>);
};
