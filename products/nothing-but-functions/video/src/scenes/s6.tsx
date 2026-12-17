// Scenes for section 6: β-reduction: computing
import React from 'react';
import {C, MONO, rgba, useS} from '../kit';
import {Illus, Layer, Term, Tree, treePos, BetaGear, Twin, Cap, Tx, lerp, cl, gx, txt, tw, Arrow2} from '../motifs';

const Tri: React.FC<{x: number; y: number; t?: string; r?: number; o?: number; glow?: number}> = ({x, y, t = 'N', r = 32, o = 1, glow = 0}) => (
  <g opacity={o} transform={`translate(${x} ${y})`} style={glow ? {filter: `drop-shadow(0 0 ${10 * glow}px ${C.amber})`} : undefined}>
    <path d={`M0 ${-r} l${r * 1.25} ${r * 2.1} h${-r * 2.5} z`} fill={rgba(C.paper, 0.14)} stroke={glow ? C.amber : C.paper} strokeWidth={3} strokeLinejoin="round" />
    <text y={r * 0.8} fontSize={r * 0.95} fill={C.paper} fontFamily={MONO} fontWeight={700} textAnchor="middle">{t}</text>
  </g>
);

// ---------------------------------------------------------------- F25: one step
export const F25: React.FC = () => {
  const S = useS();
  const T = {x: 960, y: 340, src: '(λx. x(xy))N', dx: 150, dy: 110, r: 32};
  const {pos} = treePos(T);
  const glowRedex = S.lin('4.56s', 12);
  const snip = S.on('8.64s') ? S.ease('8.64s', 14) : 0;
  const drop = S.ease('10.0s', 20);
  const after = S.on('10.0s', 20);
  const part2 = S.lin('16.4s', 14);
  // the body x(xy) moves up into the root's place
  const B = {x: pos[0].X + 0, y: 340, src: 'x(xy)', dx: 150, dy: 110, r: 32};
  const lift = snip;
  const bodyShift = {x: lerp(pos[2].X, pos[0].X, lift) - B.x, y: lerp(pos[2].Y, pos[0].Y, lift) - B.y};
  const bpos = treePos(B).pos;
  const holes = [bpos[1], bpos[3]];
  const fl = (k: string) => S.on(k) && !S.on(k, 20) ? Math.sin(S.lin(k, 20) * Math.PI) : 0;
  const h1 = fl('14.24s'), h2 = fl('15.2s');
  const scan2 = S.on('17.6s') ? S.ease('17.6s', 34) : 0;
  const src2 = 'λz. ((λx. x)(λy. y))', s2 = 60, X2 = 960, Y2 = 880;
  const beep = S.on('18.88s');
  const red2 = S.ease('20.0s', 12);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - 0.6 * part2}}>
        <Layer>
          <Term x={500} y={230} src={after ? 'N(Ny)' : '(λx. x(xy))N'} s={64} a="middle" hl={!S.on('8.64s') && glowRedex ? [[0, 12, C.amber, 0.22 * glowRedex]] : undefined}
            glow={after ? {0: h2, 2: h2} : {}} />
          {!S.on('8.64s') ? <Tree {...T} pulse={{1: S.on('2.56s') ? 1 - S.lin('3.52s', 10) : 0, 7: S.on('3.52s') ? 1 - S.lin('4.56s', 10) : 0}} mark={glowRedex > 0.5 ? {0: C.amber} : {}} hl={glowRedex > 0.5 ? {0: C.amber} : undefined} /> : null}
          {S.on('8.64s') && !after ? <g>
            {/* root a and λx snipped away; the body rises; N waits */}
            <g opacity={1 - snip}><Tree {...T} nop={{2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0}} /></g>
            <g transform={`translate(${bodyShift.x} ${bodyShift.y})`}><Tree {...B} mark={{1: C.blue, 3: C.blue}} hideLabel={[]} /></g>
            {holes.map((h, i) => <circle key={i} cx={h.X + bodyShift.x} cy={h.Y + bodyShift.y} r={36} fill="#16181d" stroke={C.blue} strokeWidth={4} opacity={snip} />)}
            {[0, 1].map(i => <Tri key={i} x={lerp(pos[7].X, holes[i].X + bodyShift.x, drop)} y={lerp(pos[7].Y, holes[i].Y + bodyShift.y, drop) - Math.sin(drop * Math.PI) * 90} o={i === 1 ? cl(drop * 4) : 1} />)}
          </g> : null}
          {after ? <Tree {...B} src="N(Ny)" pulse={{1: h2, 3: h2}} /> : null}
          {/* side cutters */}
          {S.on('8.64s') && !S.on('10.0s') ? <g transform={`translate(${pos[0].X + 70} ${pos[0].Y + 30}) rotate(${-30 + 20 * Math.sin(snip * Math.PI)})`} opacity={1 - S.lin('9.7s', 8)}>
            <path d="M0 0 L60 -14 L60 0 Z M0 0 L60 14 L60 0 Z" fill={C.paper} />
            <path d="M58 -10 q60 -20 100 -6 M58 10 q60 20 100 6" stroke={C.red} strokeWidth={14} strokeLinecap="round" fill="none" />
          </g> : null}
        </Layer>
        <Cap x={500} y={270} at="4.56s" out="8.64s" center width={700} s={30} c={C.amber}>redex: a reducible expression</Cap>
        <Cap x={500} y={270} at="12.48s" center width={700} s={30} c={C.green}>contractum</Cap>
        <Cap x={1200} y={430} at="14.24s" s={30} c={C.amber}>x appeared twice: two copies of N</Cap>
        <Illus x={100} y={940} at="8.64s" />
      </div>
      {part2 > 0 ? <Layer>
        <g opacity={part2}>
          <Term x={X2} y={Y2} src={S.on('20.0s', 6) ? 'λz. λy. y' : src2} s={s2} a="middle" o={S.on('20.0s', 6) ? red2 : 1 - red2 * 0.8}
            hl={beep && !S.on('20.0s', 6) ? [[4, 19, C.amber, 0.25]] : undefined} />
          {/* stud finder */}
          {scan2 > 0 && !S.on('20.0s') ? <g transform={`translate(${lerp(X2 - 300, gx(X2, src2, 11, s2, 'middle'), scan2)} ${Y2 + 60})`}>
            <rect x={-60} y={0} width={120} height={60} rx={14} fill="#2c323e" stroke={C.paper} strokeWidth={3} />
            <circle cx={0} cy={22} r={10} fill={beep ? C.amber : '#3a404d'} />
            {beep ? <path d="M-30 -8 q30 -24 60 0" stroke={C.amber} strokeWidth={3} fill="none" /> : null}
          </g> : null}
        </g>
      </Layer> : null}
      {part2 > 0 ? <Cap x={960} y={760} at="17.6s" center width={1000} s={30} c={C.text}>a redex can sit anywhere, deep inside a term</Cap> : null}
      <BetaGear ticks={['10.0s', '20.0s']} />
    </>
  );
};

