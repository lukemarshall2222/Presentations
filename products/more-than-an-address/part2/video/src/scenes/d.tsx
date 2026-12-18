// "More than one owner".
import React from 'react';
import {contourLines} from '@remotion/effects/contour-lines';
import {C, H, Svg, useS, rgba} from '../kit';
import {Fx, Illus, Lab} from '../motifs';
import {Slot, Block, Line, Plate, slotDot, port, OWN} from '../memory';
import {HutShell, Door, Window, Lamp, Stove, Register, Table, Walker, HutOutside, STOVE, STOVE_PLATE, LAMPS, FLOOR, REG, Tx, lerp, smooth, cl, keys, mix, PAPER, INK, PARKA} from '../world';

// ------------------------------------------------------------------ S0401 Who owns the meeting point?
const MW = 1500, MH = 740, MX = 210, MY = 240;
const HUT: [number, number] = [780, 400];
const PATHS = [
  `M0,560 C220,600 360,420 560,470 S700,420 ${HUT[0] - 40},${HUT[1] + 20}`,
  `M1500,90 C1320,170 1240,120 1100,240 S900,330 ${HUT[0] + 40},${HUT[1] - 10}`,
  `M1260,740 C1180,620 1080,640 980,560 S860,470 ${HUT[0] + 20},${HUT[1] + 40}`,
];
export const S0401: React.FC = () => {
  const S = useS();
  const f = S.f;
  // the recap: one owner, one value
  const recap = 1 - S.lin('map', 16);
  const own = {x: 520, y: 520, w: 150, h: 96}, val = {x: 1060, y: 500, w: 300, h: 130, cells: [{t: 'value'}]};
  const away = S.ease('away', 24, 10);
  const back = S.ease('usually', 20);
  const goneO = away * (1 - back);
  // the map
  const mp = S.ease('map', 24);
  const draw = PATHS.map((_, i) => S.ease('several', 26, i * 14));
  const w = S.at('which'), al = S.at('all');
  const tryIdx = f < w ? -1 : f < w + 18 ? 0 : f < w + 36 ? 1 : f < al ? 2 : 3;
  const thick = (i: number) => tryIdx === 3 ? S.ease('all', 12) : tryIdx === i ? 1 : 0;
  const grey = (i: number) => tryIdx >= 0 && tryIdx < 3 && tryIdx !== i ? 1 : 0;
  // rubbed out one at a time: two while the narration says "as long as any", the third on "none"; then drawn back
  const lg = S.at('long'), nn = S.at('none');
  const rub = [keys(f, [[lg + 6, 0], [lg + 26, 1]]), keys(f, [[lg + 40, 0], [lg + 60, 1]]), keys(f, [[nn, 0], [nn + 16, 1]])];
  const redraw = S.ease('none', 18, 30);
  const hutGone = S.ease('none', 12, 12) * (1 - redraw);
  return (<>
    <H at="sofar">More than one owner</H>
    {recap > 0 ? <Svg>
      <g opacity={recap}>
        <Slot {...own} name="owner" s={34} ptr ghost={goneO} lit={S.ease('usually', 10, 10)} />
        <Block {...val} s={40} ghost={goneO} />
        <Line from={slotDot(own)} to={port(val, 'l')} b={S.ease('sofar', 22, 10)} a={away * (1 - back)} />
        {back > 0 ? <Line from={slotDot(own)} to={port(val, 'l')} b={back} /> : null}
        <Tx x={own.x + own.w / 2} y={own.y + own.h + 60} s={28} c={C.gold} o={S.ease('usually', 12, 10)}>one owner, and you know who</Tx>
      </g>
    </Svg> : null}
    {mp > 0 ? <div style={{position: 'absolute', left: MX, top: MY, width: MW, height: MH, opacity: mp, transform: `scale(${0.96 + 0.04 * mp})`}}>
      <Fx w={MW} h={MH} effects={[contourLines({lineColor: rgba('#8a6a3a', 0.7), lineWidth: 1.8, spacing: 30, scale: 300, complexity: 0.55, smoothness: 0.6, seed: 23, opacity: 0.6})]}>
        <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 45%, ${PAPER}, #d9ccaa)`, borderRadius: 12}} />
      </Fx>
      <svg width={MW} height={MH} viewBox={`0 0 ${MW} ${MH}`} style={{position: 'absolute', left: 0, top: 0}}>
        <rect x={3} y={3} width={MW - 6} height={MH - 6} rx={12} fill="none" stroke="#8a7650" strokeWidth={6} />
        {PATHS.map((d, i) => {
          const p = draw[i] * (S.on('none', 30) ? redraw : 1 - rub[i]);
          if (p <= 0) return null;
          const t = thick(i), gr = grey(i);
          return <g key={i}>
            <path d={d} pathLength={1000} fill="none" stroke={mix('#6b3f1f', '#b3a78e', gr)} strokeWidth={8} strokeLinecap="round" strokeDasharray={`${1000 * p} 1000`} />
            <path d={d} pathLength={1000} fill="none" stroke={PAPER} strokeWidth={2.5} strokeDasharray={`6 10`} opacity={p > 0.99 ? 0.8 : 0} />
            {t > 0 ? <path d={d} pathLength={1000} fill="none" stroke={OWN} strokeWidth={16} strokeLinecap="round" strokeDasharray={`${300 * t} 2000`} strokeDashoffset={-700} opacity={0.95} /> : null}
          </g>;
        })}
        {/* the hut, as a map symbol */}
        <g opacity={1 - hutGone}><HutOutside x={HUT[0]} y={HUT[1] + 40} s={0.22} light={0.8} smoke={0} /></g>
        <g opacity={S.ease('which', 12) * (S.on('all', 14) ? 0 : 1)}><Tx x={HUT[0]} y={HUT[1] + 110} s={30} c={INK}>who owns it?</Tx></g>
        <g opacity={S.ease('all', 12, 14) * (1 - S.lin('long', 10))}><Tx x={HUT[0]} y={HUT[1] + 110} s={30} c="#1f6e63">all three</Tx></g>
      </svg>
    </div> : null}
    <Lab x={MX} y={MY + MH + 14} s={24} c={C.dim} o={S.ease('long', 12) * (1 - S.lin('none', 10, 30))}>the hut stays while any path leads to it</Lab>
  </>);
};

