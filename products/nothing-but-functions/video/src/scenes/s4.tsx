// Scenes for section 4: Renaming: α-conversion
import React from 'react';
import {C, MONO, rgba, useS} from '../kit';
import {Illus, Layer, Term, BetaGear, Cap, Tx, Tick, Cross, Spark, Arc, Stub, gtop, lerp, cl, gx, txt, tw, mix, HUES} from '../motifs';

// ---------------------------------------------------------------- F18: names don't matter
export const F18: React.FC = () => {
  const S = useS();
  const s1 = 96, Y1 = 330;
  const fit = S.ease('7.92s', 22);
  const dimTop = S.lin('9.2s', 14);
  const A = {x: 560, src: 'λx. x²'}, B = {x: 1360, src: 'λu. u²'};
  const allOff = Object.fromEntries([...Array(6)].map((_, i) => [i, 0]));
  const lift = (x: number) => ({tx: lerp(0, 960 - x, fit), ty: -70 * cl(fit * 2)});
  // part two: the label maker
  const src2 = 'λx. x(λz. xy)', src2b = 'λu. u(λz. uy)', s2 = 86, X2 = 760, Y2 = 690;
  const print = S.ease('9.76s', 16);
  const cut = S.ease('11.04s', 18);
  const swapped = S.on('11.04s', 18);
  const targets = [1, 4, 10].map(i => gx(X2, src2, i, s2, 'middle'));
  const mk = {x: 1500, y: 640};
  return (
    <>
      <Layer>
        <g opacity={1 - 0.6 * dimTop}>
          {S.on('3.44s') ? <Term x={A.x} y={Y1} src={A.src} s={s1} a="middle" wires={S.ease('3.44s', 14)} o={S.lin('3.44s', 10)} /> : null}
          {S.on('5.68s') ? <Term x={B.x} y={Y1} src={B.src} s={s1} a="middle" wires={S.ease('5.68s', 14)} o={S.lin('5.68s', 10)} /> : null}
          {fit > 0 ? [A, B].map((t, k) => { const l = lift(t.x); return <g key={k} transform={`translate(${l.tx} ${l.ty})`}><Term x={t.x} y={Y1} src={t.src} s={s1} a="middle" wires={1} op={allOff} wc={{4: k ? C.cyan : C.cyan}} /></g>; }) : null}
        </g>
        {/* part two */}
        {S.on('9.2s') ? <g opacity={S.lin('9.2s', 12)}>
          <Term x={X2} y={Y2} src={swapped ? src2b : src2} s={s2} a="middle" wires={1} stubs={1} />
          {/* label maker */}
          <g transform={`translate(${mk.x} ${mk.y})`}>
            <rect x={-70} y={-110} width={160} height={220} rx={26} fill="#2c323e" stroke={C.paper} strokeWidth={4} />
            <rect x={-46} y={-84} width={112} height={50} rx={8} fill="#111318" stroke={C.dim} strokeWidth={2} />
            <text x={10} y={-48} fontSize={30} fill={C.cyan} fontFamily={MONO} textAnchor="middle" fontWeight={700}>u</text>
            {[0, 1, 2, 3, 4, 5].map(i => <circle key={i} cx={-30 + (i % 3) * 40} cy={-4 + Math.floor(i / 3) * 40} r={12} fill="#3a404d" />)}
          </g>
          {/* the printed strip, cut into three pieces that land on the whole wire */}
          {print > 0 && !swapped ? [0, 1, 2].map(k => {
            const sx = mk.x - 70 - print * 180 + k * 56, sy = mk.y + 60;
            const x = lerp(sx, targets[k], cut), y = lerp(sy, Y2 - s2 * 0.35, cut) - Math.sin(cut * Math.PI) * 120;
            return <g key={k} transform={`translate(${x} ${y})`}><rect x={-26} y={-30} width={52} height={60} rx={6} fill="#f0ead8" stroke={C.cyan} strokeWidth={3} />
              <text y={14} fontSize={40} fill="#16181d" fontFamily={MONO} textAnchor="middle" fontWeight={700}>u</text></g>;
          }) : null}
        </g> : null}
      </Layer>
      <Cap x={960} y={Y1 + 40} at="7.92s" center width={900} s={32} c={C.cyan}>the same wire: the same function</Cap>
      <Illus x={1600} y={770} at="9.76s" />
      <Cap x={960} y={Y2 + 70} at="12.0s" center width={1000} s={28} c={C.dim}>λz and the free y: untouched</Cap>
      {S.on('14.4s') ? <Layer>
        <g opacity={S.lin('14.4s', 12)}>
          <Term x={600} y={930} src="λx. M =α λy. M" s={54} />
          <Tx x={600 + tw('λx. M =α λy. M', 54) + 2} y={902} s={30} mono c={C.text} w={500}>x→y</Tx>
        </g>
      </Layer> : null}
      <Cap x={1170} y={895} at="14.4s" s={30} c={C.text}>: rename a binder and its whole wire</Cap>
      <BetaGear />
    </>
  );
};

