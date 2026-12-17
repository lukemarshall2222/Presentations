// Scenes for section 9: The Ledger, and the wider world
import React from 'react';
import {C, MONO, FONT, useS, rnd} from '../kit';
import {Illus, Layer, Term, BetaGear, Twin, Ledger, Cap, Tx, lerp, cl, gx, txt, tw} from '../motifs';

// ---------------------------------------------------------------- F38: the balance sheet
const GOOD: [string, string][] = [['a clean account of functions', '4.0s'], ['variable binding', '5.12s'], ['rigorous substitution', '6.44s'], ['calculation as equality', '7.52s'],
  ['outcomes (normal forms)', '9.36s'], ['confluence', '10.28s'], ['unique answers', '11.32s'], ['recursion through fixed points', '12.44s'], ['a language as powerful as any computer', '14.56s']];
const BAD: [string, string][] = [['functions applied to themselves', '20.92s'], ['computations that run forever', '23.36s'], ['every function has a fixed point', '25.84s']];
export const F38: React.FC = () => {
  const S = useS();
  const LX = 160, LY = 200, LW = 1600, s = 30;
  const rowY = (i: number) => LY + 18 + 62 + i * 48.6 + 16;
  // the stylus follows whichever line is being engraved
  let tx = LX + 60, ty = rowY(0);
  [...GOOD.map((g, i) => ({k: g[1], x: LX + 70, y: rowY(i), w: g[0].length * 14})), ...BAD.map((b, i) => ({k: b[1], x: LX + LW / 2 + 60, y: rowY(i), w: b[0].length * 14}))].forEach(e => {
    if (S.on(e.k)) { tx = e.x + e.w * S.ease(e.k, 16); ty = e.y; }
  });
  if (!S.on('4.0s')) { tx = LX + 300; ty = LY + 200; }
  const park = S.on('26.36s') ? S.ease('26.36s', 12) : 0;
  tx = lerp(tx, 1500, park); ty = lerp(ty, 900, park);
  const bx = 960, by = 1000, L1 = 560, L2 = 560;
  const d = Math.min(L1 + L2 - 1, Math.hypot(tx - bx, ty - by));
  const a = Math.atan2(ty - by, tx - bx), b = Math.acos((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d));
  const e1 = [bx + L1 * Math.cos(a - b), by + L1 * Math.sin(a - b)], e2 = [bx + L1 * Math.cos(a + b), by + L1 * Math.sin(a + b)];
  const [ex, ey] = e1[1] < e2[1] ? e1 : e2;
  return (
    <>
      <Cap x={100} y={128} at={0} s={44} w={800}>the balance sheet</Cap>
      <Ledger x={LX} y={LY} w={LW} h={720} s={s} hs={34} gained={GOOD.map(([t, k]) => ({t, at: k}))} wrong={BAD.map(([t, k]) => ({t, at: k}))} />
      <Layer o={S.lin('2.4s', 12)}>
        <line x1={bx} y1={by} x2={ex} y2={ey} stroke={C.paper} strokeWidth={12} strokeLinecap="round" opacity={0.75} />
        <line x1={ex} y1={ey} x2={tx} y2={ty} stroke={C.paper} strokeWidth={10} strokeLinecap="round" opacity={0.75} />
        <circle cx={ex} cy={ey} r={12} fill={C.dim} />
        <circle cx={bx} cy={by} r={18} fill={C.dim} />
        <circle cx={tx} cy={ty} r={9} fill={C.amber} />
      </Layer>
      <Illus x={1580} y={140} at="2.4s" />
      <BetaGear />
    </>
  );
};

