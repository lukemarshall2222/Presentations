// The lifeboat (S0701 to S0704).
import React, {useMemo} from 'react';
import {rainFall} from '@remotion/effects/rain-fall';
import {lightning} from '@remotion/effects/lightning';
import {C, FONT, MONO, H, Svg, rgba, rnd, useS, In, Ring} from '../kit';
import {Illus, Fx} from '../fx';
import {V, n} from '../values';
import {Defs, ShipTop, Lamp, PaperLabel, worldT, lerp, clamp01, smooth, since} from '../world';
import {Pane, Cutaway, Panel, PANEL_X} from '../motifs';

/** The sea seen from above: a dark plate with slow swell lines (t is the world clock). */
export const SeaTop: React.FC<{t: number; x?: number; y?: number; w?: number; h?: number; seed?: string}> = ({t, x = 0, y = 0, w = 1920, h = 1080, seed = 'st'}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill="url(#wSeaTop)" />
    {Array.from({length: 46}, (_, i) => {
      const yy = y + rnd(seed + 'y' + i) * h, xx = x + rnd(seed + 'x' + i) * w, L = 60 + rnd(seed + 'l' + i) * 140;
      const dx = Math.sin(t / 40 + i) * 10;
      return <path key={i} d={`M ${xx + dx} ${yy} q ${L / 2} -6 ${L} 0`} stroke="#2b4a66" strokeWidth={2} fill="none" opacity={0.5} />;
    })}
  </g>
);
const SeaTopDefs: React.FC = () => <defs>
  <radialGradient id="wSeaTop" cx="0.55" cy="0.45" r="0.8"><stop offset="0" stopColor="#16324a" /><stop offset="1" stopColor="#0b1724" /></radialGradient>
</defs>;

/** A ship's update bar: w by h, origin at its left end; p from 0 to 1; red when the update has failed. */
const Bar: React.FC<{x: number; y: number; w: number; h: number; p: number; red?: boolean; flash?: boolean}> = ({x, y, w, h, p, red, flash}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={h / 2} fill="#0b1118" stroke={red ? C.red : '#4d6278'} strokeWidth={Math.max(0.6, h / 5)} />
    <rect x={x} y={y} width={w * p} height={h} rx={h / 2} fill={red ? (flash ? '#ff9aa8' : C.red) : C.brass} />
  </g>
);

