// Scenes for section 5: Substitution, done properly
import React from 'react';
import {C, MONO, rgba, useS} from '../kit';
import {Illus, Layer, Term, Tree, treePos, BetaGear, Cap, Tx, Tick, Cross, Spark, Stub, Arc, gtop, lerp, cl, gx, txt, tw, HUES} from '../motifs';

/** The pick-and-place gantry head: a carriage on the rail, an arm, and a gripper holding a payload. */
const Head: React.FC<{x: number; rail: number; drop: number; o?: number; label?: string; children?: React.ReactNode; grip?: number}> = ({x, rail, drop, o = 1, label, children, grip = 1}) => (
  <g opacity={o}>
    <rect x={x - Math.max(56, (label?.length || 0) * 8 + 18)} y={rail - 26} width={2 * Math.max(56, (label?.length || 0) * 8 + 18)} height={52} rx={10} fill="#2c323e" stroke={C.amber} strokeWidth={4} />
    {label ? <text x={x} y={rail + 10} fontSize={26} fill={C.amber} fontFamily={MONO} fontWeight={700} textAnchor="middle">{label}</text> : null}
    <rect x={x - 7} y={rail + 26} width={14} height={drop} fill={C.dim} />
    <path d={`M${x - 40} ${rail + 26 + drop} h80 M${x - 40} ${rail + 26 + drop} v${18 * grip} M${x + 40} ${rail + 26 + drop} v${18 * grip}`} stroke={C.paper} strokeWidth={6} strokeLinecap="round" fill="none" />
    <g transform={`translate(${x} ${rail + 26 + drop + 46})`}>{children}</g>
  </g>
);
const Tri: React.FC<{t: string; c?: string; r?: number; o?: number; sub?: string}> = ({t, c = C.amber, r = 30, o = 1, sub}) => (
  <g opacity={o}>
    <path d={`M0 ${-r} l${r * 1.25} ${r * 2.1} h${-r * 2.5} z`} fill={rgba(c, 0.18)} stroke={c} strokeWidth={3} strokeLinejoin="round" />
    <text y={r * 0.85} fontSize={r * 0.95} fill={c} fontFamily={MONO} fontWeight={700} textAnchor="middle">{t}</text>
    {sub ? <text x={r * 1.5} y={r * 0.9} fontSize={24} fill={C.dim} fontFamily={MONO} fontWeight={700}>{sub}</text> : null}
  </g>
);

