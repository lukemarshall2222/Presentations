// Scenes for section 3: Free and bound
import React from 'react';
import {C, MONO, rgba, useS} from '../kit';
import {Illus, Layer, Term, Tree, treePos, BetaGear, Cap, Tx, lerp, cl, gx, txt, tw, mix, along, HUES} from '../motifs';

// ---------------------------------------------------------------- F14: same letter, different jobs
export const F14: React.FC = () => {
  const S = useS();
  const src = 'x(λx. xy)', s = 130, X = 960, Y = 560;
  const flash = S.on('3.44s') && !S.on('3.44s', 24) ? Math.sin(S.lin('3.44s', 24) * Math.PI) : 0;
  const wire = S.ease('13.64s', 20);
  const hue = S.lin('19.6s', 14);
  const stub = S.ease('24.4s', 16);
  const tags: [number, string, string, string][] = [[0, 'free', '5.28s', C.dim], [3, 'binding', '10.32s', C.blue], [6, 'bound', '12.88s', C.cyan], [7, 'free', '15.52s', C.dim]];
  const ink = (c: string) => mix(C.text, c, hue);
  const col = {3: mix(C.blue, C.cyan, hue), 6: ink(C.cyan), 0: ink(C.dim), 7: ink(C.dim)};
  const x1 = gx(X, src, 6, s, 'middle'), x2 = gx(X, src, 3, s, 'middle');
  const mx = (x1 + x2) / 2, my = Y - s * 0.78 - 4 - (14 + Math.min(s * 0.9, Math.abs(x1 - x2) * 0.22)) * 0.75;
  const tb = S.on('13.64s') ? (1 - S.lin('16.2s', 12)) * S.lin('13.64s', 8) : 0;
  return (
    <>
      <Layer>
        <Term x={X} y={Y} src={src} s={s} a="middle" wires={wire} stubs={stub} col={col} wc={{6: mix(C.paper, C.cyan, hue)}} glow={{0: flash, 3: flash, 6: flash}} />
        {/* the turnbuckle, twisting the first wire taut */}
        {tb > 0 ? <g opacity={tb} transform={`translate(${mx} ${my})`}>
          <rect x={-34} y={-13} width={68} height={26} rx={12} fill="#2c323e" stroke={C.paper} strokeWidth={3} />
          {[-18, -6, 6, 18].map((d, i) => <line key={i} x1={d + 6 * Math.sin(S.f / 3 + i)} y1={-10} x2={d - 6 * Math.sin(S.f / 3 + i)} y2={10} stroke={C.paper} strokeWidth={2.5} />)}
        </g> : null}
      </Layer>
      {tags.map(([i, t, at, c]) => <Cap key={i} x={gx(X, src, i, s, 'middle') + (i === 7 ? 30 : 0)} y={Y + (i === 7 ? 100 : 50)} at={at} center width={240} s={32} c={c} w={700}>{t}</Cap>)}
      <Cap x={mx} y={250} at="14.04s" out="17.12s" center width={500} s={30} c={C.paper}>tied to that λ</Cap>
      <Illus x={mx - 80} y={200} at="13.64s" />
      <Cap x={960} y={800} at="19.6s" center width={1400} s={34} c={C.text}>every binder: its own colour, and a wire to every variable it binds</Cap>
      <Cap x={960} y={860} at="24.4s" center width={1200} s={32} c={C.dim}>free variables dangle</Cap>
      <BetaGear />
    </>
  );
};

