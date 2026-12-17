// Scenes for section 2: What it can represent
import React from 'react';
import {random} from 'remotion';
import {C, FONT, MONO, H, Svg, rgba, useS} from '../kit';
import {Pipe, Chamber, Lb, Tx, Badge, Panel, Pt, trim, cl01, lerp, tex, D, px, py, Pl, path} from '../motifs';

// ---------------------------------------------------------------- F07 · S2.1 Every Boolean function
const TRUE2 = [0, 1, 1, 0];
const truth = (d: number, i: number) => (d === 2 ? TRUE2[i] : random(`row${d}-${i}`) < 0.5 ? 1 : 0);
export const F07: React.FC = () => {
  const S = useS();
  const d = S.on('29.96s') ? 5 : S.on('29.50s') ? 4 : S.on('29.04s') ? 3 : 2;
  const dk = d === 5 ? '29.96s' : d === 4 ? '29.50s' : '29.04s';
  const n = 2 ** d;
  const strip = S.on('29.04s');
  const top = strip ? 300 : 350;
  const RH = strip ? Math.min(90, 600 / n) : 90;
  const rowY = (i: number) => top + i * RH + RH / 2 - (strip ? 0 : 45) + (strip ? 0 : 45);
  const grow = S.ease('17.20s', 18);
  const ANDX = 1000, ORX = 1400, ORY = strip ? 600 : 485;
  const trueRows = Array.from({length: n}, (_, i) => i).filter(i => truth(d, i));
  const pop = strip ? S.sp(dk, 0) : 1;
  const A = 1 - S.lin('s2', 12);
  const tags = S.lin('36.72s', 14);
  const cr = strip ? Math.max(6, Math.min(22, RH * 0.38)) : 24;
  const ROWS = [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 0]];
  const hl = (k: string, until?: string) => S.lin(k, 8) * (until ? 1 - S.lin(until, 8) : 1);
  return (
    <>
      <H color={C.violet}>Every Boolean function</H>
      <Svg>
        {/* rows */}
        <g opacity={S.lin('2.24s', 12)}>
          {Array.from({length: n}, (_, i) => {
            const y = rowY(i), t = truth(d, i);
            return <rect key={`${d}-${i}`} x={130} y={y - RH / 2 + (strip ? 1 : 4)} width={320} height={Math.max(2, RH - (strip ? 2 : 8))} rx={strip ? Math.min(8, RH / 3) : 12}
              fill={t ? rgba(C.green, 0.22) : rgba(C.panel2, 0.9)} stroke={t ? rgba(C.green, 0.8) : C.line} strokeWidth={strip && RH < 24 ? 1 : 2} opacity={strip ? 0.4 + 0.6 * pop : 1} />;
          })}
        </g>
        {/* branches per true row */}
        {S.on('17.20s') ? trueRows.map(i => {
          const y = rowY(i);
          const [a, b] = [[452, y], [ANDX - cr, y]] as [Pt, Pt];
          const [c1, c2] = trim([ANDX, y], [ORX, ORY], cr, 34);
          const j = S.ease('25.20s', 16);
          return (
            <g key={`b${d}-${i}`}>
              <Pipe a={a} b={b} w={strip ? Math.max(6, Math.min(14, RH * 0.35)) : 14} p={strip ? 1 : grow} />
              {grow > 0.95 ? <Chamber x={ANDX} y={y} r={cr} /> : null}
              {S.on('25.20s') ? <Pipe a={c1} b={c2} w={strip ? Math.max(5, Math.min(12, RH * 0.3)) : 12} p={strip ? 1 : j} /> : null}
              {tags > 0 ? <g opacity={tags}>
                <rect x={ANDX + cr + 8} y={y - Math.max(5, cr * 0.5)} width={Math.max(22, cr * 2.6)} height={Math.max(10, cr)} rx={3} fill={rgba(C.gold, 0.3)} stroke={C.gold} strokeWidth={2} />
              </g> : null}
            </g>
          );
        }) : null}
        {S.on('25.20s') ? <g opacity={S.lin('25.20s', 10)}><circle cx={ORX} cy={ORY} r={34} fill={rgba(C.green, 0.2)} stroke={C.green} strokeWidth={5} /></g> : null}
      </Svg>
      {/* d = 2 table text */}
      {!strip ? <>
        {['x₁', 'x₂', 'r'].map((h, k) => <Lb key={h} x={[200, 290, 400][k]} y={290} a="c" at="2.24s" s={32} w={700} c={k < 2 ? C.blue : C.green} mono t={h} />)}
        {ROWS.map((r, i) => r.map((v, k) => <Lb key={`${i}${k}`} x={[200, 290, 400][k]} y={rowY(i) - 22} a="c" at="2.24s" s={36} c={k === 2 && v ? C.green : C.text} mono>{v}</Lb>))}
      </> : null}
      {A > 0 && S.on('6.80s') ? <div style={{position: 'absolute', left: 130, top: 720, fontFamily: MONO, fontSize: 38, color: C.text, opacity: S.lin('6.80s', 10) * A, whiteSpace: 'nowrap'}}>
        {tex('XOR = ')}
        <span style={{background: rgba(C.gold, 0.28 * hl('8.64s', '11.12s')), borderRadius: 8}}>{tex('(x₁ AND NOT x₂)')}</span>
        <span style={{background: rgba(C.gold, 0.28 * hl('11.12s', '11.76s')), borderRadius: 8}}> OR </span>
        <span style={{background: rgba(C.gold, 0.28 * hl('11.76s', '14.32s')), borderRadius: 8}}>{tex('(NOT x₁ AND x₂)')}</span>
      </div> : null}
      <Lb x={130} y={800} at="1.92s" d={6} out="s2" s={30} w={500} c={C.dim}>any Boolean function: AND terms joined by an OR</Lb>
      {!strip ? <>
        <Lb x={720} y={rowY(2) - 66} a="c" at="22.16s" out="29.04s" s={28} c={C.violet} w={700} mono t="x₁ AND NOT x₂" />
        <Lb x={720} y={rowY(1) - 66} a="c" at="22.16s" out="29.04s" s={28} c={C.violet} w={700} mono t="NOT x₁ AND x₂" />
        <Lb x={ANDX} y={rowY(1) - 84} a="c" at="17.20s" d={16} out="29.04s" s={26} c={C.violet} w={700}>AND units</Lb>
      </> : null}
      <Lb x={ORX} y={ORY - 20} a="c" at="25.20s" d={4} s={30} c={C.green} w={800}>OR</Lb>
      {strip ? <Tx x={130} y={250} s={30} w={700} c={C.text} mono o={pop}>{`d = ${d} · ${n} rows`}</Tx> : null}
      {strip ? <Badge x={ANDX - 70} y={250} t="for example" /> : null}
      <Lb x={1480} y={330} at="30.48s" s={44} w={700} c={C.gold} mono t="2^d rows" />
      <Lb x={1480} y={400} at="33.76s" s={36} w={600} c={C.violet} t="up to 2^d hidden units" />
      {tags > 0 ? <Panel x={1480} y={720} w={380} c={C.gold} at="36.72s" d={8} pad="12px 18px">
        <div style={{fontSize: 24, color: C.dim, fontWeight: 600, fontFamily: FONT}}>one key, one row</div>
        <div style={{fontFamily: MONO, fontSize: 30, color: C.gold, marginTop: 4}}>1 0 1 1 0</div>
      </Panel> : null}
      <Lb x={960} y={940} a="c" at="40.64s" s={36} w={700} c={C.rose}>it memorises rows; it finds no structure</Lb>
    </>
  );
};