// ---------------------------------------------------------------- F22: four clauses
export const F22: React.FC = () => {
  const S = useS();
  const rail = 250, TX = 1440;
  const cl1 = S.on('9.44s') ? 0 : 1, cl2 = S.on('9.44s') && !S.on('12.24s') ? 1 : 0, cl3 = S.on('12.24s') && !S.on('15.76s') ? 1 : 0, cl4 = S.on('15.76s') ? 1 : 0;
  // head motion per clause
  let hx = TX, drop = 60, carry = 1, payloadY = 0;
  const leafY = 610;
  if (cl1) { drop = lerp(60, leafY - rail - 120, S.ease('7.56s', 16)); carry = 1 - S.lin('8.64s', 8); }
  if (cl2) { const d = S.ease('9.68s', 14), u = S.ease('10.88s', 14); drop = lerp(60, leafY - rail - 160, d * (1 - u)); }
  if (cl4) { const d = S.ease('17.2s', 20); drop = lerp(60, 440 - rail - 120, d); }
  const split = S.ease('14.48s', 18);
  const ren = S.ease('21.76s', 14);
  const evap = S.on('28.32s') ? S.lin('28.32s', 18) : 0;
  const clash = S.on('20.0s') ? 0.6 + 0.4 * Math.sin((S.f - S.at('20.0s')) / 3) : 0;
  const rows = [
    {k: '7.28s', a: 'x[x := N]', b: '≡ N'},
    {k: '9.44s', a: 'y[x := N]', b: '≡ y', note: 'if x ≢ y'},
    {k: '12.24s', a: '(PQ)[x := N]', b: '≡ (P[x := N])(Q[x := N])'},
    {k: '15.76s', a: '(λy. P)[x := N]', b: '≡ λz. (P', sup: 'y→z', c: '[x := N])', note: 'z fresh: not free in N'},
  ];
  const lab = S.on('22.8s') ? '[x := N]' : undefined;
  return (
    <>
      <Layer>
        <Term x={110} y={250} src="M[x := N]" s={50} o={S.lin('1.36s', 10)} />
        {rows.map((r, i) => S.on(r.k) ? <g key={i} opacity={S.lin(r.k, 10) * (S.on('15.76s') || i < 3 ? 1 : 1)}>
          <Term x={110} y={390 + i * 118} src={r.a} s={34} />
          <Term x={110 + 17 * 20.4} y={390 + i * 118} src={r.b} s={34} />
          {r.sup ? <><Tx x={110 + 17 * 20.4 + tw(r.b, 34) + 2} y={372 + i * 118} s={22} mono c={C.text} w={500}>{r.sup}</Tx>
            <Term x={110 + 17 * 20.4 + tw(r.b, 34) + 56} y={390 + i * 118} src={r.c!} s={34} /></> : null}
          {r.note ? <Tx x={110 + 17 * 20.4} y={432 + i * 118} s={26} c={C.dim} w={600}>{r.note}</Tx> : null}
        </g> : null)}
        {/* rail */}
        <g opacity={(1 - evap) * S.lin('5.88s', 12)}>
          <line x1={1100} y1={rail} x2={1800} y2={rail} stroke={C.dim} strokeWidth={8} strokeLinecap="round" />
          {/* clause demos */}
          {cl1 ? <g>
            {carry > 0.5 ? <circle cx={TX} cy={leafY} r={34} fill="#111318" stroke={C.text} strokeWidth={3} /> : null}
            {carry > 0.5 ? <text x={TX} y={leafY + 12} fontSize={34} fill={C.text} fontFamily={MONO} fontWeight={700} textAnchor="middle">x</text> : <g transform={`translate(${TX} ${leafY})`}><Tri t="N" /></g>}
          </g> : null}
          {cl2 ? <g><circle cx={TX} cy={leafY} r={34} fill="#111318" stroke={C.text} strokeWidth={3} /><text x={TX} y={leafY + 12} fontSize={34} fill={C.text} fontFamily={MONO} fontWeight={700} textAnchor="middle">y</text></g> : null}
          {cl3 ? <Tree x={TX} y={500} src="PQ" dx={260} dy={150} r={32} /> : null}
          {cl4 ? <g>
            <Tree x={TX} y={480} src="λy. P" dy={150} r={32} />
            {ren > 0 ? <g opacity={ren}><rect x={TX - 48} y={448} width={96} height={64} rx={32} fill="#16181d" stroke={C.blue} strokeWidth={3} />
              <text x={TX - 12} y={492} fontSize={30} fill={C.blue} fontFamily={MONO} fontWeight={700} textAnchor="middle">λ</text>
              <text x={TX + 16} y={492} fontSize={30} fill={C.cyan} fontFamily={MONO} fontWeight={700} textAnchor="middle">z</text></g> : null}
          </g> : null}
          {/* heads */}
          {cl3 ? [-1, 1].map(k => <Head key={k} x={TX + k * 130 * split} rail={rail} drop={lerp(60, 280, split)} o={k < 0 || split > 0.05 ? 1 : 0} label={lab}><Tri t="N" r={24} /></Head>)
            : <Head x={hx} rail={rail} drop={drop} label={lab}>{carry > 0.5 ? <Tri t="N" r={26} sub={cl4 && S.on('20.0s') ? '' : undefined} /> : null}
              {cl4 && S.on('20.0s') ? <g><circle cx={36} cy={-24} r={18} fill="#111318" stroke={C.dim} strokeWidth={3} opacity={clash} /><text x={36} y={-15} fontSize={24} fill={C.dim} fontFamily={MONO} fontWeight={700} textAnchor="middle">y</text></g> : null}
            </Head>}
        </g>
        {evap > 0 ? <g transform={`translate(${TX} 610)`}><Tri t="N" o={evap} /></g> : null}
      </Layer>
      <Cap x={110} y={278} at="2.64s" s={30} c={C.dim}>M with N in place of x</Cap>
      <Cap x={1500} y={700} at="20.0s" out="22.68s" s={28} c={C.dim} center width={600}>a free y inside N: a clash</Cap>
      <Cap x={1440} y={780} at="28.32s" center width={700} s={32} c={C.amber}>an instruction, not a term</Cap>
      <Illus x={1600} y={170} at="5.88s" />
      <BetaGear />
    </>
  );
};