// ---------------------------------------------------------------- F15: the root-path test
const HERO = '(λx. (λy. yx)z)v';
export const F15: React.FC = () => {
  const S = useS();
  const T = {x: 960, y: 260, src: HERO, dx: 190, dy: 122, r: 36};
  const {pos} = treePos(T);
  const P = (id: number): [number, number] => [pos[id].X, pos[id].Y];
  // root paths (leaf → root → off the top), and where a bound bead stops
  const path = (leaf: number) => { const pts: [number, number][] = []; for (let n: any = pos[leaf].n; n; n = n.parent) pts.push(P(n.id)); pts.push([pos[0].X + (leaf - 7) * 60, 150]); return pts; };
  const beads = [
    {leaf: 6, stop: 1, hue: 0, k: '3.92s', dur: S.at('7.32s') - S.at('3.92s')},
    {leaf: 7, stop: -1, hue: -1, k: '10.36s', dur: S.at('12.08s') - S.at('10.36s')},
    {leaf: 5, stop: 3, hue: 1, k: '14.96s', dur: 12},
    {leaf: 8, stop: -1, hue: -1, k: '17.04s', dur: 12},
  ];
  const rods = S.lin('2.72s', 14);
  return (
    <>
      <Layer>
        {[5, 6, 7, 8].map(l => <polyline key={l} points={path(l).map(p => p.join(',')).join(' ')} fill="none" stroke={C.paper} strokeWidth={5} opacity={0.22 * rods} strokeLinejoin="round" />)}
        <Tree {...T} mark={Object.fromEntries(beads.filter(b => S.on(b.k, b.dur)).map(b => [b.leaf, b.hue >= 0 ? HUES[b.hue] : C.dim]))} />
        {/* latches on the λ nodes */}
        {[1, 3].map(id => {
          const b = beads.find(q => q.stop === id)!;
          const shut = S.ease(b.k, 8, b.dur);
          return <path key={id} d={`M${pos[id].X + 52} ${pos[id].Y - 22} q 26 22 0 44`} fill="none" stroke={HUES[b.hue]} strokeWidth={5} strokeLinecap="round"
            transform={`rotate(${-50 * (1 - shut)} ${pos[id].X + 52} ${pos[id].Y - 22})`} opacity={rods} />;
        })}
        {beads.map((b, i) => {
          if (!S.on(b.k)) return null;
          const pts = path(b.leaf);
          let stopT = 1;
          if (b.stop >= 0) {
            const k = pts.findIndex(p => p[0] === pos[b.stop].X && p[1] === pos[b.stop].Y);
            const seg = pts.slice(1).map((q, j) => Math.hypot(q[0] - pts[j][0], q[1] - pts[j][1]));
            stopT = seg.slice(0, k).reduce((a, c) => a + c, 0) / seg.reduce((a, c) => a + c, 0);
          }
          const [bx, by] = along(pts, stopT * S.ease(b.k, b.dur));
          const done = S.on(b.k, b.dur);
          const c = done ? (b.hue >= 0 ? HUES[b.hue] : C.dim) : C.paper;
          return <g key={i}>
            {done && b.hue < 0 ? <path d={`M${bx} ${by} q 14 -40 4 -70`} stroke={C.dim} strokeWidth={3} strokeDasharray="7 6" fill="none" /> : null}
            <circle cx={bx} cy={by + (done && b.hue >= 0 ? 0 : 0)} r={14} fill={c} stroke="#111318" strokeWidth={3} />
          </g>;
        })}
      </Layer>
      <Illus x={100} y={170} at="2.72s" />
      <Cap x={1340} y={440} at="9.04s" s={32} c={C.cyan} w={700}>passes λx: bound</Cap>
      <Cap x={1340} y={200} at="12.08s" s={32} c={C.dim} w={700}>reaches the root: free</Cap>
      <Cap x={100} y={880} at="17.84s" s={48} w={700} mono c={C.text}>FV = {'{'}z, v{'}'}</Cap>
      <BetaGear />
    </>
  );
};