// ---------------------------------------------------------------- F39: as powerful as any computer
const HOLES = Array.from({length: 6 * 12}, (_, i) => rnd('hole' + i) < 0.38);
const PCard: React.FC<{x: number; y: number; label: string; o?: number; glow?: number; children?: React.ReactNode}> = ({x, y, label, o = 1, glow = 0, children}) => (
  <g opacity={o} transform={`translate(${x} ${y})`}>
    <path d="M0 0 H560 V300 H30 L0 270 Z" fill="#e9e2cf" stroke="#b9b09a" strokeWidth={3} />
    <text x={20} y={40} fontSize={30} fill="#2a2d35" fontFamily={FONT} fontWeight={800}>{label}</text>
    {HOLES.map((h, i) => h ? <rect key={i} x={40 + (i % 12) * 42} y={80 + Math.floor(i / 12) * 34} width={18} height={24} rx={3} fill={glow ? `rgba(255,214,120,${0.25 + 0.75 * glow})` : '#16181d'} /> : null)}
    {children}
  </g>
);
export const F39: React.FC = () => {
  const S = useS();
  const slide = S.ease('9.12s', 22);
  const glow = S.on('9.12s', 18) ? S.lin('9.12s', 10, 18) : 0;
  const c1x = lerp(160, 580, slide), c2x = lerp(1200, 580, slide);
  const extra = (k: string) => S.ease(k, 14);
  const names: [string, string][] = [['λ-definable', '2.16s'], ['Turing machines', '4.72s'], ['general recursive functions', '11.12s'], ['other definitions', '11.5s']];
  return (
    <>
      <Layer>
        {/* light shining through the aligned stack */}
        {glow > 0 ? HOLES.map((h, i) => h ? <rect key={i} x={580 + 40 + (i % 12) * 42 + 4} y={250 + 80 + Math.floor(i / 12) * 34} width={10} height={260} fill={`url(#beam)`} opacity={glow * 0.5} /> : null) : null}
        <defs><linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd678" stopOpacity={0.9} /><stop offset="1" stopColor="#ffd678" stopOpacity={0} /></linearGradient></defs>
        {S.on('2.16s') ? <PCard x={c1x} y={250} label="λ-definable" o={S.lin('2.16s', 10)} glow={glow}>
          <text x={500} y={42} fontSize={40} fill={C.blue} fontFamily={MONO} fontWeight={700} textAnchor="middle">λ</text></PCard> : null}
        {S.on('4.72s') ? <PCard x={c2x} y={250 - 16 * slide} label="Turing machines" o={S.lin('4.72s', 10)} glow={glow}>
          <g transform="translate(400 14)"><rect x={0} y={0} width={140} height={28} fill="none" stroke="#2a2d35" strokeWidth={2.5} />
            {[1, 2, 3, 4].map(i => <line key={i} x1={i * 28} y1={0} x2={i * 28} y2={28} stroke="#2a2d35" strokeWidth={2} />)}
            <path d="M56 34 l14 18 l14 -18 z" fill="#2a2d35" /></g></PCard> : null}
        {S.on('11.12s') ? <PCard x={580} y={250 - 32 - (1 - extra('11.12s')) * 160} label="general recursive functions" o={extra('11.12s')} glow={glow} /> : null}
        {S.on('11.5s') ? <PCard x={580} y={250 - 48 - (1 - extra('11.5s')) * 160} label="other definitions" o={extra('11.5s')} glow={glow} /> : null}
      </Layer>
      {S.on('9.12s') ? names.map(([n, k], i) => <Cap key={i} x={1220} y={250 + i * 56} at={i < 2 ? '9.12s' : k} s={30} c={C.text}>• {n}</Cap>) : null}
      <Cap x={1220} y={480} at="9.44s" s={30} c={C.amber}>every hole lines up</Cap>
      <Cap x={960} y={810} at="13.52s" center width={1200} s={46} w={800}>the Church–Turing thesis</Cap>
      <Cap x={960} y={880} at="17.92s" center width={1000} s={32} c={C.dim}>a thesis, not a theorem</Cap>
      <Illus x={100} y={940} at="2.16s" />
      <BetaGear />
    </>
  );
};

