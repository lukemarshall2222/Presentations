// Ten threads, one counter.
import React from 'react';
import {C, FONT, H, Svg, Arrow, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, msgGeom} from '../rustkit';
import {Lab, Illus} from '../motifs';
import {V, Tx, mono, lerp, smooth, seg, cl01, mix, dk, lt, Seed, Jar, PlantingBoard, holeAt, BOARD, Cord, KeyShape, Pt, CodeBox, MLine} from '../world';
import {CM_LOOP, E0382_HEAD, E0382_MOVED, RC_NEW, RC_CLONE, E0277_RC, COUNTER_RC, COUNTER_ARC, RESULT_10} from '../code';

// ------------------------------------------------------------------ the brass wheel (owners)
/** A rolling-digit brass counter with a lever, centre (x, y). value may be fractional while it turns; lever 0..1 pulled. */
export const Wheel: React.FC<{x: number; y: number; s?: number; value: number; lever?: number; label?: string; red?: number}> = ({x, y, s = 1, value, lever = 0, label = 'owners', red = 0}) => {
  const id = 'wh' + Math.round(x) + '_' + Math.round(y);
  const digit = (v: number) => {
    const base = Math.floor(v), fr = v - base;
    return [base - 1, base, base + 1].map(d => <text key={d} x={0} y={22 + (d - v) * 70} fontFamily={mono} fontSize={64} fontWeight={700} fill={mix('#f6e3b0', C.red, red)} textAnchor="middle">{Math.max(0, d)}</text>).concat(fr ? [] : []);
  };
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-110} y={-70} width={220} height={140} rx={18} fill={V.brassD} />
      <rect x={-104} y={-64} width={208} height={128} rx={14} fill={V.brass} />
      {Array.from({length: 11}, (_, i) => <rect key={i} x={-98 + i * 19} y={-60} width={5} height={120} fill={V.brassD} opacity={0.35} />)}
      <clipPath id={id}><rect x={-44} y={-44} width={88} height={88} rx={8} /></clipPath>
      <rect x={-48} y={-48} width={96} height={96} rx={10} fill="#1a140c" />
      <g clipPath={`url(#${id})`}>{digit(value)}<rect x={-44} y={-44} width={88} height={20} fill="#000" opacity={0.35} /><rect x={-44} y={24} width={88} height={20} fill="#000" opacity={0.35} /></g>
      {/* the lever on the right */}
      <circle cx={104} cy={0} r={16} fill={V.brassD} />
      <g transform={`rotate(${-30 + lever * 70},104,0)`}><rect x={100} y={-8} width={92} height={16} rx={8} fill="#6d7480" /><circle cx={196} cy={0} r={16} fill="#2b2f36" /></g>
      <Tx x={0} y={104} s={30} c={V.brassL}>{label}</Tx>
    </g>
  );
};

/** An arm reaching in from the edge of the frame: sleeve from `from` to the hand at `to`, glove at the end. */
export const Arm: React.FC<{from: Pt; to: Pt; color: string; o?: number; w?: number}> = ({from, to, color, o = 1, w = 54}) => {
  const a = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const cx = to[0] - Math.cos(a) * 34, cy = to[1] - Math.sin(a) * 34;
  return (
    <g opacity={o}>
      <path d={`M${from[0]},${from[1]} L${cx},${cy}`} stroke={dk(color, 0.2)} strokeWidth={w + 6} strokeLinecap="round" />
      <path d={`M${from[0]},${from[1]} L${cx},${cy}`} stroke={color} strokeWidth={w} strokeLinecap="round" />
      <path d={`M${cx - Math.cos(a) * 8},${cy - Math.sin(a) * 8} L${cx + Math.cos(a) * 4},${cy + Math.sin(a) * 4}`} stroke="#d9d2c4" strokeWidth={w * 0.9} strokeLinecap="round" />
      <ellipse cx={to[0]} cy={to[1]} rx={30} ry={24} fill={V.glove} transform={`rotate(${a * 180 / Math.PI},${to[0]},${to[1]})`} />
    </g>
  );
};