// ---------------------------------------------------------------- F16: computing the free variables
const Bag: React.FC<{x: number; y: number; items: {t: string; c: string; dy?: number; dx?: number; o?: number}[]; o?: number; w?: number}> = ({x, y, items, o = 1, w = 200}) => (
  <g opacity={o}>
    <rect x={x - w / 2} y={y - 40} width={w} height={80} rx={40} fill={rgba(C.paper, 0.06)} stroke={C.dim} strokeWidth={3} />
    {items.map((it, i) => <g key={i} opacity={it.o ?? 1} transform={`translate(${x + (i - (items.length - 1) / 2) * 64 + (it.dx || 0)} ${y + (it.dy || 0)})`}>
      <circle r={26} fill="#111318" stroke={it.c} strokeWidth={3} /><text y={11} fontSize={32} fill={it.c} fontFamily={MONO} fontWeight={700} textAnchor="middle">{it.t}</text></g>)}
  </g>
);
const Magnet: React.FC<{x: number; y: number; o?: number}> = ({x, y, o = 1}) => (
  <g opacity={o} transform={`translate(${x} ${y})`}>
    <path d="M-34 40 V0 a34 34 0 0 1 68 0 V40 h-22 V0 a12 12 0 0 0 -24 0 V40 z" fill={C.red} stroke="#7a2a2a" strokeWidth={3} />
    <rect x={-34} y={28} width={22} height={14} fill={C.paper} /><rect x={12} y={28} width={22} height={14} fill={C.paper} />
  </g>
);
export const F16: React.FC = () => {
  const S = useS();
  const rows = ['FV(x)      = {x}', 'FV(MN)     = FV(M) ∪ FV(N)', 'FV(λx. M)  = FV(M) \\ {x}'];
  const keys = ['4.6s', '8.32s', '10.48s'];
  const merge = S.ease('8.32s', 20, 8);
  const lift1 = S.ease('10.48s', 18, 10);
  const lift2 = S.ease('15.04s', 18);
  return (
    <>
      {rows.map((r, i) => <div key={i} style={{position: 'absolute', left: 160, top: 250 + i * 110, width: 980, height: 86, borderRadius: 14, border: `2.5px ${S.on(keys[i]) ? 'solid' : 'dashed'} ${S.on(keys[i]) ? C.line : rgba(C.dim, 0.5)}`, opacity: S.lin('1.68s', 10, i * 3)}} />)}
      <Layer>
        {rows.map((r, i) => S.on(keys[i]) ? <Term key={i} x={200} y={310 + i * 110} src={r} s={42} o={S.lin(keys[i], 12)} /> : null)}
        {/* row tokens */}
        {S.on('4.6s') ? <Bag x={1480} y={295} items={[{t: 'x', c: C.dim}]} w={110} o={S.lin('4.6s', 10)} /> : null}
        {S.on('8.32s') ? <>
          <Bag x={lerp(1400, 1480, merge)} y={405} w={lerp(110, 200, merge)} items={[{t: 'M', c: C.paper, dx: 0}]} o={S.lin('8.32s', 10) * (1 - merge)} />
          <Bag x={lerp(1660, 1480, merge)} y={405} w={110} items={[{t: 'N', c: C.paper}]} o={S.lin('8.32s', 10) * (1 - merge)} />
          {merge > 0 ? <Bag x={1480} y={405} w={200} items={[{t: 'M', c: C.paper}, {t: 'N', c: C.paper}]} o={merge} /> : null}
        </> : null}
        {S.on('10.48s') ? <>
          <Bag x={1480} y={515} w={200} items={[{t: 'x', c: C.text, dx: -150 * lift1, o: 1 - lift1 * 0.8}, {t: '…', c: C.paper}]} o={S.lin('10.48s', 10)} />
          <g transform="rotate(-90 1300 515)"><Magnet x={1300} y={lerp(465, 480, lift1)} o={S.lin('10.48s', 10) * (1 - S.lin('12.64s', 10))} /></g>
        </> : null}
        {/* worked */}
        {S.on('12.8s') ? <Term x={200} y={720} src="FV(λx. xy)" s={52} o={S.lin('12.8s', 10)} /> : null}
        {S.on('14.16s') ? <Term x={200} y={810} src="= ({x} ∪ {y}) \ {x}" s={46} o={S.lin('14.16s', 10)} /> : null}
        {S.on('15.76s') ? <Term x={200} y={900} src="= {y}" s={52} o={S.lin('15.76s', 10)} col={{3: C.dim}} /> : null}
        {S.on('14.16s') ? <>
          <Bag x={1480} y={800} w={200} items={[{t: 'x', c: C.text, dx: -150 * lift2, o: 1 - lift2 * 0.85}, {t: 'y', c: C.dim}]} o={S.lin('14.16s', 10)} />
          <g transform="rotate(-90 1300 800)"><Magnet x={1300} y={lerp(750, 765, lift2)} o={S.lin('14.16s', 10)} /></g>
        </> : null}
      </Layer>
      <Illus x={1580} y={160} at="10.48s" />
      <BetaGear />
    </>
  );
};

