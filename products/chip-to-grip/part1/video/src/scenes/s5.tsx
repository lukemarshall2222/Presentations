// Scenes for section 5: Robots at work (S5-1)
import React from 'react';
import {C, FONT, MONO, rgba, useS, H, Svg} from '../kit';
import {R, lerp, clamp01, mix, Notes, Arm, Rover} from '../motifs';

const TW = 196, TY = 220, TH = 380, X0 = 120, ST = 212;
const tx = (i: number) => X0 + i * ST;
const ON = ['5.12s', '14.56s', '24.72s', '29.04s', '33.20s', '37.44s', '40.32s', '43.84s'];
const NAMES = ['factory', 'warehouse', 'home', 'hospital', 'military', 'play', 'Mars', 'classroom'];

// one small mobile robot carrying a crate (local, centred on 0, wheels at y 0)
const Mover: React.FC<{x: number; y: number; crate?: boolean; o?: number}> = ({x, y, crate = true, o = 1}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    <rect x={-30} y={-22} width={60} height={18} rx={5} fill={rgba(R.act, 0.3)} stroke={R.act} strokeWidth={3} />
    <circle cx={-18} cy={0} r={6} fill={C.bg} stroke={R.act} strokeWidth={3} /><circle cx={18} cy={0} r={6} fill={C.bg} stroke={R.act} strokeWidth={3} />
    {crate ? <rect x={-20} y={-50} width={40} height={28} rx={3} fill={rgba(R.read, 0.25)} stroke={R.read} strokeWidth={3} /> : null}
  </g>
);