// ================================================================ S0701 Things rain down
const W7 = {cx: 1180, cy: 640, sx: 150, sy: 122, x0: 470};
const FLEET7 = (() => {
  const out: {x: number; y: number; a: number; ph: number; rate: number}[] = [];
  for (let gy = -10; gy <= 10; gy++) for (let gx = -16; gx <= 16; gx++) {
    const k = `${gx},${gy}`;
    out.push({x: W7.cx + gx * W7.sx + (gy % 2 ? 60 : 0) + (rnd('fx' + k) - 0.5) * 70, y: W7.cy + gy * W7.sy + (rnd('fy' + k) - 0.5) * 50,
      a: (rnd('fa' + k) - 0.5) * 50, ph: 0.2 + rnd('fp' + k) * 0.5, rate: 0.0003 + rnd('fr' + k) * 0.0004});
  }
  return out;
})();
const idx7 = (gx: number, gy: number) => (gy + 10) * 33 + (gx + 16);
export const S0701: React.FC = () => {
  const S = useS();
  const t = worldT(S);
  const z = lerp(1, 0.36, S.ease('million', 60));
  const scr = (x: number, y: number): [number, number] => [W7.cx + (x - W7.cx) * z, W7.cy + (y - W7.cy) * z];
  // the three named faults, then the many once the fleet is a million
  const named: {i: number; at: number; kind: 'power' | 'drop' | 'ray'}[] = [
    {i: idx7(-3, -1), at: S.at('power', 8), kind: 'power'},
    {i: idx7(1, 1), at: S.at('damaged', 8), kind: 'drop'},
    {i: idx7(3, -2), at: S.at('ray', 6), kind: 'ray'},
  ];
  const many = useMemo(() => {
    const out: {i: number; dt: number}[] = [];
    for (let k = 0; k < 26; k++) {
      // strikes come faster as the view widens
      const dt = 14 + Math.round(90 * Math.pow(k / 26, 0.8));
      let i = 0;
      for (let tries = 0; tries < 50; tries++) {
        const gx = Math.floor(rnd('mx' + k + '-' + tries) * 29) - 14, gy = Math.floor(rnd('my' + k + '-' + tries) * 17) - 8;
        // late strikes land far out, where the wider view has just revealed ships
        const far = Math.abs(gx) > 4 || Math.abs(gy) > 3;
        if ((k < 4) === !far) { i = idx7(gx, gy); break; }
      }
      out.push({i, dt});
    }
    return out;
  }, []);
  const hitAt = new Map<number, number>();
  named.forEach(h => hitAt.set(h.i, h.at));
  many.forEach(h => { if (!hitAt.has(h.i)) hitAt.set(h.i, S.at('million', h.dt)); });
  const rain0 = S.at('rare', -8);
  // the rain eases off just before the scene's fade, so the effect is never under a faded parent
  const rainO = clamp01((S.f - rain0) / 14) * (1 - clamp01((S.f - (S.dur - 22)) / 14));
  return <>
    <Svg>
      <Defs />
      <SeaTopDefs />
      <SeaTop t={t} />
      {FLEET7.map((p, i) => {
        const [x, y] = scr(p.x, p.y);
        if (x < W7.x0 - 40 || x > 1960 || y < 220 || y > 1060) return null;
        const o = clamp01((x - W7.x0) / 50) * clamp01((y - 236) / 30) * clamp01((1040 - y) / 30);
        if (o <= 0) return null;
        const hf = hitAt.get(i);
        const hit = hf !== undefined && S.f >= hf;
        const since0 = hit ? S.f - hf! : -1;
        const flash = hit && since0 < 20 && Math.floor(since0 / 3) % 2 === 0;
        const stop = hit ? hf! : S.f;
        const prog = Math.min(0.94, p.ph + stop * p.rate);
        const named0 = named.find(h => h.i === i);
        const lampOff = hit && named0?.kind === 'power';
        return <g key={i} opacity={o}>
          <ShipTop x={x} y={y} s={1.5 * z} a={p.a} lamp={lampOff ? 'off' : hit ? 'red' : 'lamp'} />
          <Bar x={x - 26 * z} y={y - 34 * z} w={52 * z} h={8 * z} p={prog} red={hit} flash={flash} />
          {hit && since0 < 22 ? <circle cx={x} cy={y} r={(8 + since0 * 2.2) * z} fill="none" stroke="#cfe0ff" strokeWidth={2.5} opacity={1 - since0 / 22} /> : null}
        </g>;
      })}
      {/* the named faults: a heavy drop, and a stray ray */}
      {named.map(h => {
        const [x, y] = scr(FLEET7[h.i].x, FLEET7[h.i].y);
        const u = (S.f - (h.at - 12)) / 12;
        if (u < 0 || u > 1.3) return null;
        if (h.kind === 'ray') {
          const a = clamp01(u * 1.6), o = 1 - clamp01((u - 1) / 0.3);
          return <line key={h.i} x1={x + 260} y1={y - 420} x2={lerp(x + 260, x, a)} y2={lerp(y - 420, y, a)} stroke="#f3f7ff" strokeWidth={3} opacity={o} strokeLinecap="round" />;
        }
        if (u > 1) return null;
        const dy = lerp(-300, 0, u * u);
        return <path key={h.i} d={`M ${x} ${y + dy - 22} Q ${x + 9} ${y + dy - 2} ${x} ${y + dy + 2} Q ${x - 9} ${y + dy - 2} ${x} ${y + dy - 22} Z`} fill="#cfe0ff" opacity={0.9} />;
      })}
    </Svg>
    {/* rain over the fleet layer, under the labels */}
    {rainO > 0 && S.f < S.dur - 8 ? <Fx x={W7.x0 - 30} y={236} w={1920 - W7.x0 + 30 - 1} h={794} style={{maskImage: 'linear-gradient(90deg, transparent, #000 60px)', WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 60px)'}}
      effects={[rainFall({time: Math.min(10, 0.5 + (S.f - rain0) / 30), drops: 2400, size: 1.5, speed: 2400, wind: 120, color: '#cfe0ff', opacity: 0.5 * rainO, appearance: 'soft-solid', seed: 7} as any)]}>
      <div style={{width: 1920 - W7.x0 + 29, height: 794}} />
    </Fx> : null}
    <Pane at="power" x={100} y={260} s={28}>power lost mid-copy</Pane>
    <Pane at="damaged" x={100} y={332} s={28}>a damaged download</Pane>
    <Pane at="ray" x={100} y={404} s={28}>a stray cosmic ray</Pane>
    <Pane at="million" x={100} y={520} s={28} border={C.red}>rare, times a million</Pane>
    <H at="t0">Things rain down</H>
    <Illus x={1600} y={40} at="t0" />
  </>;
};

// ================================================================ S0702 Pause: how many bricks?
const GRID7 = {x: 100, y: 330, cols: 60, rows: 28, dx: 22.6, dy: 24};
export const S0702: React.FC = () => {
  const S = useS();
  const B = V.bricks;
  // the bars fill the frame row by row, all at zero, then nothing moves
  const sweep = clamp01((S.f - S.at('t0', 8)) / Math.max(30, S.at('million', 20) - S.at('t0', 8)));
  return <>
    <Svg>
      <Defs />
      <SeaTopDefs />
      <SeaTop t={0} />
      {Array.from({length: GRID7.rows}, (_, r) => {
        const o = clamp01(sweep * (GRID7.rows + 6) - r);
        if (o <= 0) return null;
        return <g key={r} opacity={o}>{Array.from({length: GRID7.cols}, (_, c) =>
          <Bar key={c} x={GRID7.x + c * GRID7.dx} y={GRID7.y + r * GRID7.dy} w={17} h={6} p={0} />)}</g>;
      })}
    </Svg>
    <Pane at="one" x={100} y={240} s={28}>1 update in {n(B.fail_1_in)} fails</Pane>
    <Pane at="million" x={520} y={240} s={28}>{n(B.devices)} devices</Pane>
    <Illus x={860} y={250} at="million" t="for example" />
    <Ring x={1680} y={640} r={78} />
    <H at="t0">Pause: how many bricks?</H>
  </>;
};

// ================================================================ S0703 Answer: about a hundred
const CUT7 = {x: 1080, y: 790, s: 0.84};
const halfPanels = (k: number): Panel[] => Array.from({length: 6}, (_, i) => ({v: i < k ? 'v1.7' : 'v1.5'}));
export const S0703: React.FC = () => {
  const S = useS();
  const t = worldT(S);
  const B = V.bricks;
  // copying runs from "one of them" to the strike, and stops at the copy bar's value
  const pct = lerp(18, B.copy_pct, clamp01((S.f - S.at('one', 10)) / Math.max(20, S.at('power', 4) - S.at('one', 10))));
  const k = Math.min(6, Math.floor(pct / (100 / 6)));
  const outP = S.ease('one', 12), inP = S.ease('one', 24, 8);
  const dark = S.on('power', 4);
  const mastX = CUT7.x - 90 * CUT7.s, mastY = CUT7.y - 566 * CUT7.s;
  const FXR = {x: mastX - 170, y: mastY - 210, w: 340, h: 250};
  const fs = S.f - S.at('power', -8);
  const striking = fs >= 0 && fs < 12;
  const env = striking ? Math.min(1, (12 - fs) / 6) : 0;
  return <>
    <Svg>
      <Defs />
      {/* the answer, on chart paper; it gives way to one ship */}
      {outP < 1 ? <g opacity={1 - outP} transform={`translate(${-200 * outP},0)`}>
        <rect x={250} y={330} width={1420} height={470} rx={14} fill="url(#wPaper)" stroke="#8d8574" strokeWidth={2} filter="url(#wShadow)" />
        <text x={960} y={500} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={78} fill={C.ink}>{n(B.devices)} ÷ {n(B.fail_1_in)} = <tspan fill={C.red}>{B.expected}</tspan></text>
        {S.on('pm') ? <text x={960} y={610} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={44} fill={C.ink} opacity={S.lin('pm', 12)}>give or take about {B.sd}</text> : null}
        {S.on('none') ? <text x={960} y={710} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={44} fill="#6b5c3e" opacity={S.lin('none', 12)}>chance of none: effectively nil</text> : null}
      </g> : null}
      {inP > 0 ? <g opacity={inP}>
        <Cutaway x={CUT7.x + 300 * (1 - inP)} y={CUT7.y} s={CUT7.s} t={t} panels={halfPanels(k).map(p => ({...p}))} boot={1} chest={1} chestDrop={1} copyPct={pct} dark={dark} labels />
      </g> : null}
      {S.on('half') ? <g opacity={S.lin('half', 12)}>
        <PaperLabel x={CUT7.x - 130 * CUT7.s} y={CUT7.y - 140 * CUT7.s} t={`${B.copy_pct}% copied`} size={24} mono color={C.ink} />
      </g> : null}
    </Svg>
    {striking ? <Fx x={FXR.x} y={FXR.y} w={FXR.w} h={FXR.h} effects={[lightning({lightningType: 'strike', origin: [(mastX + 12 - FXR.x) / FXR.w, 0], direction: [0.5, (mastY - FXR.y) / FXR.h], conductivityState: 3 + Math.floor(fs / 3),
      coreColor: '#ffffff', coreRadius: 3, coreOpacity: env, glowColor: '#9fc4ff', glowRadius: 30, glowOpacity: 0.85 * env, turbulence: 0.7, forking: 0.3, complexity: 7, seed: 11} as any)]}>
      <div style={{width: FXR.w, height: FXR.h}} />
    </Fx> : null}
    <Pane at="half" x={100} y={300} s={28} out="nothing">old <span style={{fontFamily: MONO}}>v1.5</span> half gone, new <span style={{fontFamily: MONO}}>v1.7</span> half in</Pane>
    <Pane at="nothing" x={100} y={300} s={28} border={C.red}>nothing runs</Pane>
    <H at="t0">Answer: about a hundred</H>
    <Illus x={1600} y={40} at="one" />
  </>;
};

// ================================================================ S0704 Keep a lifeboat
const CUT8 = {x: 1100, y: 750, s: 0.8};
export const S0704: React.FC = () => {
  const S = useS();
  const t = worldT(S);
  const B = V.bricks;
  const lower = S.ease('falls', 30);
  // the lifeboat's charts carried up into the chart room, one at a time
  const up = (i: number) => clamp01((S.f - S.at('falls', 26) - i * 7) / 16);
  const panels: Panel[] = Array.from({length: 6}, (_, i) => up(i) > 0 ? {v: B.lifeboat, dy: 560 * (1 - smooth(up(i)))} : {v: i < 3 ? 'v1.7' : 'v1.5'});
  const relit = S.on('reset');
  const lampsP = clamp01((S.f - S.at('reset', 6)) / 40);
  const cleared = S.on('wipes', 6);
  const tags = S.ease('hdr', 16);
  const sx = (x: number) => CUT8.x + x * CUT8.s, sy = (y: number) => CUT8.y + y * CUT8.s;
  return <>
    <Svg>
      <Defs />
      <Cutaway x={CUT8.x} y={CUT8.y} s={CUT8.s} t={t} panels={panels} boot={1} chest={1} chestDrop={1} copyPct={relit ? null : B.copy_pct} dark={!relit} lamps={relit ? lampsP : 1}
        lifeboat={S.ease('life', 18)} lifeboatOut={lower} settings={cleared ? 'blank' : 'full'} />
      {/* the two factory images in the lifeboat, each with its header */}
      {tags > 0 ? <g opacity={tags * (1 - S.lin('falls', 12, 20))}>
        {[['runtime', 0], ['OS', 1]].map(([nm, i]) => {
          const x = sx(-525), y = sy(-158) + (i as number) * 82;
          return <g key={nm as string}>
            <rect x={x} y={y} width={184} height={74} rx={5} fill="#d8e6d4" stroke="#6b604a" strokeWidth={2} />
            <rect x={x} y={y} width={184} height={30} rx={5} fill={C.brass} />
            <text x={x + 92} y={y + 22} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={20} fill="#2a1d08">header</text>
            <text x={x + 92} y={y + 61} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={22} fill={C.ink}>{nm} {B.lifeboat}</text>
          </g>;
        })}
      </g> : null}
      {cleared ? <PaperLabel x={sx(-352)} y={sy(-276)} anchor="end" t="settings: cleared" size={24} color="#fff" bg={C.red} o={S.lin('wipes', 12, 6)} /> : null}
    </Svg>
    <Pane at="factory" x={100} y={250} s={28}>spare flash also holds runtime <span style={{fontFamily: MONO}}>{B.lifeboat}</span> and OS <span style={{fontFamily: MONO}}>{B.lifeboat}</span>, from the factory</Pane>
    <Pane at="reset" x={100} y={966} s={28}>factory reset: settings lost, device saved</Pane>
    <H at="t0">Keep a lifeboat</H>
    <Illus x={1600} y={40} at="t0" />
  </>;
};
