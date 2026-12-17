// The circus, continued: the pantomime horse, the elephant, the caravan and wagon, the cannon, the popcorn, the tightrope.
import React from 'react';
import {C, FONT} from './kit';
import {W, shade, lerp, ik, DEG, type P2} from './troupe';
import {Board, Txt} from './world';
void FONT;

// ---------------------------------------------------------------- S4-1 the tightrope
/** Two platforms, a rope between them, and a net below. sag: rope dip at x = at. */
export const Tightrope: React.FC<{x0: number; x1: number; y: number; gy: number; net: number; label?: string; dips?: {x: number; d: number}[]}> = ({x0, x1, y, gy, net, label, dips = []}) => {
  const pts = Array.from({length: 61}, (_, i) => { const x = lerp(x0, x1, i / 60); const d = dips.reduce((a, q) => a + q.d * Math.max(0, 1 - Math.abs(x - q.x) / (x < q.x ? q.x - x0 + 1 : x1 - q.x + 1)), 0); return `${x},${y + d}`; });
  const ny = gy - 78, cols = 34, rows = 3;
  return (
    <g>
      {[[x0, -1], [x1, 1]].map(([x, q]) => <g key={x}>
        <rect x={x + q * 60 - 9} y={y - 8} width={18} height={gy - y + 8} fill="url(#gWood)" /><rect x={x + q * 14 - 9} y={y} width={18} height={gy - y} fill="url(#gWood)" />
        {[0.3, 0.62].map(k => <rect key={k} x={Math.min(x + q * 14, x + q * 60)} y={lerp(y, gy, k)} width={46} height={9} fill={W.woodD} />)}
        <rect x={q < 0 ? x - 92 : x - 4} y={y - 8} width={96} height={18} rx={4} fill={W.red} /><rect x={q < 0 ? x - 92 : x - 4} y={y - 8} width={96} height={6} rx={3} fill={W.gold} />
      </g>)}
      <polyline points={pts.join(' ')} fill="none" stroke="#6d5a36" strokeWidth={8} /><polyline points={pts.join(' ')} fill="none" stroke="#e0c98e" strokeWidth={4} />
      {net > 0 ? <g opacity={Math.min(1, net * 1.5)}>
        {(() => { const nx0 = x0 + 40, nx1 = x1 - 40, f = (u: number, v: number): P2 => [lerp(nx0, nx1, u), lerp(ny, ny + 22, 1) - 22 + Math.sin(u * Math.PI) * 34 * net + v * 34];
          return <><g stroke="#cdbb8c" strokeWidth={2.4} opacity={0.75} fill="none">
            {Array.from({length: cols}, (_, i) => [0, 1].map(d => <path key={`${i}${d}`} d={Array.from({length: rows + 1}, (_, r) => { const [px, py] = f(Math.max(0, Math.min(1, (i + (d ? r : rows - r)) / (cols + rows - 1))), r / rows); return `${r ? 'L' : 'M'}${px},${py}`; }).join(' ')} />))}</g>
            {[0, 1].map(v => <path key={v} d={Array.from({length: 31}, (_, i) => { const [px, py] = f(i / 30, v); return `${i ? 'L' : 'M'}${px},${py}`; }).join(' ')} fill="none" stroke="#e0c98e" strokeWidth={5} />)}</>; })()}
        {label ? <Board x={(x0 + x1) / 2} y={gy - 12} w={label.length * 16 + 50} h={50} t={label} s={28} m={false} /> : null}
      </g> : null}
    </g>
  );
};