// ---------------------------------------------------------------- F17: closed terms
export const F17: React.FC = () => {
  const S = useS();
  const T = [{src: 'λxyz. xxy', x: 360}, {src: 'λxy. xxy', x: 960}, {src: 'λx. xxy', x: 1560}];
  const s = 70, Y = 600;
  const flick = S.on('2.48s') && !S.on('4.24s') ? 0.5 + 0.5 * Math.sin(S.f) : 1;
  const tie = (k: string) => S.ease(k, 22);
  const sway = S.on('12.88s') ? 14 * Math.sin((S.f - S.at('12.88s')) / 5) : 0;
  return (
    <>
      <Layer>
        {T.map((t, i) => <Term key={i} x={t.x} y={Y} src={t.src} s={s} a="middle" wires={1} stubs={1} wop={i === 2 ? {6: flick} : undefined} sway={i === 2 ? sway : 0} />)}
        {/* cable ties */}
        {[0, 1].map(i => {
          const p = tie('8.56s'), w = tw(T[i].src, s) + 60;
          if (p <= 0) return null;
          const ww = lerp(w + 200, w, p), hh = lerp(380, 230, p);
          return <g key={i} opacity={cl(p * 3)}>
            <rect x={T[i].x - ww / 2} y={Y - 160 - (hh - 230) / 2} width={ww} height={hh} rx={hh / 2} fill="none" stroke={C.green} strokeWidth={7} />
            <rect x={T[i].x - 18} y={Y + 46 + (hh - 230) / 2} width={36} height={26} rx={5} fill={C.green} />
          </g>;
        })}
        {S.on('10.48s') ? (() => {
          const p = tie('10.48s'), w = tw(T[2].src, s) + 60, ww = lerp(w + 200, w, p);
          const gx0 = gx(T[2].x, T[2].src, 6, s, 'middle');
          return <g opacity={cl(p * 3)}>
            <path d={`M${gx0 - 30} ${Y - 160} H${T[2].x - ww / 2 + 115} A115 115 0 0 0 ${T[2].x - ww / 2 + 115} ${Y + 70} H${T[2].x + ww / 2 - 115} A115 115 0 0 0 ${T[2].x + ww / 2 - 115} ${Y - 160} H${gx0 + 40}`}
              fill="none" stroke={C.red} strokeWidth={7} strokeLinecap="round" />
          </g>;
        })() : null}
      </Layer>
      <Cap x={960} y={220} at="4.24s" center width={1000} s={56} w={800}>closed</Cap>
      <Cap x={960} y={300} at="7.12s" center width={1000} s={34} c={C.dim}>also called a combinator</Cap>
      <Cap x={660} y={790} at="9.36s" center width={800} s={32} c={C.green}>no dangling wires: closed</Cap>
      <Cap x={1560} y={790} at="12.88s" center width={500} s={32} c={C.red}>its y hangs loose</Cap>
      <Illus x={100} y={900} at="8.56s" />
      <BetaGear />
    </>
  );
};
