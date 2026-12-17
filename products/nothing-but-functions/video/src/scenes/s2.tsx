// Scenes for section 2: Stripping it down: λ-terms
import React from 'react';
import {contrast} from '@remotion/effects/contrast';
import {fractalNoise} from '@remotion/effects/fractal-noise';
import {noiseDisplacement} from '@remotion/effects/noise-displacement';
import {C, MONO, rgba, useS} from '../kit';
import {Illus, Fx, Layer, Term, Tree, treePos, Gear, BetaGear, BG, Cap, Tx, Tick, Cross, lerp, cl, gx, txt, tw, scan} from '../motifs';

// ---------------------------------------------------------------- F09: throw away the numbers
type Piece = {t: string; x: number; y: number; kind: 'num' | 'op' | 'var' | 'lam' | 'app' | 'gear'; s?: number; r?: number};
const HEAP: Piece[] = [
  {t: 'x² + 1', x: 330, y: 330, kind: 'num'}, {t: 'sin', x: 1720, y: 330, kind: 'op'}, {t: '+', x: 820, y: 290, kind: 'op'},
  {t: '3', x: 1150, y: 360, kind: 'num'}, {t: '√7', x: 520, y: 640, kind: 'num'}, {t: '×', x: 1380, y: 650, kind: 'op'},
  {t: '10', x: 1650, y: 520, kind: 'num'}, {t: '(3 + 5)', x: 860, y: 720, kind: 'num'}, {t: '−', x: 300, y: 560, kind: 'op'}, {t: 'cos', x: 1180, y: 830, kind: 'op'},
  {t: '7', x: 1580, y: 820, kind: 'num'}, {t: '÷', x: 1040, y: 520, kind: 'op'}, {t: '2', x: 640, y: 420, kind: 'num'},
  {t: 'x', x: 760, y: 520, kind: 'var', r: -6}, {t: 'λx. M', x: 1300, y: 470, kind: 'lam', r: 5}, {t: 'MN', x: 460, y: 820, kind: 'app', r: -4}, {t: 'β', x: 1460, y: 380, kind: 'gear'},
];
const ROW: Record<string, [number, string]> = {var: [480, '10.0s'], lam: [860, '11.28s'], app: [1200, '11.28s'], gear: [1520, '13.2s']};
export const F09: React.FC = () => {
  const S = useS();
  const dimNum = S.lin('4.32s', 14), dimOp = S.lin('5.04s', 14);
  const crush = S.on('6.0s') && !S.on('9.0s') ? Math.sin(cl(S.lin('6.0s', S.at('9.0s') - S.at('6.0s'))) * Math.PI) : 0;
  const goneGrey = S.lin('6.6s', 40);
  const amt = 1 + 5 * Math.min(1, crush * 1.6);
  return (
    <>
      <Fx x={0} y={0} w={1920} h={1010} effects={crush > 0.01 ? [contrast({amount: amt})] : []}>
        {HEAP.map((p, i) => {
          const grey = p.kind === 'num' || p.kind === 'op';
          const d = grey ? (p.kind === 'num' ? dimNum : dimOp) : 0;
          const col = grey ? `rgb(${Math.round(lerp(201, 92, d))},${Math.round(lerp(206, 96, d))},${Math.round(lerp(214, 104, d))})` : C.text;
          let x = p.x, y = p.y, rot = p.r || 0;
          if (!grey) {
            const [rx, k] = ROW[p.kind];
            const m = S.ease(k, 22);
            x = lerp(p.x, rx, m); y = lerp(p.y, 560, m); rot = lerp(rot, 0, m);
          }
          const o = grey ? 1 - goneGrey : 1;
          if (o <= 0) return null;
          const c = p.kind === 'lam' ? C.blue : p.kind === 'app' ? C.amber : p.kind === 'var' ? C.text : col;
          if (p.kind === 'gear') return <svg key={i} width={200} height={200} viewBox="-100 -100 200 200" style={{position: 'absolute', left: x - 100, top: y - 100, overflow: 'visible'}}>
            <Gear x={0} y={0} r={70} teeth={BG.teeth} hub={false} beta /></svg>;
          const card = !grey;
          return <div key={i} style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg)`, opacity: o, ...txt(card ? 56 : 64, card ? 700 : 500, c, true), whiteSpace: 'nowrap',
            ...(card ? {padding: '18px 28px', borderRadius: 16, border: `3px solid ${c}`, background: '#232833'} : {})}}>{p.t}</div>;
        })}
      </Fx>
      <Cap x={960} y={180} at="7.2s" center width={1400} s={44} w={700}>everything except functions themselves</Cap>
      <Cap x={480} y={650} at="10.0s" center width={300} s={28} c={C.dim}>variables</Cap>
      <Cap x={1030} y={650} at="11.28s" center width={600} s={28} c={C.dim}>two ways to build</Cap>
      <Cap x={1520} y={650} at="13.2s" center width={300} s={28} c={C.dim}>one rule</Cap>
      <Illus x={100} y={900} />
    </>
  );
};

// ---------------------------------------------------------------- F10: the grammar
const STATIONS = [
  {icon: 'x', rule: 'a variable is a term', c: C.text},
  {icon: 'MN', rule: 'if M and N are terms, (MN) is a term', c: C.amber},
  {icon: 'λu. M', rule: 'if u is a variable and M a term, (λu. M) is a term', c: C.blue},
];
export const F10: React.FC = () => {
  const S = useS();
  // the turret's index: station k faces right
  const idx = S.ease('4.64s', 16) + S.ease('7.92s', 16)
    - (S.on('20.4s') ? 2 * S.ease('20.4s', 10) : 0) + (S.on('21.04s') ? S.ease('21.04s', 10) : 0) + (S.on('21.68s') ? S.ease('21.68s', 10) : 0);
  const active = Math.round(idx);
  const cx = 420, cy = 450, R = 170;
  const pin = S.ease('12.48s', 10);
  const gram = S.ease('15.04s', 20);
  const cardO = (1 - gram * 0.6) * S.lin('2.48s', 10);
  const cols = [1000, 1310, 1660];
  const exs: [string, number, string][] = [['x', 0, '17.2s'], ['(xz)', 1, '17.5s'], ['((λx. x)(λx. x))', 1, '17.8s'], ['(λx. (xz))', 2, '18.1s']];
  const colHL = S.on('20.4s') ? active : -1;
  return (
    <>
      <Layer>
        <g transform={`translate(${cx} ${cy}) rotate(${-idx * 120})`} opacity={S.lin('0.5s', 12)}>
          <circle r={R} fill="#232833" stroke={C.paper} strokeWidth={5} />
          <circle r={R * 0.3} fill="#2c323e" stroke={C.dim} strokeWidth={3} />
          {STATIONS.map((st, k) => (
            <g key={k} transform={`rotate(${k * 120})`}>
              <rect x={R - 10} y={-40} width={130} height={80} rx={14} fill={rgba(st.c, 0.18)} stroke={st.c} strokeWidth={4} />
              <g transform={`translate(${R + 55} 0) rotate(${idx * 120 - k * 120})`}>
                <text x={0} y={11} fontSize={st.icon.length > 2 ? 26 : 34} fill={st.c} fontFamily={MONO} fontWeight={700} textAnchor="middle">{st.icon}</text>
              </g>
              <text x={R * 0.62} y={10} fontSize={28} fill={C.dim} fontFamily={MONO} fontWeight={700} textAnchor="middle" transform={`rotate(${idx * 120 - k * 120} ${R * 0.62} 0)`}>{k + 1}</text>
            </g>
          ))}
        </g>
        {/* the locking pin */}
        {pin > 0 ? <g opacity={pin}><rect x={cx - 12} y={lerp(cy - 320, cy - 60, pin)} width={24} height={70} rx={6} fill={C.red} /></g> : null}
      </Layer>
      <Illus x={140} y={900} at="2.48s" />
      {/* the active station's rule */}
      <div style={{position: 'absolute', left: 790, top: 300, width: 1030, height: 150, opacity: cardO, borderRadius: 18, border: `3px solid ${STATIONS[Math.min(2, active)].c}`, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`,
        display: 'flex', alignItems: 'center', padding: '0 34px', boxSizing: 'border-box', ...txt(38, 600, C.text)}}>
        <span style={{...txt(30, 800, C.dim, true), marginRight: 22}}>{Math.min(2, active) + 1}</span>{STATIONS[Math.min(2, active)].rule}
      </div>
      <Cap x={420} y={770} at="12.48s" center width={600} s={34} c={C.red} w={700}>and nothing else</Cap>
      {/* the grammar line */}
      {gram > 0 ? <Layer>
        <Tx x={cols[0] - 200} y={590} s={52} mono c={C.text} o={gram}>Λ =</Tx>
        {['V', '(ΛΛ)', '(λV. Λ)'].map((t, k) => <g key={k} opacity={gram}>
          <Tx x={cols[k]} y={lerp(450, 590, gram)} s={52} mono a="middle" c={[C.text, C.amber, C.blue][k]}>{t}</Tx>
          {k < 2 ? <Tx x={[1150, 1470][k]} y={590} s={52} mono a="middle" c={C.dim}>|</Tx> : null}
          {colHL === k ? <rect x={cols[k] - 105} y={540} width={210} height={330} rx={16} fill={rgba([C.text, C.amber, C.blue][k], 0.08)} stroke={[C.text, C.amber, C.blue][k]} strokeWidth={3} /> : null}
        </g>)}
        {exs.map(([t, k, at], i) => S.on(at) ? <g key={i} opacity={S.lin(at, 10)} transform={`translate(0 ${(1 - S.ease(at, 14)) * -30})`}>
          <Term x={cols[k]} y={k === 1 && t.length > 5 ? 780 : 690} src={t} s={t.length > 10 ? 30 : 40} a="middle" />
        </g> : null)}
      </Layer> : null}
      <BetaGear />
    </>
  );
};