// ---------------------------------------------------------------- S4-2 the pantomime horse
/** Facing right; (x, y) is the ground under the middle of its back. ph: trot phase (undefined = standing). */
export const PantoHorse: React.FC<{x: number; y: number; s?: number; ph?: number; t?: string; front?: string; rear?: string; legs?: boolean; lab?: boolean}> = ({x, y, s = 1, ph, t = 'Config', front = 'query', rear = 'file_path', legs = true, lab = true}) => {
  const bob = ph === undefined ? 0 : Math.abs(Math.sin(ph)) * 8, nod = ph === undefined ? 0 : Math.sin(ph * 2) * 3;
  const leg = (hx: number, q: number, c: string, k: number) => {
    const st = ph === undefined ? 0 : 30, f: P2 = [hx + Math.cos(q) * st, ph === undefined ? 0 : -Math.max(0, Math.sin(q)) * 20], a: P2 = [hx, -104 + -bob];
    const [kn, an] = ik(a, [f[0], f[1] - 10], 52, 52, -1);
    return <g key={k} strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d={`M${a[0]},${a[1]} L${kn[0]},${kn[1]} L${an[0]},${an[1]}`} stroke={shade(c, -0.35)} strokeWidth={30} /><path d={`M${a[0] - 2},${a[1]} L${kn[0] - 2},${kn[1]} L${an[0] - 2},${an[1]}`} stroke={c} strokeWidth={21} />
      <path d={`M${an[0] - 15},${an[1] + 11} L${an[0] - 13},${an[1] - 8} L${an[0] + 13},${an[1] - 8} L${an[0] + 21},${an[1] + 11} Z`} fill="#2a2320" /></g>;
  };
  const q = ph ?? 0, hide = '#b98a5a', hideD = '#8a6138';
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={230} ry={15} fill="#000" opacity={0.35} />
      {legs ? <>{leg(-128, q + Math.PI, W.violetD, 0)}{leg(122, q, W.tealD, 1)}{leg(-96, q, W.violet, 2)}{leg(152, q + Math.PI, W.teal, 3)}</> : null}
      <g transform={`translate(0,${-bob})`}>
        {/* tail, body, patches */}
        <path d={`M-196,-214 C-262,-222 -266,-150 ${-250 + nod * 2},-96 C-236,-120 -224,-128 -226,-92 C-206,-128 -204,-168 -180,-190 Z`} fill="#3a271c" />
        <path d="M-206,-196 C-206,-254 -150,-262 -96,-258 C-30,-250 40,-254 96,-262 C150,-282 196,-240 198,-190 C200,-130 186,-92 150,-86 C110,-80 96,-104 40,-100 C-20,-94 -56,-100 -84,-86 C-120,-72 -206,-84 -206,-196 Z" fill={hide} />
        <path d="M-206,-160 C-200,-84 -120,-72 -84,-86 C-56,-100 -20,-94 40,-100 C96,-104 110,-80 150,-86 C180,-92 194,-120 197,-160 C160,-118 100,-128 30,-128 C-50,-126 -150,-110 -206,-160 Z" fill={hideD} opacity={0.75} />
        <path d="M-170,-246 C-130,-262 -110,-230 -130,-206 C-156,-186 -190,-206 -170,-246 Z M54,-160 C84,-176 112,-150 96,-126 C70,-112 36,-134 54,-160 Z" fill={W.cream} opacity={0.85} />
        {/* the seam between the two halves */}
        <path d="M4,-256 C14,-210 -8,-150 8,-99" fill="none" stroke="#5f3f22" strokeWidth={4} strokeDasharray="13 9" />
        {/* neck, mane, head */}
        <g transform={`rotate(${nod} 160 -230)`}>
          <path d="M104,-258 C130,-300 160,-340 196,-372 L262,-338 C232,-300 214,-240 196,-180 Z" fill={hide} /><path d="M214,-318 C236,-300 214,-240 196,-180 L160,-196 C190,-240 204,-290 214,-318 Z" fill={hideD} opacity={0.6} />
          <path d="M98,-254 C104,-316 146,-372 206,-398 C196,-372 178,-366 180,-350 C156,-346 158,-326 146,-316 C136,-304 136,-282 124,-272 Z" fill="#3a271c" />
          <path d="M190,-388 C214,-412 246,-404 262,-384 C292,-356 330,-326 344,-300 C352,-276 334,-260 312,-264 C284,-272 262,-296 236,-306 C206,-316 180,-346 190,-388 Z" fill={hide} /><path d="M300,-346 C322,-326 338,-312 344,-300 C352,-276 334,-260 312,-264 C302,-268 292,-274 284,-280 C304,-290 312,-318 300,-346 Z" fill={W.cream} />
          <path d="M204,-396 L206,-440 L232,-404 Z" fill={hide} /><path d="M211,-402 L212,-426 L225,-405 Z" fill="#6f4a2a" />
          <circle cx={248} cy={-362} r={9} fill="#fff" /><circle cx={251} cy={-361} r={5} fill="#1a1512" /><ellipse cx={330} cy={-292} rx={4.5} ry={6} fill="#6f4a2a" /><path d="M300,-270 Q318,-276 336,-272" stroke="#6f4a2a" strokeWidth={3.5} fill="none" />
          <path d="M268,-380 L256,-300 M280,-296 L306,-352 M256,-318 C230,-300 206,-262 190,-230" stroke={W.red} strokeWidth={7} fill="none" strokeLinecap="round" /><circle cx={262} cy={-336} r={8} fill={W.gold} />
        </g>
        {/* saddle cloth with the struct's name; the two halves' names on the flanks */}
        <path d="M-72,-258 C-30,-250 30,-252 76,-260 L70,-168 Q0,-156 -66,-168 Z" fill={W.navy} stroke={W.gold} strokeWidth={5} /><Txt x={2} y={-196} s={36} m c={W.cream}>{t}</Txt>
        {lab ? <><Board x={-140} y={-140} w={rear.length * 15 + 22} h={36} t={rear} s={24} bg="#20242d" fg={C.gold} rim={C.gold} /><Board x={140} y={-140} w={front.length * 15 + 22} h={36} t={front} s={24} bg="#20242d" fg={C.gold} rim={C.gold} /></> : null}
      </g>
    </g>
  );
};

