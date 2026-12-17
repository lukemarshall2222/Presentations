// Scenes for section 2: Why threads don't fit, and Ravenscar (S2-1 … S2-3)
import React from 'react';
import {C, rgba, useS, In, Svg} from '../kit';
import {Illus} from '../fx';
import {Lb, Tx, Draw, Hull, Hatch, Blk, range, lerp, clamp01, mix, txt, bump} from '../motifs';

// ---------------------------------------------------------------- S2-1: a tangle no question can untie, trimmed until a model fits
const STR = [
  {a: 150, f: 0.0062, ph: 0.3, y: 470},
  {a: 170, f: 0.0048, ph: 2.1, y: 500},
  {a: 130, f: 0.0071, ph: 4.0, y: 520},
  {a: 160, f: 0.0055, ph: 5.3, y: 490},
];
const QS: [string, string, number, number][] = [
  ['how long can an urgent thread wait for a lock?', '7.28s', 100, 200],
  ['can two threads deadlock?', '9.60s', 820, 200],
  ['how big will a queue get?', '11.44s', 100, 790],
  ['how many threads will there be?', '12.88s', 640, 790],
];
export const F06: React.FC = () => {
  const S = useS();
  const draw = S.ease('0.64s', 30);
  const tight = S.ease('3.64s', 20);
  const trim = S.ease('26.08s', 40);
  const X0 = 120, X1 = 1200;
  const yAt = (k: number, x: number) => {
    const s = STR[k];
    const amp = s.a * lerp(1, 0.75, tight) * (1 - trim);
    const base = lerp(lerp(s.y, 495, tight * 0.6), 380 + k * 80, trim);
    return base + amp * Math.sin(x * s.f + s.ph + (k % 2 ? 1 : -1) * tight * 0.6);
  };
  // cut loose ends: the drawn span narrows inward a little while straightening
  const xa = lerp(X0, X0 + 60, trim), xb = lerp(X1, X1 - 60, trim);
  const path = (k: number) => range(0, 101).map(i => { const x = lerp(xa, xb, i / 100); return `${i ? 'L' : 'M'}${x.toFixed(1)},${yAt(k, x).toFixed(1)}`; }).join(' ');
  // knots where strands cross
  const knots: [number, number][] = [];
  if (S.on('1.12s') && trim < 0.5) {
    for (let a = 0; a < 4; a++) for (let b = a + 1; b < 4; b++) {
      let prev = yAt(a, xa) - yAt(b, xa);
      for (let i = 1; i <= 120; i++) {
        const x = lerp(xa, xb, i / 120), d = yAt(a, x) - yAt(b, x);
        if (Math.sign(d) !== Math.sign(prev)) knots.push([x, yAt(a, x)]);
        prev = d;
      }
    }
  }
  const knotO = S.lin('1.12s', 12) * (1 - clamp01(trim * 2));
  const fly = S.ease('17.80s', 22);
  const grey = S.ease('18.56s', 10) * (1 - S.ease('20.84s', 12));
  const LX = 1540, LY = 470;
  return (
    <>
      <Svg>
        {range(0, 4).map(k => <Draw key={k} d={path(k)} p={draw} c={C.slate} w={6} len={2400} />)}
        {knots.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={9 + 4 * tight} fill={C.bg} stroke={C.slate} strokeWidth={4} opacity={knotO} />)}
        {/* the scissor cuts at the loose ends */}
        {trim > 0 && trim < 1 ? range(0, 4).map(k => <g key={k} opacity={bump(trim)}><line x1={xa - 20} y1={yAt(k, xa) - 16} x2={xa - 4} y2={yAt(k, xa) + 16} stroke={C.red} strokeWidth={4} /><line x1={xb + 4} y1={yAt(k, xb) - 16} x2={xb + 20} y2={yAt(k, xb) + 16} stroke={C.red} strokeWidth={4} /></g>) : null}
        {/* pins from the tags to the tangle */}
        {QS.map(([, k, x, y], i) => {
          if (!S.on(k) || (i === 0 && fly > 0) || S.on('26.08s')) return null;
          const tx = x + 120, ty = i < 2 ? y + 56 : y;
          const px = tx + 60, py = yAt(i, px);
          return <g key={i} opacity={S.lin(k, 10)}><line x1={tx} y1={ty} x2={px} y2={py} stroke={C.amber} strokeWidth={2.5} /><circle cx={px} cy={py} r={7} fill={C.amber} /></g>;
        })}
        {/* the lander */}
        {S.on('14.76s') ? (
          <g opacity={S.lin('14.76s', 12)} transform={`translate(${LX},${LY})`}>
            {(() => { const c = mix(C.hull, '#555b66', grey); return (
              <g fill="none" stroke={c} strokeWidth={5} strokeLinejoin="round">
                <path d="M-150,40 L-60,-60 L-60,40 Z" fill={rgba(c, 0.12)} />
                <path d="M150,40 L60,-60 L60,40 Z" fill={rgba(c, 0.12)} />
                <path d="M0,-150 L-55,-62 L55,-62 Z" fill={rgba(c, 0.12)} />
                <rect x={-60} y={-60} width={120} height={100} rx={8} fill={rgba(c, 0.18)} />
                <path d="M-60,40 L-90,100 M60,40 L90,100 M-110,100 L-70,100 M70,100 L110,100" />
              </g>); })()}
          </g>
        ) : null}
        {S.on('20.16s') ? <g opacity={S.lin('20.16s', 8)}><circle cx={LX + 170} cy={LY - 130} r={26} fill={rgba(C.slate, 0.25 + 0.5 * bump(S.lin('20.16s', 20)))} stroke={C.slate} strokeWidth={4} /><line x1={LX + 170} y1={LY - 130} x2={LX + 170} y2={LY - 148} stroke={C.slate} strokeWidth={4} /><line x1={LX + 170} y1={LY - 130} x2={LX + 184} y2={LY - 124} stroke={C.slate} strokeWidth={4} /></g> : null}
        {/* the model card's proof line */}
        {S.on('31.36s') ? <line x1={760} y1={835} x2={lerp(760, 880, S.ease('31.36s', 12))} y2={835} stroke={C.green} strokeWidth={5} /> : null}
      </Svg>
      <Lb at="0.64s" x={X0} y={140} s={30} c={C.slate} out="5.60s">ordinary threads and mutexes</Lb>
      {QS.map(([t, k, x, y], i) => {
        const p = i === 0 ? fly : 0;
        return (
          <In key={t} at={k} x={lerp(x, 1120, p)} y={lerp(y, 700, p)} from="pop" out={i === 0 ? undefined : '26.08s'}>
            <div style={{display: 'inline-flex', alignItems: 'center', gap: 12, padding: '10px 18px', borderRadius: 14, border: `2.5px solid ${C.amber}`, background: rgba(C.amber, 0.08), ...txt(30, 700, C.text)}}>
              {t}<span style={{...txt(34, 800, C.amber)}}>?</span>
            </div>
          </In>
        );
      })}
      <Lb at="14.76s" x={LX} w={500} center y={LY + 120} s={30} c={C.text}>Mars Pathfinder, 1997</Lb>
      <Illus x={LX - 260} y={LY - 170} at="14.76s" />
      <Lb at="20.16s" x={LX + 210} y={LY - 150} s={26} c={C.slate}>watchdog</Lb>
      <Lb at="20.84s" x={LX} w={300} center y={LY + 170} s={26} c={C.green}>reset</Lb>
      <In at="30.16s" x={300} y={790} w={460} h={90} from="pop">
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${C.lilac}`, background: rgba(C.lilac, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(36, 800, C.lilac)}}>a mathematical model</div>
      </In>
      <Lb at="31.36s" x={900} y={812} s={36} c={C.green}>prove things about the model</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S2-2: features lifted out of a band, guarantees dropped into the gaps
const TILES: [string, string, string][] = [
  ['tasks created at run time', 'a finite set to analyse', '9.88s'],
  ['changing priorities', 'a fixed schedule', '18.88s'],
  ['many wait points', 'one execution time per run', '21.76s'],
  ['unrestricted locks', 'bounded blocking, no deadlock', '24.96s'],
  ['waiting inside a lock', '', '26.08s'],
  ['relative delays', 'no drift', '29.04s'],
  ['long queues', 'one item', '30.48s'],
  ['the heap', 'memory known at build time', '32.72s'],
];
const RULES: [string, string][] = [
  ['tasks declared once, never created at run time · one fixed priority each', 'r1'],
  ['exactly one wait point per task', 'r2'],
  ['shared data only under ceiling locks · nobody waits inside a lock', 'r3'],
  ['delays to absolute instants · queues of one item · no dynamic memory', 'r4'],
];
export const F07: React.FC = () => {
  const S = useS();
  const TW = 200, G = 14, BX = 100, BY = 330, TH = 170;
  const tx = (i: number) => BX + i * (TW + G);
  const widen = S.ease('26.08s', 14);
  const cur = [...RULES].reverse().find(([, k]) => S.on(k));
  return (
    <>
      <In at="0.08s" x={100} y={140} from="left"><span style={{display: 'inline-block', padding: '8px 20px', borderRadius: 12, border: `2.5px solid ${C.slate}`, background: rgba(C.slate, 0.14), ...txt(32, 700, C.slate)}}>Ravenscar, North Yorkshire, 1997</span></In>
      <Lb at="5.60s" x={100} y={268} s={30} c={S.on('36.00s') ? C.green : C.dim}>{S.on('36.00s') ? 'Ravenscar profile' : 'Ada concurrency'}</Lb>
      {S.on('5.60s') ? <div style={{position: 'absolute', left: BX + 1720 - 200, top: 280}}><Illus x={0} y={0} t="for example" at="5.60s" /></div> : null}
      {TILES.map(([old, nu, k], i) => {
        const appear = S.sp('5.60s', i * 3);
        const lift = S.ease(k, 14);
        const drop = i === 0 ? S.ease('12.56s', 14) : i === 4 ? 0 : S.ease(k, 14, 10);
        const label = i === 0 && !S.on('16.40s') ? 'a guarantee' : nu;
        if (!S.on('5.60s', i * 3)) return null;
        const w = i === 3 ? TW + widen * (TW + G) : TW;
        return (
          <React.Fragment key={i}>
            {lift < 1 ? (
              <div style={{position: 'absolute', left: tx(i), top: BY - lift * 140 + (1 - appear) * 30, width: TW, height: TH, opacity: Math.min(1, appear * 1.6) * (1 - lift), boxSizing: 'border-box', borderRadius: 14, border: `2.5px solid ${rgba(C.slate, 0.8)}`, background: rgba(C.slate, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 12, textAlign: 'center', ...txt(28, 700, C.text), whiteSpace: 'normal'}}>{old}</div>
            ) : null}
            {drop > 0 ? (
              <div style={{position: 'absolute', left: tx(i), top: BY - (1 - drop) * 120, width: w, height: TH, opacity: drop, boxSizing: 'border-box', borderRadius: 14, border: `2.5px solid ${C.green}`, background: rgba(C.green, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 12, textAlign: 'center', ...txt(28, 700, C.green), whiteSpace: 'normal'}}>{label}</div>
            ) : null}
          </React.Fragment>
        );
      })}
      {/* the restriction being spoken */}
      {cur ? (
        <div key={cur[1]} style={{position: 'absolute', left: 100, top: 600, width: 1720, opacity: S.lin(cur[1], 10)}}>
          <div style={{...txt(24, 700, C.dim), letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8}}>restriction</div>
          <div style={{...txt(40, 700, C.text), whiteSpace: 'normal'}}>{cur[0]}</div>
        </div>
      ) : (
        <Lb at="9.88s" x={100} y={620} s={40} c={C.text}>each restriction removes a feature <span style={{color: C.dim}}>…</span>{S.on('12.56s') ? <span style={{color: C.green}}> and buys a guarantee</span> : null}</Lb>
      )}
      {([['satellites', '37.60s'], ['avionics', '38.40s'], ['railways', '39.36s']] as [string, string][]).map(([t, k], i) => (
        <In key={t} at={k} x={100 + i * 280} y={820} from="down"><span style={{display: 'inline-block', padding: '8px 22px', borderRadius: 12, border: `2.5px solid ${C.green}`, background: rgba(C.green, 0.1), ...txt(34, 700, C.text)}}>{t}</span></In>
      ))}
      <Lb at="36.00s" x={100} y={760} s={28} c={C.dim}>high-integrity Ada</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S2-3: three modules docking onto the Ravenscar core; a twin with every hatch open
export const F08: React.FC = () => {
  const S = useS();
  const CX = 640, CY = 470;
  const dock = (k: string) => S.ease(k, 20);
  const d1 = dock('4.56s'), d2 = dock('10.80s'), d3 = dock('15.92s');
  const twin = S.ease('26.24s', 22);
  const open = S.ease('31.36s', 14);
  const n39 = Math.round(39 * S.ease('35.60s', 24, -30));
  const err = 'error: [PR-03] a Task declares exactly one Priority';
  const en = Math.floor(clamp01((S.f - S.at('37.96s')) / 30) * err.length);
  const M1 = {x: 140, y: 400, w: 320, h: 160}, M2 = {x: 480, y: 150, w: 320, h: 150}, M3 = {x: 820, y: 400, w: 320, h: 160};
  return (
    <>
      <Svg>
        {/* core */}
        <Hull x={CX - 140} y={CY - 70} w={280} h={140} c={C.slate} o={S.lin('1.28s', 10)} fill={0.16} />
        {S.on('2.08s') ? <rect x={CX - 152} y={CY - 82} width={304} height={164} rx={30} fill="none" stroke={C.copper} strokeWidth={6} opacity={S.lin('2.08s', 10)} /> : null}
        {/* empty ports */}
        {S.on('3.20s') ? [[CX - 160, CY], [CX, CY - 92], [CX + 160, CY]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={16} fill={rgba(C.amber, 0.3 + 0.3 * bump(S.lin('3.20s', 30)))} stroke={C.amber} strokeWidth={3} opacity={S.lin('3.20s', 8, i * 3)} />) : null}
        {/* the three modules, docking */}
        {d1 > 0 ? <g transform={`translate(${-220 * (1 - d1)},0)`} opacity={d1}>
          <Hull x={M1.x} y={M1.y} w={M1.w} h={M1.h} c={C.sky} />
          {S.on('7.44s') ? range(0, 3).map(i => <g key={i} opacity={S.lin('7.44s', 8, i * 3)}><circle cx={M1.x + 70 + i * 90} cy={M1.y + 110} r={16} fill={C.sky} /><Hatch x={M1.x + 100 + i * 90} y={M1.y + 110} h={44} open={0} /></g>) : null}
        </g> : null}
        {d2 > 0 ? <g transform={`translate(0,${-160 * (1 - d2)})`} opacity={d2}>
          <Hull x={M2.x} y={M2.y} w={M2.w} h={M2.h} c={C.amber} />
          <line x1={M2.x + 30} y1={M2.y + 118} x2={M2.x + 290} y2={M2.y + 118} stroke={C.line} strokeWidth={3} />
          {range(0, 3).map(i => <g key={i}><polygon points={`${M2.x + 40 + i * 90},${M2.y + 76} ${M2.x + 32 + i * 90},${M2.y + 90} ${M2.x + 48 + i * 90},${M2.y + 90}`} fill={C.amber} /><rect x={M2.x + 40 + i * 90} y={M2.y + 96} width={34} height={22} rx={4} fill={rgba(C.amber, 0.7)} /></g>)}
        </g> : null}
        {d3 > 0 ? <g transform={`translate(${220 * (1 - d3)},0)`} opacity={d3}><Hull x={M3.x} y={M3.y} w={M3.w} h={M3.h} c={C.lilac} /></g> : null}
        {/* the proven line */}
        {S.on('23.28s') ? <line x1={M3.x + 20} y1={M3.y + M3.h + 76} x2={lerp(M3.x + 20, M3.x + 300, S.ease('23.28s', 14))} y2={M3.y + M3.h + 76} stroke={C.green} strokeWidth={5} /> : null}
        {/* the twin station */}
        {twin > 0 ? (
          <g transform={`translate(${300 * (1 - twin)},0)`} opacity={twin}>
            <Hull x={1440} y={420} w={200} h={100} c={C.slate} r={16} />
            <Hull x={1290} y={430} w={120} h={80} c={C.slate} r={14} />
            <Hull x={1670} y={430} w={120} h={80} c={C.slate} r={14} />
            <Hull x={1480} y={290} w={120} h={100} c={C.slate} r={14} />
            {[[1425, 470], [1655, 470]].map(([x, y], i) => <Hatch key={i} x={x} y={y} h={44} open={open} />)}
            <g transform="rotate(90 1540 405)"><Hatch x={1540} y={405} h={44} open={open} /></g>
            {range(0, 3).map(i => <circle key={i} cx={1320 + i * 30} cy={470} r={9} fill={C.slate} />)}
          </g>
        ) : null}
        {S.on('28.08s') ? <g opacity={S.lin('28.08s', 10)}>
          <rect x={1150} y={760} width={130} height={80} rx={10} fill={rgba(C.slate, 0.16)} stroke={C.slate} strokeWidth={3} />
          <Tx x={1215} y={810} s={26} c={C.slate} mono>NVIC</Tx>
          <path d={`M1150,800 Q${CX + 100},800 ${CX + 100},${CY + 84}`} fill="none" stroke={C.slate} strokeWidth={3} strokeDasharray="8 6" />
          <path d="M1280,800 Q1540,800 1540,520" fill="none" stroke={C.slate} strokeWidth={3} strokeDasharray="8 6" />
        </g> : null}
      </Svg>
      <Lb at="1.28s" x={CX} w={280} center y={CY - 28} s={34} c={C.text} wt={800}>Ravenscar</Lb>
      <Lb at="2.08s" x={CX} w={280} center y={CY + 14} s={26} c={C.copper}>in Rust</Lb>
      <Illus x={CX - 90} y={CY + 96} at="3.20s" />
      {d1 > 0 ? <Lb at="4.56s" x={M1.x + 20} y={M1.y + 18} s={28} c={C.sky}>spatial partitioning</Lb> : null}
      <Lb at="7.44s" x={M1.x} y={M1.y + M1.h + 20} s={26} c={C.dim}>unprivileged, behind the MPU</Lb>
      <Lb at="10.80s" x={M2.x + 20} y={M2.y + 18} s={28} c={C.amber}>temporal partitioning</Lb>
      <Lb at="13.84s" x={M2.x + M2.w + 20} y={M2.y + 30} s={28} c={C.text}>budgets</Lb>
      <Lb at="14.56s" x={M2.x + M2.w + 20} y={M2.y + 74} s={28} c={C.text}>arrival rates</Lb>
      <Lb at="15.92s" x={M3.x + 20} y={M3.y + 22} s={28} c={C.lilac} wrap w={290}>one declaration ⇒ generated configuration</Lb>
      {(['re-checked', 'independently'] as string[]).map((t, i) => (
        <In key={t} at="20.16s" d={i * 4} x={M3.x + i * 170} y={M3.y + M3.h + 24} from="up"><span style={{display: 'inline-block', padding: '5px 14px', borderRadius: 10, border: `2px solid ${C.slate}`, background: rgba(C.slate, 0.14), ...txt(26, 700, C.slate)}}>{t}</span></In>
      ))}
      <Lb at="23.28s" x={M3.x + 20} y={M3.y + M3.h + 88} s={28} c={C.green}>kernel and analysis proven</Lb>
      <Lb at="26.24s" x={1540} w={520} center y={210} s={30} c={C.text}>closest relative: RTIC</Lb>
      <Lb at="31.36s" x={1720} w={400} center y={560} s={30} c={C.red}>full privilege</Lb>
      {/* the Profile */}
      <In at="33.84s" x={140} y={680} from="up"><span style={{display: 'inline-block', padding: '8px 20px', borderRadius: 12, border: `2.5px solid ${C.lilac}`, background: rgba(C.lilac, 0.14), ...txt(32, 800, C.lilac)}}>the Profile</span></In>
      <Lb at="35.60s" x={370} y={688} s={34} c={C.text} mono>{n39} rules</Lb>
      {S.on('37.96s') ? <div style={{position: 'absolute', left: 100, top: 880, padding: '12px 22px', borderRadius: 12, background: '#0c0f14', border: `2px solid ${rgba(C.red, 0.7)}`, ...txt(32, 600, C.red, true)}}>{err.slice(0, en)}</div> : null}
    </>
  );
};