// ---------------------------------------------------------------- F11: meet the λ-calculus
export const F11: React.FC = () => {
  const S = useS();
  const lift = S.ease('10.64s', 26);
  const fog = S.on('10.96s') ? Math.min(1, 0.45 * S.lin('10.96s', 30) + 0.55 * S.lin('12.64s', 24)) : 0;
  const lines: [string, string, string][] = [['made by', 'Alonzo Church', '2.56s'], ['', '1930s', '3.2s'], ['for', 'a foundation for mathematics', '4.72s'], ['and', 'which functions can be computed', '8.96s']];
  const lx = lerp(330, 1450, lift), ly = lerp(390, 560, lift), ls = lerp(70, 300, lift);
  return (
    <>
      <div style={{position: 'absolute', left: 200, top: 300, width: 1000, height: 460, borderRadius: 22, background: 'linear-gradient(160deg,#d9b26a,#a8803d 60%,#8a6630)', border: '4px solid #6e5126', boxShadow: '0 20px 50px rgba(0,0,0,0.5), inset 0 2px 0 rgba(255,255,255,0.4)', opacity: S.lin('0.2s', 12)}}>
        {[[24, 24], [952, 24], [24, 412], [952, 412]].map(([x, y], i) => <div key={i} style={{position: 'absolute', left: x, top: y, width: 22, height: 22, borderRadius: 11, background: 'radial-gradient(circle at 35% 35%, #f3dfae, #7a5a28)'}} />)}
        <div style={{position: 'absolute', left: 190, top: 40, ...txt(30, 800, '#3a2a10'), letterSpacing: 4}}>THE λ-CALCULUS</div>
        {lines.map(([k, v, at], i) => S.on(at) ? <div key={i} style={{position: 'absolute', left: 190, top: 110 + i * 78, opacity: S.lin(at, 10), display: 'flex', gap: 16, alignItems: 'baseline'}}>
          <span style={{...txt(26, 700, '#5a4218'), width: 110, textAlign: 'right'}}>{k}</span><span style={{...txt(38, 700, '#2a1d08')}}>{v}</span></div> : null)}
      </div>
      {/* the λ: engraved on the plate, then lifted off it */}
      <div style={{position: 'absolute', left: lx, top: ly, transform: 'translate(-50%,-50%)', ...txt(ls, 700, lift > 0 ? C.blue : '#3a2a10', true), opacity: S.lin('0.2s', 12)}}>λ</div>
      {fog > 0 ? <Fx x={1150} y={260} w={600} h={600} style={{mixBlendMode: 'screen', opacity: 0.7 * fog, WebkitMaskImage: 'radial-gradient(circle at 50% 50%, black 30%, transparent 68%)', maskImage: 'radial-gradient(circle at 50% 50%, black 30%, transparent 68%)'}}
        effects={[fractalNoise({fractalType: 'turbulent-smooth', scale: 180, complexity: 5, evolution: (S.f - S.at('10.96s')) * 4, contrast: 1.2, brightness: -0.3 + 0.15 * fog, offsetX: (S.f - S.at('10.96s')) * 1.5, seed: 7})]}>
        <div style={{width: 600, height: 600, background: '#000'}} />
      </Fx> : null}
      <Cap x={1450} y={830} at="12.64s" center width={600} s={34} c={C.text}>why λ? origin unclear</Cap>
      <Illus x={200} y={790} at="0.2s" />
      <BetaGear />
    </>
  );
};