// ---------------------------------------------------------------- F19: two ways renaming goes wrong
const Winch: React.FC<{x: number; y: number; rot: number; o?: number; c?: string}> = ({x, y, rot, o = 1, c = C.pink}) => (
  <g opacity={o} transform={`translate(${x} ${y})`}>
    <circle r={30} fill="#2c323e" stroke={c} strokeWidth={4} />
    <g transform={`rotate(${rot})`}>{[0, 60, 120].map(a => <line key={a} x1={-24} x2={24} transform={`rotate(${a})`} stroke={c} strokeWidth={3} />)}</g>
    <circle r={6} fill={c} />
  </g>
);
export const F19: React.FC = () => {
  const S = useS();
  const s = 104;
  // fail 1: λx. y → λy. y, the loose y captured
  const X1 = 500, Y = 560, A = 'λx. y';
  const re1 = S.on('6.56s');
  const reel1 = S.ease('11.28s', 20);
  const bx1 = gx(X1, A, 1, s, 'middle'), yx1 = gx(X1, A, 4, s, 'middle'), t1 = gtop(Y, s);
  const dim = S.lin('30.08s', 14);
  // fail 2: λx. λy. x → λy. λy. y, grabbed by the inner binder
  const X2 = 1400, B = 'λx. λy. x';
  const re2 = S.on('18.88s');
  const reel2 = S.ease('23.44s', 20);
  const ob = gx(X2, B, 1, s, 'middle'), ib = gx(X2, B, 5, s, 'middle'), lx = gx(X2, B, 8, s, 'middle');
  const strip = (x: number, y: number, a: string, b: string, k: string, at: string) => S.on(at) ? <div style={{position: 'absolute', left: x - 260, top: y, width: 520, textAlign: 'center', opacity: S.lin(at, 10) * (1 - 0.5 * dim), ...txt(32, 600, C.text)}}>
    <span style={{padding: '8px 18px', borderRadius: 10, background: '#232833', border: `2px solid ${S.on(k) ? C.red : C.line}`}}>{S.on(k) ? b : a}</span></div> : null;
  return (
    <>
      <Cap x={100} y={210} at="5.12s" width={820} s={32} c={C.text} style={{border: `2.5px solid ${C.line}`, borderRadius: 14, padding: '12px 20px', background: C.panel}}>1. the new name must not be free inside</Cap>
      <Cap x={1000} y={210} at="17.36s" width={820} s={32} c={C.text} style={{border: `2.5px solid ${C.line}`, borderRadius: 14, padding: '12px 20px', background: C.panel}}>2. the new name must not be a binder inside</Cap>
      <Layer>
        {S.on('6.56s') ? <g opacity={S.lin('6.56s', 10) * (1 - 0.6 * dim)}>
          <Term x={X1} y={Y} src={re1 ? 'λy. y' : A} s={s} a="middle" col={{1: C.cyan, 4: reel1 > 0.5 ? C.cyan : C.dim}} />
          {reel1 < 1 ? <Stub x={yx1} y={t1} len={60 * (1 - reel1)} o={1 - reel1} /> : null}
          {reel1 > 0 ? <Arc x1={yx1} x2={bx1} y={t1} c={C.cyan} p={reel1} w={5} /> : null}
          <Winch x={bx1} y={t1 - 70} rot={reel1 * 540} o={S.lin('7.6s', 10)} c={C.cyan} />
          {S.on('11.28s', 10) && !S.on('11.28s', 30) ? <Spark x={(bx1 + yx1) / 2} y={t1 - 60} r={18} /> : null}
        </g> : null}
        {S.on('18.88s') ? <g opacity={S.lin('18.88s', 10) * (1 - 0.6 * dim)}>
          <Term x={X2} y={Y} src={'λy. λy. y'} s={s} a="middle" col={{1: C.cyan, 5: C.pink, 8: reel2 > 0.5 ? C.pink : C.cyan}} op={{1: S.lin('19.44s', 8), 8: S.lin('19.44s', 8)}} />
          <Term x={X2} y={Y} src={B} s={s} a="middle" hues op={Object.fromEntries([...Array(9)].map((_, i) => [i, [1, 8].includes(i) ? 1 - S.lin('19.44s', 8) : 0]))} />
          <Arc x1={lx} x2={ob} y={gtop(Y, s)} c={C.cyan} p={1 - reel2} w={5} />
          {reel2 > 0 ? <Arc x1={lx} x2={ib} y={gtop(Y, s)} c={C.pink} p={reel2} w={5} /> : null}
          <Winch x={ib} y={gtop(Y, s) - 70} rot={reel2 * 540} o={S.lin('23.44s', 8)} />
          {S.on('24.16s') && !S.on('24.16s', 20) ? <Spark x={(lx + ib) / 2} y={gtop(Y, s) - 60} r={18} /> : null}
        </g> : null}
      </Layer>
      {strip(X1, 680, 'every input ↦ y', 'every input ↦ itself', '13.92s', '12.32s')}
      {strip(X2, 680, 'return the first input', 'return the second', '28.24s', '25.84s')}
      <Illus x={100} y={940} at="7.6s" />
      <Cap x={960} y={820} at="30.08s" center width={1500} s={40} w={700} c={C.text}>renaming must never change which binder a variable belongs to</Cap>
      <BetaGear />
    </>
  );
};