// ---------------------------------------------------------------- S4-3 popcorn
export const Kernel: React.FC<{x: number; y: number; r?: number; rot?: number}> = ({x, y, r = 1, rot = 0}) => (
  <g transform={`translate(${x},${y}) scale(${r}) rotate(${rot})`}><circle cx={-11} cy={2} r={13} fill="#f3e2b4" /><circle cx={9} cy={-8} r={14} fill="#fff6dc" /><circle cx={12} cy={9} r={12} fill="#ecd59b" /><circle cx={-4} cy={-11} r={10} fill="#fff9e8" /><circle cx={0} cy={4} r={5} fill="#d79a3c" /></g>
);
/** The front of a striped popcorn tub; draw kernels before it to have them drop inside. */
export const Tub: React.FC<{x: number; y: number; w?: number; h?: number}> = ({x, y, w = 190, h = 190}) => {
  const n = 7, top = (i: number) => x - w / 2 + (w * i) / n, bot = (i: number) => x + (top(i) - x) * 0.74;
  return <g><ellipse cx={x} cy={y + 3} rx={w * 0.46} ry={10} fill="#000" opacity={0.35} />
    {Array.from({length: n}, (_, i) => <path key={i} d={`M${top(i)},${y - h} Q${(top(i) + top(i + 1)) / 2},${y - h - 13} ${top(i + 1)},${y - h} L${bot(i + 1)},${y} L${bot(i)},${y} Z`} fill={i % 2 ? W.cream : W.red} />)}
    <path d={`M${top(4)},${y - h - 4} L${top(7)},${y - h} L${bot(7)},${y} L${bot(4)},${y} Z`} fill="#000" opacity={0.16} /></g>;
};
export const TubBack: React.FC<{x: number; y: number; w?: number; h?: number}> = ({x, y, w = 190, h = 190}) => <ellipse cx={x} cy={y - h} rx={w / 2 - 2} ry={15} fill="#4a1c19" />;

