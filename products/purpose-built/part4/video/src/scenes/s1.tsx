// Scenes for section 1: The project flow (S1-1 ideal flow, S1-2 each step waits, S1-3 pause, S1-4 what a schedule tells you)
import React from 'react';
import {C, rgba, useS, In, H, Svg, Arrow, Ring} from '../kit';
import {Illus} from '../fx';
import {Lb, Pill, Sched, Legend, ROWS, schedGeo, BarSt, Paper, Draw, Tick, Cross, txt, lerp, clamp01, bump, mix, PAPER, INK, Tx} from '../motifs';

const GX = 100, GW = 1720, LW = 480;

// ================================================================ S1-1 The ideal project flow
const ROW_AT: [string, number][] = [
  ['15.68s', 0], ['17.04s', 0], ['18.16s', 0], ['19.28s', 0], ['19.28s', 9], ['20.56s', 0], ['23.68s', 0], ['24.64s', 0], ['25.40s', 0], ['26.48s', 0], ['27.68s', 0],
  ['30.32s', 0], ['31.20s', 0], ['32.08s', 0], ['35.60s', 0], ['40.80s', 0], ['42.32s', 0],
];
const MS_AT: Record<number, string[]> = {7: ['24.64s'], 11: ['30.32s'], 14: ['37.72s', '38.32s', '39.04s'], 15: ['40.80s'], 16: ['42.32s', '42.32s', '42.32s']};
export const F03: React.FC = () => {
  const S = useS();
  const GY = 250, RH = 40;
  const G = schedGeo(GX, GY, GW, RH, LW);
  const open = S.ease('8.72s', 22);
  const morph = S.ease('7.04s', 16);
  const pulse = S.lin('13.36s', 30);
  const lift = S.ease('43.52s', 24);
  const k = lerp(1, 0.8, lift);
  const st = (i: number): BarSt => {
    const [at, d] = ROW_AT[i];
    const ms = (MS_AT[i] || []).map((a, j) => S.on(a, i === 16 ? j * 6 : 0) ? ROWS[i][4][j] : null).filter(v => v !== null) as number[];
    return {g: S.on(at, d) ? S.ease(at, 16, d) : 0, ms, o: 1 - 0.6 * lift};
  };
  const P = (x: number, y: number) => [960 + (x - 960) * k, 935 + (y - 935) * k];
  // the three moments lifted onto the ribbon
  const RY = 285;
  const mom: [string, string, number, number, boolean][] = [['schematic review', '45.40s', 7, 15.5, true], ['boards back', '46.96s', 11, 24, true], ['bring-up', '48.64s', 13, 27, false]];
  return (
    <>
      <H color={C.gold} at="0.30s">The ideal project flow</H>
      {/* idea → design */}
      {S.on('1.36s') && open < 1 ? (
        <div style={{position: 'absolute', left: 960 - 170, top: 500, width: 340, height: 150, opacity: S.ease('1.36s', 12) * (1 - open), transform: `scale(${1 - 0.4 * open})`}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: lerp(6, 18, morph), background: mix(PAPER, rgba(C.slate, 0.15) as any, morph), border: `3px solid ${mix(PAPER, C.slate, morph)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 16px 40px rgba(0,0,0,0.45)'}}>
            <span style={txt(44, 800, mix(INK, C.text, morph))}>{morph < 0.5 ? 'idea' : 'design'}</span>
          </div>
        </div>
      ) : null}
      {open > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: open}}>
          <Svg>
            <g transform={`translate(${960 * (1 - k)},${935 * (1 - k)}) scale(${k})`}>
              <Sched x={GX} y={GY} w={GW} rowH={RH} lw={LW} st={st} grid={open * (1 - 0.6 * lift)} uid="f03" />
            </g>
            {/* ribbon */}
            {lift > 0 ? (
              <g opacity={lift}>
                <rect x={100} y={RY - 40} width={1720} height={84} rx={42} fill={rgba(C.gold, 0.14)} stroke={C.gold} strokeWidth={3} />
              </g>
            ) : null}
            {mom.map(([t, at, row, wk, dia], i) => {
              const p = S.ease(at, 20);
              if (p <= 0) return null;
              const [sx, sy] = P(G.px(wk), G.ry(row) + RH / 2);
              const tx = 260 + i * 560, ty = RY + 2;
              const x = lerp(sx, tx, p), y = lerp(sy, ty, p);
              return (
                <g key={i}>
                  {dia ? <rect x={x - 15} y={y - 15} width={30} height={30} fill={C.gold} transform={`rotate(45 ${x} ${y})`} />
                    : <rect x={x - 50} y={y - 14} width={100} height={28} rx={6} fill={`url(#pat-f03s)`} />}
                  <Tx x={tx + 68} y={ty + 11} a="start" s={32} c={C.text} o={clamp01(p * 2 - 1)}>{t}</Tx>
                </g>
              );
            })}
          </Svg>
          <div style={{position: 'absolute', left: 1500, top: 945, opacity: 1 - lift, ...txt(26, 600, C.dim)}}>time → <span style={{fontStyle: 'italic'}}>about ten months</span></div>
          <div style={{opacity: 1 - lift}}><Legend x={GX + 40} y={950} pulse={pulse} s={26} /></div>
        </div>
      ) : null}
    </>
  );
};