// ---------------------------------------------------------------- F12: terms are trees
export const F12: React.FC = () => {
  const S = useS();
  const T1 = {x: 560, y: 380, src: 'y(λx. (xz))', dx: 170, dy: 140, r: 34};
  const reveal = S.on('2.32s') ? 4 * S.lin('2.32s', 30) : 0;
  const pul = (k: string) => S.on(k) && !S.on(k, 26) ? Math.sin(S.lin(k, 26) * Math.PI) : 0;
  const pa = pul('3.28s'), pl = pul('5.68s'), pv = pul('8.56s');
  const ex = S.on('13.12s') ? 1 - S.ease('13.12s', 18) : S.ease('11.36s', 18);
  const off: Record<number, [number, number]> = ex > 0 ? {1: [-110 * ex, 60 * ex], 2: [80 * ex, 20 * ex], 3: [40 * ex, 40 * ex], 4: [-70 * ex, 50 * ex], 5: [70 * ex, 50 * ex]} : {};
  const {pos} = treePos({...T1, off});
  const labels = ['y(λx. (xz))', 'y', 'λx. (xz)', 'xz', 'x', 'z'];
  const lab = S.on('14.4s') ? S.lin('18.08s', 10) : 0;
  const tryLift = S.on('18.8s') ? Math.sin(cl(S.lin('18.8s', 22)) * Math.PI) : 0;
  const hero = S.on('21.04s') ? 6 * S.lin('21.04s', 30) : 0;
  const lamN = pos[2];
  return (
    <>
      <Layer>
        <Term x={T1.x} y={270} src="y(λx. (xz))" s={52} a="middle" o={S.lin('0.0s', 10)} />
        <Tree {...T1} off={off} reveal={reveal} pulse={{0: pa, 3: pa, 2: pl, 1: pv, 4: pv, 5: pv}} />
        {ex > 0 ? pos.map(({n, X, Y}) => <g key={n.id} opacity={ex}>
          <text x={X + (n.k === 'lam' ? 0 : 0)} y={Y + (n.k === 'var' ? 72 : -48)} fontSize={26} fill={C.amber} fontFamily={MONO} textAnchor="middle" fontWeight={600}>{labels[n.id]}</text>
        </g>) : null}
        {/* the binder's label: engraved, and it will not lift */}
        {lab > 0 ? <g opacity={lab}>
          <rect x={lamN.X + 2} y={lamN.Y - 24} width={30} height={48} rx={6} fill="none" stroke={C.paper} strokeWidth={2.5} />
          <rect x={lamN.X - 2} y={lamN.Y - 28 - 26 * tryLift} width={38} height={56} rx={8} fill="none" stroke={C.red} strokeWidth={3} strokeDasharray="7 6" opacity={S.on('18.8s') ? 1 : 0} />
        </g> : null}
        {hero > 0 ? <>
          <Term x={1420} y={270} src="(λx. (λy. yx)z)v" s={46} a="middle" o={S.lin('21.04s', 10)} />
          <Tree x={1420} y={360} src="(λx. (λy. yx)z)v" dx={120} dy={108} r={30} reveal={hero} />
        </> : null}
      </Layer>
      <Cap x={560} y={880} at="18.08s" center width={700} s={32} c={C.paper}>the x in λx: a label, not a subterm</Cap>
      {S.on('22.84s') ? <div style={{position: 'absolute', left: 1600, top: 330, opacity: S.lin('22.84s', 10), transform: `rotate(${-6 + 4 * Math.sin((S.f - S.at('22.84s')) / 8)}deg)`, transformOrigin: '0 50%'}}>
        <div style={{width: 4, height: 70, background: C.paper, position: 'absolute', left: 0, top: -20}} />
        <div style={{marginLeft: 4, padding: '8px 46px 8px 16px', background: C.amber, clipPath: 'polygon(0 0, 100% 0, 84% 50%, 100% 100%, 0 100%)', ...txt(26, 800, C.bg), whiteSpace: 'nowrap'}}>hero term</div>
      </div> : null}
      <Illus x={100} y={960} at="11.36s" t="exploded view" />
      <BetaGear />
    </>
  );
};