// ---------------------------------------------------------------- S4-4 the caravan and the wagon
const Wheel: React.FC<{x: number; y: number; r: number; a: number; c?: string}> = ({x, y, r, a, c = W.red}) => (
  <g transform={`translate(${x},${y})`}><circle r={r - 5} fill="none" stroke="#2a2522" strokeWidth={11} /><circle r={r - 12} fill="none" stroke={c} strokeWidth={8} /><g transform={`rotate(${a / DEG})`}>{Array.from({length: 8}, (_, i) => <path key={i} d={`M0,0 L${Math.cos(i * 45 * DEG) * (r - 13)},${Math.sin(i * 45 * DEG) * (r - 13)}`} stroke={i % 2 ? W.gold : c} strokeWidth={7} strokeLinecap="round" />)}</g><circle r={10} fill={W.gold} /></g>
);
/** A showman's caravan, (x, y) at the ground under its middle. paint: 0..1 how far the old name is painted over; name: how far the new one is lettered. */
export const Caravan: React.FC<{x: number; y: number; s?: number; roll?: number; old: string; neu: string; paint: number; name: number}> = ({x, y, s = 1, roll = 0, old, neu, paint, name}) => {
  const uid = React.useId().replace(/:/g, '');
  return (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={230} ry={15} fill="#000" opacity={0.35} />
    <path d="M-214,-84 L-296,-66" stroke="#4d5360" strokeWidth={11} strokeLinecap="round" />
    <path d="M-206,-96 L-206,-300 L206,-300 L206,-96 Z" fill={W.tealD} />{[-206, -138, -69, 0, 69, 138].map((dx, i) => <rect key={dx} x={dx} y={-300} width={66} height={204} fill={i % 2 ? '#3d8d82' : W.teal} />)}
    <path d="M-206,-300 L206,-300 L206,-96 L-206,-96 Z" fill="url(#gShadeR)" />
    <path d="M-234,-296 C-210,-372 -120,-398 0,-398 C120,-398 210,-372 234,-296 Z" fill={W.red} /><path d="M60,-396 C150,-388 214,-362 234,-296 L110,-296 C120,-340 100,-376 60,-396 Z" fill="#000" opacity={0.2} />
    {Array.from({length: 9}, (_, i) => <path key={i} d={`M${-234 + i * 52},-298 a26,22 0 0 0 52,0 Z`} fill={i % 2 ? W.red : W.gold} />)}
    <rect x={142} y={-428} width={26} height={56} fill="#4d5360" /><rect x={136} y={-434} width={38} height={10} rx={3} fill="#2a2522" />
    <rect x={-212} y={-104} width={424} height={20} rx={5} fill={W.goldD} /><rect x={-200} y={-86} width={400} height={18} fill={W.woodD} />
    {/* the door's name board */}
    <rect x={-166} y={-246} width={332} height={104} rx={12} fill={W.goldD} /><rect x={-158} y={-238} width={316} height={88} rx={8} fill={W.canvas} />
    <clipPath id={`po${uid}`}><rect x={-158} y={-238} width={316 * paint} height={88} /></clipPath>
    <Txt x={0} y={-181} s={38} m c={W.ink}>{old}</Txt>
    <g clipPath={`url(#po${uid})`}><rect x={-158} y={-238} width={316} height={88} rx={8} fill="#fbf3de" />{[0, 1, 2, 3].map(i => <path key={i} d={`M-152,${-224 + i * 21} Q0,${-230 + i * 21} 152,${-222 + i * 21}`} stroke="#e8dcbf" strokeWidth={5} fill="none" />)}</g>
    <clipPath id={`lo${uid}`}><rect x={-80} y={-238} width={160 * name} height={88} /></clipPath><g clipPath={`url(#lo${uid})`}><Txt x={0} y={-172} s={62} m c={W.redD}>{neu}</Txt></g>
    <Wheel x={-126} y={-44} r={46} a={roll} c={W.gold} /><Wheel x={126} y={-44} r={46} a={roll} c={W.gold} />
  </g>
  );
};
/** A flat circus wagon with a lettered side. */
export const Wagon: React.FC<{x: number; y: number; s?: number; roll?: number; t: string}> = ({x, y, s = 1, roll = 0, t}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={240} ry={15} fill="#000" opacity={0.35} />
    <path d="M214,-78 L262,-70" stroke="#4d5360" strokeWidth={11} strokeLinecap="round" /><circle cx={266} cy={-69} r={10} fill="none" stroke="#95a0b2" strokeWidth={6} />
    <path d="M-224,-248 C-236,-200 -232,-140 -216,-92 L216,-92 C232,-140 236,-200 224,-248 C150,-226 -150,-226 -224,-248 Z" fill={W.red} /><path d="M60,-232 C120,-234 190,-238 224,-248 C236,-200 232,-140 216,-92 L60,-92 Z" fill="#000" opacity={0.18} />
    <path d="M-224,-248 C-150,-226 150,-226 224,-248 L226,-228 C150,-206 -150,-206 -226,-228 Z" fill={W.gold} /><rect x={-220} y={-106} width={440} height={18} rx={5} fill={W.goldD} />
    {[-214, 214].map(q => <g key={q}><circle cx={q} cy={-252} r={17} fill="url(#gGold)" /></g>)}
    <Board x={0} y={-160} w={330} h={70} t={t} s={42} bg={W.navyD} fg={W.cream} rim={W.gold} />
    <Wheel x={-140} y={-44} r={46} a={roll} c={W.gold} /><Wheel x={140} y={-44} r={46} a={roll} c={W.gold} />
  </g>
);
/** A brush with its bristles at (x, y); len: the handle's length. */
export const Brush: React.FC<{x: number; y: number; rot?: number; c?: string; len?: number}> = ({x, y, rot = 20, c = '#fbf3de', len = 92}) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`}><rect x={-6} y={26} width={12} height={len} rx={5} fill="url(#gWood)" /><rect x={-13} y={12} width={26} height={22} rx={3} fill="url(#gMetal)" /><path d="M-13,14 L13,14 L15,-14 Q6,-24 0,-18 Q-8,-26 -15,-12 Z" fill="#5a4632" /><path d="M-15,-8 L15,-8 L15,-14 Q6,-24 0,-18 Q-8,-26 -15,-12 Z" fill={c} /></g>
);

// ---------------------------------------------------------------- S5-1 the elephant and its tub
export const CircusTub: React.FC<{x: number; y: number; n?: string; w?: number; h?: number; ghost?: boolean; o?: number}> = ({x, y, n, w = 330, h = 118, ghost, o = 1}) => ghost ? (
  <g opacity={o} fill="none" stroke={C.red} strokeWidth={5} strokeDasharray="14 12" strokeLinecap="round"><path d={`M${x - w / 2 + 22},${y - h} L${x + w / 2 - 22},${y - h} L${x + w / 2},${y} L${x - w / 2},${y} Z`} /><Txt x={x} y={y - h / 2 + 20} s={56} m c={C.red}>{n}</Txt></g>
) : (
  <g opacity={o}>
    <ellipse cx={x} cy={y + 3} rx={w * 0.54} ry={13} fill="#000" opacity={0.35} />
    <path d={`M${x - w / 2 + 22},${y - h} L${x + w / 2 - 22},${y - h} L${x + w / 2},${y} L${x - w / 2},${y} Z`} fill={W.navy} />
    {[-0.36, 0.36].map(k => <path key={k} d={`M${x + w * k - 22},${y} L${x + w * k * 0.92},${y - h * 0.72} L${x + w * k + 22},${y} Z`} fill={W.gold} />)}
    <path d={`M${x + w * 0.1},${y - h} L${x + w / 2 - 22},${y - h} L${x + w / 2},${y} L${x + w * 0.12},${y} Z`} fill="#000" opacity={0.18} />
    <rect x={x - w / 2 - 4} y={y - 14} width={w + 8} height={15} rx={5} fill={W.goldD} /><rect x={x - w / 2 + 8} y={y - h - 8} width={w - 16} height={20} rx={9} fill={W.red} /><rect x={x - w / 2 + 12} y={y - h - 8} width={w - 24} height={7} rx={3.5} fill={shade(W.red, 0.25)} />
    <Txt x={x} y={y - h / 2 + 26} s={66} m c={W.cream}>{n}</Txt>
  </g>
);
/** Facing right, standing with its feet together on (x, y). out: 0..1 how far the front foot is held out. f sways the trunk. */
export const Elephant: React.FC<{x: number; y: number; s?: number; out: number; f: number}> = ({x, y, s = 1, out, f}) => {
  const g0 = '#8f97a8', g1 = '#6f778a', g2 = '#525a6c', sw = Math.sin(f / 16) * 5;
  const leg = (hx: number, fx: number, fy: number, c: string, k: number) => <g key={k}><path d={`M${hx},-120 Q${(hx + fx) / 2 + (fy < -4 ? 26 : 0)},${-70 + fy * 0.6} ${fx},${fy - 22}`} fill="none" stroke={c} strokeWidth={56} strokeLinecap="round" /><path d={`M${fx - 31},${fy - 16} Q${fx},${fy - 30} ${fx + 31},${fy - 16} L${fx + 33},${fy} L${fx - 33},${fy} Z`} fill={c} />{[-18, 0, 18].map(d => <ellipse key={d} cx={fx + d} cy={fy - 4} rx={7} ry={5} fill="#d9d3c6" />)}</g>;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d={`M-138,-214 C-176,-190 -178,-140 ${-168 + sw},-104`} fill="none" stroke={g2} strokeWidth={9} strokeLinecap="round" /><circle cx={-168 + sw} cy={-100} r={9} fill="#3a3f4c" />
      {leg(-62, -56, 0, g2, 0)}{leg(54, 46, 0, g2, 1)}
      <path d="M-146,-190 C-150,-276 -70,-300 10,-294 C90,-290 130,-240 122,-170 C114,-110 60,-92 -20,-92 C-100,-92 -142,-120 -146,-190 Z" fill={g0} /><path d="M-144,-164 C-136,-112 -96,-92 -20,-92 C60,-92 114,-110 122,-170 C90,-128 40,-126 -24,-126 C-80,-126 -124,-134 -144,-164 Z" fill={g2} opacity={0.6} />
      {leg(-92, -96, 0, g1, 2)}{leg(84, lerp(88, 236, out), lerp(0, -74, out), g1, 3)}
      {/* blanket */}
      <path d="M-84,-292 C-40,-302 10,-298 44,-290 L52,-180 Q-14,-162 -86,-180 Z" fill={W.red} stroke={W.gold} strokeWidth={6} /><path d="M-20,-264 l8,17 19,2 -14,13 4,19 -17,-10 -17,10 4,-19 -14,-13 19,-2 Z" fill={W.gold} />
      {/* head */}
      <g transform={`rotate(${-3 + sw * 0.4} 110 -250)`}>
        <path d={`M204,-236 C236,-200 238,-150 ${226 + sw},-112 C${222 + sw},-92 ${236 + sw},-78 ${258 + sw},-86`} fill="none" stroke={g1} strokeWidth={36} strokeLinecap="round" /><path d={`M204,-236 C236,-200 238,-150 ${226 + sw},-112`} fill="none" stroke={g0} strokeWidth={20} strokeLinecap="round" transform="translate(-5,-2)" />
        <path d="M86,-260 C86,-322 140,-346 186,-326 C232,-306 238,-246 216,-212 C190,-180 130,-176 106,-200 C92,-214 86,-236 86,-260 Z" fill={g0} /><path d="M190,-204 C226,-196 250,-206 262,-226 C250,-188 214,-176 182,-190 Z" fill="#f3ecd9" />
        <path d="M70,-266 C30,-300 20,-236 34,-190 C48,-158 92,-162 112,-196 C130,-232 120,-282 70,-266 Z" fill={g1} /><path d="M70,-250 C46,-268 40,-228 50,-200 C60,-182 86,-186 98,-206 C108,-230 102,-262 70,-250 Z" fill="#b98f93" opacity={0.75} />
        <circle cx={182} cy={-264} r={8} fill="#1a1c22" /><circle cx={185} cy={-267} r={2.6} fill="#fff" /><path d="M170,-280 Q184,-288 196,-278" stroke={g2} strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d="M120,-326 C140,-346 190,-346 206,-316 L196,-300 C176,-318 146,-322 126,-308 Z" fill={W.gold} /><path d="M160,-340 C150,-372 160,-392 168,-398 C180,-380 178,-356 172,-340 Z" fill={W.red} /><circle cx={166} cy={-332} r={8} fill={W.red} />
      </g>
    </g>
  );
};

// ---------------------------------------------------------------- S5-3 the circus cannon
/** (x, y): the ground under its wheel; fires to the right. boom: 0..1 since the shot (0 = not fired). */
export const Cannon: React.FC<{x: number; y: number; s?: number; t?: string; boom: number; kick?: number; puff?: boolean; barrel?: React.ReactNode}> = ({x, y, s = 1, t = 'build', boom, kick = 0, puff = true, barrel}) => {
  const A = -34, mx = 172;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={-8} cy={4} rx={150} ry={12} fill="#000" opacity={0.35} />
      <path d="M-20,-66 L-146,-10 L-128,0 L24,-44 Z" fill="url(#gWood)" />
      <g transform={`translate(${-kick * 16},${-88 + kick * 5}) rotate(${A})`}>
        {barrel ? <g transform={`translate(${mx},0)`}>{barrel}</g> : null}
        <path d={`M-74,-46 Q-104,0 -74,46 L${mx - 18},38 L${mx - 18},-38 Z`} fill="url(#gRed)" /><path d={`M-74,14 Q-92,10 -94,0 Q-100,22 -74,46 L${mx - 18},38 L${mx - 18},10 Z`} fill="#000" opacity={0.28} /><path d={`M-70,-34 L${mx - 20},-28`} stroke="#fff" strokeOpacity={0.4} strokeWidth={7} strokeLinecap="round" />
        <rect x={mx - 28} y={-46} width={28} height={92} rx={8} fill="url(#gGold)" transform={`rotate(0)`} /><rect x={-50} y={-47} width={14} height={94} rx={5} fill={W.gold} /><circle cx={-92} cy={0} r={14} fill={W.gold} />
        <Txt x={94} y={11} s={30} m c={W.cream}>{t}</Txt>
      </g>
      <Wheel x={-4} y={-46} r={48} a={-kick * 0.5} c={W.gold} />
      {puff && boom > 0 && boom < 1 ? (() => { const px = 4 + Math.cos(A * DEG) * 190, py = -88 + Math.sin(A * DEG) * 190; return <g opacity={Math.min(1, 1.8 * (1 - boom))}>{[0, 1, 2, 3, 4, 5].map(i => { const a = (A + (i - 2.5) * 24) * DEG, r = 20 + boom * (70 + i * 9); return <circle key={i} cx={px + Math.cos(a) * r} cy={py + Math.sin(a) * r} r={22 + boom * 26} fill={i % 2 ? '#e4e0d6' : '#fbf8f0'} />; })}</g>; })() : null}
    </g>
  );
};
/** The muzzle of a Cannon in frame coordinates. */
export const muzzle = (x: number, y: number, s = 1): P2 => [x + Math.cos(-34 * DEG) * 172 * s, y + (-88 + Math.sin(-34 * DEG) * 172) * s];

// ---------------------------------------------------------------- S6-2 the trampoline and the Box
/** dip: how far the bed is pushed down at its middle (px). */
export const Trampoline: React.FC<{x: number; y: number; w?: number; h?: number; dip: number}> = ({x, y, w = 980, h = 104, dip}) => {
  const t = y - h, x0 = x - w / 2, x1 = x + w / 2;
  return <g>
    <ellipse cx={x} cy={y + 4} rx={w * 0.5} ry={12} fill="#000" opacity={0.3} />
    {[x0 + 40, x0 + w * 0.34, x1 - w * 0.34, x1 - 40].map((lx, i) => <path key={i} d={`M${lx - 16},${y} L${lx - 12},${t + 12} M${lx + 16},${y} L${lx + 12},${t + 12} M${lx - 20},${y} L${lx + 20},${y}`} stroke="#6f7a8c" strokeWidth={8} strokeLinecap="round" />)}
    <path d={`M${x0 + 34},${t + 8} Q${x},${t + 8 + dip * 2} ${x1 - 34},${t + 8} Q${x},${t + 34 + dip * 1.6} ${x0 + 34},${t + 8} Z`} fill="#20242d" /><path d={`M${x0 + 34},${t + 8} Q${x},${t + 8 + dip * 2} ${x1 - 34},${t + 8}`} fill="none" stroke={W.teal} strokeWidth={9} strokeLinecap="round" />
    {[0, 1, 2, 3, 4].map(i => [0, 1].map(q => <line key={`${i}${q}`} x1={q ? x1 - 4 - i * 8 : x0 + 4 + i * 8} y1={t + 4} x2={q ? x1 - 4 - (i + 1) * 8 : x0 + 4 + (i + 1) * 8} y2={t + (i % 2 ? 2 : 14)} stroke="#d5dbe4" strokeWidth={3} />))}
    {[x0, x1].map(q => <rect key={q} x={q - 12} y={t - 6} width={24} height={26} rx={9} fill={W.red} />)}
  </g>;
};
/** An open crate; draw what drops in between CrateBack and Crate. */
export const CrateBack: React.FC<{x: number; y: number; w: number; h: number}> = ({x, y, w, h}) => <path d={`M${x - w / 2},${y - h} L${x - w / 2 + 30},${y - h - 34} L${x + w / 2 - 30},${y - h - 34} L${x + w / 2},${y - h} Z`} fill="#3b2612" />;
export const Crate: React.FC<{x: number; y: number; w: number; h: number; t: string}> = ({x, y, w, h, t}) => <g>
  <ellipse cx={x} cy={y + 3} rx={w * 0.52} ry={11} fill="#000" opacity={0.35} /><rect x={x - w / 2} y={y - h} width={w} height={h} fill="url(#gWood)" />
  {[1, 2].map(i => <rect key={i} x={x - w / 2} y={y - h + (h * i) / 3 - 2} width={w} height={4} fill={W.woodD} />)}<rect x={x - w / 2} y={y - h} width={22} height={h} fill={W.woodD} opacity={0.55} /><rect x={x + w / 2 - 22} y={y - h} width={22} height={h} fill={W.woodD} opacity={0.7} /><rect x={x - w / 2 - 6} y={y - h - 6} width={w + 12} height={16} rx={4} fill="#bb874f" />
  <Board x={x} y={y - h / 2 + 4} w={t.length * 22 + 60} h={62} t={t} s={38} bg="#20242d" fg={C.teal} rim={C.teal} /></g>;

// ---------------------------------------------------------------- S6-4 the megaphone, S7-2 the drum
/** Mouth towards -x; (x, y) is the mouthpiece. */
export const Megaphone: React.FC<{x: number; y: number; rot?: number; s?: number; loud?: number; f: number}> = ({x, y, rot = 0, s = 1, loud = 0, f}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <path d="M0,-11 L-118,-52 L-118,52 L0,11 Z" fill="url(#gGold)" /><path d="M0,11 L-118,52 L-118,10 L0,2 Z" fill="#000" opacity={0.2} /><ellipse cx={-118} cy={0} rx={15} ry={53} fill={W.goldD} /><ellipse cx={-119} cy={0} rx={10} ry={44} fill="#3a2a12" /><rect x={-6} y={-13} width={18} height={26} rx={5} fill={W.red} /><path d="M-52,20 q4,30 22,30" stroke={W.goldD} strokeWidth={9} fill="none" strokeLinecap="round" />
    {loud > 0 ? [0, 1, 2].map(i => { const k = ((f / 14 + i / 3) % 1); return <path key={i} d={`M${-138 - k * 50},${-34 - k * 22} Q${-158 - k * 56},0 ${-138 - k * 50},${34 + k * 22}`} fill="none" stroke={C.gold} strokeWidth={6} strokeLinecap="round" opacity={loud * (1 - k)} />; }) : null}
  </g>
);
export const Drum: React.FC<{x: number; y: number; s?: number; shake?: number}> = ({x, y, s = 1, shake = 0}) => (
  <g transform={`translate(${x},${y + shake}) scale(${s})`}>
    <path d="M-52,-44 L-30,0 M52,-44 L30,0 M0,-44 L0,0" stroke="#6f7a8c" strokeWidth={8} strokeLinecap="round" />
    <rect x={-88} y={-124} width={176} height={86} fill={W.navy} /><rect x={20} y={-124} width={68} height={86} fill="#000" opacity={0.2} />{Array.from({length: 7}, (_, i) => <path key={i} d={`M${-84 + i * 25},-118 L${-72 + i * 25},-44 L${-59 + i * 25},-118`} stroke={W.cream} strokeWidth={3} fill="none" />)}
    <rect x={-93} y={-134} width={186} height={16} rx={6} fill={W.gold} /><rect x={-93} y={-46} width={186} height={14} rx={6} fill={W.gold} /><ellipse cx={0} cy={-133} rx={90} ry={15} fill="#efe6d2" /><ellipse cx={0} cy={-134} rx={72} ry={10} fill="#fbf5e6" />
  </g>
);