// ================================================================ S1-2 Each step waits
const CHAIN: [number, string][] = [[0, '4.56s'], [1, '5.48s'], [2, '6.16s'], [6, '6.92s'], [10, '7.92s'], [13, '8.84s'], [14, '9.60s'], [16, '10.80s']];
export const F04: React.FC = () => {
  const S = useS();
  const GY = 250, RH = 40;
  const G = schedGeo(GX, GY, GW, RH, LW);
  const taut = S.ease('12.32s', 16);
  const jolt = S.on('20.48s') ? (() => { const t = S.f - S.at('20.48s'); return t < 8 ? -1 * (t / 8) : t < 14 ? -1 + 0.25 * Math.sin((t - 8) * 1.6) * (1 - (t - 8) / 6) : -1; })() : 0;
  const glint = S.on('20.48s', 8) ? bump(S.lin('20.48s', 18, 8)) : 0;
  const shrink = S.ease('23.44s', 24);
  const disc = S.ease('31.92s', 26);
  const yours = S.ease('34.96s', 18);
  const chained = new Set(CHAIN.filter(([, at]) => S.on(at)).map(([r]) => r));
  const st = (i: number): BarSt => ({g: 1, ms: ROWS[i][4].length ? ROWS[i][4] : undefined, o: chained.has(i) ? 1 : 0.4, dx: i === 13 ? jolt : 0, lo: chained.has(i) ? 1 : 0.6});
  // chain geometry
  const mid = (r: number) => { const [, , a, b] = ROWS[r]; return {xa: G.px(a + (r === 13 ? jolt : 0)), xb: G.px(b + (r === 13 ? jolt : 0)), y: G.ry(r) + RH / 2}; };
  const segs = CHAIN.slice(1).map(([r, at], i) => {
    const A = mid(CHAIN[i][0]), B = mid(r);
    const x1 = A.xb, y1 = A.y, x2 = B.xa, y2 = B.y;
    const bend = 40 * (1 - taut);
    return {d: `M${x1},${y1} Q${(x1 + x2) / 2 + bend},${(y1 + y2) / 2 - bend} ${x2},${y2}`, p: S.ease(at, 12), x1, y1, x2, y2, r};
  });
  const trick = S.on('16.24s') ? S.lin('16.24s', 60) : 0;
  // chart transform: shrink into the right half, then into the disc
  const k = lerp(1, 0.52, shrink);
  const tx = lerp(0, 860, shrink), ty = lerp(0, 230, shrink);
  const DX = 760, DY = 640, R = 280;
  const wedge = (a0: number, a1: number, r: number, cx: number, cy: number) => {
    const p = (a: number) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
    const [x0, y0] = p(a0), [x1, y1] = p(a1);
    return `M${cx},${cy} L${x0},${y0} A${r},${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1},${y1} Z`;
  };
  const ghosts: [string, string, number, number][] = [['mechanical engineering', '26.80s', 50, 153], ['server-side software', '28.24s', 153, 257], ['marketing launch', '29.76s', 257, 310]];
  const liftX = 40 * yours, liftY = -30 * yours;
  return (
    <>
      <H color={C.gold} at="0.30s">Each step waits</H>
      <Svg>
        <g opacity={1 - disc}>
          <g transform={`translate(${tx},${ty}) scale(${k})`}>
            <g opacity={S.on('s1') ? 1 : 0.55}>
              <Sched x={GX} y={GY} w={GW} rowH={RH} lw={LW} st={st} uid="f04" labels={1 - shrink} />
            </g>
            {/* the gold chain */}
            {S.on('2.88s') ? <circle cx={mid(0).xb} cy={mid(0).y} r={11} fill="none" stroke={C.gold} strokeWidth={5} opacity={S.ease('2.88s', 10)} /> : null}
            {segs.map((sg, i) => (
              <g key={i}>
                <Draw d={sg.d} p={sg.p} c={C.gold} w={5} len={900} />
                {sg.p >= 1 ? <circle cx={sg.x2} cy={sg.y2} r={10} fill="none" stroke={C.gold} strokeWidth={5} /> : null}
                {sg.r === 13 && glint > 0 ? <circle cx={(sg.x1 + sg.x2) / 2} cy={(sg.y1 + sg.y2) / 2} r={14 + 20 * glint} fill={rgba(C.gold, 0.5 * glint)} /> : null}
                {trick > 0 && trick < 1 ? (() => {
                  const t = clamp01(trick * 1.4 - i * 0.06);
                  if (t <= 0 || t >= 1) return null;
                  return <circle cx={lerp(sg.x1, sg.x2, t)} cy={lerp(sg.y1, sg.y2, t * t)} r={8} fill={C.gold} />;
                })() : null}
              </g>
            ))}
          </g>
          {/* ghost rows on the left */}
          {ghosts.map(([t, at], i) => {
            const p = S.ease(at, 16);
            if (p <= 0) return null;
            const y = 560 + i * 120;
            return (
              <g key={i} opacity={p * 0.75}>
                <rect x={140 + 60 * i} y={y} width={560} height={46} rx={8} fill={rgba(C.dim, 0.08)} stroke={rgba(C.dim, 0.6)} strokeWidth={3} strokeDasharray="10 8" />
              </g>
            );
          })}
        </g>
        {/* the disc */}
        {disc > 0 ? (
          <g opacity={disc}>
            {ghosts.map(([t, , a0, a1], i) => <path key={i} d={wedge(a0, a1, R, DX, DY)} fill={rgba(C.dim, 0.1)} stroke={rgba(C.dim, 0.7)} strokeWidth={3} strokeDasharray="10 8" />)}
            <g transform={`translate(${liftX},${liftY})`}>
              <path d={wedge(-50, 50, R, DX, DY)} fill={rgba(C.gold, 0.12)} stroke={C.gold} strokeWidth={5} />
              {/* a tiny chart in the wedge */}
              {[0, 1, 2, 3, 4].map(j => <rect key={j} x={DX + 50 + j * 30} y={DY - 70 + j * 30} width={80} height={16} rx={4} fill={j % 2 ? rgba(C.blue, 0.8) : rgba(C.slate, 0.8)} />)}
            </g>
          </g>
        ) : null}
      </Svg>
      {ghosts.map(([t, at], i) => (
        <div key={i} style={{position: 'absolute', left: 170 + 60 * i, top: 566 + i * 120, opacity: S.ease(at, 16) * (1 - disc), ...txt(28, 700, C.dim)}}>{t}</div>
      ))}
      {disc > 0 ? (
        <>
          {[['mechanical', 101], ['server-side', 205], ['marketing', 283]].map(([t, a], i) => {
            const ang = (a as number) * Math.PI / 180;
            const x = DX + (R + 50) * Math.cos(ang), y = DY + (R + 50) * Math.sin(ang);
            const al = Math.cos(ang) < -0.3 ? 'right' : Math.cos(ang) > 0.3 ? 'left' : 'center';
            return <div key={i} style={{position: 'absolute', left: al === 'right' ? x - 240 : al === 'left' ? x : x - 120, top: y - 20, width: 240, textAlign: al as any, opacity: disc, ...txt(30, 700, C.dim)}}>{t}</div>;
          })}
          <div style={{position: 'absolute', left: DX + R + 80, top: DY - 30, opacity: disc, ...txt(34, 700, C.gold)}}>hardware + embedded software</div>
        </>
      ) : null}
      <Lb at="34.96s" x={DX + R + 80} y={DY + 30} s={46} c={C.gold} wt={800}>your slice</Lb>
      <Lb at="16.24s" x={1260} y={250} s={34} c={C.gold} out="23.44s">waterfall</Lb>
    </>
  );
};