// ---------------------------------------------------------------- F40: neighbours and descendants
const ST = [760, 2260, 3760, 5260];
export const F40: React.FC = () => {
  const S = useS();
  const cam = ST[0] + (ST[1] - ST[0]) * S.ease('8.48s', 22) + (ST[2] - ST[1]) * S.ease('13.2s', 22) + (ST[3] - ST[2]) * S.ease('18.56s', 22);
  const back = S.ease('28.72s', 30);
  const W = 6400;
  const sc = lerp(1, 1720 / W, back);
  const camX = lerp(960 - cam, 100, back);
  const det = 1 - S.lin('29.2s', 10);
  const beforeLeft = !S.on('26.64s');
  const red = S.ease('26.64s', 14);
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 0, width: W, height: 1080, transformOrigin: '0 0', transform: `translate(${camX}px, ${lerp(0, 395, back)}px) scale(${sc})`}}>
        <svg width={W} height={1080} viewBox={`0 0 ${W} 1080`} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <rect x={40} y={760} width={W - 80} height={50} rx={10} fill="#5a4636" />
          {[200, 1500, 3000, 4500, 6000].map(x => <rect key={x} x={x} y={810} width={34} height={180} fill="#4a3a2c" />)}
          {/* station 1: two tools on hooks */}
          <text x={ST[0]} y={260} fontSize={64} fill={C.text} fontFamily={FONT} fontWeight={800} textAnchor="middle" opacity={det}>Combinatory logic</text>
          <g opacity={det}>
            {[['K := λxy. x', ST[0] - 300, 330], ['S := λxyz. xz(yz)', ST[0] + 230, 480]].map(([t, x, cw], i) => <g key={i} opacity={S.lin('1.52s', 10, i * 6)}>
              <circle cx={x as number} cy={318} r={9} fill={C.paper} /><path d={`M${x} 318 v30 q0 14 -14 14`} stroke={C.paper} strokeWidth={5} fill="none" />
              <rect x={(x as number) - (cw as number) / 2} y={360} width={cw as number} height={110} rx={14} fill="#232833" stroke={C.amber} strokeWidth={4} />
              <Term x={x as number} y={432} src={t as string} s={40} a="middle" />
            </g>)}
            {S.on('6.88s') ? <g opacity={S.lin('6.88s', 10)}><Term x={ST[0]} y={600} src="SKK ↠β λx. x" s={48} a="middle" /><Tx x={ST[0]} y={660} s={26} c={C.dim} a="middle">for example</Tx></g> : null}
          </g>
          {/* station 2: de Bruijn */}
          <text x={ST[1]} y={260} fontSize={64} fill={C.text} fontFamily={FONT} fontWeight={800} textAnchor="middle" opacity={det}>de Bruijn</text>
          <g opacity={det}>
            <Term x={ST[1]} y={480} src="λx. λy. x" s={80} a="middle" wires={1} o={1 - S.lin('10.16s', 12)} />
            {S.on('10.16s') ? <g opacity={S.lin('10.16s', 12)}>
              <Tx x={ST[1] - 150} y={480} s={80} mono c={C.blue} a="middle">λ</Tx><Tx x={ST[1]} y={480} s={80} mono c={C.blue} a="middle">λ</Tx><Tx x={ST[1] + 150} y={480} s={80} mono c={C.cyan} a="middle">2</Tx>
              <Tx x={ST[1]} y={560} s={26} c={C.dim} a="middle">illustrative notation: 2 counts binders outward</Tx>
            </g> : null}
            <g opacity={S.lin('8.6s', 10) * (1 - S.lin('11.84s', 14))}><rect x={ST[1] - 120} y={610} width={240} height={60} rx={12} fill="none" stroke={C.violet} strokeWidth={3} />
              <Tx x={ST[1]} y={652} s={30} c={C.violet} a="middle">α: renaming</Tx></g>
          </g>
          {/* station 3: Lisp */}
          <text x={ST[2]} y={260} fontSize={64} fill={C.text} fontFamily={FONT} fontWeight={800} textAnchor="middle" opacity={det}>{S.on('13.96s') ? 'Lisp, 1958' : 'Lisp'}</text>
          <g opacity={det}>
            {S.on('17.04s') ? <g opacity={S.lin('17.04s', 10)}><Tx x={ST[2]} y={480} s={52} mono a="middle" c={C.text}>((lambda (x) (* x x)) 3)</Tx><Tx x={ST[2]} y={550} s={26} c={C.dim} a="middle">for example</Tx></g> : null}
          </g>
          {/* station 4: strategy */}
          <text x={ST[3]} y={260} fontSize={64} fill={C.text} fontFamily={FONT} fontWeight={800} textAnchor="middle" opacity={det}>evaluation strategy</text>
          <g opacity={det}>
            {beforeLeft || red < 1 ? <g opacity={1 - red}>
              <Term x={ST[3]} y={480} src="(λu. v)Ω" s={80} a="middle" hl={S.on('19.84s') ? [[0, 9, C.amber, 0.12 * S.lin('19.84s', 10)]] : undefined} col={S.on('19.84s') ? {8: C.pink} : undefined} glow={S.on('19.84s') ? {8: S.lin('19.84s', 10)} : undefined} />
            </g> : null}
            {S.on('26.64s') ? <Term x={ST[3]} y={480} src="v" s={96} a="middle" o={red} col={{0: C.green}} /> : null}
            {S.on('24.4s') && beforeLeft ? <g opacity={S.lin('24.4s', 8)}>
              <path d={`M${gx(ST[3], '(λu. v)Ω', 0, 80, 'middle')} 560 l-18 36 h36 z`} fill={C.amber} />
              <Tx x={gx(ST[3], '(λu. v)Ω', 0, 80, 'middle')} y={640} s={30} c={C.amber} a="middle">leftmost: the outer redex</Tx>
            </g> : null}
          </g>
          {/* book spines */}
          {[['30.24s', 5960, '#3d5a8a'], ['31.56s', 6150, '#7a3d3d']].map(([k, x, c]) => S.on(k as string) ? <g key={k as string} opacity={S.lin(k as string, 10)}>
            <rect x={x as number} y={240} width={160} height={520} rx={10} fill={c as string} stroke={C.paper} strokeWidth={8} />
            <rect x={(x as number) + 30} y={300} width={100} height={20} fill={C.paper} opacity={0.6} />
          </g> : null)}
        </svg>
      </div>
      {back > 0.6 ? ['Combinatory logic', 'de Bruijn', 'Lisp, 1958', 'evaluation strategy'].map((t, i) =>
        <Cap key={i} x={100 + ST[i] * 1720 / W} y={500} at="29.3s" center width={380} s={28} w={700}>{t}</Cap>) : null}
      <Cap x={1800} y={690} at="29.9s" right width={700} s={28} c={C.dim}>for more</Cap>
      <Cap x={1800} y={740} at="30.24s" right width={700} s={32} w={700}><span style={{color: '#6f95d4'}}>■</span> Barendregt (1981)</Cap>
      <Cap x={1800} y={790} at="31.56s" right width={700} s={32} w={700}><span style={{color: '#c46a6a'}}>■</span> Hindley &amp; Seldin (2008)</Cap>
      <Illus x={100} y={150} at="1.52s" />
      <BetaGear ticks={['26.64s']} />
    </>
  );
};