// ---------------------------------------------------------------- F20: pause and try
const OPTS = [{src: 'λy. y(λx. x)', x: 400, ok: true}, {src: 'λy. y(λx. y)', x: 960}, {src: 'λy. y(λy. x)', x: 1520}];
const Key: React.FC<{x: number; y: number; rot?: number; o?: number}> = ({x, y, rot = 0, o = 1}) => (
  <g opacity={o} transform={`translate(${x} ${y}) rotate(${rot})`}>
    <circle cx={0} cy={70} r={30} fill="none" stroke={C.amber} strokeWidth={8} />
    <rect x={-6} y={-70} width={12} height={110} fill={C.amber} />
    <path d="M6 -70 h22 v14 h-14 v12 h14 v14 h-22 z" fill={C.amber} />
  </g>
);
export const F20: React.FC = () => {
  const S = useS();
  const s0 = 84, Y0 = 330, s = 56, Y = 610;
  const rev = S.on('9.28s');
  const kx = S.on('15.04s') ? lerp(OPTS[1].x, OPTS[2].x, S.ease('15.04s', 14)) : S.on('10.96s') ? lerp(OPTS[0].x, OPTS[1].x, S.ease('10.96s', 14)) : OPTS[0].x;
  const ky = 820 - 40 * (S.on('9.28s') ? S.ease('9.28s', 10) : 0);
  const turn = S.on('10.96s') ? 0 : S.ease('9.6s', 12) * 70;
  const jam = (k: string) => S.on(k, 12) && !S.on(k, 30) ? 6 * Math.sin((S.f - S.at(k)) * 2) : 0;
  return (
    <>
      <Layer>
        <Term x={960} y={Y0} src="λx. x(λx. x)" s={s0} a="middle" wires={S.ease('1.12s', 14)} o={S.lin('1.12s', 10)} />
        {OPTS.map((o, i) => S.on('5.2s', i * 4) ? <g key={i} opacity={S.lin('5.2s', 10, i * 4)}>
          <rect x={o.x - 250} y={Y - 150} width={500} height={210} rx={24} fill={rgba(C.paper, 0.04)} stroke={rev ? C.paper : C.line} strokeWidth={3} />
          <Tx x={o.x - 230} y={Y - 110} s={30} c={C.dim} w={700}>{'abc'[i]}</Tx>
          <Term x={o.x} y={Y} src={o.src} s={s} a="middle" wires={rev ? S.ease('9.28s', 14) : 0} stubs={rev ? S.ease('9.28s', 14) : 0}
            wc={i === 1 && S.on('10.96s', 12) ? {10: C.red} : undefined} glow={i === 1 && S.on('10.96s', 12) ? {10: 1} : undefined} />
        </g> : null)}
        {rev ? <g transform={`translate(${jam('10.96s') + jam('15.04s')} 0)`}><Key x={kx} y={ky} rot={turn} o={S.lin('9.28s', 8)} /></g> : null}
        {S.on('9.6s', 12) ? <Tick x={OPTS[0].x + 200} y={Y - 110} s={40} /> : null}
        {S.on('10.96s', 12) ? <Cross x={OPTS[1].x + 200} y={Y - 110} s={34} /> : null}
        {S.on('15.04s', 12) ? <Cross x={OPTS[2].x + 200} y={Y - 110} s={34} /> : null}
      </Layer>
      <Cap x={960} y={140} at="1.12s" center width={1200} s={32} c={C.dim}>which of these mean the same as</Cap>
      <Cap x={960} y={380} at="7.28s" out="9.28s" center width={800} s={34} c={C.amber}>pause, if you like</Cap>
      <Cap x={OPTS[1].x} y={Y + 80} at="13.36s" center width={500} s={28} c={C.red}>returns the outer input</Cap>
      <Cap x={OPTS[2].x} y={Y + 80} at="17.04s" center width={500} s={28} c={C.red}>last x: bound by nothing</Cap>
      <Cap x={OPTS[0].x} y={Y + 80} at="9.6s" center width={500} s={28} c={C.green}>same wires</Cap>
      <Illus x={100} y={940} at="9.28s" />
      <BetaGear />
    </>
  );
};