// ------------------------------------------------------------------ S0402 Rc, and the fire
const NAMES = ['Ana', 'Ben', 'Kit'];
type Wk = {x: number; o: number; walk: boolean; hand?: [number, number]};
export const S0402: React.FC = () => {
  const S = useS();
  const f = S.f;
  const K = 0.72, OX = 60, OY = 214;
  const fi = S.at('fire'), fs = S.at('first'), ot = S.at('others'), nb = S.at('nobody'), ls = S.at('last');
  const DOORX = 220, REGX = 590, STOVEX = 1150;
  // each walker: x keyframes, when they're in the room, when they sign and cross out
  const plan = [
    {c: PARKA[0], X: [[fi, DOORX], [fi + 34, REGX], [fs - 6, REGX], [fs + 26, STOVEX], [ls + 4, STOVEX], [ls + 30, REGX], [ls + 46, REGX], [ls + 72, DOORX]] as [number, number][],
      inn: [fi, ls + 76], sign: fs - 18, cross: ls + 34, light: fs + 30, bank: ls},
    {c: PARKA[1], X: [[ot, DOORX], [ot + 26, REGX], [ot + 40, REGX], [ot + 62, 760], [nb, 760], [nb + 20, REGX], [nb + 34, REGX], [nb + 54, DOORX]] as [number, number][],
      inn: [ot, nb + 58], sign: ot + 28, cross: nb + 24},
    {c: PARKA[3], X: [[ot + 22, DOORX], [ot + 48, REGX], [ot + 60, REGX], [ot + 84, 940], [nb + 50, 940], [nb + 74, REGX], [nb + 88, REGX], [nb + 108, DOORX]] as [number, number][],
      inn: [ot + 22, nb + 112], sign: ot + 50, cross: nb + 78},
  ];
  const LIGHT = fs + 30;
  const count = [{n: 1, at: LIGHT + 4}, {n: 2, at: plan[1].sign + 8}, {n: 3, at: plan[2].sign + 8}, {n: 2, at: plan[1].cross + 4}, {n: 1, at: plan[2].cross + 4}, {n: 0, at: plan[0].cross + 4}];
  const fire = keys(f, [[LIGHT, 0], [LIGHT + 16, 1], [ls, 1], [ls + 18, 0.12]]);
  const doorOpen = Math.max(...plan.map(p => Math.max(keys(f, [[p.inn[0] - 10, 0], [p.inn[0], 0.6], [p.inn[0] + 16, 0]]), keys(f, [[p.inn[1] - 14, 0], [p.inn[1] - 4, 0.6], [p.inn[1] + 10, 0]]))));
  const room = S.ease('rc', 20);
  return (<>
    <H at="rc">Rc: reference counting</H>
    <Svg>
      <clipPath id="s0402"><rect x={0} y={0} width={1920} height={1080} rx={40} /></clipPath>
      <g transform={`translate(${OX},${OY}) scale(${K})`} opacity={room}>
        <g clipPath="url(#s0402)">
          <HutShell warm={0.2 + 0.6 * fire} />
          <Window light={0.6} />
          {LAMPS.slice(0, 2).map(([x, y], i) => <Lamp key={i} x={x} y={y} on={0} />)}
          <Table />
          <Stove fire={fire} f={f} banked={S.ease(ls, 16)} plate={<Plate x={STOVE_PLATE[0]} y={STOVE_PLATE[1] + 4} s={1.5} p={S.ease('count', 16)} strong={count} />} />
          <Register names={NAMES.map((t, i) => ({t, p: S.lin(plan[i].sign, 14), x: S.lin(plan[i].cross, 10)}))} />
          <Door open={doorOpen} />
          {plan.map((p, i) => {
            if (f < p.inn[0] || f > p.inn[1]) return null;
            const x = keys(f, p.X, false);
            const nx = keys(f + 1, p.X, false);
            const atReg = Math.abs(f - p.sign) < 16 || Math.abs(f - p.cross) < 14;
            const atStove = (p.light !== undefined && Math.abs(f - p.light) < 14) || (p.bank !== undefined && Math.abs(f - p.bank - 6) < 12);
            const fade = Math.min(cl((f - p.inn[0]) / 10), cl((p.inn[1] - f) / 10));
            return <Walker key={i} x={x} y={FLOOR + 6} s={0.92} color={p.c} hat={i === 1 ? 'hood' : 'beanie'} o={fade} walk={Math.abs(nx - x) > 0.2 ? f / 4 : undefined}
              hr={atStove ? [150, -170] : undefined} hl={atReg ? [-110, -190] : undefined} />;
          })}
        </g>
        <rect x={0} y={0} width={1920} height={1080} rx={40} fill="none" stroke={C.line} strokeWidth={6} />
      </g>
    </Svg>
    {/* the register, close up */}
    <div style={{position: 'absolute', left: 1500, top: 250, width: 340, padding: '18px 26px 22px', background: PAPER, borderRadius: 6, boxShadow: '0 14px 30px rgba(0,0,0,.5)', opacity: S.ease('first', 14, -20), color: INK}}>
      <div style={{fontFamily: 'Figtree', fontWeight: 800, fontSize: 22, letterSpacing: 3, color: '#7d6a48'}}>REGISTER</div>
      {NAMES.map((n, i) => {
        const p = S.lin(plan[i].sign, 14), x = S.lin(plan[i].cross, 10);
        return <div key={n} style={{position: 'relative', height: 52, borderBottom: '2px solid #c9bb96', fontFamily: "'Snell Roundhand', 'Brush Script MT', cursive", fontSize: 40, lineHeight: '52px', clipPath: `inset(0 ${100 - 100 * p}% 0 0)`}}>
          {n}{x > 0 ? <div style={{position: 'absolute', left: -4, top: 26, width: `${80 * x}%`, height: 4, background: '#8b2a22'}} /> : null}
        </div>;
      })}
    </div>
    <Lab x={1500} y={560} w={360} s={28} c={C.gold} o={S.ease('count', 14)}>count: how many owners</Lab>
    <Lab x={1500} y={610} w={360} s={28} c={C.text} wt={600} o={S.ease('none', 14)}>none left: cleaned up</Lab>
    <Lab x={1500} y={700} w={360} s={28} c={C.text} wt={600} o={S.ease('knew', 14)}>know who leaves last? make them the owner</Lab>
    <Lab x={1500} y={800} w={360} s={28} c={C.gold} o={S.ease('cant', 14)}>can't know? use Rc</Lab>
    <Illus x={OX} y={OY + 1080 * K + 12} o={S.ease('fire', 12)} />
  </>);
};
