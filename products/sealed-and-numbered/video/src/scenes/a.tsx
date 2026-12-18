// Cold open and "just another thing to talk to" (S0001 to S0102).
import React, {useMemo} from 'react';
import * as d3 from 'd3';
import {C, FONT, MONO, H, Svg, rgba, rnd, useS, In, T} from '../kit';
import {Illus} from '../fx';
import {V} from '../values';
import {Defs, Sky, Water, Harbour, Ship, ShipTop, Lamp, Reflection, Blocks, Bollard, PaperLabel, worldT, lerp, clamp01, smooth, since} from '../world';
import {Paper, Pane, HarbourChart} from '../motifs';

/** Flashes of lamp light travelling from (x1, y1) to (x2, y2): one dash per 1 in the pattern, starting at frame f0. */
export const Pulses: React.FC<{x1: number; y1: number; x2: number; y2: number; f0: number; f: number; pattern?: number[]; step?: number; speed?: number; color?: string; w?: number}> = ({x1, y1, x2, y2, f0, f, pattern = [1, 0, 1, 1, 0, 1], step = 7, speed = 26, color = C.lamp, w = 6}) => {
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
  return <g>
    {pattern.map((on, k) => {
      if (!on) return null;
      const t = f - (f0 + k * step);
      if (t < 0) return null;
      const head = t * speed, tail = Math.max(0, head - step * speed * 0.55);
      if (tail >= L) return null;
      const a = Math.min(head, L), b = tail;
      return <g key={k}>
        <line x1={x1 + ux * b} y1={y1 + uy * b} x2={x1 + ux * a} y2={y1 + uy * a} stroke={color} strokeWidth={w * 3} strokeLinecap="round" opacity={0.18} />
        <line x1={x1 + ux * b} y1={y1 + uy * b} x2={x1 + ux * a} y2={y1 + uy * a} stroke={color} strokeWidth={w} strokeLinecap="round" />
      </g>;
    })}
  </g>;
};
/** Whether a lamp sending `pattern` from f0 is lit at frame f (so the lamp blinks with the dashes it sends). */
export const blink = (f: number, f0: number, pattern = [1, 0, 1, 1, 0, 1], step = 7) => {
  const k = Math.floor((f - f0) / step);
  return k >= 0 && k < pattern.length && pattern[k] === 1 && (f - f0) % step < step * 0.6;
};