// ---------------------------------------------------------------- F13: fewer parentheses, and a trap
const STEPS = ['((λx. (λy. (λz. (z((xy)z)))))(λu. u))', '(λx. (λy. (λz. (z((xy)z)))))(λu. u)', '(λx. (λy. (λz. (z(xyz)))))(λu. u)', '(λx. λy. λz. z(xyz))(λu. u)', '(λxyz. z(xyz))(λu. u)'];
/** indices of a kept in b (greedy subsequence match): map[i] = j or -1 */
const keepMap = (a: string, b: string) => {
  const A = [...a], B = [...b], m: number[] = [];
  let j = 0;
  for (let i = 0; i < A.length; i++) { if (j < B.length && A[i] === B[j]) { m.push(j); j++; } else m.push(-1); }
  return m;
};
const RULES = ['drop the outer brackets', 'application groups to the left', 'application binds tighter than λ', 'nested λs merge'];
export const F13: React.FC = () => {
  const S = useS();
  const keys = ['4.8s', '7.84s', '9.92s', '12.32s'];
  let st = 0; keys.forEach((k, i) => { if (S.on(k)) st = i; });
  const started = S.on(keys[0]);
  const t = started ? S.ease(keys[st], 22) : 0;
  const a = started ? STEPS[st] : STEPS[0], b = started ? STEPS[st + 1] : STEPS[0];
  const s = 44, X = 960, Y = 330;
  const m = keepMap(a, b);
  const op: Record<number, number> = {}, off: Record<number, [number, number]> = {};
  const cw = s * 0.6, ax0 = X - [...a].length * cw / 2, bx0 = X - [...b].length * cw / 2;
  const lifted: number[] = [];
  m.forEach((j, i) => {
    if (j < 0) { op[i] = 1 - cl(t * 1.4); off[i] = [0, -80 * cl(t * 1.4)]; if (/[()]/.test([...a][i])) lifted.push(i); }
    else off[i] = [(bx0 + j * cw - (ax0 + i * cw)) * cl(t * 1.4 - 0.4), 0];
  });
  const trap = S.ease('13.76s', 16);
  const wob = S.on('15.52s') && !S.on('20.08s') ? Math.min(1, S.lin('15.52s', 20)) : 0;
  const good = S.ease('20.08s', 20), bad = S.ease('21.68s', 20);
  const draw = S.on('26.16s') ? S.lin('26.16s', 14) : 0;
  const ghost = (k: number) => wob > 0 ? 0.5 * (0.5 + 0.5 * Math.sin(S.f / 3 + k * Math.PI)) * wob : 0;
  const tsrc = 'λy. y(xy)', ts = 100, tx0 = 960 - tw(tsrc, ts) / 2;
  return (
    <>
      {trap < 1 ? <div style={{position: 'absolute', inset: 0, opacity: 1 - trap}}>
        <Layer>
          <Term x={ax0} y={Y} src={a} s={s} op={op} off={off} plain col={Object.fromEntries([...a].map((c, i) => [i, /[()]/.test(c) ? C.paper : c === 'λ' || (i > 0 && [...a][i - 1] === 'λ') ? C.blue : C.text]))} />
          {/* the clamps on the brackets being removed */}
          {lifted.map(i => <g key={i} opacity={1 - cl(t * 1.4)} transform={`translate(${ax0 + (i + 0.5) * cw} ${Y - 64 - 80 * cl(t * 1.4)})`}>
            <path d="M-12 -14 h22 v8 h-14 v14 h14 v8 h-22 z" fill={rgba(C.amber, 0.3)} stroke={C.amber} strokeWidth={2.5} /><line x1={10} y1={0} x2={22} y2={0} stroke={C.amber} strokeWidth={3} />
          </g>)}
        </Layer>
        {RULES.map((r, i) => <div key={i} style={{position: 'absolute', left: 520, top: 480 + i * 92, width: 880, height: 72, borderRadius: 14, boxSizing: 'border-box', padding: '0 24px', display: 'flex', alignItems: 'center', gap: 18,
          border: `2.5px solid ${started && i <= st && S.on(keys[i]) ? C.amber : C.line}`, background: started && i === st ? rgba(C.amber, 0.1) : 'transparent', opacity: S.lin('3.2s', 12, i * 3), ...txt(32, 600, started && S.on(keys[i]) ? C.text : C.dim)}}>
          <span style={{...txt(28, 800, C.amber, true)}}>{i + 1}</span>{S.on(keys[i]) ? r : ''}</div>)}
        <Illus x={100} y={940} at="4.8s" t="illustration: brackets as clamps" />
      </div> : null}
      {trap > 0 ? <>
        <Fx x={360} y={170} w={1200} h={240} style={{opacity: trap}} effects={wob > 0.02 ? [noiseDisplacement({center: [0.5, 0.55], radius: 0.95, strength: 22 * wob, seed: Math.floor(S.f / 2), grainSize: 18, passes: 4})] : []}>
          <svg width={1200} height={240} viewBox="360 170 1200 240" style={{position: 'absolute', left: 0, top: 0}}>
            <Term x={tx0} y={340} src={tsrc} s={ts} />
            {/* ghost brackets for the two readings */}
            {[[3.5, 8.9], [-0.5, 4.5]].map(([l, r], k) => <g key={k} opacity={ghost(k)}>
              <text x={tx0 + (l + 0.5) * ts * 0.6} y={340} fontSize={ts} fill={k ? C.red : C.green} fontFamily={MONO} textAnchor="middle">(</text>
              <text x={tx0 + (r + 0.5) * ts * 0.6} y={340} fontSize={ts} fill={k ? C.red : C.green} fontFamily={MONO} textAnchor="middle">)</text>
            </g>)}
          </svg>
        </Fx>
        <Layer>
          {good > 0 ? <g>
            <Tree x={560} y={560} src="λy. y(xy)" dx={130} dy={100} r={32} reveal={4 * good} />
            {draw > 0 ? <rect x={330} y={510} width={460} height={410} rx={30} fill="none" stroke={C.green} strokeWidth={4} opacity={draw} /> : null}
            <Tick x={830} y={560} s={40} o={good} />
            <Tx x={870} y={572} s={32} c={C.green} o={good}>one function</Tx>
            <Tx x={560} y={968} s={26} c={C.dim} mono a="middle" o={good}>λy. (y(xy))</Tx>
          </g> : null}
          {bad > 0 ? <g opacity={bad}>
            <Tree x={1420} y={560} src="(λy. y)(xy)" dx={130} dy={100} r={32} o={0.75} />
            <Cross x={1700} y={560} s={36} />
            <Tx x={1420} y={968} s={26} c={C.dim} mono a="middle">(λy. y)(xy)</Tx>
          </g> : null}
        </Layer>
        <Cap x={960} y={418} at="26.16s" center width={900} s={34} c={C.green} w={700}>when in doubt, draw the tree</Cap>
      </> : null}
      <BetaGear />
    </>
  );
};