// ---------------------------------------------------------------- F26: two redexes, one destination
export const F26: React.FC = () => {
  const S = useS();
  const cx = 960, cy = 600, R = 270;
  const h1 = S.ease('3.28s', 22) * 90 + S.ease('16.0s', 26) * 90;
  const h2 = -S.ease('8.64s', 22) * 90 - S.ease('16.0s', 26) * 90;
  const hero = '(λx. (λy. yx)z)v';
  const both = S.on('1.36s') ? S.lin('1.36s', 10) : 0;
  const flash = S.on('13.76s') && !S.on('13.76s', 24) ? Math.sin(S.lin('13.76s', 24) * Math.PI) : 0;
  const dimAll = S.lin('19.84s', 14);
  const hand = (a: number, c: string, len: number) => <line x1={cx} y1={cy} x2={cx + len * Math.sin(a * Math.PI / 180)} y2={cy - len * Math.cos(a * Math.PI / 180)} stroke={c} strokeWidth={10} strokeLinecap="round" />;
  return (
    <>
      <Layer>
        <g opacity={1 - 0.6 * dimAll}>
          <circle cx={cx} cy={cy} r={R} fill={rgba(C.paper, 0.04)} stroke={C.line} strokeWidth={6} />
          {Array.from({length: 12}, (_, i) => { const a = i * Math.PI / 6; return <line key={i} x1={cx + (R - 20) * Math.sin(a)} y1={cy - (R - 20) * Math.cos(a)} x2={cx + (R - 4) * Math.sin(a)} y2={cy - (R - 4) * Math.cos(a)} stroke={C.dim} strokeWidth={i % 3 ? 3 : 7} />; })}
          {hand(h2, C.pink, R - 60)}
          {hand(h1, C.cyan, R - 40)}
          <circle cx={cx} cy={cy} r={14} fill={C.paper} />
        </g>
        <Term x={cx} y={cy - R - 40} src={hero} s={50} a="middle" wires={1} stubs={1}
          hl={both ? [[0, 16, C.amber, 0.12 * both], [5, 14, C.amber, 0.22 * both]] : undefined} o={1 - 0.6 * dimAll} />
        {S.on('7.28s') ? <Term x={cx + R + 40} y={cy + 18} src="(λy. yv)z" s={50} wires={1} stubs={1} o={S.lin('7.28s', 10) * (1 - 0.6 * dimAll)} glow={flash ? {0: flash, 8: flash} : undefined} /> : null}
        {S.on('12.96s') ? <Term x={cx - R - 40} y={cy + 18} src="(λx. zx)v" s={50} a="end" wires={1} stubs={1} o={S.lin('12.96s', 10) * (1 - 0.6 * dimAll)} glow={flash ? {0: flash, 8: flash} : undefined} /> : null}
        {S.on('17.36s') ? <Term x={cx} y={cy + R + 80} src="zv" s={64} a="middle" stubs={1} o={S.lin('17.36s', 10) * (1 - 0.4 * dimAll)} col={S.on('18.56s') ? {0: C.green, 1: C.green} : undefined} /> : null}
      </Layer>
      <Cap x={cx + R + 40} y={cy + 40} at="3.28s" s={26} c={C.cyan}>outside first</Cap>
      <Cap x={cx - R - 40} y={cy + 40} at="8.64s" right width={300} s={26} c={C.pink}>inside first</Cap>
      <Illus x={100} y={940} at="0.5s" />
      <BetaGear ticks={['3.28s', '8.64s', '16.0s', '16.3s']} />
    </>
  );
};