// ================================================================ S0001 Out of reach
const HOR = 540, FX = 1500;
// the fleet's lamps, around the point where the ship meets the horizon, never over the harbour
const FLEET0 = (() => {
  const out: {x: number; y: number; r: number; k: number}[] = [];
  for (let i = 0; out.length < 48 && i < 2000; i++) {
    const y = HOR + 8 + Math.pow(rnd('fy' + i), 1.5) * 370, x = 980 + rnd('fx' + i) * 920;
    if (x < 1400 && y < 790) continue;
    if (Math.abs(x - FX) < 30 && y < HOR + 30) continue;
    out.push({x, y, r: 1.6 + (y - HOR) / 370 * 5.5, k: rnd('fk' + i)});
  }
  return out.sort((a, b) => a.k - b.k);
})();
const WORDS = ['connect', 'check', 'seal', 'update', 'watch', 'build'];
export const S0001: React.FC = () => {
  const S = useS();
  const t = worldT(S);
  const sail = smooth(clamp01(since(S, 'going', 16) / (S.at('crosses') - S.at('going') - 6)));
  const zoom = lerp(1, 0.55, smooth(clamp01(since(S, 'going', 6) / (S.at('crosses') - S.at('going')))));
  // the ship's path in the zoom group: off the quay to open water on the right, then out to the horizon point (FX, HOR)
  const u = sail;
  const sx = lerp(lerp(640, 1560, smooth(clamp01(u * 2))), FX, smooth(clamp01((u - 0.4) / 0.6)));
  const sy = HOR + 3 + (950 - HOR - 3) * Math.pow(1 - u, 1.4);
  const ss = 1.25 * Math.max(0.02, (sy - HOR) / (950 - HOR));
  const point = clamp01((u - 0.92) / 0.08);
  const cast = clamp01(since(S, 'going') / 14);
  const nOn = clamp01(since(S, 'crosses', 12) / (S.at('q4', 30) - S.at('crosses', 12))) * FLEET0.length;
  const wordAt: [string, number][] = [['q1', 0], ['whole', 0], ['came', 0], ['q3', 0], ['q4', 0], ['q4', 26]];
  const scr = (x: number, y: number): [number, number] => [FX + (x - FX) * zoom, HOR + (y - HOR) * zoom];
  const [bx, by] = scr(880, 816), [px, py] = scr(640 + 150 * 1.25, 950 - 40 * 1.25);
  return <>
    <Svg>
      <Defs />
      <Sky h={HOR} />
      <Water h={HOR} t={t} />
      <g transform={`translate(${FX},${HOR}) scale(${zoom}) translate(${-FX},${-HOR})`}>
        <Harbour x={1000} y={905} s={1.35} lit={1} />
        <Bollard x={880} y={876} s={1.25} label="bench" />
        {u < 1 ? <Ship x={sx} y={sy} s={ss} t={t} o={1 - point} /> : null}
      </g>
      {/* the mooring line: taut, then cast off and falling slack */}
      {cast < 1 ? <path d={`M ${px} ${py} Q ${(px + bx) / 2} ${(py + by) / 2 + 20 + cast * 140} ${bx} ${by}`} fill="none" stroke="#c9b48a" strokeWidth={5} opacity={1 - cast} /> : null}
      {/* the ship becomes one point of light on the horizon, and the fleet comes on around it */}
      {point > 0 ? <g><Lamp x={FX} y={HOR + 3} r={4} kind="lamp" o={point} glow={1.8} /><Reflection x={FX} y={HOR + 8} len={40} w={4} o={0.5 * point} t={t} /></g> : null}
      {FLEET0.map((p, i) => i < nOn ? <g key={i}><Lamp x={p.x} y={p.y} r={p.r} kind="lamp" o={clamp01(nOn - i)} glow={1.2} /><Reflection x={p.x} y={p.y + p.r + 2} len={p.r * 9} w={p.r} o={0.4 * clamp01(nOn - i)} t={t + i * 7} /></g> : null)}
      {/* the harbour wall in the foreground, with the six words on brass plaques */}
      <rect x={0} y={956} width={1920} height={12} fill="#6b7886" />
      <Blocks x={0} y={968} w={1920} h={62} bw={96} bh={31} seed="par" />
      {WORDS.map((w, i) => {
        const on = S.on(wordAt[i][0], wordAt[i][1]), p = S.lin(wordAt[i][0], 12, wordAt[i][1]);
        const cx = 210 + i * 300;
        return <g key={w}>
          {on ? <circle cx={cx} cy={990} r={90} fill="url(#wLamp)" opacity={0.45 * p} /> : null}
          <rect x={cx - 112} y={972} width={224} height={50} rx={8} fill={on ? 'url(#wBrass)' : '#3b4652'} stroke="#0b1118" strokeWidth={2.5} />
          <text x={cx} y={1007} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={on ? '#2a1d08' : '#8794a1'}>{w}</text>
        </g>;
      })}
    </Svg>
    <In at="t0" x={0} y={118} w={1920} from="fade">
      <div style={{textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 108, color: C.text, letterSpacing: -2, textShadow: '0 8px 30px rgba(0,0,0,0.6)'}}>Sealed and Numbered</div>
      <div style={{margin: '10px auto 0', width: 420 * S.ease('t0', 30, 6), height: 7, borderRadius: 4, background: C.brass}} />
    </In>
    <Illus x={1600} y={40} at="t0" />
  </>;
};

