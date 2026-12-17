// Scenes for section 11: Tools (S11-1 … S11-5)
import React from 'react';
import {C, FONT, MONO, rgba, useS, Svg, Ring, rnd} from '../kit';
import {Illus} from '../fx';
import {useP, txt, lerp, clamp01, mix, Lab, Cap, Tick, Cross, Q, Bot, Yard, Dock, Out, Ch, Panel} from '../motifs';

const DOCKED = -30; // the Tools column is already docked when a follow-up scene starts

// ---------------------------------------------------------------- S11-1 · New tools: two timelines, then the colour sorter through its own eyes
const STEPS = [530, 690, 850, 1010, 1170, 1330];
const ITEMS = [
  {c: '#f28ab2', g: '#9c9c9c', sq: false}, {c: '#6fd3ff', g: '#c2c2c2', sq: true}, {c: '#ffe27a', g: '#e2e2e2', sq: false},
  {c: '#f28ab2', g: '#9c9c9c', sq: true}, {c: '#6fd3ff', g: '#c2c2c2', sq: false}, {c: '#ffe27a', g: '#e2e2e2', sq: true},
];
const Item: React.FC<{x: number; y: number; s: number; fill: string; sq: boolean}> = ({x, y, s, fill, sq}) =>
  sq ? <rect x={x - s / 2} y={y - s / 2} width={s} height={s} rx={6} fill={fill} /> : <circle cx={x} cy={y} r={s / 2} fill={fill} />;