export const F22: React.FC = () => {
  const S = useS();
  const show = S.lin('1.12s', 14);
  const lit = ON.map(k => (S.on(k) ? S.lin(k, 10) : 0));
  const all = S.on('48.32s') ? S.lin('48.32s', 12) : 0;
  const since = (k: string) => (S.on(k) ? (S.f - S.at(k)) / 30 : -1);
  const ln = (k: string, d = 12) => (S.on(k) ? S.lin(k, d) : 0);

  // --- factory arm (L1 80, L2 70, base at tile x + 70, floor - 6): weld, paint, assemble, pick and place
  const FL1 = 80, FL2 = 70;
  const ik = (dx: number, dy: number): [number, number] => {
    const d2 = dx * dx + dy * dy, c2 = Math.max(-1, Math.min(1, (d2 - FL1 * FL1 - FL2 * FL2) / (2 * FL1 * FL2)));
    const t2 = -Math.acos(c2);
    const t1 = Math.atan2(dy, dx) - Math.atan2(FL2 * Math.sin(t2), FL1 + FL2 * Math.cos(t2));
    return [t1 * 180 / Math.PI, t2 * 180 / Math.PI];
  };
  const PICKF = 16;
  const poses: [string, number, [number, number]][] = [
    ['7.20s', 0, ik(54, 60)], ['8.00s', 0, ik(76, 112)], ['8.68s', 0, ik(74, 94)], ['9.44s', 0, ik(-31, 96)], ['9.44s', PICKF, ik(74, 116)],
  ];
  let ft: [number, number] = [70, -80];
  for (const [k, d, q] of poses) { if (S.on(k, d)) { const e = S.ease(k, 12, d); ft = [lerp(ft[0], q[0], e), lerp(ft[1], q[1], e)]; } }
  const [ft1, ft2] = ft;
  const pick = S.on('9.44s', PICKF) ? S.ease('9.44s', 12, PICKF) : 0;
  const fence = ln('12.64s', 14);

  const scene = (i: number) => {
    const x = tx(i), L = Math.max(lit[i], all);
    const so = 0.14 + 0.86 * L;
    const fl = TY + TH - 40; // floor y
    let body: React.ReactNode = null;
    if (i === 0) {
      const bx = x + 70, by = fl - 6;
      const tipx = bx + FL1 * Math.cos(ft1 * Math.PI / 180) + FL2 * Math.cos((ft1 + ft2) * Math.PI / 180);
      const tipy = by - FL1 * Math.sin(ft1 * Math.PI / 180) - FL2 * Math.sin((ft1 + ft2) * Math.PI / 180);
      const weld = S.on('7.20s', 8) && !S.on('8.00s') ? (Math.floor(S.f / 3) % 2) : 0;
      const paint = S.on('8.00s', 8) && !S.on('8.68s') ? 1 : 0;
      const asmMoving = S.on('8.00s', 14) && !S.on('8.68s', 12);
      const asmDone = S.on('8.68s', 12);
      const carrying = S.on('9.44s', 10) && pick < 1;
      const placed = pick >= 1;
      return (
        <g opacity={so}>
          {/* bench and part */}
          <rect x={x + 112} y={fl - 52} width={74} height={52} fill={rgba(R.slate, 0.2)} stroke={R.slate} strokeWidth={2.5} />
          <rect x={x + 122} y={fl - 80} width={44} height={28} fill={rgba(R.paper, 0.15)} stroke={R.paper} strokeWidth={2.5} />
          {asmDone ? <rect x={x + 130} y={fl - 100} width={28} height={20} fill={rgba(R.geo, 0.25)} stroke={R.geo} strokeWidth={2.5} /> : null}
          {asmMoving ? <rect x={tipx - 14} y={tipy} width={28} height={20} fill={rgba(R.geo, 0.25)} stroke={R.geo} strokeWidth={2.5} /> : null}
          {/* the shelf with the box to pick */}
          <rect x={x + 10} y={fl - 82} width={60} height={8} fill={rgba(R.slate, 0.5)} />
          <line x1={x + 16} y1={fl - 74} x2={x + 16} y2={fl} stroke={R.slate} strokeWidth={3} />
          {!carrying && !placed ? <rect x={x + 24} y={fl - 104} width={30} height={22} fill={rgba(R.read, 0.25)} stroke={R.read} strokeWidth={2.5} /> : null}
          {placed ? <rect x={x + 129} y={fl - 122} width={30} height={22} fill={rgba(R.read, 0.25)} stroke={R.read} strokeWidth={2.5} /> : null}
          <Arm bx={bx} by={by} L1={FL1} L2={FL2} t1={ft1} t2={ft2} k={0.3} rings={1} />
          {carrying ? <rect x={tipx - 15} y={tipy} width={30} height={22} fill={rgba(R.read, 0.25)} stroke={R.read} strokeWidth={2.5} /> : null}
          {weld ? <g>{[0, 1, 2, 3, 4, 5].map(j => <line key={j} x1={tipx} y1={tipy} x2={tipx + 18 * Math.cos(j)} y2={tipy + 18 * Math.sin(j)} stroke={R.gold} strokeWidth={3} />)}<circle cx={tipx} cy={tipy} r={6} fill="#fff7d6" /></g> : null}
          {paint ? <path d={`M${tipx},${tipy} L${tipx + 26},${tipy + 34} L${tipx - 20},${tipy + 34} Z`} fill={rgba(R.geo, 0.45)} /> : null}
          {fence > 0 ? (
            <g opacity={fence}>
              <rect x={x + 6} y={TY + 40} width={TW - 12} height={TH - 74} fill="none" stroke={rgba('#fff4cf', 0.5)} strokeWidth={4} />
              {Array.from({length: 9}, (_, j) => <line key={j} x1={x + 8 + j * 22.5} y1={fl - 30} x2={x + 8 + j * 22.5} y2={fl} stroke={R.gold} strokeWidth={2.5} opacity={0.8} />)}
              <line x1={x + 6} y1={fl - 26} x2={x + TW - 6} y2={fl - 26} stroke={R.gold} strokeWidth={3} opacity={0.8} />
            </g>
          ) : null}
        </g>
      );
    }
    if (i === 1) {
      const c = S.on('16.56s') ? S.ease('16.56s', 40) : 0;
      const tgt = [[150, 0], [50, 1], [140, 1]];
      body = (
        <g>
          {[0, 1].map(sh => (
            <g key={sh}>
              <rect x={x + 14 + sh * 92} y={TY + 60} width={78} height={150} fill="none" stroke={R.slate} strokeWidth={3} />
              {[0, 1, 2].map(r => <line key={r} x1={x + 14 + sh * 92} y1={TY + 110 + r * 50} x2={x + 92 + sh * 92} y2={TY + 110 + r * 50} stroke={R.slate} strokeWidth={3} />)}
              {[0, 1, 2].map(r => <rect key={'b' + r} x={x + 24 + sh * 92} y={TY + 86 + r * 50} width={24} height={24} fill={rgba(R.read, 0.18)} stroke={rgba(R.read, 0.6)} strokeWidth={2} />)}
            </g>
          ))}
          {lit[1] > 0 ? <Mover x={x + lerp(36, 70, c)} y={fl - 8} /> : null}
          {tgt.map(([tx0, lane], j) => {
            const k = 18.16 + j * 0.6;
            const e = S.on(`${k.toFixed(2)}s`) ? S.ease(`${k.toFixed(2)}s`, 24) : 0;
            return e > 0 ? <Mover key={j} x={x + lerp(TW + 40, tx0, e)} y={fl - 8 - lane * 56} crate={j !== 1} /> : null;
          })}
        </g>
      );
    }
    if (i === 2) {
      const c = since('24.72s');
      const cx = c < 0 ? x + 40 : x + 40 + Math.abs(((c * 40) % 240) - 120);
      const help = ln('26.72s');
      body = (
        <g>
          {/* sofa and lamp */}
          <path d={`M${x + 16},${TY + 200} h110 v60 h-110 Z M${x + 16},${TY + 200} v-30 h110 v30`} fill={rgba(R.paper, 0.1)} stroke={R.paper} strokeWidth={3} />
          <line x1={x + 160} y1={TY + 120} x2={x + 160} y2={TY + 260} stroke={R.paper} strokeWidth={3} />
          <path d={`M${x + 142},${TY + 120} h36 l-8,-26 h-20 Z`} fill={rgba(R.gold, 0.4)} stroke={R.paper} strokeWidth={2.5} />
          {/* floor cleaner */}
          {lit[2] > 0 ? <g><ellipse cx={cx} cy={fl - 8} rx={26} ry={10} fill={rgba(R.act, 0.3)} stroke={R.act} strokeWidth={3} /><circle cx={cx + 10} cy={fl - 10} r={3} fill={R.read} /></g> : null}
          {/* helper robot carrying a tray */}
          {help > 0 ? (
            <g opacity={help} transform={`translate(${x + lerp(200, 150, S.ease('26.72s', 20))},${fl - 90})`}>
              <rect x={-14} y={0} width={28} height={74} rx={6} fill={rgba(R.act, 0.25)} stroke={R.act} strokeWidth={3} />
              <circle cx={0} cy={-14} r={12} fill={C.bg} stroke={R.act} strokeWidth={3} />
              <circle cx={4} cy={-16} r={2.5} fill={R.read} />
              <line x1={-14} y1={24} x2={-40} y2={24} stroke={R.act} strokeWidth={3} />
              <rect x={-60} y={18} width={30} height={5} fill={R.paper} />
              <rect x={-52} y={4} width={12} height={14} fill={rgba(R.paper, 0.3)} stroke={R.paper} strokeWidth={2} />
            </g>
          ) : null}
        </g>
      );
    }
    if (i === 3) {
      const arm = S.on('29.04s') ? 8 * Math.sin(since('29.04s') * 2) : 0;
      const hand = ln('31.20s');
      body = (
        <g>
          {/* table */}
          <rect x={x + 20} y={TY + 160} width={156} height={16} rx={4} fill={rgba(R.paper, 0.15)} stroke={R.paper} strokeWidth={3} />
          <line x1={x + 50} y1={TY + 176} x2={x + 50} y2={TY + 220} stroke={R.paper} strokeWidth={3} /><line x1={x + 146} y1={TY + 176} x2={x + 146} y2={TY + 220} stroke={R.paper} strokeWidth={3} />
          {/* overhead surgical arm */}
          <line x1={x + 20} y1={TY + 50} x2={x + 176} y2={TY + 50} stroke={R.slate} strokeWidth={4} />
          <g transform={`rotate(${arm} ${x + 98} ${TY + 50})`}>
            <line x1={x + 98} y1={TY + 50} x2={x + 98} y2={TY + 110} stroke={R.act} strokeWidth={8} strokeLinecap="round" />
            <line x1={x + 98} y1={TY + 110} x2={x + 118} y2={TY + 146} stroke={R.act} strokeWidth={6} strokeLinecap="round" />
            <circle cx={x + 98} cy={TY + 110} r={6} fill={C.bg} stroke={R.geo} strokeWidth={3} />
          </g>
          {/* prosthetic hand */}
          {hand > 0 ? (
            <g opacity={hand} transform={`translate(${x + 98},${fl - 12})`}>
              <rect x={-12} y={-30} width={24} height={30} rx={4} fill={rgba(R.act, 0.25)} stroke={R.act} strokeWidth={3} />
              <rect x={-22} y={-74} width={44} height={44} rx={8} fill={rgba(R.act, 0.25)} stroke={R.act} strokeWidth={3} />
              {[0, 1, 2, 3].map(j => <rect key={j} x={-20 + j * 11} y={-104 + Math.abs(j - 1.5) * 4} width={8} height={30} rx={4} fill={rgba(R.act, 0.25)} stroke={R.act} strokeWidth={2.5} />)}
              <rect x={22} y={-70} width={8} height={26} rx={4} transform="rotate(-30 22 -70)" fill={rgba(R.act, 0.25)} stroke={R.act} strokeWidth={2.5} />
              <circle cx={0} cy={-52} r={4} fill={R.geo} />
            </g>
          ) : null}
        </g>
      );
    }
    if (i === 4) {
      const reach = S.on('33.20s') ? S.ease('33.20s', 30) : 0;
      const dr = ln('35.84s');
      const dx = S.on('35.84s') ? x + lerp(40, 140, clamp01(since('35.84s') / 1.2)) : x + 40;
      const a1 = lerp(70, 30, reach);
      const p1 = {x: x + 60 + 40 * Math.cos(a1 * Math.PI / 180), y: fl - 34 - 40 * Math.sin(a1 * Math.PI / 180)};
      const p2 = {x: p1.x + 44 * Math.cos(lerp(-20, -50, reach) * Math.PI / 180), y: p1.y - 44 * Math.sin(lerp(-20, -50, reach) * Math.PI / 180)};
      body = (
        <g>
          <rect x={x + 22} y={fl - 34} width={76} height={20} rx={5} fill={rgba(R.act, 0.25)} stroke={R.act} strokeWidth={3} />
          <rect x={x + 14} y={fl - 14} width={92} height={14} rx={7} fill={C.bg} stroke={R.slate} strokeWidth={3} />
          {[0, 1, 2, 3].map(j => <circle key={j} cx={x + 26 + j * 22.5} cy={fl - 7} r={3} fill={R.slate} />)}
          <polyline points={`${x + 60},${fl - 34} ${p1.x},${p1.y} ${p2.x},${p2.y}`} fill="none" stroke={R.act} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
          <rect x={x + 140} y={fl - 30} width={34} height={30} fill={rgba(R.bad, 0.2)} stroke={R.bad} strokeWidth={3} />
          <text x={x + TW / 2} y={TY + 74} textAnchor="middle" fill={C.text} fontFamily={FONT} fontStyle="italic" fontWeight={600} fontSize={24} opacity={ln('33.20s')}>bomb disposal</text>
          {dr > 0 ? (
            <g opacity={dr} transform={`translate(${dx},${TY + 150})`}>
              <rect x={-18} y={-8} width={36} height={16} rx={5} fill={rgba(R.act, 0.3)} stroke={R.act} strokeWidth={3} />
              {[-1, 1].map(s => <g key={s}><line x1={s * 18} y1={0} x2={s * 34} y2={-10} stroke={R.act} strokeWidth={3} /><ellipse cx={s * 34} cy={-14} rx={16} ry={4} fill="none" stroke={R.paper} strokeWidth={2.5} /></g>)}
            </g>
          ) : null}
        </g>
      );
    }
    if (i === 5) {
      const wag = S.on('37.44s') ? 25 * Math.sin(since('37.44s') * 10) : 0;
      const cx0 = x + 90, cy0 = fl - 50;
      body = (
        <g>
          <rect x={cx0 - 40} y={cy0 - 20} width={80} height={36} rx={14} fill={rgba(R.act, 0.25)} stroke={R.act} strokeWidth={3} />
          <rect x={cx0 + 30} y={cy0 - 52} width={44} height={36} rx={10} fill={rgba(R.act, 0.25)} stroke={R.act} strokeWidth={3} />
          <circle cx={cx0 + 60} cy={cy0 - 36} r={4} fill={R.read} />
          <path d={`M${cx0 + 36},${cy0 - 52} l6,-16 l8,14`} fill="none" stroke={R.act} strokeWidth={3} />
          {[-28, -10, 14, 30].map(lx => <line key={lx} x1={cx0 + lx} y1={cy0 + 16} x2={cx0 + lx} y2={cy0 + 42} stroke={R.act} strokeWidth={5} strokeLinecap="round" />)}
          <g transform={`rotate(${wag} ${cx0 - 40} ${cy0 - 10})`}><line x1={cx0 - 40} y1={cy0 - 10} x2={cx0 - 70} y2={cy0 - 38} stroke={R.act} strokeWidth={5} strokeLinecap="round" /></g>
          <circle cx={x + 60} cy={fl - 10} r={9} fill={rgba(R.read, 0.4)} stroke={R.read} strokeWidth={2.5} />
        </g>
      );
    }
    if (i === 6) {
      const c = since('40.32s');
      const rx = c < 0 ? x + 70 : x + 70 + Math.min(60, c * 12);
      body = (
        <g>
          <rect x={x} y={fl - 4} width={TW} height={44} fill={rgba('#c4643c', 0.35)} />
          <path d={`M${x},${fl - 4} q40,-40 80,-10 q50,-50 116,-6`} fill={rgba('#c4643c', 0.2)} stroke="#c4643c" strokeWidth={3} />
          <circle cx={x + 150} cy={TY + 80} r={16} fill={rgba('#e8a17a', 0.5)} />
          <Rover x={rx} y={fl - 28} k={0.32} wheel={c < 0 ? 0 : c * 120} />
        </g>
      );
    }
    if (i === 7) {
      const hl = ln('46.56s', 8);
      const wh = S.on('47.04s') ? since('47.04s') * 360 : 0;
      const kx = x + 98 + (S.on('47.04s') ? Math.min(30, since('47.04s') * 25) : 0);
      const lines = ['forward(10);', 'turn(90);', 'forward(5);'];
      body = (
        <g>
          <rect x={x + 10} y={TY + 60} width={TW - 20} height={130} rx={8} fill="#0b0d10" stroke={R.paper} strokeWidth={2.5} />
          {lines.map((l, j) => (
            <g key={j}>
              {j === 0 && hl > 0 ? <rect x={x + 14} y={TY + 70 + j * 38} width={TW - 28} height={32} rx={4} fill={rgba(R.read, 0.3 * hl)} /> : null}
              <text x={x + 20} y={TY + 94 + j * 38} fill={j === 0 && hl > 0 ? mix(C.text, R.read, hl) : C.text} fontFamily={MONO} fontWeight={600} fontSize={22}>{l}</text>
            </g>
          ))}
          <g transform={`translate(${kx},${fl - 30})`}>
            <rect x={-40} y={-30} width={80} height={30} rx={6} fill={rgba(R.decide, 0.25)} stroke={R.decide} strokeWidth={3} />
            <rect x={-12} y={-22} width={24} height={14} rx={2} fill={R.decide} />
            {[-26, 26].map(wx => (
              <g key={wx} transform={`rotate(${wh} ${wx} 8)`}>
                <circle cx={wx} cy={8} r={14} fill={C.bg} stroke={R.act} strokeWidth={3} />
                <line x1={wx - 10} y1={8} x2={wx + 10} y2={8} stroke={R.act} strokeWidth={3} />
              </g>
            ))}
          </g>
        </g>
      );
    }
    return <g opacity={so}>{body}</g>;
  };

  const sw = (i: number) => {
    const x = tx(i) + TW / 2, L = lit[i];
    return (
      <g key={i}>
        <rect x={x - 38} y={666} width={76} height={116} rx={10} fill="#0e1014" stroke={R.paper} strokeWidth={3} />
        {/* the rocker: lower half pressed when off, upper when on */}
        <rect x={x - 28} y={676} width={56} height={48} rx={6} fill={mix(rgba(R.paper, 0.15), R.ok, L)} />
        <rect x={x - 28} y={726} width={56} height={46} rx={6} fill={mix(rgba(R.paper, 0.45), rgba(R.paper, 0.15), L)} />
        <text x={x} y={826} textAnchor="middle" fill={mix(R.dim, C.text, L)} fontFamily={FONT} fontWeight={700} fontSize={26}>{NAMES[i]}</text>
      </g>
    );
  };

  const bracket = (i0: number, i1: number, k: string, label: string, c: string) => {
    if (!S.on(k)) return null;
    const a = S.lin(k, 12), x0 = tx(i0) + 6, x1 = tx(i1) + TW - 6, y = 868;
    const xm = (x0 + x1) / 2, half = ((x1 - x0) / 2) * S.ease(k, 14);
    return (
      <g opacity={a}>
        <line x1={xm - half} y1={y} x2={xm + half} y2={y} stroke={c} strokeWidth={4} />
        <line x1={x0} y1={y} x2={x0} y2={y - 16} stroke={c} strokeWidth={4} opacity={half > (x1 - x0) / 2 - 2 ? 1 : 0} />
        <line x1={x1} y1={y} x2={x1} y2={y - 16} stroke={c} strokeWidth={4} opacity={half > (x1 - x0) / 2 - 2 ? 1 : 0} />
        <text x={xm} y={y + 44} textAnchor="middle" fill={c} fontFamily={FONT} fontWeight={800} fontSize={32}>{label}</text>
      </g>
    );
  };

  return (
    <>
      <H color={C.violet} at="0.10s">Where robots work</H>
      <Notes items={[{t: 'illustration', at: '1.12s'}]} />
      <Svg>
        <g opacity={show}>
          {/* the strip of scenes */}
          {Array.from({length: 8}, (_, i) => {
            const L = Math.max(lit[i], all);
            return (
              <g key={i}>
                <rect x={tx(i)} y={TY} width={TW} height={TH} rx={12} fill={mix('#0b0c10', '#1f232c', L)} stroke={mix(R.hair, rgba(R.gold, 0.7), all)} strokeWidth={2 + 2 * all} />
                <line x1={tx(i) + 8} y1={TY + TH - 40} x2={tx(i) + TW - 8} y2={TY + TH - 40} stroke={rgba(R.paper, 0.15 + 0.35 * L)} strokeWidth={2} />
                <clipPath id={`tile${i}`}><rect x={tx(i)} y={TY} width={TW} height={TH} rx={12} /></clipPath>
                <g clipPath={`url(#tile${i})`}>{scene(i)}</g>
              </g>
            );
          })}
          {/* the wall plate */}
          <rect x={100} y={646} width={1720} height={198} rx={22} fill="#262a33" stroke={R.paper} strokeWidth={3} />
          {[130, 1790].map(sx => <g key={sx}><circle cx={sx} cy={745} r={8} fill="none" stroke={R.dim} strokeWidth={2.5} /><line x1={sx - 5} y1={745} x2={sx + 5} y2={745} stroke={R.dim} strokeWidth={2.5} /></g>)}
          {Array.from({length: 8}, (_, i) => sw(i))}
          {bracket(0, 1, '2.56s', 'industrial', R.read)}
          {bracket(2, 7, '21.68s', 'service', R.geo)}
        </g>
      </Svg>
    </>
  );
};