// ---------------------------------------------------------------- F23: capture
export const F23: React.FC = () => {
  const S = useS();
  const s = 110, X = 960, Y = 640, rail = 230;
  const naive = S.on('7.88s') && !S.on('16.48s');
  const g1 = S.ease('7.88s', 16);
  const cap = S.ease('10.28s', 18);
  const guard = S.on('16.76s') ? S.ease('16.76s', 12) * (1 - S.ease('19.36s', 12, 8)) : 0;
  const ren = S.on('19.36s');
  const g2 = S.ease('20.48s', 16);
  const A = ren ? 'λz. zx' : 'λy. yx';
  const B = 'λy. y(xy)', Bz = 'λz. z(xy)';
  const showB = (naive && g1 > 0.9) || (S.on('20.48s') && g2 > 0.9);
  const ax = gx(X, A, 5, s, 'middle');
  const headDrop = naive ? (g1 < 1 ? lerp(60, Y - rail - 220, g1) : 60) : S.on('20.48s') ? (g2 < 1 ? lerp(60, Y - rail - 220, g2) : 60) : 60;
  const carrying = !(naive && g1 >= 0.9) && !(S.on('20.48s') && g2 >= 0.9);
  const yb = gx(X, B, 7, s, 'middle'), lb = gx(X, B, 1, s, 'middle');
  return (
    <>
      <Layer>
        <line x1={600} y1={rail} x2={1500} y2={rail} stroke={C.dim} strokeWidth={8} strokeLinecap="round" />
        <Head x={ax} rail={rail} drop={headDrop} label="[x := xy]">{carrying ? <g>
          <Term x={0} y={14} src="xy" s={56} a="middle" stubs={S.lin('3.28s', 10)} />
        </g> : null}</Head>
        {!showB ? <Term x={X} y={Y} src={A} s={s} a="middle" wires={1} /> : null}
        {showB && naive ? <g>
          <Term x={X} y={Y} src={B} s={s} a="middle" wires={1} wop={{7: cap}} col={{7: cap > 0.5 ? C.cyan : C.dim}} />
          {cap < 1 ? <Stub x={yb} y={gtop(Y, s)} len={60} o={1 - cap} /> : null}
          {S.on('10.28s', 12) && !S.on('10.28s', 34) ? <Spark x={(yb + lb) / 2} y={gtop(Y, s) - 90} r={20} /> : null}
          {S.on('15.64s') ? <Cross x={X + tw(B, s) / 2 + 70} y={Y - 40} s={44} o={S.lin('15.64s', 8)} /> : null}
        </g> : null}
        {showB && !naive ? <g>
          <Term x={X} y={Y} src={Bz} s={s} a="middle" wires={1} stubs={1} />
          {S.on('24.4s') ? <Tick x={X + tw(Bz, s) / 2 + 70} y={Y - 40} s={48} o={S.lin('24.4s', 8)} /> : null}
        </g> : null}
        {/* the safety interlock over the binder */}
        {guard > 0 ? <g transform={`rotate(${-80 * (1 - guard)} ${gx(X, A, 0, s, 'middle') - 40} ${Y - 160})`}>
          <rect x={gx(X, A, 0, s, 'middle') - 40} y={Y - 170} width={170} height={36} rx={6} fill="#ffd23f" stroke="#111" strokeWidth={3} />
          {[0, 1, 2, 3, 4].map(i => <path key={i} d={`M${gx(X, A, 0, s, 'middle') - 30 + i * 34} ${Y - 134} l18 -36 h14 l-18 36 z`} fill="#111" />)}
        </g> : null}
      </Layer>
      {naive && g1 > 0.9 ? <Cap x={yb} y={Y + 30} at="12.48s" center width={200} s={32} w={700} c={S.on('13.84s') ? C.red : C.dim}>{S.on('13.84s') ? 'bound' : 'free'}</Cap> : null}
      <Cap x={960} y={800} at="15.64s" out="16.48s" center width={900} s={32} c={C.red}>captured: the meaning changed</Cap>
      <Cap x={960} y={800} at="16.76s" out="20.2s" center width={900} s={32} c={C.amber}>the fix: rename the binder first</Cap>
      <Cap x={960} y={800} at="22.8s" center width={900} s={32} c={C.green}>the y stays free</Cap>
      <Illus x={100} y={940} at="16.76s" />
      <BetaGear />
    </>
  );
};