const Magnifier: React.FC<{x: number; y: number; o?: number}> = ({x, y, o = 1}) => (
  <g opacity={o} stroke={C.teal} strokeWidth={5} fill="none" strokeLinecap="round">
    <circle cx={x - 6} cy={y - 6} r={20} /><line x1={x + 9} y1={y + 9} x2={x + 26} y2={y + 26} />
  </g>
);
const Gauge: React.FC<{x: number; y: number; o?: number}> = ({x, y, o = 1}) => (
  <g opacity={o} stroke={C.teal} strokeWidth={5} fill="none" strokeLinecap="round">
    <path d={`M${x - 28},${y + 12} A28,28 0 0 1 ${x + 28},${y + 12}`} /><line x1={x} y1={y + 12} x2={x + 14} y2={y - 10} />
    <line x1={x - 30} y1={y + 20} x2={x + 30} y2={y + 20} />
  </g>
);
export const F28: React.FC = () => {
  const {S, e, l} = useP();
  const chs: Ch[] = [{n: 21, at: 's1', q: 'What new tools and techniques?'}, {n: 22, at: 's2', q: 'Is a physical robot fit for a task?'}];
  const X0 = 440, X1 = 1480, Y1 = 540, Y2 = 780;
  const d1 = e('7.68s', 26), d2 = e('16.64s', 22);
  const rp = S.on('11.36s') ? clamp01((S.f - S.at('11.36s')) / (S.at('16.20s') - S.at('11.36s'))) : 0;
  const cx = lerp(X0 + 40, X1 - 20, rp);
  const arm = e('23.20s', 20);
  const inset = e('29.28s', 16);
  const dark = e('30.96s', 14);
  const ir = e('31.68s', 14);
  return (
    <>
      <Dock area={3} at="0.96s" chs={chs} />
      <Out k="s2">
        <Svg>
          {d1 > 0 ? (
            <g>
              <line x1={X0} y1={Y1} x2={lerp(X0, X1, d1)} y2={Y1} stroke={C.slate} strokeWidth={5} strokeLinecap="round" />
              {STEPS.map((x, i) => (lerp(X0, X1, d1) >= x ? <circle key={i} cx={x} cy={Y1} r={10} fill={C.panel2} stroke={C.slate} strokeWidth={3} /> : null))}
              <Magnifier x={360} y={Y1} o={l('18.72s', 12)} />
            </g>
          ) : null}
          {STEPS.map((x, i) => (rp > 0 && cx >= x ? <Tick key={i} x={x} y={Y1 + 58} s={38} o={clamp01((cx - x) / 30)} /> : null))}
          {rp > 0 ? (
            <g opacity={l('11.36s', 10)}>
              <line x1={cx} y1={Y1 - 54} x2={cx} y2={Y1 - 12} stroke={C.violet} strokeWidth={3} />
              <rect x={cx - 165} y={Y1 - 140} width={330} height={86} rx={14} fill={C.panel2} stroke={C.violet} strokeWidth={3} />
              <text x={cx} y={Y1 - 107} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={24} fill={C.violet}>behavior oracle</text>
              <text x={cx} y={Y1 - 72} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={27} fill={C.text}>situation → right action</text>
            </g>
          ) : null}
          {d2 > 0 ? (
            <g>
              <line x1={X0} y1={Y2} x2={lerp(X0, X1, d2)} y2={Y2} stroke={C.slate} strokeWidth={5} strokeLinecap="round" />
              <rect x={X1 - 40} y={Y2 - 34} width={80} height={68} rx={12} fill={C.panel} stroke={C.blue} strokeWidth={3} opacity={l('16.64s', 10, 18)} />
              <Tick x={X1} y={Y2 + 70} s={44} o={l('16.64s', 10, 22)} />
              <Gauge x={360} y={Y2} o={l('18.72s', 12)} />
            </g>
          ) : null}
        </Svg>
        <Lab x={X1 + 40} y={Y1 - 22} at="18.72s" s={32} w={700}>during design</Lab>
        <Lab x={X1 + 60} y={Y2 - 22} at="18.72s" s={32} w={700}>after it</Lab>
        <Lab x={X1} y={Y2 + 110} a="c" at="16.64s" d={18} s={26} c={C.dim}>finished system</Lab>
        <Cap x={X0} y={Y2 + 160} at="18.72s" s={30}>two different jobs, two different kinds of tool</Cap>
      </Out>
      {/* the colour sorter */}
      <Svg>
        {arm > 0 ? (
          <g opacity={arm}>
            <rect x={540} y={830} width={620} height={26} rx={8} fill={C.panel2} stroke={C.slate} strokeWidth={3} />
            {ITEMS.map((it, i) => <Item key={i} x={600 + i * 100} y={800} s={50} fill={it.c} sq={it.sq} />)}
            <rect x={400} y={900} width={150} height={40} rx={8} fill={rgba(C.blue, 0.2)} stroke={C.blue} strokeWidth={4} />
            <g stroke={C.blue} strokeWidth={16} strokeLinecap="round" fill="none">
              <polyline points={`475,895 560,560 ${lerp(760, 830, arm)},600`} />
            </g>
            <circle cx={560} cy={560} r={16} fill={C.bg} stroke={C.blue} strokeWidth={5} />
            <g stroke={C.blue} strokeWidth={6} strokeLinecap="round" fill="none">
              <line x1={lerp(760, 830, arm)} y1={600} x2={lerp(760, 830, arm)} y2={660} />
              <polyline points={`${lerp(760, 830, arm) - 24},700 ${lerp(760, 830, arm) - 24},660 ${lerp(760, 830, arm) + 24},660 ${lerp(760, 830, arm) + 24},700`} />
            </g>
          </g>
        ) : null}
        {dark > 0 ? <rect x={300} y={470} width={920} height={500} rx={18} fill="#02040a" opacity={0.78 * dark} /> : null}
        {inset > 0 ? (
          <g opacity={inset}>
            <line x1={830} y1={700} x2={1300} y2={600} stroke={rgba(C.slate, 0.5)} strokeWidth={2} strokeDasharray="6 8" />
            <rect x={1300} y={420} width={540} height={360} rx={18} fill="#0c1222" stroke={C.slate} strokeWidth={3} />
            <rect x={1340} y={680} width={460} height={20} rx={6} fill={rgba(C.slate, 0.2)} />
            {ITEMS.map((it, i) => <Item key={i} x={1380 + i * 76} y={650} s={44} fill={mix(it.g, '#7c818c', ir)} sq={it.sq} />)}
          </g>
        ) : null}
      </Svg>
      <Lab x={1320} y={436} at="29.28s" s={26} c={C.dim} w={700}>what its sensor sees</Lab>
      <Lab x={1570} y={800} a="c" at="29.28s" out="31.68s" s={30} c={C.text} w={700}>no colour sensor: shades only</Lab>
      <Lab x={1570} y={800} a="c" at="31.68s" s={30} c={C.text} w={700}>infrared, in the dark: all alike</Lab>
      <Lab x={760} y={490} a="c" at="30.96s" s={30} c={C.dim} w={700} italic>lights out</Lab>
      {S.on('34.32s') ? (
        <div style={{position: 'absolute', left: 1570, top: 870, transform: 'translateX(-50%)', opacity: l('34.32s', 10), display: 'flex', alignItems: 'center', gap: 16, ...txt(38, 800, C.text), whiteSpace: 'nowrap'}}>
          <span style={{color: C.red}}>✗</span> can't sort by colour
        </div>
      ) : null}
      {S.on('23.20s') ? <Illus x={300} y={940} at="23.20s" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S11-2 · Mix the liquid (pause beat): three ways to the same mixed liquid
const TOP = '#f0d58c', BOT = '#b85a3c', BL = '#d49a64';
const Beaker: React.FC<{x: number; y: number; w?: number; h?: number; blend: number; rot?: number}> = ({x, y, w = 110, h = 140, blend, rot = 0}) => {
  const lh = h * 0.74;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot} 0 ${-h / 2})`}>
      <rect x={-w / 2 + 4} y={-lh} width={w - 8} height={lh / 2} fill={mix(TOP, BL, blend)} />
      <rect x={-w / 2 + 4} y={-lh / 2} width={w - 8} height={lh / 2 - 4} rx={4} fill={mix(BOT, BL, blend)} />
      <path d={`M${-w / 2 + 4},${-lh / 2} q${(w - 8) / 4},-8 ${(w - 8) / 2},0 t${(w - 8) / 2},0`} fill="none" stroke={rgba('#ffffff', 0.5)} strokeWidth={2} opacity={1 - blend} />
      <path d={`M${-w / 2},${-h} L${-w / 2},-8 Q${-w / 2},0 ${-w / 2 + 8},0 L${w / 2 - 8},0 Q${w / 2},0 ${w / 2},-8 L${w / 2},${-h}`} fill="none" stroke={C.slate} strokeWidth={4} strokeLinejoin="round" />
    </g>
  );
};
const Grip: React.FC<{x: number; y: number; o?: number; w?: number}> = ({x, y, o = 1, w = 30}) => (
  <g opacity={o} stroke={C.blue} strokeWidth={6} strokeLinecap="round" fill="none">
    <line x1={x} y1={y - 90} x2={x} y2={y - 40} />
    <polyline points={`${x - w},${y} ${x - w},${y - 40} ${x + w},${y - 40} ${x + w},${y}`} />
  </g>
);
const PAN = [320, 840, 1360];
const WAYS = ['stir it with a tool', 'shake the container', 'drive over bumps'];
const WAYK = ['15.94s', '19.78s', '24.26s'];
export const F29: React.FC = () => {
  const {S, e, l} = useP();
  const chs: Ch[] = [{n: 21, at: -40, q: ''}, {n: 22, at: -40, q: 'Is a physical robot fit for a task?'}];
  const cont = e('1.44s', 18);
  const grip = e('3.52s', 20);
  const pan = e('9.44s', 20);
  const qn = e('11.04s', 12);
  const t = (k: string) => (S.on(k) ? S.f - S.at(k) : 0);
  const blend = (k: string) => (S.on(k) ? clamp01((S.f - S.at(k) - 8) / 80) : 0);
  const amp = (k: string) => (S.on(k) ? 1 - clamp01((S.f - S.at(k) - 92) / 16) : 0);
  const dimP = e('32.34s', 14) * (1 - e('35.06s', 14));
  const PY = 500, PH = 380;
  const swap = e('35.06s', 14);
  return (
    <>
      <Dock area={3} at={DOCKED} chs={chs} />
      <Ring x={1760} y={190} />
      <Svg>
        {cont > 0 ? <g opacity={cont}><Beaker x={1080} y={470} w={120} h={150} blend={0} /></g> : null}
        {grip > 0 ? <Grip x={1080} y={lerp(240, 300, grip)} o={grip} w={44} /> : null}
        {pan > 0 ? PAN.map((px, i) => {
          const k = WAYK[i];
          const on = S.on(k);
          const tt = t(k), a = amp(k), b = blend(k);
          const o = i > 0 ? 1 - 0.72 * dimP : 1;
          const cx = px + 240;
          let body: React.ReactNode = null;
          if (on && i === 0) {
            const sx = 22 * Math.sin(tt / 3.2) * a;
            body = (
              <g>
                <Beaker x={cx} y={820} blend={b} />
                <line x1={cx + sx} y1={640} x2={cx + sx * 0.4} y2={790} stroke={C.slate} strokeWidth={8} strokeLinecap="round" />
                <Grip x={cx + sx} y={650} w={16} />
              </g>
            );
          } else if (on && i === 1) {
            const dx = 16 * Math.sin(tt / 2.2) * a, rot = 9 * Math.sin(tt / 2.2 + 0.8) * a;
            body = (
              <g transform={`translate(${dx} 0)`}>
                <Beaker x={cx} y={820} blend={b} rot={rot} />
                <Grip x={cx} y={690} w={62} />
              </g>
            );
          } else if (on && i === 2) {
            const go = clamp01(tt / 100);
            const bx = lerp(px + 110, px + 370, go);
            const bump = (x: number) => 9 * Math.abs(Math.sin((x - px) / 26));
            const gy = 858 - bump(bx) * a;
            body = (
              <g>
                <path d={Array.from({length: 49}, (_, j) => `${j ? 'L' : 'M'}${px + 20 + j * 9.2},${858 - bump(px + 20 + j * 9.2) + 12}`).join(' ')} fill="none" stroke={C.slate} strokeWidth={3} />
                <Bot x={bx} y={gy + 12} s={0.5} />
                <Beaker x={bx} y={gy - 70} w={70} h={90} blend={b} />
                <Grip x={bx} y={gy - 140} w={40} />
              </g>
            );
          }
          return (
            <g key={i} opacity={pan * o}>
              <rect x={px} y={PY} width={480} height={PH} rx={18} fill={rgba(C.panel, 0.7)} stroke={on ? C.blue : C.line} strokeWidth={3} />
              {on ? <text x={cx} y={PY + 48} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={30} fill={C.text} opacity={l(k, 10)}>{WAYS[i]}</text> : null}
              {body}
              {S.on('26.42s', i * 6) ? <Tick x={cx} y={PY + PH + 46} s={48} c={C.green} o={l('26.42s', 10, i * 6)} /> : null}
            </g>
          );
        }) : null}
      </Svg>
      {qn > 0 ? <div style={{position: 'absolute', left: 1220, top: 300, width: 440, opacity: qn * (1 - l('15.94s', 10)), ...txt(40, 700, C.text)}}>Try to think of three ways.</div> : null}
      {S.on('1.44s') ? <Illus x={1170} y={440} at="1.44s" /> : null}
      {S.on('29.06s') ? (
        <Panel x={320} y={250} w={600} h={120} c={C.violet} o={l('29.06s', 12)}>
          <div style={{...txt(24, 700, C.violet), letterSpacing: 2, textTransform: 'uppercase'}}>spec</div>
          <div style={{position: 'relative', height: 50}}>
            <div style={{position: 'absolute', left: 0, top: 4, opacity: 1 - swap, ...txt(38, 700, C.text)}}>Stir the liquid.</div>
            <div style={{position: 'absolute', left: 0, top: 4, opacity: swap, ...txt(38, 700, C.text)}}>The liquid is mixed.</div>
          </div>
        </Panel>
      ) : null}
      {S.on('29.06s') ? <Illus x={320} y={382} at="29.06s" t="for example" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S11-3 · Too specific, too broad: an adjustable nozzle; then the loop between yard and formal tools
const TIPX = 560, TIPY = 560, ALG = {x: 1080, y: 515, w: 130, h: 90};
export const F30: React.FC = () => {
  const {S, e, l} = useP();
  const chs: Ch[] = [{n: 23, at: '0.96s', q: 'Frameworks that work at both levels'}, {n: 24, at: '0.96s', show: 's2', q: 'Feedback between the world and formal tools'}];
  const noz = e('s1', 18);
  const jet = e('6.88s', 16);
  // m: 0 = straight stream, 1 = wide fog
  let m = e('10.88s', 22);
  if (S.on('15.00s') && !S.on('16.88s')) {
    const a = S.at('15.00s'), b = S.at('16.88s');
    m = 0.5 + 0.5 * Math.cos((2 * Math.PI * (S.f - a)) / (b - a));
  }
  if (S.on('19.04s')) m = 1 - e('19.04s', 20);
  const sys = e('16.88s', 18);
  const tgx = ALG.x + ALG.w / 2;
  const len = lerp(tgx - ALG.w / 2 - TIPX, 1830 - TIPX, m) * jet;
  const half = lerp(5, Math.tan((28 * Math.PI) / 180) * len, m);
  const hit = S.on('19.04s') ? l('19.04s', 10, 14) : 0;
  // s2/s3: the loop
  const yard = e('25.16s', 18), formal = e('28.08s', 18), loop = e('29.28s', 18);
  const pred = e('31.84s', 18);
  const brk = e('35.04s', 12) * (1 - e('36.88s', 14));
  const curve = (x0: number, y0: number, w: number, dy = 0) => `M${x0},${y0 + dy} C${x0 + w * 0.3},${y0 - 120 + dy} ${x0 + w * 0.6},${y0 + 60 + dy} ${x0 + w},${y0 - 70 + dy}`;
  return (
    <>
      <Dock area={3} at={DOCKED} chs={chs} />
      <Out k="s2">
        <Svg>
          {sys > 0 ? (
            <g opacity={sys}>
              <rect x={820} y={270} width={1000} height={590} rx={22} fill={rgba(C.amber, 0.06)} stroke={rgba(C.amber, 0.6)} strokeWidth={3} strokeDasharray="12 10" />
              <rect x={1030} y={380} width={600} height={360} rx={18} fill={rgba(C.blue, 0.08)} stroke={C.blue} strokeWidth={3} />
              {[1, 2].map(k => <rect key={k} x={ALG.x + k * 165} y={ALG.y} width={ALG.w} height={ALG.h} rx={12} fill={C.panel} stroke={C.blue} strokeWidth={3} />)}
              {[0, 1, 2].map(k => <rect key={'u' + k} x={ALG.x + k * 165} y={ALG.y + 120} width={ALG.w} height={56} rx={10} fill={C.panel} stroke={rgba(C.blue, 0.6)} strokeWidth={2.5} />)}
            </g>
          ) : null}
          {jet > 0 ? <rect x={ALG.x} y={ALG.y} width={ALG.w} height={ALG.h} rx={12} fill={mix(C.panel, '#1d3550', hit)} stroke={mix(C.blue, C.teal, hit)} strokeWidth={hit > 0 ? 5 : 3} opacity={jet} /> : null}
          <defs><clipPath id="f30fog"><rect x={TIPX} y={235} width={1290} height={770} /></clipPath></defs>
          {jet > 0 ? (
            <g clipPath="url(#f30fog)">
              <path d={`M${TIPX},${TIPY - 6} L${TIPX + len},${TIPY - half} L${TIPX + len},${TIPY + half} L${TIPX},${TIPY + 6} Z`} fill={rgba('#bfe3ff', lerp(0.75, 0.13, m))} />
              {m > 0.15 ? Array.from({length: 60}, (_, k) => {
                const u = rnd(`fx${k}`), v = rnd(`fy${k}`) * 2 - 1;
                const dx = 40 + u * (len - 40);
                const hh = lerp(5, Math.tan((28 * Math.PI) / 180) * dx, m);
                return <circle key={k} cx={TIPX + dx} cy={TIPY + v * hh * 0.92} r={3} fill="#bfe3ff" opacity={0.35 * m} />;
              }) : null}
            </g>
          ) : null}
          {noz > 0 ? (
            <g opacity={noz}>
              <path d={`M250,${TIPY - 14} L330,${TIPY - 14} L330,${TIPY + 14} L250,${TIPY + 14} Z`} fill={rgba(C.slate, 0.3)} stroke={C.slate} strokeWidth={3} />
              <path d={`M330,${TIPY - 38} L470,${TIPY - 30} L${TIPX},${TIPY - 12} L${TIPX},${TIPY + 12} L470,${TIPY + 30} L330,${TIPY + 38} Z`} fill={C.panel2} stroke={C.slate} strokeWidth={4} strokeLinejoin="round" />
              <rect x={470} y={TIPY - 40} width={50} height={80} rx={8} fill={C.panel} stroke={C.slate} strokeWidth={4} />
              {[0, 1, 2, 3].map(k => {
                const yy = TIPY - 40 + ((k * 20 + m * 60) % 80);
                return <line key={k} x1={474} y1={yy} x2={516} y2={yy} stroke={C.slate} strokeWidth={3} />;
              })}
            </g>
          ) : null}
        </Svg>
        {S.on('s1') ? <Illus x={300} y={640} at="s1" /> : null}
        <Lab x={360} y={690} at="10.88s" s={26} c={C.dim} w={600}>collar</Lab>
        <Lab x={ALG.x + ALG.w / 2} y={ALG.y + ALG.h + 14} a="c" at="6.88s" out="10.88s" s={32} w={700}>too specific</Lab>
        <Lab x={1820} y={870} a="r" at="10.88s" out="15.00s" s={32} w={700}>too broad</Lab>
        <Lab x={845} y={282} at="16.88s" s={28} c={C.amber} w={700}>the system in its environment</Lab>
        <Lab x={1050} y={392} at="16.88s" s={26} c={C.blue} w={700}>system</Lab>
        <Lab x={ALG.x + ALG.w / 2} y={ALG.y + ALG.h + 74} a="c" at="19.04s" d={10} s={28} c={C.teal} w={700}>one algorithm</Lab>
      </Out>
      <Svg>
        {yard > 0 ? (
          <g opacity={yard}>
            <Yard x={320} y={360} w={580} h={420} />
            <path d={curve(400, 620, 420)} fill="none" stroke={C.teal} strokeWidth={5} strokeDasharray="2 12" strokeLinecap="round" />
          </g>
        ) : null}
        {formal > 0 ? (
          <g opacity={formal}>
            <rect x={1240} y={360} width={580} height={420} rx={18} fill={rgba(C.violet, 0.08)} stroke={C.violet} strokeWidth={3} />
            {pred > 0 ? (
              <g opacity={pred} transform={`translate(${brk * 30} ${brk * 90}) rotate(${brk * 6} 1530 600)`}>
                <path d={curve(1320, 620, 420)} fill="none" stroke={C.violet} strokeWidth={5} strokeLinecap="round" />
              </g>
            ) : null}
          </g>
        ) : null}
        {pred > 0 ? <line x1={330} y1={572} x2={1810} y2={572} stroke={rgba(C.slate, 0.35)} strokeWidth={2} strokeDasharray="4 10" opacity={pred} /> : null}
        {loop > 0 ? (
          <g opacity={loop}>
            <path d={`M915,480 L${lerp(915, 1225, loop)},480`} stroke={C.teal} strokeWidth={5} fill="none" />
            <polygon points="1225,480 1207,469 1207,491" fill={C.teal} opacity={loop >= 0.95 ? 1 : 0} />
            <path d={`M1225,680 L${lerp(1225, 915, loop)},680`} stroke={C.violet} strokeWidth={5} fill="none" strokeDasharray={brk > 0.5 ? '14 14' : undefined} opacity={1 - 0.5 * brk} />
            <polygon points="915,680 933,669 933,691" fill={C.violet} opacity={loop >= 0.95 ? 1 - 0.5 * brk : 0} />
          </g>
        ) : null}
      </Svg>
      <Lab x={610} y={800} a="c" at="25.16s" s={34} c={C.teal} w={700}>ground truth</Lab>
      <Lab x={1530} y={800} a="c" at="28.08s" s={34} c={C.violet} w={700}>formal verification tools</Lab>
      <Lab x={1260} y={376} at="31.84s" s={26} c={C.violet} w={700}>predicts emergent behavior</Lab>
      <Lab x={1070} y={430} a="c" at="29.28s" s={24} c={C.dim} w={600}>observations</Lab>
      <Lab x={1070} y={700} a="c" at="29.28s" s={24} c={C.dim} w={600}>conclusions</Lab>
      <Lab x={1070} y={860} a="c" at="35.04s" out="36.88s" s={32} c={C.amber} w={700}>connection lost</Lab>
      <Lab x={1070} y={860} a="c" at="36.88s" d={6} s={32} c={C.green} w={700}>lined up again</Lab>
    </>
  );
};

// ---------------------------------------------------------------- S11-4 · Wrong spec, or wrong world? runs at a cliff edge; a screwdriver's hardness; a field of axes
const EDGE = 1480;
export const F31: React.FC = () => {
  const {S, e, l} = useP();
  const chs: Ch[] = [{n: 25, at: '0.80s', q: 'Wrong spec, or wrong world?'}];
  const bot = e('s1', 18);
  const cliff = e('10.96s', 18);
  // screwdriver
  const sd = e('19.84s', 18);
  const v = S.on('27.36s') ? lerp(0.9, 0.5, e('27.36s', 22)) : S.on('23.92s') ? lerp(0.1, 0.9, e('23.92s', 22)) : S.on('21.36s') ? lerp(0.5, 0.1, e('21.36s', 22)) : 0.5;
  const wear = e('21.36s', 24, 8) * (1 - e('23.92s', 10));
  const strip = e('23.92s', 24, 8) * (1 - e('27.36s', 10));
  const band = e('27.36s', 18, 10) * (1 - e('31.80s', 16));
  const fieldIn = e('31.80s', 30);
  const vast = e('36.72s', 36);
  const sdO = 1 - e('31.80s', 16);
  const KX = (u: number) => lerp(480, 1280, u), SLY = 740;
  const tipL = 64 - 40 * wear;
  const runs = Array.from({length: 26}, (_, k) => {
    const xf = EDGE - 46 + 100 * rnd(`cl${k}`);
    return {y: 572 + k * 11.5, xf, xb: xf - 160, over: xf > EDGE};
  });
  return (
    <>
      <Dock area={3} at={DOCKED} chs={chs} />
      <Out k="s2">
        <Svg>
          {bot > 0 ? <g opacity={bot}><Bot x={1080} y={480} s={0.8} /></g> : null}
          {S.on('4.96s') ? <Cross x={1190} y={380} s={46} o={l('4.96s', 10)} /> : null}
          {S.on('8.68s') ? <Q x={1080} y={300} s={60} o={l('8.68s', 10, 8)} /> : null}
          {cliff > 0 ? (
            <g opacity={cliff}>
              <rect x={330} y={525} width={EDGE - 330} height={430} rx={12} fill="#1d2440" stroke={C.slate} strokeWidth={3} />
              <path d={`M${EDGE},525 ${Array.from({length: 18}, (_, k) => `L${EDGE + (k % 2 ? 14 : -6)},${525 + (k + 1) * 23.9}`).join(' ')} L1840,955 L1840,525 Z`} fill="#04060d" stroke={C.slate} strokeWidth={3} />
              {Array.from({length: 7}, (_, k) => <line key={k} x1={EDGE + 40 + k * 46} y1={540} x2={EDGE + 10 + k * 46} y2={940} stroke={rgba(C.slate, 0.12)} strokeWidth={2} />)}
              {runs.map((r, k) => {
                if (!S.on('15.04s', k)) return null;
                const o = l('15.04s', 8, k);
                return (
                  <g key={k}>
                    <line x1={400} y1={r.y} x2={r.xf} y2={r.y} stroke={rgba(C.teal, 0.25)} strokeWidth={3} opacity={o} />
                    <circle cx={r.xf} cy={r.y} r={6} fill={r.over ? C.red : C.teal} opacity={o} />
                    {S.on('17.44s', k) ? <circle cx={r.xb} cy={r.y} r={6} fill={C.blue} opacity={l('17.44s', 8, k)} /> : null}
                  </g>
                );
              })}
            </g>
          ) : null}
        </Svg>
        {S.on('6.08s') ? <Panel x={330} y={300} w={400} h={96} c={C.violet} o={l('6.08s', 12)}><div style={{...txt(34, 700, C.violet), paddingTop: 6}}>specification</div></Panel> : null}
        {S.on('8.68s') ? <Panel x={1430} y={300} w={420} h={96} c={C.amber} o={l('8.68s', 12)}><div style={{...txt(34, 700, C.amber), paddingTop: 6}}>environment model</div></Panel> : null}
        {S.on('10.96s') ? <Illus x={350} y={540} at="10.96s" /> : null}
        <Lab x={1665} y={545} a="c" at="10.96s" s={26} c={C.slate} w={700}>cliff</Lab>
        <Lab x={1700} y={600} a="c" at="15.04s" d={20} s={28} c={C.red} w={700} maxW={250}>front wheel:<br />often over</Lab>
        <Lab x={1700} y={720} a="c" at="17.44s" d={20} s={28} c={C.blue} w={700} maxW={250}>back wheels: never</Lab>
        <Lab x={905} y={880} a="c" at="17.44s" d={26} s={34} w={700}>a class of failure, not a single case</Lab>
      </Out>
      {/* the screwdriver and its slider */}
      <Svg>
        {sd > 0 ? (
          <g opacity={sd * sdO}>
            <rect x={380} y={470} width={250} height={80} rx={30} fill={rgba(C.slate, 0.18)} stroke={C.slate} strokeWidth={4} />
            {[0, 1, 2, 3].map(k => <line key={k} x1={430 + k * 50} y1={480} x2={430 + k * 50} y2={540} stroke={rgba(C.slate, 0.4)} strokeWidth={3} />)}
            <rect x={630} y={496} width={400} height={28} fill={C.panel2} stroke={C.slate} strokeWidth={3} />
            <path d={`M1030,494 L${1030 + tipL},${510 - 4 + 4 * wear} ${wear > 0.3 ? `Q${1030 + tipL + 8},510 ${1030 + tipL},${514 - 4 * wear}` : `L${1030 + tipL},514`} L1030,526 Z`} fill={C.panel2} stroke={C.slate} strokeWidth={3} strokeLinejoin="round" />
            {wear > 0.2 ? Array.from({length: 6}, (_, k) => <circle key={k} cx={1060 + 14 * rnd(`w${k}`)} cy={540 + 40 * rnd(`wy${k}`) * wear} r={3.5} fill={C.amber} opacity={wear} />) : null}
            <rect x={1100} y={440} width={34} height={140} rx={8} fill={C.panel} stroke={C.slate} strokeWidth={4} />
            <rect x={1100} y={510 - 14 - 26 * strip} width={16} height={28 + 52 * strip} fill={C.bg} stroke={strip > 0.2 ? C.amber : C.slate} strokeWidth={2} />
            {strip > 0.2 ? Array.from({length: 5}, (_, k) => <line key={k} x1={1100} y1={478 + k * 16} x2={1112 + 10 * rnd(`s${k}`)} y2={484 + k * 16} stroke={C.amber} strokeWidth={3} opacity={strip} />) : null}
            <rect x={1134} y={488} width={200} height={44} fill={C.panel} stroke={C.slate} strokeWidth={3} />
            {Array.from({length: 9}, (_, k) => <line key={k} x1={1144 + k * 22} y1={488} x2={1154 + k * 22} y2={532} stroke={rgba(C.slate, 0.6)} strokeWidth={2.5} />)}
          </g>
        ) : null}
        {sd > 0 ? (
          <g opacity={sd}>
            {band > 0 ? <rect x={KX(0.36)} y={SLY - 22} width={KX(0.64) - KX(0.36)} height={44} rx={10} fill={rgba(C.teal, 0.3 * band)} stroke={C.teal} strokeWidth={3} opacity={band} /> : null}
            <line x1={KX(0)} y1={SLY} x2={KX(1)} y2={SLY} stroke={C.slate} strokeWidth={5} strokeLinecap="round" opacity={sdO} />
            <circle cx={KX(v)} cy={SLY} r={18} fill={C.panel2} stroke={C.text} strokeWidth={4} opacity={sdO} />
          </g>
        ) : null}
        {fieldIn > 0 ? (
          <g>
            <defs><clipPath id="f31clip"><rect x={240} y={215} width={1680} height={820} /></clipPath></defs>
            <g clipPath="url(#f31clip)" opacity={fieldIn}>
              {Array.from({length: 14}, (_, k) => {
                const ang = (k / 14) * Math.PI + 0.11;
                const L = lerp(60, 520, fieldIn) + 1300 * vast;
                const cx = 880, cy = SLY;
                const dx = Math.cos(ang), dy = Math.sin(ang);
                return (
                  <g key={k}>
                    <line x1={cx - dx * L} y1={cy - dy * L} x2={cx + dx * L} y2={cy + dy * L} stroke={rgba(C.slate, 0.55)} strokeWidth={3} />
                    {Array.from({length: 22}, (_, j) => {
                      const r = (j - 10.5) * 90;
                      if (Math.abs(r) > L) return null;
                      return <line key={j} x1={cx + dx * r - dy * 9} y1={cy + dy * r + dx * 9} x2={cx + dx * r + dy * 9} y2={cy + dy * r - dx * 9} stroke={rgba(C.slate, 0.55)} strokeWidth={2.5} />;
                    })}
                  </g>
                );
              })}
              <circle cx={880} cy={SLY} r={12} fill={C.text} />
            </g>
          </g>
        ) : null}
      </Svg>
      {S.on('19.84s') ? <div style={{opacity: sdO}}><Illus x={380} y={590} at="19.84s" /></div> : null}
      <Lab x={880} y={640} a="c" at="19.84s" out="31.80s" s={28} c={C.dim} w={700}>hardness</Lab>
      <Lab x={KX(0)} y={780} a="c" at="19.84s" out="31.80s" s={28} c={C.text} w={700}>soft</Lab>
      <Lab x={KX(1)} y={780} a="c" at="19.84s" out="31.80s" s={28} c={C.text} w={700}>hard</Lab>
      <Lab x={1060} y={600} a="c" at="21.36s" d={8} out="23.92s" s={30} c={C.amber} w={700}>tip wears away</Lab>
      <Lab x={1300} y={384} a="c" at="23.92s" d={8} out="27.36s" s={30} c={C.amber} w={700}>head strips</Lab>
      <Lab x={880} y={800} a="c" at="27.36s" d={10} out="31.80s" s={32} c={C.teal} w={700}>where it works</Lab>
      {S.on('38.28s') ? (
        <Panel x={1180} y={300} w={560} h={100} c={C.slate} o={l('38.28s', 12)} style={{background: C.bg}}>
          <div style={{...txt(40, 700, C.text), paddingTop: 4}}>limits too vast to state</div>
        </Panel>
      ) : null}
      {S.on('44.80s') ? (
        <div style={{position: 'absolute', left: 1440, top: 790, width: 420, height: 200, borderRadius: 18, background: C.bg, border: `2.5px solid ${C.line}`, opacity: l('44.80s', 10)}}>
          <svg width={420} height={200} style={{position: 'absolute', left: 0, top: 0}}>
            <Bot x={90} y={180} s={0.62} />
            <circle cx={150} cy={66} r={14} fill="#2a2f3f" stroke={C.dim} strokeWidth={3} />
          </svg>
          <div style={{position: 'absolute', left: 184, top: 50, ...txt(30, 700, C.dim)}}>limits broken?</div>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S11-5 · Patch it, then prove it: one patched node, and the ripple
const NODES = [[620, 380], [900, 320], [1200, 380], [560, 620], [900, 600], [1240, 640], [700, 860], [1020, 870], [1360, 860]];
const GRID = [[620, 360], [920, 360], [1220, 360], [620, 610], [920, 610], [1220, 610], [620, 860], [920, 860], [1220, 860]];
const EDGES = [[0, 1], [1, 2], [0, 3], [1, 4], [2, 5], [3, 4], [4, 5], [3, 6], [4, 7], [5, 8], [6, 7], [7, 8], [0, 4], [2, 4], [4, 6], [5, 7]];
const EXTRA = [[0, 2], [1, 3], [6, 8], [3, 7], [1, 5], [0, 6], [2, 8]];
const PN = 4;
export const F32: React.FC = () => {
  const {S, e, l} = useP();
  const chs: Ch[] = [{n: 26, at: '1.28s', q: 'Patch it without redoing verification?', ring: '24.24s', ringT: 'still unsolved'}, {n: 27, at: '1.28s', show: '26.48s', q: 'Verify systems that learn as they operate'}];
  const web = e('s1', 20);
  const out = e('6.40s', 14), inn = e('6.40s', 18, 12);
  const mod = e('14.40s', 26) * (1 - e('18.56s', 26));
  // ripple: BFS distance from the patched node
  const dist = React.useMemo(() => {
    const d = Array(9).fill(99); d[PN] = 0;
    for (let r = 0; r < 4; r++) for (const [a, b] of EDGES) { d[b] = Math.min(d[b], d[a] + 1); d[a] = Math.min(d[a], d[b] + 1); }
    return d;
  }, []);
  const rip = (i: number) => (S.on('21.52s') ? clamp01((S.f - S.at('21.52s') - dist[i] * 14) / 10) : 0);
  const ringR = S.on('21.52s') ? (S.f - S.at('21.52s')) * 16 : 0;
  const learn = S.on('30.56s') ? Math.floor((S.f - S.at('30.56s')) / 9) + 1 : 0;
  const pos = (i: number) => ({x: lerp(NODES[i][0], GRID[i][0], mod), y: lerp(NODES[i][1], GRID[i][1], mod)});
  const edgeOn = (j: number, extra = false) => {
    if (!learn) return extra ? 0 : 1;
    const r = rnd(`ln${extra ? 'x' : ''}${j}-${learn}`);
    return extra ? (r > 0.55 ? 1 : 0) : r > 0.3 ? 1 : 0;
  };
  const W = lerp(120, 220, mod), Hh = lerp(74, 150, mod);
  const edge = (a: number, b: number, k: string, o: number) => {
    const p = pos(a), q = pos(b);
    const am = rip(a) > 0 && rip(b) > 0 ? Math.min(rip(a), rip(b)) : 0;
    return <line key={k} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke={mix(rgba(C.blue, 0.65), C.amber, am)} strokeWidth={4} opacity={o * (1 - mod)} />;
  };
  return (
    <>
      <Dock area={3} at={DOCKED} chs={chs} />
      <Svg>
        {web > 0 ? (
          <g opacity={web}>
            {EDGES.map(([a, b], j) => edge(a, b, 'e' + j, edgeOn(j)))}
            {learn ? EXTRA.map(([a, b], j) => edge(a, b, 'x' + j, edgeOn(j, true))) : null}
            {ringR > 0 && ringR < 640 ? <circle cx={NODES[PN][0]} cy={NODES[PN][1]} r={ringR} fill="none" stroke={C.amber} strokeWidth={4} opacity={0.7 * (1 - ringR / 640)} /> : null}
            {NODES.map((_, i) => {
              const p = pos(i);
              const isP = i === PN;
              const am = rip(i);
              const col = mix(C.blue, C.amber, am);
              if (isP) {
                return (
                  <g key={i}>
                    {out < 1 ? <rect x={p.x - W / 2} y={p.y - Hh / 2 - out * 90} width={W} height={Hh} rx={14} fill={C.panel} stroke={C.blue} strokeWidth={4} opacity={1 - out} /> : null}
                    {inn > 0 ? (
                      <g opacity={inn} transform={`translate(0 ${(1 - inn) * -90})`}>
                        <rect x={p.x - W / 2} y={p.y - Hh / 2} width={W} height={Hh} rx={14} fill={mix('#1f3a6a', '#4a3320', am)} stroke={col} strokeWidth={5} />
                        <text x={p.x} y={p.y + 9} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill={C.text}>patch</text>
                      </g>
                    ) : null}
                  </g>
                );
              }
              return <rect key={i} x={p.x - W / 2} y={p.y - Hh / 2} width={W} height={Hh} rx={14} fill={mix(C.panel, '#3a2a1c', am)} stroke={col} strokeWidth={4} />;
            })}
          </g>
        ) : null}
      </Svg>
      <Lab x={1520} y={520} at="9.52s" out="14.40s" s={36} w={700} maxW={340}>no new failure modes?</Lab>
      <Lab x={1520} y={560} at="14.40s" out="18.56s" s={36} c={C.text} w={700} maxW={340}>the modular promise</Lab>
      <Lab x={1520} y={560} at="21.52s" d={20} out="26.48s" s={34} c={C.amber} w={700} maxW={340}>one change reaches every part</Lab>
      <Lab x={1520} y={560} at="30.56s" s={34} c={C.dim} w={700} italic maxW={340}>links rewiring as it learns</Lab>
      {S.on('s1') ? <Illus x={460} y={960} at="s1" t="sketch" /> : null}
    </>
  );
};