// ================================================================ S1-3 Pause: 12 weeks and 14 weeks
export const F05: React.FC = () => {
  const S = useS();
  const X0 = 260, PW = 52, RY = 820;
  const wx = (w: number) => X0 + w * PW;
  const SY = 560, BYb = 680, BH = 70;
  const hw = S.ease('2.96s', 22), sw = S.ease('5.92s', 24);
  const pin = S.ease('8.16s', 12);
  const x14 = S.ease('15.16s', 12), x26 = S.ease('21.00s', 12);
  const par = S.ease('25.08s', 14);
  const score = S.ease('27.64s', 12);
  const snap = S.ease('29.68s', 26);
  const flag = S.sp('32.28s', 0, {damping: 12});
  const dep = S.ease('36.04s', 18);
  const pulse = S.on('38.44s') ? bump(S.lin('38.44s', 16)) : 0;
  const pieceX = lerp(wx(10), wx(12), snap);
  return (
    <>
      <H color={C.blue} at="0.30s">12 weeks and 14 weeks</H>
      <Svg>
        {/* the week ruler */}
        <line x1={wx(0)} y1={RY} x2={wx(28)} y2={RY} stroke={C.dim} strokeWidth={3} opacity={S.ease('2.96s', 10)} />
        {S.on('2.96s') ? Array.from({length: 29}, (_, w) => (
          <g key={w} opacity={S.ease('2.96s', 10)}>
            <line x1={wx(w)} y1={RY} x2={wx(w)} y2={RY + (w % 2 ? 10 : 18)} stroke={C.dim} strokeWidth={2} />
            {w % 2 === 0 ? <Tx x={wx(w)} y={RY + 50} s={24} c={C.dim} mono w={500}>{w}</Tx> : null}
          </g>
        )) : null}
        <Tx x={wx(28) + 30} y={RY + 50} s={24} c={C.dim} a="start" w={600}>weeks</Tx>
        {/* waiting ticks at 14 and 26 */}
        {S.on('10.40s') ? [[14, x14], [26, x26]].map(([w, x]) => (
          <g key={w} opacity={S.ease('10.40s', 12) * (1 - 0.6 * x)}>
            <line x1={wx(w)} y1={RY - 300} x2={wx(w)} y2={RY} stroke={C.gold} strokeWidth={4} strokeDasharray="10 8" />
            <Tx x={wx(w)} y={RY - 314} s={32} c={C.gold} mono>{w}</Tx>
          </g>
        )) : null}
        {x14 > 0 ? <Cross x={wx(14) + 34} y={RY - 324} p={x14} /> : null}
        {x26 > 0 ? <Cross x={wx(26) + 34} y={RY - 324} p={x26} /> : null}
        {/* boards */}
        {hw > 0 ? <rect x={wx(0)} y={SY} width={12 * PW * hw} height={BH} rx={10} fill={rgba(C.slate, 0.85)} /> : null}
        {/* software: 10-week part, then the 4-week piece */}
        {sw > 0 ? (
          <g>
            {par > 0 ? <rect x={wx(0) - 8} y={BYb - 8} width={10 * PW + 16} height={BH + 16} rx={14} fill={rgba(C.blue, 0.25 * par)} /> : null}
            <rect x={wx(0)} y={BYb} width={(score > 0 ? Math.min(10, 14 * sw) : 14 * sw) * PW} height={BH} rx={10} fill={rgba(C.blue, 0.85)} />
            {sw * 14 > 10 && score > 0 ? <rect x={pieceX} y={BYb} width={(14 * sw - 10) * PW} height={BH} rx={10} fill={rgba(C.blue, 0.85)} /> : null}
            {score > 0 && snap <= 0 ? <line x1={wx(10)} y1={BYb - 10} x2={wx(10)} y2={BYb - 10 + (BH + 20) * score} stroke={C.bg} strokeWidth={6} /> : null}
          </g>
        ) : null}
        {/* pins at week 0 */}
        {pin > 0 ? [SY, BYb].map(y => <circle key={y} cx={wx(0)} cy={y + BH / 2} r={12 * pin} fill={C.gold} stroke={C.bg} strokeWidth={3} />) : null}
        {/* the end flag at 16 */}
        {S.on('32.28s') ? (
          <g opacity={clamp01(flag * 2)}>
            <line x1={wx(16)} y1={RY} x2={wx(16)} y2={lerp(RY, SY - 150, flag)} stroke={C.green} strokeWidth={5} />
            <path d={`M${wx(16)},${SY - 150} L${wx(16) + 60},${SY - 132} L${wx(16)},${SY - 114} Z`} fill={C.green} />
          </g>
        ) : null}
        {/* dependency */}
        {dep > 0 ? <Arrow x1={wx(12) - 6} y1={SY + BH + 4} x2={wx(12) + 14} y2={BYb - 4} at="36.04s" color={C.gold} w={5 + 3 * pulse} bend={-30} dur={14} /> : null}
      </Svg>
      {hw > 0.6 ? <div style={{position: 'absolute', left: wx(0) + 24, top: SY + 16, ...txt(32, 800, C.bg), opacity: clamp01(hw * 3 - 2)}}>boards: 12 weeks</div> : null}
      {sw > 0.6 ? <div style={{position: 'absolute', left: wx(0) + 24, top: BYb + 16, ...txt(32, 800, C.bg), opacity: clamp01(sw * 3 - 2)}}>software: 14 weeks</div> : null}
      <In at="10.40s" x={100} y={250} w={1400}>
        <div style={txt(42, 700, C.text)}>Boards take 12 weeks. Software takes 14.</div>
        <div style={{...txt(42, 700, C.gold), marginTop: 10}}>When is the project done?</div>
      </In>
      <Lb at="25.08s" x={wx(0)} y={BYb + BH + 160} s={30} c={C.blue} wt={700}>dev kits, toolchain, tests: in parallel</Lb>
      <Lb at="32.28s" d={6} x={wx(16) + 80} y={SY - 172} s={38} c={C.green} mono wt={700}>12 + 4 = 16</Lb>
      <Illus x={wx(16) + 80} y={SY - 120} t="for example" at="32.28s" d={10} />
      <Lb at="36.04s" d={8} x={wx(12) + 60} y={SY + BH + 2} s={28} c={C.gold}>dependency</Lb>
      <Ring x={1760} y={190} />
    </>
  );
};