// ================================================================ S0101 The server is a peripheral too
const PAT = [1, 0, 1, 1, 0, 1];
const CODES: [string, string][] = [['▬ ▪ ▪', 'report'], ['▪ ▬', 'new order'], ['▪ ▪ ▬', 'received']];
const SheetSvg: React.FC<{x: number; y: number; s?: number; p?: number; ok?: number}> = ({x, y, s = 1, p = 1, ok = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s * (0.8 + 0.2 * p)}) rotate(${(1 - p) * -12})`} opacity={clamp01(p * 1.5)}>
    <rect x={-6} y={-6} width={230} height={150} rx={4} fill="#000" opacity={0.35} transform="translate(6,8)" />
    <rect x={0} y={0} width={230} height={150} rx={4} fill="url(#wPaper)" stroke="#8d8574" strokeWidth={2} />
    <circle cx={14} cy={12} r={4} fill="#5a4a2a" /><circle cx={216} cy={12} r={4} fill="#5a4a2a" />
    <text x={115} y={34} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={22} fill={C.ink}>the interface</text>
    {CODES.map(([c, m], i) => <g key={i}><text x={18} y={70 + i * 30} fontFamily={MONO} fontWeight={700} fontSize={20} fill={C.ink}>{c}</text><text x={110} y={70 + i * 30} fontFamily={FONT} fontWeight={600} fontSize={20} fill={C.ink}>{m}</text></g>)}
    {ok > 0 ? <g opacity={ok}><circle cx={214} cy={134} r={22} fill={C.green} stroke="#0b1118" strokeWidth={2} /><path d="M 203 134 l 8 8 l 14 -16" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" /></g> : null}
  </g>
);
export const S0101: React.FC = () => {
  const S = useS();
  const t = worldT(S);
  // camera: wide, push in on the ship at {sensor}, back out at {doc}
  const pin = S.ease('sensor', 30, 18) * (1 - S.ease('doc', 30));
  const Z = lerp(1, 2.6, pin), FX = 1440, FY = 740;
  const tx = lerp(FX, 920, pin), ty = lerp(FY, 600, pin);
  const scr = (x: number, y: number): [number, number] => [(x - FX) * Z + tx, (y - FY) * Z + ty];
  // lamps in world coordinates: the harbour's signal mast, the ship's masthead, the tender on its deck
  const HL: [number, number] = [820 - 214 * 1.05, 860 - 406 * 1.05];
  const SL: [number, number] = [1500 - 6 * 1.3, 880 - 218 * 1.3];
  const TL: [number, number] = [1500 - 118 * 1.3, 880 - 64 * 1.3];
  const fb = S.at('bytes'), fback = S.at('bytes', 24), ft = S.at('sensor', 52), fs = S.at('stays');
  const shipLamp = blink(S.f, fb, PAT, 8) || blink(S.f, ft + 30, PAT, 8) || blink(S.f, fs, PAT, 8) ? 'lamp' : 'teal';
  const harbLamp = blink(S.f, fback, PAT, 8) || blink(S.f, fs + 44, PAT, 8) ? 'lamp' : 'teal';
  const tendLamp = blink(S.f, ft, PAT, 8) ? 'lamp' : 'teal';
  const repaint = S.ease('change', 26), rebuilt = S.ease('change', 26, 14);
  const word = S.ease('host', 26);
  const [wx, wy] = scr(1476, 735);
  const [tlx, tly] = scr(TL[0], TL[1]);
  return <>
    <Svg>
      <Defs />
      <clipPath id="s0101paint"><rect x={1500 - 230} y={880 - 70} width={460 * repaint} height={100} /></clipPath>
      <clipPath id="s0101wall"><rect x={0} y={820} width={840 * rebuilt} height={60} /></clipPath>
      <g transform={`translate(${tx},${ty}) scale(${Z}) translate(${-FX},${-FY})`}>
        <Sky h={470} x0={-200} x1={2400} y0={-200} />
        <Water h={470} y1={1500} x0={-200} x1={2400} t={t} />
        <Harbour x={820} y={860} s={1.05} lit={1} mastLamp={harbLamp as any} />
        {rebuilt > 0 ? <g clipPath="url(#s0101wall)"><Blocks x={22} y={830.6} w={798} h={42} bw={52} bh={21} seed="new" fill="#7b8a99" /></g> : null}
        <Ship x={1500} y={880} s={1.3} t={t} lamp={shipLamp as any} tender>
          <g transform="translate(-118,-64)"><Lamp x={0} y={0} r={3.2} kind={tendLamp as any} /></g>
        </Ship>
        {repaint > 0 ? <g clipPath="url(#s0101paint)"><Ship x={1500} y={880} s={1.3} t={t} lamp={shipLamp as any} tender hull="#2f7f7a" reflect={false}>
          <g transform="translate(-118,-64)"><Lamp x={0} y={0} r={3.2} kind={tendLamp as any} /></g>
        </Ship></g> : null}
        <Pulses x1={SL[0]} y1={SL[1]} x2={HL[0]} y2={HL[1]} f0={fb} f={S.f} pattern={PAT} step={8} speed={30} w={8} />
        <Pulses x1={HL[0]} y1={HL[1]} x2={SL[0]} y2={SL[1]} f0={fback} f={S.f} pattern={PAT} step={8} speed={30} w={8} />
        <Pulses x1={TL[0]} y1={TL[1]} x2={SL[0]} y2={SL[1]} f0={ft} f={S.f} pattern={PAT} step={8} speed={3.4} w={3} />
        <Pulses x1={SL[0]} y1={SL[1]} x2={HL[0]} y2={HL[1]} f0={fs} f={S.f} pattern={PAT} step={8} speed={30} w={8} />
        <Pulses x1={HL[0]} y1={HL[1]} x2={SL[0]} y2={SL[1]} f0={fs + 44} f={S.f} pattern={PAT} step={8} speed={30} w={8} />
        {/* the interface, nailed to both masts */}
        {S.on('doc', 16) ? <SheetSvg x={HL[0] + 22} y={HL[1] + 36} s={1} p={S.sp('doc', 16)} ok={S.lin('stays', 12, 84)} /> : null}
        {S.on('doc', 28) ? <SheetSvg x={SL[0] + 26} y={SL[1] + 18} s={1} p={S.sp('doc', 28)} ok={S.lin('stays', 12, 84)} /> : null}
        {S.f < S.at('host', 4) ? <PaperLabel x={505} y={935} t="harbour" size={30} o={1 - S.lin('host', 4)} /> : null}
        {S.f < S.at('host', 4) ? <PaperLabel x={1500} y={960} t="ship" size={30} o={(1 - S.lin('sensor', 10)) + S.lin('doc', 12, 20)} /> : null}
      </g>
      {/* the word "harbour" lifts off the harbour and settles on the ship */}
      {S.on('host') && S.f < S.at('doc', 30) ? <PaperLabel x={lerp(150, wx, word)} y={lerp(900, wy, word)} t="harbour" size={30} o={S.lin('host', 6) * (1 - S.lin('doc', 12))} /> : null}
      {S.on('sensor', 30) && S.f < S.at('doc', 30) ? <PaperLabel x={tlx - 40} y={tly + 150} t="sensor" size={30} o={S.lin('sensor', 12, 34) * (1 - S.lin('doc', 12))} /> : null}
    </Svg>
    <Pane at="bytes" x={100} y={250} s={30} out="sensor"><b>your processor</b> → a cloud server</Pane>
    <Pane at="sensor" d={34} x={100} y={250} s={30} out="doc"><b>your processor</b> → a sensor, with its own processor</Pane>
    <Pane at="doc" d={20} x={100} y={250} s={30}>document the interface, even if you write both sides</Pane>
    <H at="t0">The server is a peripheral too</H>
    <Illus x={1600} y={40} at="t0" />
  </>;
};

// ================================================================ S0102 Together they know more
const SQ = V.squall.ships as [number, number, number][];
const {gw: GW, gh: GH, cell: CELL, sigma: SIG, lambda: LAMBDA, base: BASE, thresholds: TH} = V.squall;
/** The same kernel estimate as check.py: reports pulled toward calm where there are few of them. */
const field = (alive: boolean[]) => {
  const g = new Float64Array(GW * GH);
  for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) {
    const x = (i + 0.5) * CELL, y = (j + 0.5) * CELL;
    let num = 0, den = 0;
    for (let k = 0; k < SQ.length; k++) {
      if (!alive[k]) continue;
      const [sx, sy, w] = SQ[k];
      const q = Math.exp(-((x - sx) ** 2 + (y - sy) ** 2) / (2 * SIG * SIG));
      num += q * (w - BASE); den += q;
    }
    g[j * GW + i] = BASE + num / (den + LAMBDA);
  }
  return g;
};
export const S0102: React.FC = () => {
  const S = useS();
  const order = V.squall.dark_order as number[];
  // ships go dark one by one from "can't talk" to just after "nothing": 36 of 40, and then no contour is left (check.py)
  const ND = V.squall.dark_final as number;
  const nDark = Math.floor(clamp01(since(S, 'cant') / (S.at('nothing', 18) - S.at('cant'))) * ND);
  const alive = SQ.map((_, k) => order.indexOf(k) >= nDark);
  const g = useMemo(() => field(alive), [nDark]);
  const conts = useMemo(() => d3.contours().size([GW, GH]).thresholds(TH)(Array.from(g)), [g]);
  const path = d3.geoPath(d3.geoIdentity().scale(CELL));
  const rise = S.ease('picture', 40);
  return <>
    <Svg>
      <Defs />
      <g opacity={rise}>
        {conts.map((c, i) => <path key={i} d={path(c as any) || ''} fill={rgba(C.teal, 0.16 + i * 0.12)} stroke={rgba('#8fe0d8', 0.6 + i * 0.12)} strokeWidth={2.5} transform={`translate(0,${(1 - S.ease('picture', 30, i * 8)) * 30})`} opacity={S.ease('picture', 24, i * 8)} />)}
      </g>
      {SQ.map(([x, y, w], k) => {
        const on = alive[k];
        const darkP = on ? 0 : clamp01((S.f - (S.at('cant') + (order.indexOf(k) / ND) * (S.at('nothing', 18) - S.at('cant')))) / 8);
        return <g key={k}>
          <ShipTop x={x} y={y} s={1.5} a={-20 + rnd('sa' + k) * 40} lamp={darkP > 0.5 ? 'off' : 'lamp'} deck={darkP > 0.5 ? '#26323d' : '#3a5571'} />
          <g opacity={1 - 0.8 * darkP}>
            <rect x={x + 14} y={y - 50} width={46} height={30} rx={6} fill={darkP > 0.5 ? '#26323d' : C.paper} stroke="#8d8574" strokeWidth={1.2} />
            <text x={x + 37} y={y - 27} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={21} fill={darkP > 0.5 ? '#6b7682' : C.ink}>{darkP > 0.5 ? '··' : w}</text>
          </g>
        </g>;
      })}
    </Svg>
    <Pane at="picture" d={10} x={100} y={250} s={30}>many small sensors → one picture</Pane>
    <Pane at="enough" x={100} y={316} s={30} border={rgba(C.red, 0.7)}>enough of them silent: useless</Pane>
    <Paper at="t0" d={8} x={1460} y={250} s={24}>wind, knots</Paper>
    <H at="t0">Together they know more</H>
    <Illus x={1600} y={40} at="t0" />
  </>;
};
