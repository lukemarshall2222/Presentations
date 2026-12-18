// "Workers": zero threads, somewhere to keep them, a worker per thread (hue).
import React from 'react';
import {hue} from '@remotion/effects/hue';
import {C, FONT, H, Svg, useS, rgba} from '../kit';
import {R} from '../palette';
import {RustCard, TerminalCard, rustGeom, ADV} from '../rustkit';
import {Fx, Lab, Illus} from '../motifs';
import {Person} from '../shop';
import {lerp, cl01, smooth, path, mono, Say, Hl, CREAM, SPAWNED, WK, mix, IdGuard} from '../world';
import {LOOP_POOL, NEW_ZERO, NEW_ASSERT, PANIC_ZERO, DOCS_VIEW, POOL_THREADS, WITH_CAP, WORKER_DEF, WORKERS_LOOP} from '../code';

// ------------------------------------------------------------------ S0501 Zero threads
const DS = 30, DX = 90, DY = 236, DIAL_R = 25, SLOT_W = 2 * 25 + 14; // the digit's slot is widened to hold its dial
const L4 = LOOP_POOL.split('\n')[0];                       // let pool = ThreadPool::new(4);
const DIAL_COL = L4.indexOf('4');
const NA = NEW_ASSERT.split('\n');
const NEW_FN = NA.slice(7).join('\n');                     // fn new … }, without its doc comment
const AS = 24, AX = 980;
const AW = Math.round(Math.max(...NA.map(l => l.length)) * AS * ADV + 56);
const AY_FULL = 226, ROWH = AS * 1.5;
const AY_FN = AY_FULL + 7 * ROWH;                          // the short card sits where the long one's fn rows will be
const AG = rustGeom(AX, AY_FULL, AS, 'src/lib.rs');
/** A rotary dial standing in for one digit. */
const RotDial: React.FC<{x: number; y: number; r: number; v: number; turn: number; red?: number}> = ({x, y, r, v, turn, red = 0}) => (
  <g transform={`translate(${x},${y})`}>
    <circle r={r} fill="#20242d" stroke={mix(C.gold, C.red, red)} strokeWidth={3} />
    {Array.from({length: 10}, (_, k) => { const a = (k * 36 - 90 + turn) * Math.PI / 180; return <circle key={k} cx={Math.cos(a) * (r - 7)} cy={Math.sin(a) * (r - 7)} r={2.4} fill={C.dim} />; })}
    <text y={r * 0.36} textAnchor="middle" fontFamily={mono} fontSize={r * 1.05} fontWeight={700} fill={mix(C.gold, C.red, red)}>{v}</text>
  </g>
);
export const S0501: React.FC = () => {
  const S = useS();
  const z = S.at('zero');
  const clicks = [0, 1, 2, 3].map(k => z + 12 + k * 12);
  const v = 4 - clicks.filter(f => S.f >= f).length;
  const turn = clicks.reduce((a, f) => a - 36 * smooth(cl01((S.f - f) / 6)), 0);
  const panicP = S.lin('panic', 10);
  const full = S.ease('head', 16);
  const docs = S.ease('head', 16, 24) * (1 - S.lin('build', 12));
  const choice = S.ease('build', 16, 8);
  const pick = S.ease('here', 14);
  const lineX = DX + 32;
  const dialX = lineX + DIAL_COL * DS * ADV + SLOT_W / 2, dialY = DY + 22 + DS * 0.75;
  const lineW = Math.round((L4.length - 1) * DS * ADV + SLOT_W + 64);
  const [d1, d2, , d4] = DOCS_VIEW.split('|');
  return (<>
    <H at="fill">Zero threads</H>
    {/* the call, with its 4 on a dial */}
    <div style={{position: 'absolute', left: DX, top: DY, width: lineW, height: 44 + DS * 1.5, borderRadius: 18, background: R.code, border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`, opacity: S.ease('fill', 14)}}>
      <div style={{position: 'absolute', left: 32, top: 22, fontFamily: mono, fontSize: DS, lineHeight: `${DS * 1.5}px`, whiteSpace: 'pre'}}>
        <span style={{color: C.violet}}>let</span><span style={{color: C.text}}> pool = </span><span style={{color: C.teal}}>ThreadPool</span><span style={{color: C.text}}>::</span><span style={{color: C.blue}}>new</span><span style={{color: C.text}}>(</span><span style={{display: 'inline-block', width: SLOT_W}} /><span style={{color: C.text}}>);</span>
      </div>
    </div>
    <Svg><g opacity={S.ease('fill', 14)}><RotDial x={dialX} y={dialY} r={DIAL_R} v={v} turn={turn} red={panicP} /></g></Svg>
    <Illus x={DX + lineW + 16} y={DY + 32} t="for example" o={S.ease('zero', 10, 52)} />
    <Say x={DX} y={DY + 112} at="zero" d={54} s={28} c={C.dim}>{NEW_ZERO.replace('let pool = ', '')} compiles: zero is a usize</Say>
    {/* the panic */}
    <TerminalCard x={60} y={400} w={860} s={24} at="panic" d={-6} cmd="cargo run" lines={PANIC_ZERO.split('\n').map(t => ({t, at: 'panic', d: 10, c: C.red}))} />
    {/* new, with its assert; then with its doc comment */}
    <div style={{opacity: 1 - full}}>
      <RustCard code={NEW_FN} x={AX} y={AY_FN} s={AS} w={AW} title="src/lib.rs" at="fill" d={8} lineAt={[undefined, 'assert', undefined, undefined, undefined]} />
    </div>
    {full > 0 ? <div style={{opacity: full}}>
      <RustCard code={NEW_ASSERT} x={AX} y={AY_FULL} s={AS} w={AW} title="src/lib.rs" at="head" hl={[{line: 4, at: 'head', d: 10, color: C.gold}]} />
    </div> : null}
    <Hl x={AX + 10} y={AG.lineTop(8)} w={AW - 20} h={ROWH} at="assert" d={6} color={C.gold} out="panic" />
    <Hl x={AX + 10} y={AG.lineTop(8)} w={AW - 20} h={ROWH} at="panic" color={C.red} out="head" od={20} />
    {/* the doc comment, as generated documentation would set it */}
    {docs > 0 ? <div style={{position: 'absolute', left: 60, top: 650, width: 820, opacity: docs, background: '#eef0f4', borderRadius: 14, padding: '22px 30px', boxSizing: 'border-box', color: '#1d2230', fontFamily: FONT, fontSize: 28, lineHeight: 1.4}}>
      <div>{d1}</div><div>{d2}</div>
      <div style={{fontWeight: 800, fontSize: 32, marginTop: 10, borderBottom: '1px solid #c7ccd6'}}>Panics</div>
      <div style={{marginTop: 6}}>{d4.split(' new ')[0]} <span style={{fontFamily: mono, background: '#dde1e8', borderRadius: 4, padding: '0 4px'}}>new</span> {d4.split(' new ')[1]}</div>
    </div> : null}
    <Illus x={60} y={618} o={docs} />
    {/* the other choice */}
    {choice > 0 ? <div style={{position: 'absolute', left: 60, top: 664, width: 840, opacity: choice, fontFamily: FONT, fontSize: 30, fontWeight: 700, lineHeight: 1.3}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '14px 20px', borderRadius: 14, border: `2.5px solid ${pick > 0 ? mix(C.slate, C.red, pick) : rgba(C.slate, 0.5)}`, boxShadow: pick > 0 ? `0 0 ${24 * pick}px ${rgba(C.red, 0.35)}` : undefined}}>
        <span style={{fontFamily: mono, color: C.blue, width: 110}}>new</span><span style={{color: C.text}}>panics: no threads is a bug</span>
      </div>
      <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '14px 20px', marginTop: 16, borderRadius: 14, border: `2.5px dashed ${rgba(C.slate, 0.5)}`, opacity: 1 - 0.45 * pick}}>
        <span style={{fontFamily: mono, color: C.blue, width: 110}}>build</span><span style={{color: C.dim}}>returns a Result: <span style={{opacity: S.ease('caller', 12)}}>the caller recovers</span></span>
      </div>
    </div> : null}
    <Illus x={60} y={626} t="the other choice: not written" o={choice} />
    <Say x={60} y={890} at="bug" s={32} c={C.red}>a bug should stop the program</Say>
  </>);
};

// ------------------------------------------------------------------ S0502 Somewhere to keep the threads
const PT = {x: 90, y: 226, s: 30};
const PTG = rustGeom(PT.x, PT.y, PT.s, 'src/lib.rs');
const PTL = POOL_THREADS.split('\n');
const PTW = Math.round(Math.max(...PTL.map(l => l.length)) * PT.s * ADV + 56);
const WC = {x: 90, y: 500, s: 30};
const SHELF = {x: 1010, y: 486, slot: 130, h: 100};
/** A shelf of n places, outlined; draw 0..1 draws its strokes on. */
export const Shelf: React.FC<{x: number; y: number; n: number; slot: number; h: number; draw?: number; o?: number; c?: string}> = ({x, y, n, slot, h, draw = 1, o = 1, c = '#c9a27a'}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    <rect x={-8} y={h} width={n * slot + 16} height={14} rx={4} fill={c} opacity={draw} />
    {Array.from({length: n}, (_, k) => <rect key={k} x={k * slot + 6} y={0} width={slot - 12} height={h - 6} rx={10} fill="none" stroke={c} strokeWidth={3} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - draw} />)}
  </g>
);
const RUN = {x: 330, y: 972, s: 0.42}, START_X = 380;
export const S0502: React.FC = () => {
  const S = useS();
  const jhC = PTL[1].indexOf('thread::JoinHandle'), unitC = PTL[1].indexOf('()'), vecC = PTL[1].indexOf('Vec');
  const room = S.ease('room', 20);
  const grow = S.ease('room', 16, 18) * 0.45;
  const now = S.at('now');
  const flash = S.f >= now ? Math.max(0, 1 - (S.f - now) / 10) : 0;
  const runX = path(S.f, [[now + 4, RUN.x], [now + 54, 930]]);
  const runO = 1 - cl01((S.f - (now + 40)) / 14);
  const run1 = S.on('snag') && runO > 0;
  const gunO = S.ease('snag', 12) * (1 - S.lin('empty', 10));
  const baton = S.ease('now', 6, -8);
  const four = S.ease('empty', 16);
  const lanes = [0, 1, 2, 3].map(k => ({x: 300 + k * 150, y: RUN.y}));
  return (<>
    <H at="next">Somewhere to keep the threads</H>
    <RustCard code={POOL_THREADS} x={PT.x} y={PT.y} s={PT.s} w={PTW} title="src/lib.rs" at="next" d={4} />
    <Hl x={PTG.colX(jhC) - 6} y={PTG.lineTop(1)} w={'thread::JoinHandle<()>'.length * PT.s * ADV + 12} h={PT.s * 1.5} at="jh" out="unit" />
    <Hl x={PTG.colX(unitC) - 3} y={PTG.lineTop(1)} w={2 * PT.s * ADV + 6} h={PT.s * 1.5} at="unit" out="vec" color={C.teal} />
    <Hl x={PTG.colX(vecC) - 6} y={PTG.lineTop(1)} w={(PTL[1].length - 1 - vecC) * PT.s * ADV + 12} h={PT.s * 1.5} at="vec" out="snag" color={C.blue} />
    {/* the handle */}
    <Svg>
      {S.on('jh') ? <g opacity={S.ease('jh', 14)} transform={`translate(1010,250)`}>
        <path d="M0,10 L40,-22 L330,-22 Q340,-22 340,-12 L340,32 Q340,42 330,42 L40,42 Z" fill="#2a2f3a" stroke={C.gold} strokeWidth={3} />
        <circle cx={28} cy={10} r={7} fill={C.bg} stroke={C.gold} strokeWidth={2} />
        <text x={70} y={20} fontFamily={mono} fontSize={28} fill={C.text}>JoinHandle&lt;()&gt;</text>
      </g> : null}
    </Svg>
    <Say x={1010} y={316} at="wait" s={28} c={C.text}>wait for the thread to finish</Say>
    <Say x={1010} y={360} at="unit" s={28} c={C.teal}><span style={{fontFamily: mono}}>()</span>: the unit type, nothing returned</Say>
    {/* room for all four at once */}
    <RustCard code={WITH_CAP} x={WC.x} y={WC.y} s={WC.s} at="vec" d={10} />
    <Svg>
      <Shelf x={SHELF.x} y={SHELF.y} n={4} slot={SHELF.slot} h={SHELF.h} draw={room} />
      {grow > 0 ? <g opacity={grow}>
        {[1, 2, 4].map((n, i) => { const x0 = 1010 + [0, 120, 320][i]; return <g key={i}><Shelf x={x0} y={634} n={n} slot={44} h={34} />{i < 2 ? <text x={x0 + n * 44 + 30} y={660} fontFamily={FONT} fontSize={22} fill={C.dim} textAnchor="middle">→</text> : null}</g>; })}
      </g> : null}
    </Svg>
    <Lab x={SHELF.x + 4 * SHELF.slot + 34} y={SHELF.y + 30} s={26} c={C.dim} o={room}>4 places, at once</Lab>
    <Lab x={1010 + 520} y={634} s={22} c={C.dim} o={grow * 2}>one at a time, copied each time</Lab>
    <Illus x={1010 + 520} y={668} o={grow * 2} />
    {/* the snag: a runner handed his baton as the gun goes */}
    <Svg>
      <g opacity={S.ease('snag', 14)}>
        <line x1={120} y1={RUN.y + 4} x2={960} y2={RUN.y + 4} stroke={rgba(C.slate, 0.5)} strokeWidth={3} />
        <line x1={START_X} y1={RUN.y - 18} x2={START_X} y2={RUN.y + 14} stroke={CREAM} strokeWidth={4} opacity={0.7 * (1 - four)} />
      </g>
      {gunO > 0 ? <g transform={`translate(190,${RUN.y - 120})`} opacity={gunO}>
        <path d="M0,0 L64,0 L64,-16 L74,-16 L74,6 L20,6 L16,30 L2,30 Z" fill="#545b69" transform="rotate(-24)" />
        {flash > 0 ? <g transform="translate(60,-46)" opacity={flash}><path d="M0,-30 L8,-8 L30,-10 L12,4 L22,26 L0,12 L-22,26 L-12,4 L-30,-10 L-8,-8 Z" fill={C.gold} /></g> : null}
      </g> : null}
      {S.on('snag') && !S.on('empty') && run1 ? <Person x={S.on('now', 4) ? runX : RUN.x} y={RUN.y} s={RUN.s} o={runO} view="side" c={C.slate} walk={S.on('now', 4) ? (S.f - now) / 1.6 : undefined} hr={[70, -170]} lean={S.on('now', 4) ? 10 : 0} /> : null}
      {four > 0 ? lanes.map((l, k) => <Person key={k} x={l.x} y={l.y} s={RUN.s} view="side" c={C.slate} o={four} hl={[60, -140]} hr={[86, -150]} />) : null}
    </Svg>
    {/* the baton: a closure, handed over as the gun fires */}
    {S.on('now', -8) && run1 && !S.on('empty') ? <div style={{position: 'absolute', left: (S.on('now', 4) ? runX : RUN.x) + 20 - (1 - baton) * 90, top: RUN.y - 96 - (1 - baton) * 40, width: 104, height: 36, borderRadius: 8, background: '#1b1712', border: `2px solid ${SPAWNED}`, fontFamily: mono, fontSize: 22, color: '#f5e7d6', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: baton * runO}}>{'|| {…}'}</div> : null}
    <Say x={1000} y={720} at="now" d={10} s={30} c={SPAWNED}>spawn: the code, now, as it starts</Say>
    {four > 0 ? <Lab x={1000} y={766} s={30} c={CREAM} o={four}>we want: start empty, wait for code</Lab> : null}
    <Say x={1000} y={812} at="build" s={30} c={C.gold}>nothing in the standard library: we'll build it</Say>
  </>);
};

// ------------------------------------------------------------------ S0503 A worker per thread (hue)
const WS = 26, WX = 60, WY = 226;
const WL = WORKER_DEF.split('\n');
const WW = Math.round(Math.max(...WL.map(l => l.length)) * WS * ADV + 56);
const WG = rustGeom(WX, WY, WS, 'src/lib.rs');
const BADGE = {y: 520, r: 52, x0: 980, gap: 230};
const HUE_FROM = 215;                                       // every badge starts as worker 0's blue
const HUES = [215, 172, 36, 253];                           // blue, teal, gold, violet (the worker colours' hues)
const turnTo = (k: number) => { let d = HUES[k] - HUE_FROM; if (d > 180) d -= 360; if (d < -180) d += 360; return d; };
export const S0503: React.FC = () => {
  const S = useS();
  const idF = S.at('id');
  const struck = [0, 1, 2, 3].map(k => S.ease(idF + k * 10, 10));
  const turned = [0, 1, 2, 3].map(k => smooth(cl01((S.f - (idF + 48 + k * 8)) / 30)));
  const exact = [0, 1, 2, 3].map(k => cl01((S.f - (idF + 48 + k * 8 + 30)) / 10));
  const tags = [0, 1, 2, 3].map(k => S.ease('jh', 14, k * 6));
  const pv = S.at('priv');
  const inShelf = smooth(cl01((S.f - (pv + 10)) / 34));
  const cover = smooth(cl01((S.f - (pv + 50)) / 24));
  const shelfY = 820, shelfX = 1010, slot = 150;
  const bx = (k: number) => lerp(BADGE.x0 + k * BADGE.gap, shelfX + k * slot + slot / 2, inShelf);
  const by = lerp(BADGE.y, shelfY + 46, inShelf);
  const bs = lerp(1, 0.62, inShelf);
  return (<>
    <H at="so">A worker per thread</H>
    <RustCard code={WORKER_DEF} x={WX} y={WY} s={WS} w={WW} title="src/lib.rs" at="worker" lineAt={WL.map((_, i) => i >= 5 ? S.at('emptycl', -16) : undefined)} />
    <Hl x={WX + 10} y={WG.lineTop(1)} w={WW - 20} h={WS * 1.5} at="id" out="jh" />
    <Hl x={WX + 10} y={WG.lineTop(2)} w={WW - 20} h={WS * 1.5} at="jh" out="emptycl" />
    <Hl x={WG.colX(WL[7].indexOf('|| {}')) - 6} y={WG.lineTop(7)} w={5 * WS * ADV + 12} h={WS * 1.5} at="emptycl" out="priv" color={SPAWNED} />
    <Hl x={WX + 10} y={WG.lineTop(0)} w={WW - 20} h={WS * 1.5} at="priv" out="loop" color={C.teal} />
    <Say x={WX} y={WY + 46 + 44 + WL.length * WS * 1.5 + 20} at="priv" s={28} c={C.teal}>no <span style={{fontFamily: mono}}>pub</span>: private to the library</Say>
    {/* the loop that makes them */}
    <RustCard code={WORKERS_LOOP} x={980} y={226} s={28} at="loop" border={C.blue} />
    <Say x={980} y={412} at="vec" s={28} c={C.dim}>one Worker per id, kept in a vector</Say>
    {/* the badges: struck plain, then each turned round the colour wheel to its own colour */}
    {[0, 1, 2, 3].map(k => {
      if (struck[k] <= 0) return null;
      const x = bx(k), y = by, r = BADGE.r * bs, box = Math.ceil(2 * r + 16);
      return (
        <React.Fragment key={k}>
          {tags[k] > 0 && inShelf < 1 ? <svg style={{position: 'absolute', left: x - 120, top: y + r - 4, overflow: 'visible', opacity: tags[k] * (1 - inShelf)}} width={240} height={110}>
            <line x1={120} y1={0} x2={120} y2={40} stroke={C.dim} strokeWidth={2} />
            <rect x={20} y={40} width={200} height={40} rx={8} fill="#2a2f3a" stroke={C.dim} strokeWidth={2} />
            <text x={120} y={67} textAnchor="middle" fontFamily={mono} fontSize={20} fill={C.text}>JoinHandle&lt;()&gt;</text>
          </svg> : null}
          <Fx x={Math.round(x - box / 2)} y={Math.round(y - box / 2)} w={box} h={box} effects={[hue({degrees: turnTo(k) * turned[k]})]} style={{opacity: struck[k]}}>
            <svg width={box} height={box} style={{position: 'absolute', left: 0, top: 0}}>
              <circle cx={box / 2} cy={box / 2} r={r} fill={WK[0]} transform={`scale(1)`} />
              <circle cx={box / 2} cy={box / 2} r={r - 7} fill="none" stroke="#fff" strokeOpacity={0.45} strokeWidth={3} />
            </svg>
          </Fx>
          {/* once turned, the exact worker colour (hue alone lands near it, not on it) */}
          <svg style={{position: 'absolute', left: Math.round(x - box / 2), top: Math.round(y - box / 2), opacity: exact[k] * struck[k]}} width={box} height={box}>
            <circle cx={box / 2} cy={box / 2} r={r} fill={WK[k]} /><circle cx={box / 2} cy={box / 2} r={r - 7} fill="none" stroke="#fff" strokeOpacity={0.45} strokeWidth={3} />
          </svg>
          <div style={{position: 'absolute', left: x - r, top: y - r, width: 2 * r, height: 2 * r, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 52 * bs, fontWeight: 700, color: '#10131a', opacity: struck[k], transform: `scale(${0.6 + 0.4 * struck[k]})`}}>{k}</div>
        </React.Fragment>
      );
    })}
    <Lab x={BADGE.x0 - 60} y={BADGE.y - BADGE.r - 56} s={26} c={C.dim} o={S.ease('id', 12, 70) * (1 - inShelf)}>an id is a colour, from here on</Lab>
    {/* the shelf from before, and a cover over it */}
    <Svg>
      <g opacity={S.ease('priv', 12)}><Shelf x={shelfX} y={shelfY} n={4} slot={slot} h={92} /></g>
      {cover > 0 ? <g>
        <rect x={shelfX - 12} y={shelfY - 10} width={(4 * slot + 24) * cover} height={112} rx={12} fill="#3a3f4b" stroke={C.slate} strokeWidth={2} />
        <text x={shelfX + 2 * slot} y={shelfY + 58} textAnchor="middle" fontFamily={mono} fontSize={34} fill={C.text} opacity={cl01(cover * 2 - 1)}>ThreadPool</text>
      </g> : null}
    </Svg>
    {/* when the operating system can't make a thread */}
    <Say x={980} y={474} at="os" s={28} c={C.text}>no thread from the operating system: <span style={{fontFamily: mono, color: C.blue}}>spawn</span> panics</Say>
    <Say x={980} y={518} at="builder" s={28} c={C.green}><span style={{fontFamily: mono}}>thread::Builder</span>'s spawn returns a Result</Say>
  </>);
};
