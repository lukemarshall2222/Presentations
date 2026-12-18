// "Cold open" and "Two things at once".
import React from 'react';
import {C, FONT, H, In, Svg, useS, rgba, interpolate, CL, rnd} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, termGeom, rustGeom} from '../rustkit';
import {Lab, Illus} from '../motifs';
import {RunMark, TermTabs, TH} from '../marks';
import {Crew, Land, LogEnd, Log, NearBank, Tx, Water, mono, mix, lerp, seg, smooth, cl01, dk, lt, useUid, WOOD, WOODD, BARK, BARKD, BURN, PLANK, PLANKD, IRON, IROND} from '../world';
import {SPAWN_MAIN, SPAWN_A, SPAWN_B, SPAWN_C, E0373_LINE} from '../code';

export const colOf = (l: string) => /main thread/.test(l) ? TH.main : TH.one;

// ------------------------------------------------------------------ S0001 One program, three answers
export const S0001: React.FC = () => {
  const S = useS();
  const s = 22, X = [60, 687, 1314], Y = 300, W = 547;
  const runs = [SPAWN_A, SPAWN_B, SPAWN_C].map(t => t.split('\n'));
  const cue = ['run', 'again', 'third'];
  const go = seg(S.f, S.at('run', -14), S.at('run', 8));
  const tr = (g: number) => S.ease('diff', 26, g * 16), cross = S.ease('diff', 16, 44), pulse = S.on('nobody') ? 0.5 + 0.5 * Math.cos((S.f - S.at('nobody')) / 7) : 0.4;
  const geo = X.map(x => termGeom(x, Y, s));
  const g0 = rustGeom(0, 0, 28);
  const legend = S.ease('two', 14);
  return (<>
    {go < 1 ? <div style={{position: 'absolute', inset: 0, opacity: 1 - go, transform: `scale(${1 - 0.3 * go}) translateY(${-160 * go}px)`}}>
      <RustCard x={430} y={240} s={28} code={SPAWN_MAIN}>
        <RunMark geom={g0} steps={[{at: 18, line: 0}, {at: 34, line: 1}, {at: 50, line: 8}, {at: 64, line: 9}, {at: 78, line: 10}, {at: 92, line: 9}, {at: 104, line: 10}]} />
        <RunMark geom={g0} color={TH.one} steps={[{at: 54, line: 2}, {at: 68, line: 3}, {at: 82, line: 4}, {at: 96, line: 3}, {at: 108, line: 4}]} />
      </RustCard>
    </div> : null}
    {S.on('run') ? <Lab x={0} w={1920} center y={200} s={34} c={C.text} o={S.ease('run', 12)}>three runs of the same program; yours will differ</Lab> : null}
    {runs.map((L, k) => S.on(cue[k]) ? (
      <TerminalCard key={k} x={X[k]} y={Y} w={W} s={s} at={cue[k]} rows={10} cmd="cargo run" cmdAt={S.at(cue[k], -4)} title={`run ${k + 1}`}
        lines={L.map((t, i) => ({t, at: cue[k], d: 12 + i * (k === 2 ? 4 : 3)}))}>
        <TermTabs geom={termGeom(0, 0, s)} tabs={L.map((t, i) => ({row: i + 1, color: colOf(t), at: cue[k], d: 12 + i * (k === 2 ? 4 : 3)}))} />
      </TerminalCard>) : null)}
    <Svg>
      {[0, 1].map(k => runs[k].map((t, i) => {
        const j = runs[k + 1].indexOf(t), p = tr(k); if (p <= 0) return null;
        const y0 = geo[k].lineY(i + 1), x0 = geo[k].colX(t.length) + 10, xe = X[k] + W - 14, x1 = geo[k + 1].colX(0) - 22;
        const crossing = j !== i && j >= 0, col = colOf(t);
        if (j < 0) { // the loose end
          const xx = lerp(x0, X[k + 1] - 20, p);
          return <g key={`${k}${i}`}><path d={`M${x0},${y0} L${xx},${y0}`} stroke={C.gold} strokeWidth={5} strokeLinecap="round" />{p > 0.95 ? <circle cx={X[k + 1] - 20} cy={y0} r={9 + 3 * pulse} fill={C.gold} /> : null}
            {p > 0.95 ? <rect x={geo[k + 1].colX(0) - 14} y={y0 - 14} width={t.length * s * 0.6 + 20} height={28} rx={6} fill="none" stroke={C.gold} strokeOpacity={0.85} strokeWidth={2.5} strokeDasharray="8 7" /> : null}</g>;
        }
        const y1 = geo[k + 1].lineY(j + 1), L = 420, hot = crossing ? cross : 0;
        return <path key={`${k}${i}`} d={`M${x0},${y0} L${xe},${y0} C${xe + 46},${y0} ${x1 - 46},${y1} ${x1},${y1}`} fill="none" stroke={hot ? mix(col, C.gold, hot) : col} strokeOpacity={crossing ? 0.5 + 0.5 * hot : 0.34} strokeWidth={crossing ? 2.5 + 3 * hot : 2.2} strokeDasharray={`${L * p} ${L}`} />;
      }))}
      {cross > 0 ? [0, 1].map(k => <circle key={k} cx={(X[k] + W - 14 + geo[k + 1].colX(0) - 22) / 2} cy={(geo[k].lineY(7) + geo[k].lineY(8)) / 2} r={34 + 5 * pulse} fill="none" stroke={C.gold} strokeOpacity={cross * (0.5 + 0.5 * pulse)} strokeWidth={4} />) : null}
    </Svg>
    {legend > 0 ? <div style={{position: 'absolute', left: 0, width: 1920, top: 790, display: 'flex', justifyContent: 'center', gap: 90, opacity: legend, transform: `translateY(${(1 - legend) * 20}px)`, fontFamily: FONT, fontSize: 34, fontWeight: 700}}>
      {[['the main thread', TH.main], ['the thread it starts', TH.one]].map(([t, c]) => <div key={t} style={{display: 'flex', alignItems: 'center', gap: 18, color: c}}><div style={{width: 10, height: 40, borderRadius: 4, background: c}} />{t}</div>)}
    </div> : null}
    {S.on('nobody') ? <Lab x={0} w={1920} center y={880} s={34} c={C.gold} o={S.ease('nobody', 12)}>no promised order</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0002 Title
const Iron: React.FC<{x: number; y: number; k: number; hot: number; o: number}> = ({x, y, k, hot, o}) => (
  <g transform={`translate(${x},${y}) scale(${k})`} opacity={o}>
    <rect x={-450} y={-96} width={900} height={190} rx={26} fill="#000" opacity={0.4} transform={`translate(${26 * (k - 1) * 6},${40 * (k - 1) * 8})`} />
    <path d="M60,10 L900,620" stroke="#3a3f4a" strokeWidth={48} strokeLinecap="round" /><path d="M52,0 L892,606" stroke="#6b7382" strokeWidth={12} strokeLinecap="round" />
    <rect x={-440} y={-92} width={880} height={184} rx={22} fill="#343944" stroke={mix('#4a515f', '#ff8a3c', hot)} strokeWidth={8} />
    <rect x={-424} y={-76} width={848} height={40} rx={12} fill="#fff" opacity={0.07} />
    <circle cx={60} cy={10} r={54} fill="#4d5462" /><circle cx={60} cy={10} r={30} fill="#2a2e37" />
  </g>
);
export const S0002: React.FC = () => {
  const S = useS(), id = useUid();
  const f = S.f, t0 = S.at('title');
  const down = seg(f, 0, 12), up = seg(f, t0 - 1, t0 + 15);
  const k = 1.22 - 0.22 * down + 0.3 * up;
  const cool = interpolate(f, [t0 + 2, t0 + 74], [0, 1], CL), shown = f >= 11 ? 1 : 0;
  const hit = f >= 11 && f < 20 ? Math.sin((f - 11) / 9 * Math.PI) * 6 : 0;
  return (<>
    <div style={{position: 'absolute', inset: 0, filter: 'blur(13px)', transform: 'scale(1.06)', opacity: 0.75}}><Svg><Land eve={0.7} /><Water flow={300} eve={0.6} /><NearBank eve={0.6} /></Svg></div>
    <Svg>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mix('#ffb15a', '#3a251b', cool)} /><stop offset="1" stopColor={mix('#ff5a1c', '#2b1a13', cool)} /></linearGradient></defs>
      <ellipse cx={980} cy={520} rx={470} ry={450} fill="#000" opacity={0.35} />
      <g transform={`translate(0,${hit})`}>
        <LogEnd x={960} y={490} r={440} rings={15} seed="ttl" />
        {shown ? <g>
          <text x={960} y={526} fontFamily={FONT} fontSize={106} fontWeight={800} textAnchor="middle" fill="none" stroke={mix('#ff9a40', '#8a5a36', cool)} strokeOpacity={0.75} strokeWidth={lerp(22, 9, cool)} strokeLinejoin="round">Sent and Gone</text>
          <text x={960} y={526} fontFamily={FONT} fontSize={106} fontWeight={800} textAnchor="middle" fill={`url(#${id})`}>Sent and Gone</text>
        </g> : null}
      </g>
      {/* smoke */}
      {f > 11 ? Array.from({length: 12}, (_, i) => { const q = ((f - 11 + i * 9) % 60) / 60, a = (1 - q) * 0.2 * (1 - cool * 0.8) * cl01((f - 11) / 8); return <circle key={i} cx={600 + 720 * rnd('sm' + i) + Math.sin(q * 5 + i) * 20} cy={440 - q * 210} r={18 + q * 60} fill="#d8d2c8" opacity={a * 0.5} />; }) : null}
      {up < 1 ? <Iron x={960 + up * 520} y={490 + up * 620 - (1 - down) * 200} k={k} hot={1 - up * 0.3} o={cl01(f / 4)} /> : null}
    </Svg>
    {S.on('sub') ? <Lab x={0} w={1920} center y={952} s={46} wt={600} c={C.text} o={S.ease('sub', 12)}>threads and channels in Rust</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0101 What a thread is
/** A bow saw, its handle at (0,0), blade running to the left and down. */
const BowSaw: React.FC<{x: number; y: number; rot: number; k?: number}> = ({x, y, rot, k = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${k})`}><path d="M0,0 Q-70,-66 -150,-34 L-152,14" stroke="#c8553d" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /><rect x={-152} y={10} width={150} height={9} fill={IRON} /><path d={'M-152,19 ' + Array.from({length: 15}, (_, i) => `l5,6 l5,-6`).join(' ')} fill={IRON} /><rect x={-12} y={-10} width={20} height={34} rx={8} fill="#5d3b25" /></g>
);
const CUT = 36, LOG0 = 250;
/** One stack: a log on a sawbuck, anchored at the outer end, and its cut rounds. done = number of cuts (fractional while sawing). dir 1: free end to the right. */
const Stack: React.FC<{x: number; y: number; dir: number; done: number}> = ({x, y, dir, done}) => {
  const n = Math.floor(done), fr = done - n, L = LOG0 - n * CUT, r = 37, top = y - 150;
  const at = (i: number) => [x + dir * (46 + (i % 2) * 84 + (i === 2 ? 42 : 0)), y - 36 - (i === 2 ? 62 : 0)];
  const ex = x + dir * L;
  return (
    <g>
      {[24, 150].map(q => <g key={q}><path d={`M${x + dir * (q - 34)},${y} L${x + dir * (q + 24)},${top - 8} M${x + dir * (q + 34)},${y} L${x + dir * (q - 24)},${top - 8}`} stroke={PLANKD} strokeWidth={13} strokeLinecap="round" /></g>)}
      <rect x={Math.min(x - dir * 14, ex)} y={top - r} width={L + 14} height={2 * r} rx={5} fill={BARK} /><rect x={Math.min(x - dir * 14, ex)} y={top - r} width={L + 14} height={r * 0.6} rx={5} fill={lt(BARK, 0.14)} />
      {Array.from({length: 12}, (_, i) => { const q = rnd('st' + i) * 190; return q < L - 34 ? <path key={i} d={`M${x + dir * q},${top - 28 + 56 * rnd('su' + i)} h${dir * 28}`} stroke={BARKD} strokeWidth={3} strokeLinecap="round" /> : null; })}
      {/* ends and remaining cut marks */}
      <ellipse cx={ex} cy={top} rx={12} ry={r} fill={WOODD} /><ellipse cx={ex} cy={top} rx={9} ry={r * 0.86} fill={WOOD} />
      {fr > 0.02 ? <rect x={x + dir * (L - CUT) - 2.5} y={top - r - 2} width={5} height={(2 * r) * fr + 2} fill="#1d1410" /> : null}
      {/* rounds: the newest one drops from the end */}
      {Array.from({length: n}, (_, i) => { const [ax, ay] = at(i), k = i === n - 1 ? smooth(Math.min(1, fr * 4 + (done >= 3 ? 1 : 0))) : 1; return <LogEnd key={i} x={lerp(ex + dir * 16, ax, k)} y={lerp(top, ay, k * k)} r={33} rings={4} seed={'rd' + i} />; })}
    </g>
  );
};
/** Number of cuts done for a list of [start, end] work spells. */
const cuts = (f: number, sp: number[][]) => sp.reduce((a, [s, e]) => a + cl01((f - s) / (e - s)), 0);
export const S0101: React.FC = () => {
  const S = useS(), f = S.f;
  const a2 = seg(f, S.at('turns', -16), S.at('turns', 6));
  const box = S.ease('proc', 24, 40), ins = S.ease('inside', 20), thr = S.ease('threads', 14), web = S.ease('web', 14);
  // left picture: one sawyer between two stacks
  const t = S.at('turns', 4), Wk = 36, Mv = 16, per = 2 * (Wk + Mv);
  const A = [0, 1, 2].map(i => [t + i * per, t + i * per + Wk]), B = [0, 1, 2].map(i => [t + Wk + Mv + i * per, t + Wk + Mv + i * per + Wk]);
  const ph = f < t ? 0 : f > B[2][1] ? Wk + Mv + 1 : (f - t) % per;
  const px = ph <= Wk ? 0 : ph <= Wk + Mv ? smooth((ph - Wk) / Mv) : ph <= 2 * Wk + Mv ? 1 : 1 - smooth((ph - 2 * Wk - Mv) / Mv);
  const moving = (ph > Wk && ph < Wk + Mv) || ph > 2 * Wk + Mv, faceR = (ph > Wk && ph <= 2 * Wk + Mv);
  const idle = f > B[2][1] || f < t;
  const t2 = S.at('same', 26), R = [0, 1, 2].map(i => [t2 + i * (Wk + 4), t2 + i * (Wk + 4) + Wk]);
  const step = seg(f, S.at('same', 2), S.at('same', 24));
  const PY = 800;
  /** A sawyer at cut `cx`; fr = how far through the log this cut is. While walking he's at `wx` instead. */
  const sawyer = (cx: number, face: number, fr: number, work: boolean, col: string, wx?: number) => {
    const walking = wx !== undefined, st = work ? Math.sin(f / 2.6) * 15 : 0, k = 0.82, x = walking ? wx : cx - face * 128;
    const hx = 88 + st, hy = -262 + 84 * fr + st * 0.36;
    return <Crew x={x} y={PY} s={k} flip={face < 0} color={col} lean={walking ? 4 : 5 + 10 * fr} walk={walking ? x / 22 : undefined} hand={walking ? [40, -168] : [hx, hy]} hand2={walking ? undefined : [hx + 4, hy + 20]}
      mid={<g transform={`translate(${walking ? 40 : hx},${walking ? -168 : hy}) rotate(${walking ? 62 : 20}) scale(-1,1)`}><BowSaw x={0} y={0} rot={0} k={0.95} /></g>} />;
  };
  const cutX = (dir: number, anchor: number, done: number) => anchor + dir * (LOG0 - (Math.min(2, Math.floor(done)) + 1) * CUT);
  const frOf = (done: number) => done >= 3 ? 1 : done - Math.floor(done);
  const dA = cuts(f, A), dB = cuts(f, B), dR = cuts(f, R);
  const cardP = S.sp('proc', 2);
  const reqs = [['request 1', TH.main], ['request 2', TH.one]] as const;
  return (<>
    <H at="proc">What a thread is</H>
    {a2 < 1 ? <div style={{position: 'absolute', inset: 0, opacity: 1 - a2, transform: `translateY(${-a2 * 80}px) scale(${1 - 0.12 * a2})`}}>
      <Svg>
        {/* the box the system gives it */}
        <g opacity={box}><rect x={360} y={280 } width={1200} height={560} rx={34} fill={rgba(C.blue, 0.05)} stroke={C.blue} strokeWidth={6} strokeDasharray={`${3500 * box} 3600`} /></g>
        {box > 0.5 ? <g opacity={cl01(box * 2 - 1)}><rect x={410} y={252} width={232} height={58} rx={14} fill={C.blue} /><Tx x={526} y={293} s={34} c={C.bg}>process</Tx></g> : null}
        {/* lanes */}
        {[0, 1].map(k => {
          const p = cl01(ins * 1.3 - k * 0.3); if (p <= 0) return null;
          const y = 440 + k * 200, col = k ? TH.one : TH.main, run = ((f - S.at('inside', 10) + k * 23) % 130) / 130, x = 470 + 980 * run;
          return <g key={k} opacity={p}>
            <line x1={470} x2={470 + 980 * p} y1={y + 46} y2={y + 46} stroke={C.line} strokeWidth={8} strokeLinecap="round" />
            <line x1={470} x2={x} y1={y + 46} y2={y + 46} stroke={col} strokeOpacity={0.6} strokeWidth={8} strokeLinecap="round" />
            <polygon points={`${x - 18},${y + 24} ${x + 22},${y + 46} ${x - 18},${y + 68}`} fill={col} stroke="#101216" strokeWidth={4} />
            {thr > 0 ? <Tx x={470} y={y + 14} s={36} c={col} a="start" o={thr}>thread</Tx> : null}
          </g>;
        })}
        {web > 0 ? reqs.map(([r, c], k) => { const q = S.ease('web', 22, k * 8), y = 440 + k * 200; return <g key={r} opacity={q} transform={`translate(${(1 - q) * 500},0)`}><rect x={1250} y={y - 36} width={230} height={62} rx={12} fill={C.panel2} stroke={c} strokeWidth={3} /><path d={`M1250,${y - 30} L1282,${y - 8} L1314,${y - 30}`} stroke={c} strokeWidth={3} fill="none" /><Tx x={1396} y={y + 6} s={28} c={c}>{r}</Tx></g>; }) : null}
      </Svg>
      {/* the program, dropped into it */}
      <div style={{position: 'absolute', left: lerp(780, 1010, box), top: lerp(400, 226, box) - (1 - cardP) * 120, width: 360, height: lerp(260, 108, box), opacity: Math.min(1, cardP * 1.5), background: C.panel2, border: `3px solid ${C.violet}`, borderRadius: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 40, color: C.text, boxShadow: '0 18px 40px rgba(0,0,0,.5)'}}>your program</div>
    </div> : null}
    {a2 > 0 ? <div style={{position: 'absolute', inset: 0, opacity: a2}}>
      <Svg>
        {[0, 1].map(k => { const p = k ? step : 1, x = 60 + k * 930; return p > 0 ? <g key={k} opacity={p}><rect x={x} y={250} width={870} height={690} rx={26} fill={rgba('#000000', 0.22)} stroke={C.line} strokeWidth={3} /><path d={`M${x + 2},${PY - 4} H${x + 868} V914 Q${x + 868},938 ${x + 844},938 H${x + 26} Q${x + 2},938 ${x + 2},914 Z`} fill="#2b2a28" /><line x1={x + 2} x2={x + 868} y1={PY - 4} y2={PY - 4} stroke="#5c5145" strokeWidth={5} /></g> : null; })}
        <Stack x={108} y={PY} dir={1} done={dA} /><Stack x={882} y={PY} dir={-1} done={dB} />
        {(() => { const xa = cutX(1, 108, dA) + 128, xb = cutX(-1, 882, dB) - 128; return moving ? sawyer(0, faceR ? 1 : -1, 0, false, TH.main, lerp(xa, xb, px)) : faceR ? sawyer(cutX(-1, 882, dB), 1, frOf(dB), !idle, TH.main) : sawyer(cutX(1, 108, dA), -1, frOf(dA), !idle, TH.main); })()}
        {step > 0 ? <g opacity={step}>
          <Stack x={1038} y={PY} dir={1} done={dR} /><Stack x={1812} y={PY} dir={-1} done={dR} />
          {sawyer(cutX(1, 1038, dR), -1, frOf(dR), f >= R[0][0] && f < R[2][1], TH.main)}
          {sawyer(cutX(-1, 1812, dR), 1, frOf(dR), f >= R[0][0] && f < R[2][1], TH.one, step < 1 ? lerp(1400, cutX(-1, 1812, 0) - 128, step) : undefined)}
        </g> : null}
      </Svg>
      <Lab x={60} y={282} w={870} center s={30} c={C.dim} o={S.ease('turns', 12)}>two threads take turns</Lab>
      {S.on('conc') ? <In at="conc" x={60} y={850} w={870} from="up"><div style={{textAlign: 'center', fontFamily: FONT, fontSize: 52, fontWeight: 800, color: C.gold}}>concurrent</div></In> : null}
      {S.on('same') ? <Lab x={990} y={282} w={870} center s={30} c={C.dim} o={S.ease('same', 12)}>both run at the same moment</Lab> : null}
      {S.on('par') ? <In at="par" x={990} y={850} w={870} from="up"><div style={{textAlign: 'center', fontFamily: FONT, fontSize: 52, fontWeight: 800, color: C.gold}}>parallel</div></In> : null}
      {S.on('both') ? <Svg><g opacity={S.ease('both', 10)}><rect x={912} y={846} width={96} height={72} rx={18} fill={C.bg} stroke={C.gold} strokeWidth={4} /><path d="M936,872 H984 M936,892 H984" stroke={C.gold} strokeWidth={7} strokeLinecap="round" /></g></Svg> : null}
    </div> : null}
  </>);
};

// ------------------------------------------------------------------ S0102 What can go wrong
export const S0102: React.FC = () => {
  const S = useS(), f = S.f;
  const wr = S.at('wrong'), wt = S.at('wait'), ra = S.at('rare');
  const bad = seg(f, wr, wr + 9) * (1 - seg(f, S.at('race', 34), S.at('race', 56)));
  const still = seg(f, wt - 10, wt + 6) * (1 - seg(f, ra - 6, ra + 4));
  // stroke: a steady sine, stopped while something is wrong
  const amp = (1 - seg(f, wr - 6, wr + 2)) + seg(f, S.at('race', 56), S.at('race', 60)) * 0 + seg(f, ra, ra + 8) * (1 - seg(f, S.dur - 40, S.dur - 22));
  const catchF = ra + 88, jam = f >= catchF && f < catchF + 5 ? 1 : 0;
  const phase = f < wr ? (f / 40) * 2 * Math.PI : ((Math.min(f, 1e9) - ra - (f >= catchF ? Math.min(5, f - catchF) : 0)) / 30) * 2 * Math.PI;
  const bx = Math.sin(phase) * 62 * Math.max(0, amp) + (jam ? 5 * (f % 2 ? 1 : -1) : 0);
  const GY = 860, LX = 660, BY = 560, R = 165, half = 356;
  const push = bad * 70, lx = LX - half + bx + push, rx = LX + half + bx - push, hump = bad * 190 + jam * 26, wob = bad > 0.9 ? Math.sin(f / 2.2) * 5 : 0;
  const lean = (side: number) => still * -2 + bad * 15 + (1 - bad) * (1 - still) * (8 + side * -bx * 0.16);
  const fig = (side: number, hx: number, col: string) => {
    const X0 = side < 0 ? LX - half - 150 + bad * 46 : LX + half + 150 - bad * 46, rel = side < 0 ? hx - X0 : X0 - hx;
    return <Crew x={X0} y={GY} s={1.05} flip={side > 0} color={col} lean={lean(side)} hand={[rel / 1.05, (BY - GY - 8) / 1.05]} hand2={[rel / 1.05 + 2, (BY - GY + 26) / 1.05]} />;
  };
  const top = `M${lx},${BY - 14} C${lx + 160},${BY - 14 - hump} ${rx - 160},${BY - 14 - hump + wob} ${rx},${BY - 14}`;
  const teeth = Array.from({length: 45}, (_, i) => { const t = i / 44, u = 1 - t, y = u * u * u * BY + 3 * u * u * t * (BY - hump) + 3 * u * t * t * (BY - hump + wob) + t * t * t * BY, x = u * u * u * lx + 3 * u * u * t * (lx + 160) + 3 * u * t * t * (rx - 160) + t * t * t * rx; return `${x.toFixed(1)},${(y + 24 + 16 * Math.sin(t * Math.PI) + (i % 2 ? 12 : 0)).toFixed(1)}`; });
  const words: [string, string, string][] = [['race', 'race condition', 'the result depends on who got there first'], ['dead', 'deadlock', 'each waits for the other, for ever'], ['rare', 'only sometimes', 'so you can’t be sure it’s fixed']];
  return (<>
    <H at="split" color={C.red}>What can go wrong</H>
    <Svg>
      <path d={`M0,${GY - 2} H1290 V1000 H0 Z`} fill="#2b2a28" opacity={0.0} />
      <ellipse cx={LX} cy={GY + 6} rx={590} ry={26} fill="#000" opacity={0.3} />
      {/* cradle */}
      <path d={`M${LX - 190},${GY} L${LX + 40},${GY - 170} M${LX + 190},${GY} L${LX - 40},${GY - 170}`} stroke={PLANKD} strokeWidth={30} strokeLinecap="round" /><path d={`M${LX - 190},${GY} L${LX + 40},${GY - 170} M${LX + 190},${GY} L${LX - 40},${GY - 170}`} stroke={PLANK} strokeWidth={18} strokeLinecap="round" />
      {fig(-1, lx, TH.main)}{fig(1, rx, TH.one)}
      {/* the log behind the blade, the blade, the log in front of it */}
      <LogEnd x={LX + 10} y={BY + R - 64} r={R} seed="two" rings={8} shade={0.35} />
      <path d={`${top} L${teeth.slice().reverse().join(' L')} Z`} fill="#a9b1bf" stroke="#6b7382" strokeWidth={2} /><path d={top} stroke="#e4e8ee" strokeWidth={4} fill="none" />


      <LogFront x={LX} y={BY + R - 60} r={R} cutY={BY + 20} />
      {[[lx, 1], [rx, -1]].map(([x, d], i) => <g key={i}><rect x={x - 10} y={BY - 44} width={20} height={94} rx={9} fill="#7a4d30" stroke="#4a2d1b" strokeWidth={3} /><circle cx={x} cy={BY - 8} r={0} />{[[-8], [26]].map(([dy]) => <circle key={dy} cx={x + (d as number) * 3} cy={BY + dy} r={15} fill={mix('#d0ab88', '#000000', dy > 0 ? 0.14 : 0)} />)}</g>)}
      {/* sawdust while it runs */}
      {amp > 0.5 && !jam ? Array.from({length: 16}, (_, i) => { const q = ((f * 1.6 + i * 11) % 60) / 60, sd = i % 2 ? 1 : -1; return <circle key={i} cx={LX + sd * (R - 8 + q * 40 * rnd('dx' + i))} cy={BY + 30 + q * q * (GY - BY - 40)} r={3.6} fill={WOOD} opacity={0.85 * (1 - q * 0.5)} />; }) : null}
      {[-1, 1].map(k => <path key={k} d={`M${LX + k * (R + 62) - 62},${GY + 8} q30,-8 44,-17 q18,-12 36,0 q16,10 44,17 Z`} fill={WOODD} />)}<line x1={70} x2={1250} y1={GY + 8} y2={GY + 8} stroke={C.line} strokeWidth={4} strokeLinecap="round" />
      {jam ? <path d={`M${LX - 30},${BY - 60} l14,-34 l10,26 l16,-40 l4,34 l20,-22`} stroke={C.red} strokeWidth={7} fill="none" /> : null}
      {/* both waiting: a line of sight that goes nowhere */}
      {still > 0 ? <g opacity={still}><line x1={LX - half + 10} x2={LX + half - 10} y1={GY - 365} y2={GY - 365} stroke={C.dim} strokeWidth={4} strokeDasharray="4 16" strokeLinecap="round" />{[0, 1, 2].map(i => <circle key={i} cx={LX - 26 + i * 26} cy={GY - 400} r={6} fill={C.dim} opacity={0.4 + 0.6 * cl01(Math.sin(f / 9 - i))} />)}</g> : null}
    </Svg>
    {S.on('order') ? <In at="order" x={1330} y={236} w={540} from="right"><div style={{fontFamily: FONT, fontSize: 36, fontWeight: 700, color: C.dim}}>no promised order</div></In> : null}
    {words.map(([cue, t, sub], i) => S.on(cue) ? <In key={cue} at={cue} x={1330} y={322 + i * 196} w={530} from="right">
      <div style={{borderLeft: `8px solid ${C.red}`, paddingLeft: 26}}><div style={{fontFamily: FONT, fontSize: 52, fontWeight: 800, color: C.text, whiteSpace: 'nowrap'}}>{t}</div><div style={{fontFamily: FONT, fontSize: 26, fontWeight: 500, color: C.dim, lineHeight: 1.3, marginTop: 6, whiteSpace: 'nowrap'}}>{sub}</div></div>
    </In> : null)}
  </>);
};
/** The front part of the log, which hides the blade once it's in the wood; its top is open at the cut. */
const LogFront: React.FC<{x: number; y: number; r: number; cutY: number}> = ({x, y, r, cutY}) => {
  const id = useUid();
  return <g><defs><clipPath id={id}><rect x={x - r - 10} y={cutY} width={2 * r + 20} height={2 * r} /></clipPath></defs><g clipPath={`url(#${id})`}><LogEnd x={x} y={y} r={r} seed="two" rings={8} /></g></g>;
};

// ------------------------------------------------------------------ S0103 Where you find out
const Bug: React.FC<{x: number; y: number; s?: number; f: number; go?: boolean; o?: number; flip?: boolean}> = ({x, y, s = 1, f, go, o = 1, flip}) => (
  <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`} opacity={o}>
    {[-1, 1].map(sd => [0, 1, 2].map(i => { const w = go ? Math.sin(f * 1.1 + i * 2 + (sd > 0 ? 3 : 0)) * 7 : 0; return <path key={`${sd}${i}`} d={`M${-20 + i * 20},${sd * 14} l${-6 + i * 6 + w},${sd * 22} l${-8 + i * 8 + w},${sd * 12}`} stroke="#8e2f2f" strokeWidth={5.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />; }))}
    <path d="M44,-9 q16,-16 26,-12 M44,9 q16,16 26,12" stroke="#8e2f2f" strokeWidth={4.5} fill="none" strokeLinecap="round" />
    <ellipse cx={-4} cy={0} rx={42} ry={27} fill={C.red} /><path d="M-46,0 H28" stroke="#8e2f2f" strokeWidth={4.5} /><ellipse cx={36} cy={0} rx={16} ry={17} fill="#8e2f2f" />
    {[[-26, -12], [-4, -15], [-26, 12], [-4, 15], [14, -9], [14, 9]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={5} fill="#8e2f2f" />)}
    <ellipse cx={-12} cy={-12} rx={18} ry={6} fill="#fff" opacity={0.22} />
  </g>
);
export const S0103: React.FC = () => {
  const S = useS(), f = S.f;
  const Y = 480, ST = [['writing it', 240], ['compiling', 700], ['running it', 1160], ['in use', 1560]] as const;
  const draw = S.ease('late', 30), mv = S.at('moves', 8), pull = seg(f, mv, mv + 70);
  const away = seg(f, S.at('else', 4), S.at('else', 60));
  const stopX = 792, bx = lerp(lerp(1560, 1760, away), stopX, pull), shake = f > mv + 68 && f < mv + 84 ? Math.sin(f * 2) * 5 * (1 - (f - mv - 68) / 16) : 0;
  const gate = S.ease('moves', 18, 20);
  const c2 = S.at('catch'), more = [0, 1].map(i => seg(f, c2 + i * 16, c2 + 66 + i * 16));
  const bad = S.ease('wont', 12);
  return (<>
    <H at="late" color={C.teal}>Where you find out</H>
    <Svg>
      {/* the rule, worn and dim on the right */}
      <defs />
      <rect x={120} y={Y + 46} width={1680 * draw} height={54} rx={8} fill="#8a6f4c" /><rect x={120} y={Y + 46} width={1680 * draw} height={10} rx={5} fill="#b5966a" />
      {Array.from({length: 57}, (_, i) => { const x = 140 + i * 29.2; return x < 110 + 1680 * draw ? <line key={i} x1={x} x2={x} y1={Y + 46} y2={Y + 46 + (i % 4 ? 16 : 28)} stroke="#33261a" strokeWidth={3.4} opacity={x > 1480 ? 0.25 : 0.85} /> : null; })}
      <rect x={1500} y={Y + 42} width={320 * draw} height={62} fill={C.bg} opacity={0.5} />
      {pull > 0 ? <rect x={bx + 50} y={Y + 56} width={Math.max(0, 1796 - bx - 50)} height={34} fill={C.green} opacity={0.5} rx={6} /> : null}
      {f > mv + 70 ? <Tx x={1270} y={Y + 83} s={28} c="#12331f" o={seg(f, mv + 70, mv + 84)}>found this much sooner</Tx> : null}
      {ST.map(([t, x], i) => draw > i * 0.24 ? <g key={t} opacity={i === 3 ? 0.75 : 1}><path d={`M${x},${Y + 106} l-13,24 h26 Z`} fill={i === 1 && bad ? mix(C.text, C.red, bad) : C.text} /><Tx x={x} y={Y + 174} s={38} c={i === 1 && bad ? mix(C.text, C.red, bad) : C.text}>{t}</Tx></g> : null)}
      {/* the stop at compiling: Rust's two rules */}
      {gate > 0 ? <g transform={`translate(0,${(1 - gate) * -260})`} opacity={cl01(gate * 2)}><rect x={690} y={Y - 150} width={26} height={196} rx={6} fill={C.teal} /><rect x={690} y={Y - 150} width={8} height={196} rx={4} fill="#fff" opacity={0.25} /><rect x={676} y={Y + 34} width={54} height={14} rx={5} fill={dk(C.teal, 0.3)} /></g> : null}
      {S.on('owns') ? ['who owns a value', 'who may borrow it'].map((t, i) => { const p = S.ease('owns', 14, i * 34); return p > 0 ? <g key={t} transform={`translate(${(1 - p) * -60},0)`} opacity={p}><rect x={300} y={Y - 150 + i * 78} width={390} height={62} rx={10} fill={C.panel2} stroke={C.teal} strokeWidth={3} /><Tx x={495} y={Y - 108 + i * 78} s={32} c={C.teal}>{t}</Tx></g> : null; }) : null}
      {more.map((p, i) => p > 0 ? <Bug key={i} x={lerp(1640 + i * 110, 918 + i * 92, p)} y={Y + 18} s={0.62} f={f} go={p < 1} flip o={cl01(p * 5)} /> : null)}
      <Bug x={bx + shake} y={Y + 4} s={1.05} f={f} go={(away > 0 && away < 1) || (pull > 0 && pull < 1)} flip={pull > 0} o={S.ease('late', 10, 34)} />
      {S.on('else') && pull <= 0 ? <Tx x={1700} y={Y - 76} s={30} c={C.red} o={S.ease('else', 14, 10)}>someone else’s machine</Tx> : null}
    </Svg>
    {S.on('tells') ? <>
      <div style={{transformOrigin: '700px 740px', transform: `scale(${S.ease('tells', 14)},${S.ease('tells', 18)})`, position: 'absolute', inset: 0}}><CompilerMessage x={176} y={740} s={22} at="tells" text={E0373_LINE} /></div>
      <Illus x={1538} y={846} t="output trimmed" o={S.ease('tells', 12, 14)} />
    </> : null}
    {S.on('fear') ? <In at="fear" x={176} y={856} w={900} from="left"><div style={{fontFamily: FONT, fontSize: 56, fontWeight: 800, color: C.teal}}>fearless concurrency</div></In> : null}
    {bad > 0 ? <Svg><Tx x={700} y={Y - 170} s={34} c={C.red} o={bad}>doesn’t compile</Tx></Svg> : null}
  </>);
};

// ------------------------------------------------------------------ S0104 What Rust gives you
export const S0104: React.FC = () => {
  const S = useS(), f = S.f;
  const n = 6, Y0 = 316, dy = 72, XL = 800, XR = 1120;
  const tie = (i: number) => S.ease('one', 16, 6 + i * 7);
  const loose = seg(f, S.at('other', 4), S.at('other', 34)) * (1 - seg(f, S.at('several', -34), S.at('several', -10)));
  const spring = S.on('several', -10) ? Math.sin((f - S.at('several', -10)) / 3) * 7 * Math.exp(-(f - S.at('several', -10)) / 9) : 0;
  const msg = S.ease('msg', 14);
  return (<>
    <H at="lib">One thread is one thread</H>
    <Lab x={360} y={238} w={430} center s={34} c={C.text} o={S.ease('lib', 14, 8)}>your program</Lab><Lab x={1130} y={238} w={430} center s={34} c={C.text} o={S.ease('lib', 14, 16)}>the operating system</Lab>
    <Svg>
      {Array.from({length: n}, (_, i) => {
        const y = Y0 + i * dy + 26, p = S.ease('lib', 14, 10 + i * 4), q = S.ease('lib', 14, 20 + i * 4), used = i === 1 || i === 4, rO = 1 - 0.75 * loose * (used ? 0 : 1);
        const yT = lerp(y, Y0 + (i < 3 ? 1 : 4) * dy + 26, loose), t = tie(i);
        const pill = (x: number, o: number, c: string) => <g opacity={o}><rect x={x} y={y - 24} width={430} height={48} rx={24} fill={rgba(c, 0.16)} stroke={c} strokeWidth={3} /><polygon points={`${x + 24},${y - 12} ${x + 46},${y} ${x + 24},${y + 12}`} fill={c} /><line x1={x + 66} x2={x + 400} y1={y} y2={y} stroke={c} strokeOpacity={0.4} strokeWidth={6} strokeLinecap="round" strokeDasharray="30 16" strokeDashoffset={-f * 1.4} /></g>;
        return <g key={i}>
          {pill(360, p, i ? TH.one : TH.main)}{pill(1130, q * rO, C.slate)}
          {t > 0 ? <path d={`M${XL},${y} C${XL + 130},${y + spring} ${XR - 130 * 1},${yT - spring} ${lerp(XL, XR, t)},${lerp(y, yT, t)}`} stroke={loose > 0.05 ? C.dim : C.gold} strokeWidth={6} strokeDasharray={loose > 0.05 ? '14 12' : undefined} fill="none" strokeLinecap="round" /> : null}
          {t > 0 ? <circle cx={XL} cy={y} r={8} fill={C.gold} /> : null}{t >= 1 && (loose < 0.5 || used) ? <circle cx={XR} cy={y} r={8} fill={C.gold} /> : null}
        </g>;
      })}
    </Svg>
    {loose > 0 ? <Illus x={878} y={270} t="for example" o={loose} /> : null}
    {['messages', 'shared data'].map((t, i) => { const at = S.at('several', 10 + i * 40), k = Math.floor(cl01((f - at) / 16) * t.length); return f >= at ? <div key={t} style={{position: 'absolute', left: 520 + i * 470, top: 826, width: 410, height: 96, boxSizing: 'border-box', borderRadius: 18, textAlign: 'center', fontFamily: FONT, fontSize: 52, fontWeight: 800, lineHeight: '88px',
      color: i ? mix(C.text, C.dim, msg) : mix(C.text, C.bg, msg), background: i ? C.panel : mix(C.panel, C.gold, msg), border: `4px solid ${i ? C.line : mix(C.line, C.gold, msg)}`}}>{t.slice(0, k)}</div> : null; })}
  </>);
};
void mono; void Log; void BURN; void IROND; void rustGeom;