// ================================================================ S1-4 What a schedule tells you
const HWROWS = [6, 7, 9, 10, 11, 12, 13];
export const F06: React.FC = () => {
  const S = useS();
  const GY = 300, RH = 36;
  const G = schedGeo(GX, GY, GW, RH, LW);
  // cursor position in weeks
  const curW = (() => {
    if (!S.on('4.28s')) return 0;
    if (!S.on('12.48s')) return 15.8 * S.ease('4.28s', 22);
    if (!S.on('17.00s')) return lerp(15.8, 27, S.ease('12.48s', 18));
    if (!S.on('17.00s', 10)) return lerp(27, 0, S.ease('17.00s', 10));
    // sweep forward again through kitting (parts) and fab (boards)
    const a = S.at('17.00s', 10), b = S.at('18.32s'), c = S.at('19.84s');
    if (S.f < b) return lerp(0, 15.6, (S.f - a) / (b - a));
    if (S.f < c) return lerp(15.6, 20.1, (S.f - b) / (c - b));
    return lerp(20.1, 24, clamp01((S.f - c) / 20));
  })();
  const fold = S.ease('s4', 12);
  const curO = S.on('4.28s') ? S.ease('4.28s', 8) * (1 - fold) : 0;
  const lit: Record<number, string> = {5: '5.16s', 6: '6.28s', 8: '7.20s', 9: '7.76s'};
  const slip = S.ease('23.04s', 22) * 3;
  const fix = S.ease('24.60s', 18) * 2;
  const squeeze = S.ease('27.84s', 22) * 5;
  const own = S.on('39.28s') ? bump(S.lin('39.28s', 24)) : 0;
  const st = (i: number): BarSt => {
    const hwRow = HWROWS.includes(i);
    const dx = hwRow ? slip + (i > 10 ? fix : 0) : 0;
    const glow = lit[i] && S.on(lit[i]) && !S.on('12.48s') ? S.ease(lit[i], 8) : (i === 13 && S.on('12.48s') && !S.on('s3') ? S.ease('12.48s', 10) : 0);
    return {g: 1, ms: ROWS[i][4].length ? ROWS[i][4] : undefined, dx, ext: i === 10 ? fix : 0, da: i === 14 ? squeeze : 0, glow: glow || (hwRow || i === 2 || i === 3 ? own : 0), gc: own > 0 ? C.slate : C.gold};
  };
  const n4 = [5, 6, 8, 9].filter(i => S.on(lit[i])).length;
  const cx = G.px(curW);
  // the spend line (along the bottom)
  const SPY = 990;
  const spendW = S.on('17.00s', 10) ? curW : 0;
  const lvl = (w: number) => (w >= 20.1 ? 2 : w >= 15.6 ? 1 : 0);
  const spendD = (() => {
    if (!S.on('17.00s', 10)) return '';
    const pts: string[] = [`M${G.px(0)},${SPY}`];
    let l = 0;
    for (const [w] of [[15.6], [20.1]]) if (spendW > w) { pts.push(`L${G.px(w)},${SPY - l * 26}`); l++; pts.push(`L${G.px(w)},${SPY - l * 26}`); }
    pts.push(`L${G.px(spendW)},${SPY - lvl(spendW) * 26}`);
    return pts.join(' ');
  })();
  const shipX = G.px(44);
  const peel = S.ease('31.04s', 24);
  const swStart = G.px(26 + squeeze);
  return (
    <>
      <H color={C.gold} at="0.30s">What a schedule tells you</H>
      <Svg>
        <Sched x={GX} y={GY} w={GW} rowH={RH} lw={LW} st={st} uid="f06" s={23} />
        {/* ship-date flag */}
        <g opacity={S.ease('1.76s', 12)}>
          <line x1={shipX} y1={GY - 50} x2={shipX} y2={GY + G.H} stroke={C.green} strokeWidth={4} />
          <path d={`M${shipX},${GY - 50} L${shipX - 50},${GY - 36} L${shipX},${GY - 22} Z`} fill={C.green} />
        </g>
        {/* cursor */}
        {curO > 0 ? <line x1={cx} y1={GY - 10} x2={cx} y2={GY + G.H + 6} stroke={C.gold} strokeWidth={5} opacity={curO} /> : null}
        {/* spend */}
        {spendD ? <path d={spendD} fill="none" stroke={C.gold} strokeWidth={5} strokeLinejoin="round" opacity={1 - fold} /> : null}
        {/* fix patch */}
        {fix > 0 ? <rect x={G.px(20 + slip + 4)} y={G.ry(10) + RH * 0.2} width={G.px(20 + 2) - G.px(20)} height={RH * 0.6} rx={5} fill={C.red} opacity={clamp01(fix)} /> : null}
        {/* squeeze arrows */}
        {squeeze > 0 && squeeze < 5 ? <path d={`M${swStart - 30},${G.ry(14) + RH / 2} l20,0 m-8,-8 l8,8 l-8,8`} stroke={C.red} strokeWidth={4} fill="none" /> : null}
        {/* the sliver peeled off and moved to the dev-kit rows */}
        {peel > 0 ? <rect x={lerp(G.px(26 + squeeze), G.px(17), peel)} y={lerp(G.ry(14), G.ry(5), peel) + RH * 0.2} width={G.px(3) - G.px(0)} height={RH * 0.6} rx={5} fill={C.blue} stroke={C.text} strokeWidth={2} /> : null}
      </Svg>
      <Lb at="1.76s" x={shipX - 220} y={GY - 66} w={160} s={26} c={C.green} right>ship date</Lb>
      {/* readouts */}
      {curO > 0 ? (
        <div style={{position: 'absolute', left: 1330, top: GY + 10, width: 470, opacity: curO, display: 'flex', flexDirection: 'column', gap: 12}}>
          <div style={{background: rgba(C.bg, 0.92), border: `2px solid ${C.gold}`, borderRadius: 14, padding: '10px 18px'}}>
            <div style={txt(24, 700, C.dim)}>bars at the cursor</div>
            <div style={txt(38, 800, C.gold)}>{S.on('8.64s') ? '4 at once' : n4}</div>
          </div>
          {S.on('10.24s') ? (
            <div style={{background: rgba(C.bg, 0.92), border: `2px solid ${C.gold}`, borderRadius: 14, padding: '10px 18px', opacity: S.ease('10.24s', 10)}}>
              <div style={txt(24, 700, C.dim)}>who you need</div>
              <div style={{display: 'flex', gap: 12, alignItems: 'center', marginTop: 4, opacity: S.ease('12.48s', 10, 14)}}>
                <Pill c={C.slate} s={30}>HW</Pill><Pill c={C.blue} s={30}>SW</Pill><span style={txt(28, 700, C.text)}>both on the hook</span>
              </div>
            </div>
          ) : null}
          {S.on('17.00s') ? (
            <div style={{background: rgba(C.bg, 0.92), border: `2px solid ${C.gold}`, borderRadius: 14, padding: '10px 18px', opacity: S.ease('17.00s', 10)}}>
              <div style={txt(24, 700, C.dim)}>money out</div>
              <div style={txt(30, 700, C.gold)}>{S.on('19.84s') ? 'parts, then boards' : S.on('18.32s') ? 'parts' : '…'}</div>
            </div>
          ) : null}
        </div>
      ) : null}
      {S.on('17.00s', 10) ? <div style={{position: 'absolute', left: 140, top: SPY - 46, opacity: 1 - fold, ...txt(26, 700, C.gold)}}>spend</div> : null}
      {S.on('24.60s') ? <div style={{position: 'absolute', left: G.px(20 + 3 + 4) + 30, top: G.ry(10) - 2, opacity: S.ease('24.60s', 10), ...txt(26, 800, C.red)}}>fix</div> : null}
      {S.on('34.16s') ? (
        <div style={{position: 'absolute', left: G.px(24 + 5) - 270, top: G.ry(11) - 4, opacity: S.ease('34.16s', 10)}}>
          <Pill c={C.blue} s={24} solid>bring-up tests</Pill>
        </div>
      ) : null}
      <In at="36.28s" x={100} y={952} from="up">
        <span style={txt(30, 600, C.dim)}><span style={{fontWeight: 800}}>Agile?</span> Fine: the hardware still has its own schedule</span>
      </In>
    </>
  );
};