// ---------------------------------------------------------------- F27: the snake
export const F27: React.FC = () => {
  const S = useS();
  const src = '(λx. xx)(λx. xx)', half = '(λx. xx)', s = 96, X = 1000, Y = 520;
  const name = S.ease('3.04s', 14);
  const glowR = S.on('5.2s') ? S.lin('5.2s', 10) * (1 - S.lin('6.48s', 10)) : 0;
  const braces = S.on('6.48s') ? (S.on('12.8s') ? S.ease('12.8s', 14) : 1 - S.ease('6.48s', 12)) : S.lin('4.0s', 10);
  const bodyLit = S.on('6.48s') && !S.on('11.52s') ? S.lin('6.48s', 10) : 0;
  const drop = S.ease('10.16s', 18);
  const stepping = S.on('10.16s') && !S.on('11.52s');
  const hw = tw(half, s);
  const L0 = X - tw(src, s) / 2;
  const brace = (x0: number, x1: number, label: string, c: string) => (
    <g opacity={braces} transform={`translate(0 ${(1 - braces) * 40})`}>
      <path d={`M${x0 + 8} ${Y + 30} q0 22 22 22 H${(x0 + x1) / 2 - 16} q16 0 16 20 q0 -20 16 -20 H${x1 - 30} q22 0 22 -22`} fill="none" stroke={c} strokeWidth={4} />
      <text x={(x0 + x1) / 2} y={Y + 118} fontSize={30} fill={c} fontFamily="Figtree" fontWeight={700} textAnchor="middle">{label}</text>
    </g>
  );
  const twinRot = (S.f / 30) * 18 + S.ease('11.52s', 12) * 30;
  const holeX = [gx(X, src, 5, s, 'middle'), gx(X, src, 6, s, 'middle')];
  return (
    <>
      <Layer>
        <Twin x={1660} y={250} r={56} rot={twinRot} />
        <g opacity={name}><Tx x={L0 - 30} y={Y} s={s} mono c={C.red} a="end" w={700}>Ω :=</Tx></g>
        <Term x={X} y={Y} src={src} s={s} a="middle" holes={bodyLit > 0} holeIdx={[5, 6]} holeLetter={!stepping}
          hl={glowR ? [[0, 16, C.amber, 0.22 * glowR]] : bodyLit ? [[5, 7, C.blue, 0.15 * bodyLit]] : undefined}
          op={stepping ? Object.fromEntries([...Array(16)].map((_, i) => [i, i < 8 ? 1 : 1 - drop])) : undefined} />
        {stepping ? [0, 1].map(k => <g key={k} transform={`translate(${lerp(X + hw / 2, holeX[k], drop)} ${lerp(Y, Y - 20, drop) - Math.sin(drop * Math.PI) * 120}) scale(${lerp(1, 0.32, drop)})`}>
          <Term x={0} y={0} src={half} s={s} a="middle" plain ink={C.paper} /></g>) : null}
        {brace(L0, L0 + hw, 'function', C.blue)}
        {brace(L0 + hw, L0 + 2 * hw, 'argument', C.amber)}
      </Layer>
      <Cap x={X} y={250} at="12.8s" center width={800} s={40} w={800} c={C.red}>Ω →<span style={{fontSize: 26, position: 'relative', top: 8}}>β</span> Ω</Cap>
      <BetaGear ticks={['10.16s']} />
    </>
  );
};

