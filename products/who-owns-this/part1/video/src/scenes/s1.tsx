// Scenes for section 1: Stack and heap
import React from 'react';
import {linearProgressivePixelate} from '@remotion/effects/linear-progressive-pixelate';
import {C, FONT, MONO, H, Svg, Arrow, useS, rgba, interpolate, CL} from '../kit';
import {monoStack} from '../palette';
import {Lab, useFade, Illus, Fx, Rs, Entry, ptrAt} from '../motifs';

// ------------------------------------------------------------------ F03 The stack
const Carton: React.FC<{x: number; y: number; w?: number; h?: number; c?: string; o?: number; rot?: number; bulge?: boolean; children?: React.ReactNode}> = ({x, y, w = 380, h = 110, c = C.gold, o = 1, rot = 0, bulge, children}) => (
  o <= 0 ? null :
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, transform: `rotate(${rot}deg)`, transformOrigin: '50% 100%'}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: bulge ? '38% 42% 30% 36% / 46% 50% 30% 34%' : 8, background: rgba(c, 0.13), border: `3px solid ${rgba(c, 0.85)}`}} />
    <div style={{position: 'absolute', left: '50%', marginLeft: -14, width: 28, top: 0, height: 22, background: rgba(c, 0.3)}} />
    <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: monoStack(MONO), fontSize: 34, color: C.text}}>{children}</div>
  </div>
);
export const F03: React.FC = () => {
  const S = useS();
  const F = useFade();
  const X = 520, W = 380, Hc = 110;
  const ys = [788, 674, 560];
  const clr = S.on('s2') ? 1 - S.lin('s2', 10) : 1;
  const drop = S.sp('8.8s', 0, {damping: 14});
  const lifo = S.on('22.08s') ? 1 - S.lin('22.08s', 10) : 1;
  const lift = Math.sin(Math.PI * S.lin('10.24s', 22)) * 46;
  const topY = S.on('8.8s') ? interpolate(drop, [0, 1], [300, ys[2]]) - lift : -999;
  // the bulging carton
  const wheel = S.ease('22.08s', 40);
  const roll = S.ease('26.08s', 26);
  let bx = interpolate(wheel, [0, 1], [1560, X]), by = interpolate(wheel, [0, 1], [800, ys[2] - 124]), br = interpolate(wheel, [0, 1], [0, 9]);
  if (S.on('26.08s')) { bx = interpolate(roll, [0, 1], [X, 1240]); by = interpolate(roll, [0, 0.4, 1], [ys[2] - 124, ys[2] - 60, 800]); br = interpolate(roll, [0, 1], [9, 32]); }
  // frames
  const fMain = S.sp('27.36s');
  const fAdd = S.sp('30.88s', 0, {damping: 14});
  const away = S.ease('33.84s', 22);
  return (<>
    <H at="5.04s" color={C.gold}>The stack</H>
    {/* hand truck */}
    <Svg>
      <rect x={462} y={400} width={16} height={520} rx={6} fill={rgba(C.slate, 0.35)} stroke={C.slate} strokeWidth={3} />
      <rect x={440} y={384} width={60} height={18} rx={8} fill={C.slate} />
      <rect x={462} y={904} width={470} height={16} rx={4} fill={rgba(C.slate, 0.35)} stroke={C.slate} strokeWidth={3} />
      <circle cx={498} cy={954} r={36} fill={C.bg} stroke={C.slate} strokeWidth={6} />
      <circle cx={498} cy={954} r={10} fill={C.slate} />
    </Svg>
    <Illus x={1560} y={958} />
    <Carton x={X} y={ys[0]} o={F('5.04s') * clr}><Rs t="x: i32 = 5" /></Carton>
    <Carton x={X} y={ys[1]} o={S.lin('5.04s', 12, 6) * clr}><Rs t="y: i32 = 7" /></Carton>
    {S.on('8.8s') ? <Carton x={X} y={topY} o={Math.min(1, drop * 1.5) * clr}><Rs t="ok: bool = true" /></Carton> : null}
    <Lab x={X} y={250} s={40} c={C.text} wt={800} o={F('10.96s') * clr * lifo}>last in, first out</Lab>
    {S.on('14s') ? <Svg>
      <g opacity={F('14s') * clr * lifo}>
        <line x1={640} y1={330} x2={640} y2={510} stroke={C.gold} strokeWidth={6} strokeLinecap="round" />
        <polygon points="640,540 624,506 656,506" fill={C.gold} />
        <text x={620} y={370} textAnchor="end" fill={C.gold} fontFamily={FONT} fontSize={34} fontWeight={800}>push</text>
      </g>
      <g opacity={F('16.16s') * clr * lifo}>
        <line x1={780} y1={540} x2={780} y2={360} stroke={C.dim} strokeWidth={6} strokeLinecap="round" />
        <polygon points="780,330 764,364 796,364" fill={C.dim} />
        <text x={800} y={370} fill={C.dim} fontFamily={FONT} fontSize={34} fontWeight={800}>pop</text>
      </g>
    </Svg> : null}
    {['4 bytes', '4 bytes', '1 byte'].map((t, i) => <Lab key={i} x={X + W + 22} y={ys[i] + 36} s={28} c={C.gold} wt={700} o={S.lin('18.64s', 10, i * 4) * clr}>{t}</Lab>)}
    {S.on('20.96s') ? <div style={{position: 'absolute', left: 1180, top: 300, width: 600, opacity: F('20.96s') * clr, borderRadius: 20, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(C.gold, 0.5)}`, borderTop: `6px solid ${C.gold}`, padding: '24px 34px', boxSizing: 'border-box'}}>
      <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.dim, marginBottom: 12}}>size known when compiling</div>
      {[['i32', '4 bytes'], ['bool', '1 byte'], ['(i32, i32)', '8 bytes']].map(([t, b], i) => (
        <div key={i} style={{display: 'flex', justifyContent: 'space-between', fontSize: 36, lineHeight: 1.6, color: C.text, fontFamily: FONT}}>
          <span style={{fontFamily: monoStack(MONO)}}><Rs t={t} /></span><span style={{color: C.gold, fontWeight: 700}}>{b}</span>
        </div>))}
    </div> : null}
    {S.on('22.08s') ? <Carton x={bx} y={by} h={124} c={C.red} bulge rot={br} o={F('22.08s') * clr}><span style={{color: C.red, fontWeight: 700}}>? bytes</span></Carton> : null}
    <Lab x={1100} y={940} s={34} c={C.red} wt={800} o={F('26.08s', undefined, 16) * clr}>text someone types? not here</Lab>
    {/* call frames */}
    {S.on('27.36s') ? <div style={{position: 'absolute', left: X, top: interpolate(fMain, [0, 1], [500, 752]), width: W, height: 146, opacity: Math.min(1, fMain * 1.5), borderRadius: 12,
      background: rgba(C.gold, 0.12), border: `3px solid ${C.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: monoStack(MONO), fontSize: 36, color: C.gold, fontWeight: 700}}>main: x, y</div> : null}
    {S.on('30.88s') ? <div style={{position: 'absolute', left: X, top: interpolate(fAdd, [0, 1], [300, 600]) - away * 260, width: W, height: 146, opacity: Math.min(1, fAdd * 1.5) * (1 - away), borderRadius: 12,
      background: rgba(C.violet, 0.12), border: `3px solid ${C.violet}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: monoStack(MONO), fontSize: 36, color: C.violet, fontWeight: 700}}>add_one: n, sum</div> : null}
    {S.on('27.36s') ? <Illus x={X + W + 30} y={800} t="for example" at="27.36s" /> : null}
    <Lab x={X + W + 30} y={630} s={40} c={C.violet} wt={800} o={F('30.88s')}>call ⇒ push</Lab>
    <Lab x={X + W + 30} y={690} s={40} c={C.dim} wt={800} o={F('33.84s')}>return ⇒ pop</Lab>
  </>);
};

// ------------------------------------------------------------------ F04 The heap
const GX = 880, GY = 280, CWd = 100, CHt = 96, GGx = 12, GGy = 14;
const cx = (c: number) => GX + c * (CWd + GGx), cy = (r: number) => GY + r * (CHt + GGy);
const OCC = [[0, 3, 4, 7], [1, 2, 5], [1, 4, 6], [5, 7]];
const Padlock: React.FC<{x: number; y: number; c?: string; o?: number; s?: number}> = ({x, y, c = C.slate, o = 1, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M -9 -4 v -8 a 9 9 0 0 1 18 0 v 8" fill="none" stroke={c} strokeWidth={3.5} />
    <rect x={-14} y={-5} width={28} height={22} rx={4} fill={c} />
  </g>
);
export const F04: React.FC = () => {
  const S = useS();
  const F = useFade();
  const gridO = F('3.04s');
  // the cursor steps through every unit up to row 3, column 0
  const steps = 24, c0 = S.at('9.04s');
  const k = S.on('9.04s') ? Math.min(steps, Math.floor((S.f - c0) / 2)) : -1;
  const found = S.on('9.04s', steps * 2 + 4) ? S.ease('9.04s', 10, steps * 2 + 4) : 0;
  const tagP = S.ease('14s', 26);
  const shrink = S.ease('24.8s', 16);
  const tX = interpolate(tagP, [0, 1], [cx(0), 120]), tY = interpolate(tagP, [0, 1], [cy(3), 466]);
  const EX = 120, EY = 576;
  const p = ptrAt(EX, EY);
  const capO = S.on('s2') ? 1 - S.lin('s2', 10) : 1;
  return (<>
    <H at="1.44s" color={C.blue}>The heap</H>
    {/* the depot */}
    {gridO > 0 ? <Svg>
      <g opacity={gridO}>
        {Array.from({length: 32}, (_, i) => {
          const r = Math.floor(i / 8), c = i % 8;
          const occ = OCC[r].includes(c);
          const mine = r === 3 && c < 5;
          const lockP = mine ? S.sp('11.2s', c * 3) : 0;
          return <g key={i}>
            <rect x={cx(c)} y={cy(r)} width={CWd} height={CHt} rx={8} fill={occ ? rgba(C.slate, 0.22) : mine && lockP > 0.1 ? rgba(C.blue, 0.2) : rgba(C.slate, 0.06)} stroke={mine && lockP > 0.1 ? C.blue : rgba(C.slate, occ ? 0.8 : 0.45)} strokeWidth={mine && lockP > 0.1 ? 3.5 : 2.5} />
            {[0.28, 0.46, 0.64].map(t => <line key={t} x1={cx(c) + 10} x2={cx(c) + CWd - 10} y1={cy(r) + CHt * t} y2={cy(r) + CHt * t} stroke={rgba(C.slate, occ ? 0.5 : 0.25)} strokeWidth={2} />)}
            {occ ? <Padlock x={cx(c) + CWd / 2} y={cy(r) + CHt - 22} /> : null}
            {mine && lockP > 0 ? <Padlock x={cx(c) + CWd / 2} y={cy(r) + CHt - 22 - (1 - lockP) * 30} c={C.blue} o={Math.min(1, lockP * 2)} /> : null}
          </g>;
        })}
        {k >= 0 && found < 1 ? <rect x={cx(k % 8) - 5} y={cy(Math.floor(k / 8)) - 5} width={CWd + 10} height={CHt + 10} rx={10} fill="none" stroke={C.blue} strokeWidth={5} opacity={1 - found} /> : null}
        {found > 0 ? <rect x={cx(0) - 7} y={cy(3) - 7} width={(cx(4) + CWd - cx(0)) * (0.2 + 0.8 * found) + 14} height={CHt + 14} rx={12} fill="none" stroke={C.blue} strokeWidth={5} /> : null}
      </g>
    </Svg> : null}
    {gridO > 0 ? <Illus x={GX} y={GY - 52} /> : null}
    {/* request slip */}
    {S.on('5.64s') ? <div style={{position: 'absolute', left: 120, top: 300, width: 520, height: 120, opacity: F('5.64s'), borderRadius: 10, background: rgba(C.text, 0.06), border: `2.5px dashed ${rgba(C.gold, 0.7)}`,
      display: 'flex', alignItems: 'center', paddingLeft: 34, boxSizing: 'border-box', fontFamily: FONT, fontSize: 44, fontWeight: 700, color: C.text}}>5 bytes, please</div> : null}
    {/* key tag */}
    {S.on('14s') && shrink < 1 ? <div style={{position: 'absolute', left: tX, top: tY, opacity: Math.min(1, tagP * 3) * (1 - shrink), transform: `scale(${1 - 0.4 * shrink})`, transformOrigin: 'top left',
      display: 'flex', alignItems: 'center', gap: 14, padding: '14px 26px 14px 18px', borderRadius: '12px 40px 40px 12px', background: C.panel2, border: `3px solid ${C.gold}`, fontFamily: monoStack(MONO), fontSize: 30, color: C.gold, whiteSpace: 'nowrap'}}>
      <div style={{width: 18, height: 18, borderRadius: 9, border: `3px solid ${C.slate}`, background: C.bg}} />address 0x6000…10
    </div> : null}
    {S.on('14s') && shrink < 1 ? <Lab x={560} y={482} s={22} c={C.dim} o={interpolate(tagP, [0.8, 1], [0, 1], CL) * (1 - shrink)} style={{letterSpacing: 2, textTransform: 'uppercase', border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px'}}>for example</Lab> : null}
    <Lab x={120} y={790} s={34} c={C.text} wt={700} o={F('17.52s') * capO}><span style={{color: C.blue}}>allocating:</span> find room, mark it used, hand back its address</Lab>
    <Lab x={120} y={860} s={30} c={C.dim} wt={500} o={0.8 * F('19.68s') * capO} style={{fontStyle: 'italic'}}>like a host finding a table that fits your group</Lab>
    {/* the pointer on the stack */}
    <Entry x={EX} y={EY} name="p" rows={[['ptr', '•']]} o={S.on('24.8s') ? S.ease('24.8s', 14, 6) : 0} />
    <Lab x={120} y={790} s={34} c={C.text} wt={700} o={F('29.12s')}>a pointer has a fixed size, so it can live on the <span style={{color: C.gold}}>stack</span></Lab>
    <Svg><Arrow x1={p.x} y1={p.y} x2={cx(0) - 10} y2={p.y} at="31.56s" color={C.blue} w={5} /></Svg>
  </>);
};

// ------------------------------------------------------------------ F05 Why the difference matters
const SC = 380, SW = 560, HC = 1000, HW = 800, R1 = 210, R2 = 550, RB = 850;
export const F05: React.FC = () => {
  const S = useS();
  const F = useFade();
  const drop = S.sp('2.4s', 0, {damping: 13});
  // hunting cursor over a small grid
  const hunt = [[0, 0], [3, 1], [1, 0], [6, 1], [4, 0], [2, 1]];
  const hk = S.on('6.72s') ? Math.min(hunt.length - 1, Math.floor((S.f - S.at('6.72s')) / 12)) : -1;
  const sgOcc = (c: number, r: number) => (c * 3 + r * 5) % 4 !== 1;
  // corridor
  const N = 8, chipX = HC + 30, chipY = 630, chipS = 84;
  const units: {x: number; w: number; h: number}[] = [];
  let ux = HC + 150;
  for (let i = 0; i < N; i++) { const s = Math.pow(0.84, i); units.push({x: ux, w: 104 * s, h: 136 * s}); ux += 104 * s + 12 * s; }
  const midY = 672;
  const corO = F('16.28s');
  const ptrP = S.ease('16.28s', 30, 6);
  const t0 = S.at('17.96s'), t1 = S.at('22.4s');
  const env = S.f >= t0 && S.f <= t1 ? Math.min(interpolate(S.f, [t0, t0 + 9], [0, 1], CL), interpolate(S.f, [t1 - 9, t1], [1, 0], CL)) : 0;
  const end = Math.max(1, 1 + 33 * env);
  const target = units[6];
  const corridor = (
    <svg width={HW} height={300} viewBox={`${HC} ${R2} ${HW} 300`} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={chipX} y={chipY} width={chipS} height={chipS} rx={10} fill={rgba(C.green, 0.15)} stroke={C.green} strokeWidth={3} />
      {[0, 1, 2, 3].map(i => <g key={i}>
        <line x1={chipX + 16 + i * 17} y1={chipY - 12} x2={chipX + 16 + i * 17} y2={chipY} stroke={C.green} strokeWidth={3} />
        <line x1={chipX + 16 + i * 17} y1={chipY + chipS} x2={chipX + 16 + i * 17} y2={chipY + chipS + 12} stroke={C.green} strokeWidth={3} />
      </g>)}
      <text x={chipX + chipS / 2} y={chipY + chipS / 2 + 10} textAnchor="middle" fill={C.green} fontFamily={FONT} fontWeight={800} fontSize={26}>CPU</text>
      {units.map((u, i) => <g key={i}>
        <rect x={u.x} y={midY - u.h / 2} width={u.w} height={u.h} rx={6} fill={rgba(C.blue, i === 6 && ptrP >= 1 ? 0.35 : 0.12)} stroke={C.blue} strokeWidth={2.5} />
        {[0.3, 0.5, 0.7].map(t => <line key={t} x1={u.x + 6} x2={u.x + u.w - 6} y1={midY - u.h / 2 + u.h * t} y2={midY - u.h / 2 + u.h * t} stroke={rgba(C.blue, 0.4)} strokeWidth={1.5} />)}
      </g>)}
      {ptrP > 0 ? <g>
        <line x1={chipX + chipS} y1={midY + 92} x2={interpolate(ptrP, [0, 1], [chipX + chipS, target.x + target.w / 2])} y2={midY + 92} stroke={C.blue} strokeWidth={5} strokeLinecap="round" />
        {ptrP >= 1 ? <line x1={target.x + target.w / 2} y1={midY + 92} x2={target.x + target.w / 2} y2={midY + target.h / 2 + 8} stroke={C.blue} strokeWidth={5} strokeLinecap="round" /> : null}
        {ptrP >= 1 ? <polygon points={`${target.x + target.w / 2},${midY + target.h / 2 + 2} ${target.x + target.w / 2 - 9},${midY + target.h / 2 + 18} ${target.x + target.w / 2 + 9},${midY + target.h / 2 + 18}`} fill={C.blue} /> : null}
      </g> : null}
    </svg>
  );
  const brO = F('20s');
  const near = units[2];
  const hl = S.on('37.68s') ? S.ease('37.68s', 10) : 0;
  return (<>
    <Lab x={SC} y={128} s={48} c={C.gold} wt={800} o={F('0.16s')}>stack</Lab>
    <Lab x={HC} y={128} s={48} c={C.blue} wt={800} o={F('0.16s')}>heap</Lab>
    {[[SC, SW, C.gold], [HC, HW, C.blue]].map(([x, w, c], i) => <div key={i} style={{position: 'absolute', left: x as number, top: R1 - 6, width: w as number, height: RB - R1 + 6, opacity: F('0.16s'),
      borderRadius: 20, background: rgba(c as string, 0.05), border: `2px solid ${rgba(c as string, 0.35)}`}} />)}
    <Lab x={100} y={R1 + 30} s={36} c={C.text} wt={800} o={F('0.16s')}>storing</Lab>
    <div style={{position: 'absolute', left: 100, top: R2 - 12, width: 1700, height: 2, background: rgba(C.slate, 0.3), opacity: F('s1')}} />
    <Lab x={100} y={R2 + 30} s={36} c={C.text} wt={800} o={F('s1')}>reading</Lab>
    {/* storing: stack */}
    {[0, 1, 2].map(i => <div key={i} style={{position: 'absolute', left: SC + 50, top: 470 - i * 50, width: 220, height: 44, borderRadius: 6, background: rgba(C.gold, 0.15), border: `2.5px solid ${rgba(C.gold, 0.7)}`, opacity: F('0.16s')}} />)}
    {S.on('2.4s') ? <div style={{position: 'absolute', left: SC + 50, top: interpolate(drop, [0, 1], [220, 320]), width: 220, height: 44, borderRadius: 6, background: rgba(C.gold, 0.4), border: `3px solid ${C.gold}`, opacity: Math.min(1, drop * 2)}} /> : null}
    <Lab x={SC + 300} y={330} w={240} s={32} c={C.gold} wt={700} o={F('2.4s', undefined, 16)}>push on top:<br />no search</Lab>
    {/* storing: heap */}
    {S.on('6.72s') ? <Svg>
      <g opacity={F('6.72s')}>
        {Array.from({length: 16}, (_, i) => {
          const c = i % 8, r = Math.floor(i / 8);
          return <rect key={i} x={HC + 40 + c * 70} y={250 + r * 66} width={60} height={56} rx={6} fill={sgOcc(c, r) ? rgba(C.slate, 0.22) : rgba(C.blue, 0.06)} stroke={sgOcc(c, r) ? rgba(C.slate, 0.7) : rgba(C.blue, 0.6)} strokeWidth={2.5} />;
        })}
        {hk >= 0 ? <rect x={HC + 40 + hunt[hk][0] * 70 - 5} y={250 + hunt[hk][1] * 66 - 5} width={70} height={66} rx={8} fill="none" stroke={C.blue} strokeWidth={4.5} /> : null}
      </g>
    </Svg> : null}
    {S.on('11.68s') ? <div style={{position: 'absolute', left: HC + 40, top: 410, opacity: F('11.68s'), display: 'flex', alignItems: 'center', gap: 16}}>
      <div style={{width: 540 * S.ease('11.68s', 18), height: 3, background: C.blue, position: 'absolute', left: 0, top: 52}} />
      <span style={{fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.text}}><span style={{color: C.blue}}>allocate:</span> search + bookkeeping</span>
    </div> : null}
    {/* reading: the corridor */}
    {corO > 0 ? <Fx x={HC} y={R2} w={HW} h={300} style={{opacity: corO}} effects={env > 0 ? [linearProgressivePixelate({start: [0.16, 0.5], end: [1, 0.5], startBlockSize: 1, endBlockSize: end})] : []}>{corridor}</Fx> : null}
    {brO > 0 ? <Svg>
      <g opacity={brO}>
        <path d={`M ${units[0].x} ${midY - 82} v -12 H ${near.x + near.w} v 12`} fill="none" stroke={C.green} strokeWidth={4} />
        <line x1={units[0].x} y1={midY - 94} x2={SC + SW - 20} y2={midY - 94} stroke={rgba(C.green, 0.6)} strokeWidth={2.5} strokeDasharray="6 6" />
      </g>
    </Svg> : null}
    <Lab x={SC + 30} y={R2 + 20} w={SW - 70} s={34} c={C.green} wt={700} o={brO}>processors like data close together</Lab>
    <Lab x={SC + 30} y={R2 + 140} w={SW - 70} s={30} c={C.dim} wt={500} o={0.85 * F('21.64s')} style={{fontStyle: 'italic'}}>every order at one table before the next</Lab>
    {/* the banner */}
    {S.on('s2') ? <div style={{position: 'absolute', left: SC, top: RB + 22 + (1 - S.sp('s2')) * 40, width: HC + HW - SC, height: 128, opacity: F('s2'), borderRadius: 18, background: rgba(C.green, 0.12), border: `2.5px solid ${C.green}`, boxSizing: 'border-box', padding: '14px 30px'}}>
      <div style={{fontFamily: FONT, fontSize: 36, fontWeight: 800, color: C.green}}>ownership's job: managing <span style={{color: hl > 0 ? C.blue : C.green, textShadow: hl > 0 ? `0 0 ${18 * hl}px ${rgba(C.blue, 0.8)}` : undefined}}>heap</span> data</div>
      <div style={{display: 'flex', gap: 60, marginTop: 8, fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.text}}>
        {[['27.6s', 'who is using it'], ['30.08s', 'no needless copies'], ['31.12s', 'freed when no longer needed']].map(([k, t]) => <span key={k} style={{opacity: F(k)}}>· {t}</span>)}
      </div>
    </div> : null}
  </>);
};
