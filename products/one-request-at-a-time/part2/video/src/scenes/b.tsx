// "Where we start": the single-threaded server, then threads in one picture.
import React from 'react';
import {C, FONT, H, Svg, useS, rgba} from '../kit';
import {Illus, Lab} from '../motifs';
import {RustCard, rustGeom, ADV} from '../rustkit';
import {Token} from '../shop';
import {lerp, cl01, smooth, mono, CREAM, SPAWNED, Tx, Say} from '../world';
import {MAIN_ONE, HC_A, HC_B, HC_FOLD, SPAWN_ILL} from '../code';

// ------------------------------------------------------------------ S0101 The server so far
// main top right, handle_connection bottom left (22 px both; side by side they'd be 1,840 px wide).
const CS = 22, LHp = CS * 1.5, CW = CS * ADV;
const longest = (t: string) => Math.max(...t.split('\n').map(l => l.length));
const HC = HC_A + '\n' + HC_B + '\n\u200b';            // the last row holds the fold chip
const MW = Math.round(longest(MAIN_ONE) * CW + 32 + 18), HW = Math.round(Math.max(longest(HC_A), longest(HC_B)) * CW + 32 + 18);
const MX = 1860 - MW, MY = 186, HX = 60, HY = 556;
const MG = rustGeom(MX, MY, CS), HG = rustGeom(HX, HY, CS);
const FOLD_ROW = 11;
const FOLD_TXT = HC_FOLD.trim();
const FOLD_W = Math.round(FOLD_TXT.length * 12.4 + 40);
const FOLD_X = HX + 32 + 4 * CW;                        // indented like the body
type Stop = {f: number; k: 'm' | 'h'; r: number; n?: number};
/** The bar: where it sits at frame f, easing between stops. */
const barAt = (f: number, stops: Stop[], mv = 12) => {
  const box = (s: Stop) => {
    const G = s.k === 'm' ? MG : HG, X = s.k === 'm' ? MX : HX, W = s.k === 'm' ? MW : HW;
    return {x: X + 8, y: G.lineTop(s.r), w: W - 16, h: (s.n ?? 1) * LHp};
  };
  let cur = box(stops[0]);
  for (let i = 1; i < stops.length; i++) {
    if (f < stops[i].f) break;
    const a = box(stops[i - 1]), b = box(stops[i]), t = smooth((f - stops[i].f) / mv);
    cur = {x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), w: lerp(a.w, b.w, t), h: lerp(a.h, b.h, t)};
  }
  return cur;
};
export const S0101: React.FC = () => {
  const S = useS();
  const sl = S.at('sleep');
  const fill0 = sl + 22, fill1 = sl + 72;                // the bar waits on thread::sleep, filling
  const stops: Stop[] = [
    {f: S.at('main'), k: 'm', r: 1},
    {f: S.at('loop'), k: 'm', r: 3},
    {f: S.at('hc'), k: 'm', r: 5},
    {f: S.at('hc', 16), k: 'h', r: 0},
    {f: S.at('reads'), k: 'h', r: 1, n: 2},
    {f: S.at('chooses'), k: 'h', r: 3, n: 8},
    {f: S.at('writes'), k: 'h', r: FOLD_ROW},
    {f: sl, k: 'h', r: 3},
    {f: sl + 10, k: 'h', r: 5},
    {f: sl + 18, k: 'h', r: 6},
    {f: fill1 + 4, k: 'h', r: 7},
    {f: fill1 + 14, k: 'h', r: FOLD_ROW},
    {f: fill1 + 26, k: 'm', r: 3},
  ];
  const bar = barAt(S.f, stops);
  const barO = S.ease('main', 10) * (1 - S.lin('all', 16, 10));
  const fill = S.f >= fill0 && S.f < fill1 + 6 ? cl01((S.f - fill0) / (fill1 - fill0)) : 0;
  const dial = 5 * cl01((S.f - fill0) / (fill1 - fill0));
  const tokO = S.ease('sleep', 10, 14) * (1 - S.lin('all', 12));
  // the bar's whole path, drawn as one cream line on "the main thread"
  const gm = MX + 16, gh = HX + 16;
  const r3 = MG.lineY(3), r5 = MG.lineY(5), h0 = HG.lineY(0), h11 = HG.lineY(FOLD_ROW);
  const forEnd = MX + 32 + longest(MAIN_ONE.split('\n')[3]) * CW + 18;
  const segs: [number, number][][] = [
    [[gm, r3], [gm, r5], [HX + 16, r5], [gh, h0], [gh, h11 - 18]],
    [[FOLD_X + FOLD_W + 4, h11], [1840, h11], [1840, r3], [forEnd + 6, r3]],
  ];
  const lens = segs.map(sg => sg.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - sg[i][0], p[1] - sg[i][1]), 0));
  const tot = lens[0] + lens[1];
  const drawn = S.ease('all', 30) * tot;
  const chipLit = cl01((drawn - lens[0]) / 30);
  return (<>
    <H at="first">The server so far</H>
    <RustCard code={MAIN_ONE} x={MX} y={MY} s={CS} w={MW} at="first" />
    <RustCard code={HC} x={HX} y={HY} s={CS} w={HW} at="first" d={8}
      hl={[{line: 4, at: 'ok', color: C.green}, {line: 9, at: 'nf', color: C.red}]}>
      <div style={{position: 'absolute', left: FOLD_X - HX, top: HG.lineTop(FOLD_ROW) - HY + 3, width: FOLD_W, height: LHp - 6, borderRadius: 9, border: `2px dashed ${chipLit > 0 ? rgba(CREAM, 0.5 + 0.5 * chipLit) : rgba(C.slate, 0.7)}`, background: rgba(C.slate, 0.12), display: 'flex', alignItems: 'center', padding: '0 14px', boxSizing: 'border-box', fontFamily: FONT, fontSize: 21, fontWeight: 600, color: C.dim, whiteSpace: 'nowrap'}}>{FOLD_TXT}</div>
    </RustCard>
    <Illus x={HX + HW + 24} y={HY + 6} t="trimmed" o={S.ease('first', 12, 8)} />
    {/* the bar: one request's trip */}
    {S.on('main') ? <div style={{position: 'absolute', left: bar.x, top: bar.y, width: bar.w, height: bar.h, opacity: barO, borderRadius: 7, background: rgba(C.gold, 0.16), borderLeft: `6px solid ${C.gold}`, boxShadow: `0 0 18px ${rgba(C.gold, 0.25)}`, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${fill * 100}%`, background: rgba(C.gold, 0.32)}} />
    </div> : null}
    {/* five seconds on the sleep line */}
    {tokO > 0 ? <svg style={{position: 'absolute', left: HX + 32 + 52 * CW, top: HG.lineY(6) - 22, overflow: 'visible'}} width={44} height={44} viewBox="-22 -22 44 44" opacity={tokO}><Token x={0} y={0} r={20} kind="sleep" dial={dial} /></svg> : null}
    <Svg>
      {segs.map((sg, i) => {
        const before = i === 0 ? 0 : lens[0];
        const here = cl01((drawn - before) / lens[i]) * lens[i];
        if (here <= 0) return null;
        return <path key={i} d={'M' + sg.map(p => p.join(',')).join(' L')} fill="none" stroke={CREAM} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={`${here} ${lens[i] + 10}`} />;
      })}
      {drawn >= tot - 2 ? <polygon points="0,0 18,-10 18,10" fill={CREAM} transform={`translate(${forEnd},${r3})`} /> : null}
    </Svg>
    <Say x={1080} y={720} at="all" d={20} s={38} c={CREAM}>all of it: the main thread</Say>
  </>);
};

// ------------------------------------------------------------------ S0102 Threads, briefly
const Y0 = 500, Y1 = 720, X0 = 140;
const SPD = 2.24;                                      // px per frame: both lines run on the same clock
const CCW = Math.round(SPAWN_ILL.length * 34 * ADV + 72);
const CC = {x: Math.round((1920 - CCW) / 2), y: 214, w: CCW};
export const S0102: React.FC = () => {
  const S = useS();
  const X = (f: number) => X0 + (Math.min(S.f, f) - 4) * SPD;
  const fs = S.at('spawn'), fo = S.at('out', 10);
  const head = X(S.f);
  const creamEnd = S.f < fo ? head : X(fo);
  const xs = X(fs);                                    // the split point
  const orangeHead = S.f < fs ? xs : head;
  // the orange line leaves the cream one in a curve, then runs level
  const bend = 140;
  const branch = (x: number) => `M${xs},${Y0} C${xs + 60},${Y0} ${xs + 40},${Y1} ${xs + bend},${Y1} L${Math.max(xs + bend, x)},${Y1}`;
  const bp = S.ease('spawn', 24);
  const brLen = 260 + Math.max(0, orangeHead - xs - bend);
  // the closure card rides just behind the orange head
  const cardW = 230, cardH = 64;
  const cardP = S.ease('clo', 18);
  const ride = smooth(cl01((S.f - S.at('clo')) / (S.at('vals', -16) - S.at('clo'))));   // down from the call to the new line
  const cardX = lerp(CC.x + 32 + SPAWN_ILL.indexOf('||') * 34 * ADV - 20, Math.max(xs + bend + 10, orangeHead - cardW - 16), ride);
  const cardY = lerp(286, Y1 - cardH - 14, ride);
  // the value sits on the cream line until the closure owns it
  const vx0 = xs - 270, vy0 = Y0 - 58;
  const own = smooth(cl01((S.f - S.at('own')) / 30));
  const vx = lerp(vx0, cardX + cardW - 128, own), vy = lerp(vy0, cardY - 46, own);
  const vO = S.ease('vals', 14);
  const clipO = S.ease('vals', 12, 12) * (1 - own);
  const nowO = S.ease('sev', 14);
  const ended = S.f >= fo;
  const codeCard = CC;
  const mv = SPAWN_ILL.indexOf('move'), cl = SPAWN_ILL.indexOf('move ||'), ce = SPAWN_ILL.length - 1;
  return (<>
    <H at="thr">Threads, briefly</H>
    <RustCard code={SPAWN_ILL} x={codeCard.x} y={codeCard.y} w={CCW} s={34} at="spawn" border={SPAWNED}
      hl={[{line: 0, at: 'clo', from: cl, to: ce, color: SPAWNED}, {line: 0, at: 'own', from: mv, to: mv + 4, color: C.teal}]} />
    <Illus x={codeCard.x + CCW + 20} y={codeCard.y + 26} o={S.ease('spawn', 12)} />
    <Svg>
      {/* the clock both lines run on */}
      {nowO > 0 ? <g opacity={nowO}>
        <line x1={head} y1={Y0 - 90} x2={head} y2={Y1 + 70} stroke={C.slate} strokeWidth={2} strokeDasharray="8 8" />
        <Tx x={head} y={Y1 + 104} s={24} c={C.dim}>now</Tx>
      </g> : null}
      {/* main: one cream line */}
      <line x1={X0} y1={Y0} x2={creamEnd} y2={Y0} stroke={CREAM} strokeWidth={8} strokeLinecap="round" />
      {!ended ? <circle cx={creamEnd} cy={Y0} r={11} fill={CREAM} /> : <rect x={creamEnd - 3} y={Y0 - 22} width={6} height={44} rx={3} fill={CREAM} />}
      <Tx x={X0} y={Y0 - 30} s={28} a="start" c={CREAM} o={S.ease('thr', 14)}>main thread</Tx>
      {/* the new one */}
      {bp > 0 ? <g>
        <path d={branch(orangeHead)} fill="none" stroke={SPAWNED} strokeWidth={8} strokeLinecap="round" strokeDasharray={`${brLen * bp} ${brLen + 20}`} />
        {bp >= 1 ? <circle cx={Math.max(xs + bend, orangeHead)} cy={Y1} r={11} fill={SPAWNED} /> : null}
        <circle cx={xs} cy={Y0} r={13} fill={C.bg} stroke={SPAWNED} strokeWidth={5} />
        <Tx x={xs} y={Y0 - 28} s={26} m c={SPAWNED} o={bp}>spawn</Tx>
        <Tx x={xs + bend + 10} y={Y1 + 46} s={28} a="start" c={SPAWNED} o={cl01(bp * 2 - 1)}>new thread</Tx>
      </g> : null}
      {/* "uses values from the code around it": a dashed clip while it's only borrowed */}
      {clipO > 0 ? <line x1={vx0 + 64} y1={vy0 + 44} x2={cardX + 40} y2={cardY} stroke={C.teal} strokeWidth={3} strokeDasharray="7 7" opacity={clipO} /> : null}
      {ended ? <Tx x={creamEnd} y={Y0 - 34} s={26} c={CREAM}>ends</Tx> : null}
    </Svg>
    {/* the closure card */}
    {cardP > 0 ? <div style={{position: 'absolute', left: cardX, top: cardY, width: cardW, height: cardH, opacity: cardP, borderRadius: 12, background: '#1b1712', border: `2px solid ${SPAWNED}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 28, color: '#f5e7d6', boxShadow: '0 10px 24px rgba(0,0,0,0.4)'}}>{'|| { … }'}</div> : null}
    {/* the value it uses */}
    {vO > 0 ? <div style={{position: 'absolute', left: vx, top: vy, width: 128, height: 44, opacity: vO, borderRadius: 10, background: rgba(C.teal, 0.16), border: `2px solid ${C.teal}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 24, color: C.teal}}>stream</div> : null}
    <Lab x={vx0 - 20} y={vy0 - 44} s={24} c={C.dim} o={vO * (1 - own)}>a value nearby</Lab>
    <Say x={X0} y={860} at="own" d={16} s={32} c={C.teal}>move: the closure owns what it uses</Say>
    <Say x={X0} y={910} at="out" d={14} s={32} c={SPAWNED}>the new thread can outlive the code that started it</Say>
  </>);
};