// ---------------------------------------------------------------- F28: many steps, both directions
export const F28: React.FC = () => {
  const S = useS();
  const rc = {x: 260, y: 320};
  const click = S.ease('2.96s', 24);
  const free = S.on('5.36s') ? S.lin('5.36s', 8) : 0;
  const rock = free ? 14 * Math.sin((S.f - S.at('5.36s')) / 6) * (1 - S.lin('9.92s', 10)) : 0;
  const rot = click * 3 * 30 + rock;
  const pawl = free * 30;
  const zz = S.on('9.92s');
  const Z = [{t: '(λy. yv)z', x: 330, y: 650}, {a: '←β', x: 600, y: 600}, {t: '(λx. (λy. yx)z)v', x: 900, y: 560}, {a: '→β', x: 1200, y: 600}, {t: '(λx. zx)v', x: 1430, y: 650}, {a: '→β', x: 1640, y: 650}, {t: 'zv', x: 1760, y: 650}];
  const sq = S.on('15.04s');
  return (
    <>
      <Layer>
        {/* ratchet wheel and pawl */}
        <g transform={`translate(${rc.x} ${rc.y})`} opacity={S.lin('2.36s', 10)}>
          <g transform={`rotate(${rot})`}>
            <path d={Array.from({length: 12}, (_, i) => { const a0 = i * Math.PI / 6, a1 = a0 + Math.PI / 6; return `${i ? 'L' : 'M'}${80 * Math.cos(a0)} ${80 * Math.sin(a0)} L${100 * Math.cos(a1 - 0.05)} ${100 * Math.sin(a1 - 0.05)} L${80 * Math.cos(a1)} ${80 * Math.sin(a1)}`; }).join(' ') + 'Z'} fill={rgba(C.amber, 0.15)} stroke={C.amber} strokeWidth={4} />
            <circle r={18} fill="none" stroke={C.amber} strokeWidth={4} />
          </g>
          <g transform={`rotate(${-pawl} 60 -130)`}><path d="M60 -130 L10 -96" stroke={C.paper} strokeWidth={10} strokeLinecap="round" /><circle cx={60} cy={-130} r={9} fill={C.paper} /></g>
        </g>
        <Tx x={rc.x} y={rc.y + 170} s={56} mono a="middle" c={C.amber} o={S.lin('2.36s', 10) * (1 - free)}>↠β</Tx>
        <Tx x={rc.x} y={rc.y + 170} s={56} mono a="middle" c={C.text} o={S.lin('6.88s', 10)}>=β</Tx>
        {/* three forward steps */}
        {[0, 1, 2, 3].map(i => <circle key={i} cx={560 + i * 280} cy={300} r={14} fill={C.paper} opacity={S.lin('2.36s', 10)} />)}
        {[0, 1, 2].map(i => S.on('2.96s', i * 8) ? <g key={i} opacity={S.lin('2.96s', 8, i * 8)}>
          <line x1={586 + i * 280} y1={300} x2={800 + i * 280} y2={300} stroke={C.amber} strokeWidth={5} />
          <polygon points={`${812 + i * 280},300 ${792 + i * 280},290 ${792 + i * 280},310`} fill={C.amber} />
          <Tx x={700 + i * 280} y={280} s={30} mono a="middle" c={C.amber}>→β</Tx>
        </g> : null)}
        {zz ? Z.map((z, i) => <g key={i} opacity={S.lin('9.92s', 10, i * 2)}>
          {z.t ? <Term x={z.x} y={z.y} src={z.t} s={40} a="middle" /> : <Term x={z.x} y={z.y} src={z.a!} s={44} a="middle" col={{0: C.amber, 1: C.amber}} />}
        </g>) : null}
        {S.on('11.12s') ? <g opacity={S.lin('11.12s', 10)}>
          <path d="M150 700 v20 H1820 v-20" fill="none" stroke={C.text} strokeWidth={4} />
          <Tx x={985} y={765} s={38} mono a="middle" c={C.text}>=β</Tx>
        </g> : null}
        {sq ? <g opacity={S.lin('15.04s', 10)}>
          <Term x={160} y={900} src="ax² + bx + c" s={42} />
          <Tx x={620} y={900} s={42} mono c={C.text}>=</Tx>
          <Term x={700} y={900} src="a(x + b/(2a))² − b²/(4a) + c" s={42} glow={S.on('18.8s') ? Object.fromEntries([...Array(15)].map((_, i) => [i + 14, S.lin('18.8s', 10)])) : undefined}
            col={S.on('18.8s') ? Object.fromEntries([...Array(13)].map((_, i) => [i + 15, C.green])) : undefined} />
          <Arrow2 x1={1050} x2={420} y={830} c={C.dim} label="expanding" p={S.ease('15.04s', 16)} />
          {S.on('16.8s') ? <Arrow2 x1={420} x2={1050} y={960} c={C.amber} label="completing the square" p={S.ease('16.8s', 16)} below /> : null}
        </g> : null}
      </Layer>
      <Cap x={560} y={330} at="3.6s" s={28} c={C.dim}>zero or more steps, forwards only</Cap>
      <Cap x={1440} y={858} at="18.8s" s={30} c={C.green}>the extreme value</Cap>
      <Illus x={100} y={170} at="2.36s" />
      <BetaGear />
    </>
  );
};