// ---------------------------------------------------------------- F21: working modulo α
const VARS = ['λx. λy. x', 'λu. λv. u', 'λa. λb. a', 'λp. λq. p'];
export const F21: React.FC = () => {
  const S = useS();
  const s = 70, Y = 400;
  const stack = S.ease('3.3s', 22);
  const file = S.on('7.4s') ? S.lin('7.4s', 24) : 0;
  const xs = [300, 740, 1180, 1620];
  const fileX = lerp(700, 1220, file);
  const letters = [1, 5, 8];
  const lo = (gxp: number) => file > 0 ? cl((fileX - gxp) / 40) : 0;
  const conv = S.lin('9.0s', 12);
  const src = '(λxy. xz)(λxz. z)', srcb = '(λxy. xz)(λuv. v)', s2 = 64, Y2 = 860;
  const flash = S.on('13.8s') && !S.on('20.16s') ? 0.55 + 0.45 * Math.sin((S.f - S.at('13.8s')) / 3) : 0;
  const relabel = S.on('17.04s');
  return (
    <>
      <Layer>
        <g opacity={1 - 0.55 * conv}>
          {VARS.map((v, i) => {
            const x = lerp(xs[i], 960, stack);
            const op: Record<number, number> = {};
            letters.forEach(j => { op[j] = 1 - lo(gx(x, v, j, s, 'middle')); });
            return S.on('2.6s', i * 3) ? <g key={i} opacity={S.lin('2.6s', 10, i * 3) * (i && stack > 0.98 ? 0 : 1)}>
              <Term x={x} y={Y} src={v} s={s} a="middle" wires={1} op={op} />
              {file > 0 && i === 0 ? letters.map(j => <circle key={j} cx={gx(x, v, j, s, 'middle')} cy={Y - s * 0.3} r={16} fill="none" stroke={[C.cyan, C.pink, C.cyan][letters.indexOf(j)]} strokeWidth={4} opacity={lo(gx(x, v, j, s, 'middle'))} />) : null}
            </g> : null;
          })}
          {/* the bench file */}
          {file > 0 && file < 1 ? <g transform={`translate(${fileX} ${Y - 40}) rotate(-8)`}>
            <rect x={-30} y={-110} width={60} height={200} rx={6} fill="#8d939e" stroke={C.paper} strokeWidth={3} />
            {Array.from({length: 12}, (_, i) => <line key={i} x1={-26} x2={26} y1={-100 + i * 16} y2={-92 + i * 16} stroke="#5d636e" strokeWidth={2.5} />)}
            <rect x={-16} y={90} width={32} height={80} rx={10} fill="#6b4a2e" />
          </g> : null}
        </g>
        {S.on('11.7s') ? <g>
          <Term x={960} y={Y2} src={relabel ? srcb : src} s={s2} a="middle" wires={S.ease('11.7s', 14)} stubs={S.ease('11.7s', 14)}
            hl={flash ? [[11, 12, C.red, 0.3 * flash], [12, 13, C.red, 0.3 * flash]] : undefined} col={flash ? {11: C.red, 12: C.red} : undefined} o={S.lin('11.7s', 10)} />
        </g> : null}
      </Layer>
      <Cap x={960} y={470} at="7.4s" center width={900} s={34} c={C.text}>one term, modulo α</Cap>
      <Illus x={1300} y={230} at="7.4s" />
      <Cap x={960} y={610} at="11.7s" center width={1500} s={34} c={C.text} style={{border: `2.5px solid ${C.line}`, borderRadius: 14, padding: '12px 20px', background: C.panel}}>every binder gets its own name, different from every free variable</Cap>
      <Cap x={960} y={690} at="17.04s" center width={900} s={32} c={C.amber} w={700}>the Barendregt convention</Cap>
      <BetaGear />
    </>
  );
};