// ---------------------------------------------------------------- F24: order matters
const Nut: React.FC<{x: number; y: number; t: string; rot?: number; o?: number}> = ({x, y, t, rot = 0, o = 1}) => {
  const pts = [0, 1, 2, 3, 4, 5].map(i => `${70 * Math.cos(i * Math.PI / 3)},${70 * Math.sin(i * Math.PI / 3)}`).join(' ');
  return <g opacity={o} transform={`translate(${x} ${y})`}>
    <g transform={`rotate(${rot})`}><polygon points={pts} fill="#3a404d" stroke={C.paper} strokeWidth={4} /><circle r={36} fill="#232833" stroke={C.dim} strokeWidth={3} /></g>
    <text y={18} fontSize={52} fill={C.text} fontFamily={MONO} fontWeight={700} textAnchor="middle">{t}</text>
  </g>;
};
const Wrench: React.FC<{x: number; y: number; rot?: number; label: string; c: string; o?: number}> = ({x, y, rot = 0, label, c, o = 1}) => (
  <g opacity={o} transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={70} y={-18} width={260} height={36} rx={18} fill={rgba(c, 0.25)} stroke={c} strokeWidth={4} />
    <path d="M70 -48 a52 52 0 1 0 0 96 l-8 -30 h-30 v-36 h30 z" fill={rgba(c, 0.25)} stroke={c} strokeWidth={4} transform="translate(0 0)" />
    <text x={200} y={-30} fontSize={30} fill={c} fontFamily={MONO} fontWeight={700} textAnchor="middle" transform={`rotate(${-rot} 200 -30)`}>{label}</text>
  </g>
);
export const F24: React.FC = () => {
  const S = useS();
  const NX = 1300;
  const Y1 = 330, Y2 = 590;
  const park = (y: number, up: number): [number, number] => [NX + 200, y + up];
  // a wrench's place and turn: approach on k1, turn on k2, back to its hook on k3 (each optional)
  const move = (y: number, up: number, k1?: string, k2?: string, k3?: string, off?: string) => {
    const a = k1 ? S.ease(k1, 12) : 0, t = k2 ? S.ease(k2, 14) : 0, b = k3 ? S.ease(k3, 12) : 0, o = off ? S.ease(off, 12) : 0;
    const [px, py] = park(y, up);
    const go = a * (1 - b) * (1 - o);
    return {x: lerp(px, NX, go), y: lerp(py, y, go), rot: -60 * t * (1 - b), nut: t};
  };
  const A1 = move(Y1, -130, '4.08s', '4.4s', '5.2s'), B1 = move(Y1, 130, '5.52s', '5.92s', '7.2s');
  const r1 = S.on('5.92s', 7) ? 'x' : S.on('4.4s', 7) ? 'y' : 'x';
  const B2 = move(Y2, 130, '8.96s', undefined, undefined, '9.36s'), A2 = move(Y2, -130, '9.84s', '10.0s', '11.36s');
  const r2 = S.on('10.0s', 6) ? 'y' : 'x';
  const lem = '      M[x := N][y := L]  ≡  M[y := L][x := N[y := L]]';
  return (
    <>
      <Layer>
        <Term x={120} y={Y1 + 18} src="x[x := y][y := x]  ≡  x" s={42} o={S.lin('4.08s', 10)} col={{22: S.on('7.68s') ? C.green : C.text}} />
        <Term x={120} y={Y2 + 18} src="x[y := x][x := y]  ≡  y" s={42} o={S.lin('8.96s', 10)} col={{22: S.on('10.4s') ? C.amber : C.text}} />
        {/* row 1 */}
        <Nut x={NX} y={Y1} t={r1} rot={-60 * (A1.nut + B1.nut)} o={S.lin('2.56s', 10)} />
        <Wrench x={A1.x} y={A1.y} rot={A1.rot} label="[x := y]" c={C.cyan} o={S.lin('2.56s', 10) * (1 - S.lin('8.48s', 8))} />
        <Wrench x={B1.x} y={B1.y} rot={B1.rot} label="[y := x]" c={C.pink} o={S.lin('2.56s', 10) * (1 - S.lin('8.48s', 8))} />
        {/* row 2 */}
        {S.on('8.48s') ? <>
          <Nut x={NX} y={Y2} t={r2} rot={-60 * A2.nut} o={S.lin('8.48s', 10)} />
          <Wrench x={B2.x} y={B2.y} rot={B2.rot} label="[y := x]" c={C.pink} o={S.lin('8.48s', 8) * (1 - S.lin('11.36s', 10))} />
          <Wrench x={A2.x} y={A2.y} rot={A2.rot} label="[x := y]" c={C.cyan} o={S.lin('8.48s', 8) * (1 - S.lin('11.36s', 10))} />
        </> : null}
        {S.on('11.36s') ? <g opacity={S.lin('11.36s', 12)}>
          <Term x={60} y={820} src={lem} s={40} hl={S.on('13.56s') ? [[44, 52, C.amber, 0.18 * S.lin('13.56s', 10)]] : undefined} />
          <Term x={300} y={890} src="if x ≢ y and x ∉ FV(L)" s={36} col={Object.fromEntries([...Array(22)].map((_, i) => [i, S.on('16.0s') ? C.amber : C.dim]))} />
        </g> : null}
      </Layer>
      <Cap x={1300} y={Y2 + 90} at="9.2s" out="9.84s" center width={500} s={28} c={C.dim}>no y: nothing to grip</Cap>
      <Cap x={960} y={940} at="19.12s" center width={1300} s={30} c={C.dim}>proof left out: “not hard, but rather boring”</Cap>
      <Illus x={100} y={940} at="2.56s" />
      <BetaGear />
    </>
  );
};