// ------------------------------------------------------------------ S0301 The first try
export const S0301: React.FC = () => {
  const S = useS();
  const f = S.f, s = 24, CX = 100, CY = 214, g = rustGeom(CX, CY, s);
  const TX = 900, TW = 920, ty = (i: number) => 270 + i * 130;
  const slotX = TX + 40 + 24.4 * 15.6, slotW = 172;
  const open = (i: number) => S.on('ten', 20 + i * 10) ? S.sp('ten', 20 + i * 10) : 0;
  const took = S.on('took') ? smooth(S.lin('took', 30)) : 0;
  const from: Pt = [g.colX(4), g.lineY(0)], to: Pt = [slotX + 10, ty(0) + 45];
  const tok: Pt = [lerp(from[0], to[0], took), lerp(from[1], to[1], took) - Math.sin(took * Math.PI) * 30];
  const blank = S.on('nothing') ? S.ease('nothing', 12) : 0;
  const msg = `${E0382_HEAD}\n...\n${E0382_MOVED}`;
  const Turn: React.FC<{i: number}> = ({i}) => {
    const p = open(i);
    if (p <= 0) return null;
    return <div style={{position: 'absolute', left: TX, top: ty(i), width: TW, height: 90, opacity: Math.min(1, p * 1.5), transform: `translateX(${(1 - p) * 40}px)`}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: '#1b1e25', border: `2px dashed ${rgba(C.slate, 0.55)}`}} />
      <div style={{position: 'absolute', left: -2, top: -34, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim}}>turn {i + 1}</div>
      <div style={{position: 'absolute', left: 40, top: 24, fontFamily: mono, fontSize: 26, whiteSpace: 'pre', color: C.text}}>
        <span style={{color: C.blue}}>thread</span>::<span style={{color: C.blue}}>spawn</span>(<span style={{color: C.violet}}>move</span> || {'{ '}{' '.repeat(12)}{'… })'}
      </div>
      <div style={{position: 'absolute', left: slotX - TX, top: 14, width: slotW, height: 60, borderRadius: 10, border: `3px ${i === 0 && took >= 1 ? 'solid' : 'dashed'} ${i === 1 ? mix(C.slate, C.red, blank) : rgba(C.slate, 0.7)}`, background: i === 0 && took >= 1 ? rgba(C.gold, 0.12) : 'transparent'}} />
    </div>;
  };
  return (<>
    <H at="back" color={C.blue}>The first try</H>
    <RustCard x={CX} y={CY} s={s} at="back" code={CM_LOOP} w={660} hl={[{line: 0, at: 'zero', from: 14, to: 27}, {line: 3, at: 'ten', from: 0, to: 16}, {line: 9, at: 'wait', from: 0, to: 21}]} />
    {[0, 1].map(i => <Turn key={i} i={i} />)}
    {open(0) > 0 ? <Illus x={TX + TW - 150} y={ty(0) - 36} t="illustration" o={open(0)} /> : null}
    {/* turns three to ten: blank slots */}
    {S.on('nothing', 20) ? <div style={{position: 'absolute', left: TX, top: ty(2) - 6}}>
      <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim, marginBottom: 8, opacity: S.ease('nothing', 10, 20)}}>turns 3 to 10</div>
      <div style={{display: 'flex', gap: 14}}>{Array.from({length: 8}, (_, i) => { const p = S.on('nothing', 24 + i * 4) ? S.sp('nothing', 24 + i * 4) : 0; return <div key={i} style={{width: 98, height: 52, borderRadius: 10, border: `3px dashed ${rgba(C.red, 0.7)}`, opacity: Math.min(1, p * 1.5), transform: `scale(${0.6 + 0.4 * p})`, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: rgba(C.red, 0.85), textAlign: 'center', lineHeight: '46px'}}>{i + 3}</div>; })}</div>
    </div> : null}
    <CompilerMessage text={msg} x={CX} y={726} s={21} at="stop" stagger={4} />
    {S.on('stop') ? <Illus x={CX} y={968} t="output trimmed" o={S.ease('stop', 12, 10)} /> : null}
    <Svg>
      {S.on('nothing') ? <Arrow x1={slotX + slotW / 2 - 12} y1={ty(1) + 14} x2={slotX + slotW / 2 - 12} y2={ty(0) + 78} at="nothing" d={4} color={C.red} w={5} bend={60} /> : null}
    </Svg>
    {took > 0 ? <div style={{position: 'absolute', left: tok[0] - 6, top: tok[1] - 24, fontFamily: mono, fontSize: 26, fontWeight: 700, color: C.text, background: '#2a2f3a', border: `2.5px solid ${C.gold}`, borderRadius: 10, padding: '3px 10px', display: 'flex', alignItems: 'center', gap: 8, whiteSpace: 'pre'}}>
      <svg width={18} height={26}><rect x={1} y={1} width={16} height={24} rx={2} fill={V.steel} /><rect x={4} y={4} width={10} height={8} fill={V.glass} /></svg>counter</div> : null}
    {S.on('took', 30) ? <Lab x={TX + TW - 330} y={ty(0) + 100} s={26} c={C.gold} o={S.ease('took', 12, 30)}>the first thread took it</Lab> : null}
    {S.on('nothing') ? <Lab x={TX + TW - 330} y={ty(1) + 100} s={26} c={C.red} o={S.ease('nothing', 12)}>nothing left</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0302 Share the ownership?
export const S0302: React.FC = () => {
  const S = useS();
  const f = S.f, ms = 20, MX = 100, MY = 318, mg = msgGeom(MX, MY, ms);
  const L = E0277_RC.split('\n').slice(0, 21);
  const msg = L.join('\n');
  const MW = Math.round(Math.max(...L.map(l => l.length)) * ms * 0.6 + 72);
  const card = S.on('two') ? smooth(S.lin('two', 24)) : 0;
  const slots = [0, 15].map(i => ({i, x: mg.colX(0) - 10, y: mg.lineTop(i) - 3, w: L[i].length * ms * 0.6 + 22, h: mg.lh + 6}));
  const CXc = 840, CYc = 176, cg = rustGeom(CXc, CYc, 24);
  const ring = (k: number, cue: string) => S.on(cue) ? S.ease(cue, 12) : 0;
  const dropY = (1 - card) * -800;
  return (<>
    <H at="need" color={C.blue}>Share the ownership?</H>
    <RustCard x={CXc} y={CYc} s={24} at="need" code={`${RC_NEW}\n${RC_CLONE}`} w={640} lineAt={['wrap', 'clone']} />
    <CompilerMessage text={msg} x={MX} y={MY} s={ms} at="err" stagger={3} w={MW} />
    {S.on('err') ? <Illus x={MX + MW - 190} y={MY - 36} t="output trimmed" o={S.ease('err', 10)} /> : null}
    {card > 0 ? <Svg>
      <path fillRule="evenodd" d={`M${MX - 12},${MY - 12 + dropY} h${MW + 24} v${L.length * mg.lh + 68} h${-MW - 24} Z ` + slots.map(sl => `M${sl.x},${sl.y + dropY} h${sl.w} v${sl.h} h${-sl.w} Z`).join(' ')} fill="#0b0d11" opacity={0.93} />
      {slots.map((sl, k) => <rect key={k} x={sl.x} y={sl.y + dropY} width={sl.w} height={sl.h} rx={4} fill="none" stroke={C.gold} strokeWidth={3 + 2 * ring(k, k ? 'l2' : 'l1')} opacity={0.5 + 0.5 * ring(k, k ? 'l2' : 'l1')} />)}
    </Svg> : null}
    <Svg>
      {S.on('l2', 10) ? <Arrow x1={slots[1].x + slots[1].w - 40} y1={slots[1].y} x2={cg.colX(30)} y2={cg.lineTop(1) + cg.lh + 4} at="l2" d={10} color={C.gold} w={4} bend={-80} dur={20} /> : null}
    </Svg>
    {S.on('two', 20) ? <Lab x={MX} y={MY + L.length * mg.lh + 66} s={28} c={C.gold} o={S.ease('two', 12, 20)}>two lines matter</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0303 What's wrong with Rc
export const S0303: React.FC = () => {
  const S = useS();
  const f = S.f;
  const JX = 960, JY = 860, JS = 2.3;
  const WX = JX, WY = 300;
  const add = S.at('add'), once = S.at('once'), still = S.at('still');
  // arms: cream holds from the start; orange comes on "adds one"; blue and slate together on "at once"
  const leave = (k: number) => seg(f, still - 100 + k * 30, still - 84 + k * 30);
  const tip = seg(f, still - 10, still + 20);
  const lev = (t0: number) => seg(f, t0, t0 + 8) * (1 - seg(f, t0 + 12, t0 + 20));
  const val = 1 + seg(f, add + 32, add + 44) + seg(f, once + 34, once + 46) - leave(0) - leave(1) - leave(2);
  const jarRot = tip * 28, jarDX = tip * 240, jarDY = tip * 72;
  const onJar = (dx: number, dy: number): Pt => { const r = jarRot * Math.PI / 180, ox = dx, oy = dy; return [JX + jarDX + ox * Math.cos(r) - oy * Math.sin(r), JY + jarDY + ox * Math.sin(r) + oy * Math.cos(r)]; };
  const leverPt: Pt = [WX + 190 + 40 * 0, WY + 10];
  const arms: {c: string; from: Pt; jar: Pt; t0: number; lever?: number; k: number}[] = [
    {c: C.text, from: [-80, 820], jar: [-118, -150], t0: -999, k: 0},
    {c: C.orange, from: [2000, 780], jar: [118, -190], t0: add, lever: add + 22, k: 1},
    {c: C.blue, from: [2000, 120], jar: [96, -338], t0: once, lever: once + 26, k: 2},
    {c: '#8e96a3', from: [2000, 420], jar: [124, -262], t0: once, lever: once + 26, k: 3},
  ];
  const pos = (a: typeof arms[0]): Pt | null => {
    if (f < a.t0) return null;
    const jp = onJar(a.jar[0] * JS / 2.3, a.jar[1] * JS / 2.3);
    if (a.lever !== undefined && f < a.lever + 24) {
      const inn = seg(f, a.t0, a.lever);
      const lp: Pt = [leverPt[0] + 80 + (a.k === 2 ? -20 : 10), leverPt[1] + 10 + 50 * lev(a.lever)];
      return [lerp(a.from[0], lp[0], inn), lerp(a.from[1], lp[1], inn)];
    }
    const lp: Pt = a.lever !== undefined ? [leverPt[0] + 80, leverPt[1] + 10] : jp;
    const t = a.lever !== undefined ? seg(f, a.lever + 24, a.lever + 44) : 1;
    const p: Pt = [lerp(lp[0], jp[0], t), lerp(lp[1], jp[1], t)];
    const l = a.k < 3 ? leave(a.k) : 0;
    return [lerp(p[0], a.from[0], l), lerp(p[1], a.from[1], l)];
  };
  const pulls = lev(add + 22) + lev(once + 26);
  const hands = 1 + (f >= add + 44 ? 1 : 0) + (f >= once + 50 ? 2 : 0) - (leave(0) >= 1 ? 1 : 0) - (leave(1) >= 1 ? 1 : 0) - (leave(2) >= 1 ? 1 : 0);
  const wrong = S.on('wrong') ? S.ease('wrong', 12) : 0;
  return (<>
    <Svg>
      {/* the shelf, which tips at 0 */}
      <g transform={`rotate(${tip * 7},${JX - 360},${JY})`}><rect x={JX - 360} y={JY} width={720} height={28} rx={5} fill={V.wood} /><rect x={JX - 360} y={JY + 24} width={720} height={10} fill={V.woodD} /></g>
      {tip <= 0 ? <rect x={WX - 10} y={WY + 120} width={20} height={JY - 170 * JS - WY - 120} fill={V.brassD} /> : null}
      <g transform={`translate(${JX + jarDX},${JY + jarDY}) rotate(${jarRot})`}><Jar x={0} y={0} s={JS} /></g>
      {tip <= 0 ? <Wheel x={WX} y={WY} s={1.15} value={val} lever={pulls} red={wrong * (1 - seg(f, still - 100, still - 80))} /> : <g opacity={1}><Wheel x={WX} y={WY} s={1.15} value={0} /></g>}
      {arms.map((a, i) => { const p = pos(a); return p ? <Arm key={i} from={a.from} to={p} color={a.c} w={42} /> : null; })}
    </Svg>
    <H at="why" color={C.blue}>What's wrong with <span style={{fontFamily: mono}}>Rc</span></H>
    <Illus x={100} y={232} t="what could happen" />
    {S.on('once', 50) ? <Lab x={100} y={330} s={32} c={mix(C.text, C.red, wrong)} o={S.ease('once', 12, 50)}>hands on the jar: {Math.max(0, hands)}</Lab> : null}
    {S.on('count') ? <Lab x={100} y={390} s={28} o={S.ease('count', 12)}>a clone adds one, a drop takes one away</Lab> : null}
    {S.on('once', 40) ? <Lab x={100} y={440} s={30} c={C.red} o={S.ease('once', 12, 40) * (1 - S.lin('wrong', 10, 80))}>two pulls at once: one notch</Lab> : null}
    {S.on('still', 20) ? <Lab x={100} y={500} s={32} c={C.red} o={S.ease('still', 12, 20)}>freed while still in use</Lab> : null}
    {S.on('cross') ? <div style={{position: 'absolute', left: 100, top: 580, transform: `rotate(-4deg) scale(${0.7 + 0.3 * S.sp('cross')})`, transformOrigin: 'left center', fontFamily: FONT, fontWeight: 800, fontSize: 34, color: C.red, border: `4px solid ${C.red}`, borderRadius: 10, padding: '4px 16px', opacity: S.ease('cross', 8)}}>Rust refuses this</div> : null}
  </>);
};

// ------------------------------------------------------------------ S0304 Arc
export const S0304: React.FC = () => {
  const S = useS();
  const f = S.f, s = 20, CX = 100, CY = 206;
  const L = COUNTER_RC.split('\n'), F = COUNTER_ARC.split('\n');
  const fold = seg(f, S.at('three'), S.at('three', 24));
  const pA = seg(f, S.at('three', 26), S.at('three', 40)), pB = seg(f, S.at('three', 40), S.at('three', 54));
  const dimP = S.ease('need', 20, 20);
  const keep = [0, 1, 5, 9];
  const lines: MLine[] = [];
  L.forEach((t, i) => {
    const row = i <= 1 ? 0 : i - fold;
    const dim = keep.includes(i) ? 0 : dimP;
    if (i === 0) { lines.push({t, row: 0, o: 1 - fold, key: 'a'}); lines.push({t: F[0], row: 0, o: fold, key: 'b'}); return; }
    if (i === 1) { lines.push({t, row: 1 - fold, o: 1 - fold, key: 'c'}); return; }
    if (i === 5 || i === 9) {
      const p = i === 5 ? pA : pB, c = t.indexOf('Rc');
      if (p >= 1) { lines.push({t: F[i - 1], row, key: 'f' + i}); return; }
      lines.push({t: t.slice(0, c), row, key: 'p' + i});
      lines.push({t: 'A', row, dx: c, o: p, lift: (1 - p) * 40, c: C.teal, key: 'A' + i});
      lines.push({t: 'R', row, dx: c + p, o: 1 - p, c: C.teal, key: 'R' + i});
      lines.push({t: 'r', row, dx: c + p, o: p, c: C.teal, key: 'r' + i});
      lines.push({t: 'c', row, dx: c + 1 + p, c: C.teal, key: 'cc' + i});
      lines.push({t: t.slice(c + 2), row, dx: c + 2 + p, key: 's' + i});
      return;
    }
    lines.push({t, row, dim, key: 'l' + i});
  });
  // the wheel, from the last slide, with two hands pulling together
  const WX = 1360, WY = 430, d0 = S.at('div');
  const val = 2 + seg(f, d0 + 30, d0 + 40) + seg(f, d0 + 50, d0 + 60);
  const lev = seg(f, d0 + 22, d0 + 30) * (1 - seg(f, d0 + 60, d0 + 70));
  const inn = seg(f, d0, d0 + 22);
  const handA: Pt = [lerp(2000, WX + 300, inn), lerp(260, WY + 10 + 60 * lev, inn)], handB: Pt = [lerp(2000, WX + 330, inn), lerp(640, WY + 40 + 60 * lev, inn)];
  const meter = S.on('cost') ? S.ease('cost', 14) : 0;
  return (<>
    <H at="need" color={C.blue}><span style={{fontFamily: mono}}>Arc</span>: an atomic count</H>
    <CodeBox x={CX} y={CY} s={s} w={740} rows={24 - fold} lines={lines} />
    {S.on('div') ? <Svg>
      <Wheel x={WX} y={WY} s={1.3} value={val} lever={lev} />
      <Arm from={[2000, 200]} to={handA} color={C.orange} />
      <Arm from={[2000, 700]} to={handB} color={C.blue} />
    </Svg> : null}
    {S.on('a') ? <Lab x={1000} y={210} s={34} c={C.text} o={S.ease('a', 12)}><span style={{fontFamily: mono, color: C.teal}}>A</span>rc: <span style={{color: C.gold}}>atomic</span> reference counting</Lab> : null}
    {S.on('div', 64) ? <Lab x={1060} y={WY + 160} s={28} w={640} center o={S.ease('div', 12, 64)}>two pulls, two notches: each change is one step that can't be divided</Lab> : null}
    {meter > 0 ? <div style={{position: 'absolute', left: 1080, top: 790, opacity: meter, display: 'flex', alignItems: 'center', gap: 22}}>
      <svg width={150} height={100} viewBox="-75 -80 150 100">
        <path d="M-64,0 A64,64 0 0 1 64,0" fill="none" stroke="#3a404d" strokeWidth={12} />
        <path d="M-64,0 A64,64 0 0 1 64,0" fill="none" stroke={C.gold} strokeWidth={12} strokeDasharray={`${201 * 0.18 * (seg(f, S.at('cost', 10), S.at('cost', 18)) + seg(f, S.at('cost', 26), S.at('cost', 34)))} 400`} />
        <line x1={0} y1={0} x2={-60 * Math.cos(Math.PI * 0.18 * (seg(f, S.at('cost', 10), S.at('cost', 18)) + seg(f, S.at('cost', 26), S.at('cost', 34))))} y2={-60 * Math.sin(Math.PI * 0.18 * (seg(f, S.at('cost', 10), S.at('cost', 18)) + seg(f, S.at('cost', 26), S.at('cost', 34))))} stroke={C.text} strokeWidth={5} strokeLinecap="round" />
        <circle r={9} fill={C.text} />
      </svg>
      <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text, width: 520}}>a little cost at every turn<div style={{fontSize: 26, color: C.dim, marginTop: 6}}>one thread? <span style={{fontFamily: mono, color: C.teal}}>Rc</span> doesn't pay it</div></div>
    </div> : null}
    {meter > 0 ? <Illus x={1080} y={750} t="illustration" o={meter} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0305 Ten
export const S0305: React.FC = () => {
  const S = useS();
  const f = S.f;
  // the corridor from above
  const CY0 = 250, CY1 = 560, DOORX = 1480, PLATE: Pt = [1420, 268];
  const qx = (i: number) => 1300 - i * 118, QY = 420;
  // ten visits, quicker and quicker
  const starts: number[] = []; let t = S.at('each', -40), d = 44;
  for (let i = 0; i < 10; i++) { starts.push(t); t += d; d = Math.max(16, d * 0.84); }
  const durs = starts.map((s0, i) => (i < 9 ? starts[i + 1] : s0 + 18) - s0);
  const cyc = (i: number) => cl01((f - starts[i]) / durs[i]);
  let key: Pt = PLATE, keyOut = false;
  const kp = (i: number): {x: number; y: number} => {
    const c = cyc(i), sx = qx(i), sy = QY;
    if (c <= 0) return {x: sx, y: sy};
    if (c >= 1) return {x: sx, y: sy + 0};
    // to the plate, through the door to the jar, back
    const leg = c < 0.5 ? smooth(c / 0.5) : 1 - smooth((c - 0.5) / 0.5);
    return {x: lerp(sx, 1660, leg), y: lerp(sy, 405, leg)};
  };
  for (let i = 0; i < 10; i++) { const c = cyc(i); if (c > 0.05 && c < 0.95) { const p = kp(i); key = [p.x + 30, p.y - 10]; keyOut = true; } }
  const visits = starts.filter((s0, i) => f >= s0 + durs[i]).length;
  const bar = (k: number) => S.on('part', k * 7) ? cl01((f - S.at('part', k * 7)) / 12) : 0;
  const BX = 240, BY = 690, BS = 1.0;
  return (<>
    <Svg>
      {/* plan view: corridor, the room at its end, the plate */}
      <rect x={80} y={CY0 - 30} width={1760} height={CY1 - CY0 + 60} rx={8} fill={V.wallD} />
      <rect x={100} y={CY0} width={DOORX - 100} height={CY1 - CY0} fill={V.floor} />
      {Array.from({length: 12}, (_, i) => <line key={i} x1={100 + i * 120} y1={CY0} x2={100 + i * 120} y2={CY1} stroke={V.floorL} strokeWidth={2} />)}
      <rect x={DOORX + 20} y={CY0} width={1820 - DOORX - 20} height={CY1 - CY0} fill="#3e2c1b" />
      <rect x={DOORX + 20} y={CY0} width={1820 - DOORX - 20} height={CY1 - CY0} fill={V.warm} opacity={0.12} />
      <rect x={1740} y={CY0 + 40} width={60} height={230} fill={V.wood} />
      <circle cx={1770} cy={405} r={34} fill="#cfe4ec" fillOpacity={0.3} stroke="#cfe4ec" strokeWidth={3} /><circle cx={1770} cy={405} r={22} fill={V.brass} />
      <rect x={DOORX} y={CY0} width={20} height={80} fill={V.frame} /><rect x={DOORX} y={CY1 - 80} width={20} height={80} fill={V.frame} />
      <rect x={PLATE[0] - 30} y={CY0 - 30} width={60} height={30} fill={V.steel} />
      <Cord pts={[[PLATE[0] - 10, CY0 - 8], key]} rest={50} s={0.9} />
      <g transform={`translate(${key[0]},${key[1]}) rotate(${keyOut ? -70 : 0}) scale(0.55)`}><KeyShape /></g>
      {/* keepers seen from above: hood, shoulders */}
      {Array.from({length: 10}, (_, i) => { const p = kp(i), done = f >= starts[i] + durs[i]; const col = i % 2 ? C.blue : C.orange; return <g key={i} transform={`translate(${p.x},${p.y})`} opacity={done ? 0.55 : 1}>
        <ellipse cx={4} cy={8} rx={56} ry={40} fill="#000" opacity={0.3} />
        <ellipse cx={14} cy={-34} rx={16} ry={13} fill={dk(col, 0.15)} /><ellipse cx={14} cy={34} rx={16} ry={13} fill={dk(col, 0.15)} />
        <circle cx={30} cy={-36} r={9} fill={V.glove} /><circle cx={30} cy={36} r={9} fill={V.glove} />
        <path d="M-40,-30 Q-50,0 -40,30 Q-10,46 18,36 Q34,0 18,-36 Q-10,-46 -40,-30 Z" fill={col} />
        <path d="M-40,-30 Q-50,0 -40,30 Q-24,38 -8,38 Q-20,0 -8,-38 Q-24,-38 -40,-30 Z" fill={dk(col, 0.22)} />
        <circle cx={6} cy={0} r={24} fill="#d9d2c4" /><circle cx={4} cy={0} r={17} fill={dk(col, 0.35)} /><circle cx={12} cy={0} r={8} fill={V.skin} />
      </g>; })}
    </Svg>
    <Svg>
      <g transform={`translate(${BX},${BY}) scale(${BS})`}>
        <PlantingBoard x={0} y={0} />
        {Array.from({length: 10}, (_, i) => {
          const land = starts[i] + durs[i], [hx, hy] = holeAt(0, 0, i);
          if (f < land) return null;
          const tt = cl01((f - land) / 10), b = bar(i);
          return <g key={i}>
            {b < 1 ? <Seed x={hx} y={lerp(-80, hy - 2, tt * tt)} rot={10} s={1.5} o={1 - b} /> : null}
          </g>;
        })}
        {Array.from({length: 10}, (_, i) => { const b = bar(i); if (b <= 0) return null; const w = (BOARD.w - 40) / 10; return <rect key={'b' + i} x={20 + i * w} y={lerp(-160, BOARD.h / 2 - 26, b * b)} width={w - 2} height={52} rx={i === 0 ? 10 : i === 9 ? 10 : 2} fill={C.gold} stroke={dk(C.gold, 0.35)} strokeWidth={3} />; })}
      </g>
      {S.on('total') ? <Tx x={BX + BOARD.w * BS / 2} y={BY + BOARD.h * BS + 56} s={34} c={C.gold} o={S.ease('total', 12)}>total</Tx> : null}
    </Svg>
    <H at="prints" color={C.blue}>Ten</H>
    <Lab x={100} y={CY1 + 40} s={26} o={S.ease('each', 12)}>locks: {visits} of 10, never two at once</Lab>
    <TerminalCard x={1420} y={700} s={30} at="prints" cmd="" w={420} lines={[{t: RESULT_10, at: 'prints', d: 8}]} />
    {S.on('prints', 10) ? <Lab x={1424} y={846} s={24} o={S.ease('prints', 12, 10)}>200 runs, 200 times 10</Lab> : null}
    {S.on('part') ? <Lab x={1420} y={890} w={440} s={26} c={C.text} o={S.ease('part', 12) * (1 - S.lin('atomic', 10))}>split a job: each thread adds its part</Lab> : null}
    {S.on('atomic') ? <Lab x={1420} y={890} w={440} s={26} c={C.text} o={S.ease('atomic', 12)}>just a number? atomic number types are simpler than a mutex</Lab> : null}
    {S.on('small') ? <Lab x={100} y={950} s={26} c={C.dim} o={S.ease('small', 12)}>here a number keeps the example small</Lab> : null}
  </>);
};