// ---------------------------------------------------------------- F08 · S2.2 Every continuous function
const TP: Pl = {x: 160, y: 330, w: 1100, h: 560, x0: 0, x1: 1, y0: 0, y1: 1};
const SM = D.smooth;
const fS = (x: number) => 0.5 + 0.28 * Math.sin(2 * Math.PI * (x - 0.1)) + 0.08 * Math.sin(6 * Math.PI * x);
export const F08: React.FC = () => {
  const S = useS();
  const nC = S.on('22.88s') ? 24 : S.on('22.32s') ? 12 : 6;
  const nk = nC === 24 ? '22.88s' : nC === 12 ? '22.32s' : '16.80s';
  const lv: number[] = SM.comp[String(nC)];
  const s1 = S.on('s1') ? 1 - S.lin('s2', 12) : 0;
  const inset = S.lin('11.52s', 10) * (1 - S.lin('s2', 12));
  const a = 0.3, b = 0.55;
  const fillBox = S.ease('10.32s', 16);
  const stairs = S.on('21.12s');
  const sliver = S.lin('37.68s', 12);
  const floor = py(TP, 0);
  const stairPath = () => { let d = ''; lv.forEach((v, i) => { const x0 = px(TP, i / nC), x1 = px(TP, (i + 1) / nC), y = py(TP, v); d += `${i ? 'L' : 'M'}${x0},${y} L${x1},${y} `; }); return d; };
  const sliverPath = () => {
    let d = '';
    lv.forEach((v, i) => {
      const xs = Array.from({length: 9}, (_, k) => i / nC + (k / 8) / nC);
      d += `M${px(TP, xs[0])},${py(TP, v)} ` + xs.map(x => `L${px(TP, x).toFixed(1)},${py(TP, fS(x)).toFixed(1)}`).join(' ') + ` L${px(TP, xs[8])},${py(TP, v)} Z `;
    });
    return d;
  };
  return (
    <>
      <H color={C.violet}>Every continuous function</H>
      <Svg>
        {/* the trough */}
        <g opacity={S.lin('0.56s', 10)}>
          <path d={`M${TP.x},${TP.y + 40} L${TP.x},${floor} L${TP.x + TP.w},${floor} L${TP.x + TP.w},${TP.y + 40}`} fill="none" stroke={C.pipe} strokeWidth={10} strokeLinejoin="round" />
        </g>
        {/* s1: two gates, one box */}
        {s1 > 0 ? <g opacity={s1}>
          {fillBox > 0 ? <rect x={px(TP, a)} y={lerp(floor, py(TP, 0.85), fillBox)} width={px(TP, b) - px(TP, a)} height={floor - lerp(floor, py(TP, 0.85), fillBox)} fill={rgba(C.gold, 0.5)} /> : null}
          {S.on('6.72s') ? <rect x={px(TP, a) - 5} y={lerp(TP.y - 20, py(TP, 0.92), S.ease('6.72s', 14))} width={10} height={floor - py(TP, 0.92)} fill={C.slate} /> : null}
          {S.on('8.32s') ? <rect x={px(TP, b) - 5} y={lerp(TP.y - 20, py(TP, 0.92), S.ease('8.32s', 14))} width={10} height={floor - py(TP, 0.92)} fill={C.slate} /> : null}
        </g> : null}
        {/* s2: compartments filled to the function's value at their centres */}
        {S.on('s2') ? <g key={nC}>
          {lv.map((v, i) => {
            const f = S.ease(nk, 16, nC === 6 ? i * 3 : 0);
            const x0 = px(TP, i / nC), x1 = px(TP, (i + 1) / nC);
            return <rect key={i} x={x0} y={lerp(floor, py(TP, v), f)} width={x1 - x0} height={floor - lerp(floor, py(TP, v), f)} fill={rgba(C.violet, 0.35)} />;
          })}
          {Array.from({length: nC - 1}, (_, i) => <line key={'w' + i} x1={px(TP, (i + 1) / nC)} y1={floor} x2={px(TP, (i + 1) / nC)} y2={py(TP, 0.95)} stroke={C.slate} strokeWidth={nC > 12 ? 3 : 5} opacity={0.8} />)}
          {stairs ? <path d={stairPath()} fill="none" stroke={C.violet} strokeWidth={5} opacity={S.lin('21.12s', 10)} /> : null}
          {sliver > 0 ? <path d={sliverPath()} fill={rgba(C.rose, 0.75)} opacity={sliver} /> : null}
        </g> : null}
        <path d={path(TP, SM.x, SM.y)} fill="none" stroke={rgba(C.paper, S.on('24.96s') ? 0.55 + 0.4 * S.lin('24.96s', 10) : 0.55)} strokeWidth={4} opacity={S.lin('0.56s', 14)} />
        {/* inset: four walls close into a cell */}
        {inset > 0 ? <g opacity={inset}>
          <rect x={1420} y={330} width={320} height={320} rx={10} fill={rgba(C.panel, 0.8)} stroke={C.line} strokeWidth={2} />
          {[[1500, 380, 1500, 600], [1660, 380, 1660, 600], [1460, 440, 1700, 440], [1460, 560, 1700, 560]].map(([x1, y1, x2, y2], k) => {
            const p = S.ease('12.56s', 10, k * 5);
            return p > 0 ? <line key={k} x1={x1} y1={y1} x2={lerp(x1, x2, p)} y2={lerp(y1, y2, p)} stroke={C.slate} strokeWidth={6} /> : null;
          })}
          <rect x={1503} y={443} width={154} height={114} fill={rgba(C.gold, 0.45 * S.lin('13.44s', 10))} />
        </g> : null}
      </Svg>
      <Badge x={TP.x + TP.w} y={TP.y - 60} t="illustration" a="r" o={S.lin('0.56s', 10)} />
      <Tx x={TP.x} y={floor + 14} a="c" s={26} c={C.dim} mono o={S.lin('0.56s', 10)}>0</Tx>
      <Tx x={TP.x + TP.w} y={floor + 14} a="c" s={26} c={C.dim} mono o={S.lin('0.56s', 10)}>1</Tx>
      <Tx x={TP.x + TP.w + 30} y={floor - 18} s={28} c={C.dim} mono o={S.lin('0.56s', 10)}>x</Tx>
      <Lb x={px(TP, a)} y={floor + 14} a="c" at="6.72s" out="s2" s={30} c={C.slate} mono w={700}>a</Lb>
      <Lb x={px(TP, b)} y={floor + 14} a="c" at="8.32s" out="s2" s={30} c={C.slate} mono w={700}>b</Lb>
      <Lb x={px(TP, (a + b) / 2)} y={py(TP, 0.85) - 50} a="c" at="10.32s" out="s2" s={32} c={C.gold} mono w={700}>a &lt; x &lt; b</Lb>
      <Lb x={1420} y={670} at="14.40s" out="s2" s={28} c={C.dim} w={500} width={340}>a second hidden layer does the ANDs</Lb>
      <Lb x={1420} y={286} at="11.52s" out="s2" s={26} c={C.slate} w={600}>in two dimensions</Lb>
      <Lb x={TP.x + 20} y={TP.y - 60} at="s2" s={30} c={C.violet} w={700}>{`${nC} boxes, each at the curve's value at its centre`}</Lb>
      {S.on('27.76s') ? <Panel x={1330} y={300} w={530} c={C.green} at="27.76s" pad="18px 22px">
        <div style={{fontSize: 32, fontWeight: 700, color: C.text, lineHeight: 1.3, fontFamily: FONT}}>one hidden layer is enough to approximate any continuous function <span style={{color: C.green}}>(1989)</span></div>
      </Panel> : null}
      <Lb x={1330} y={560} at="37.68s" s={30} c={C.rose} w={700}>approximate, not exact</Lb>
      <Lb x={1330} y={630} at="40.16s" s={30} c={C.rose} w={700}>enough units: how many? not said</Lb>
      <Lb x={1330} y={700} at="43.20s" s={30} c={C.rose} w={700} width={530}>will training find them? not said</Lb>
    </>
  );
};
