// Scenes for section 9: Abstraction (S9-1, S9-2)
import React from 'react';
import {zigzag} from '@remotion/effects/zigzag';
import {C, FONT, MONO, rgba, useS, Svg, rnd} from '../kit';
import {Fx, Illus} from '../fx';
import {useP, txt, lerp, clamp01, mix, Lab, Cap, Cross, ChipD, Dock, Out, Ch} from '../motifs';

// ---------------------------------------------------------------- S9-1 · How much detail? a pre-incident plan drawn at three fidelities
const PX = 760, PY = 260, PW = 740, PH = 640;
type Ln = {x1: number; y1: number; x2: number; y2: number; lvl: number; keep?: boolean; k: 'w' | 'p' | 'd' | 'j'};
const PLAN: Ln[] = (() => {
  const L: Ln[] = [];
  // rooms (mid fidelity)
  L.push({x1: PX + 300, y1: PY, x2: PX + 300, y2: PY + 380, lvl: 1, k: 'w'}, {x1: PX, y1: PY + 380, x2: PX + PW, y2: PY + 380, lvl: 1, k: 'w', keep: true}, {x1: PX + 520, y1: PY + 380, x2: PX + 520, y2: PY + PH, lvl: 1, k: 'w'});
  // everything else (full detail)
  for (let i = 0; i < 9; i++) L.push({x1: PX + 40 + i * 78, y1: PY + 20, x2: PX + 40 + i * 78, y2: PY + PH - 20, lvl: 2, k: 'w'});
  for (let i = 0; i < 8; i++) L.push({x1: PX + 20, y1: PY + 50 + i * 76, x2: PX + PW - 20, y2: PY + 50 + i * 76, lvl: 2, k: 'w'});
  for (let i = 0; i < 26; i++) {
    const x = PX + 30 + rnd(`px${i}`) * (PW - 60), y = PY + 30 + rnd(`py${i}`) * (PH - 60);
    const h = rnd(`ph${i}`) > 0.5;
    L.push({x1: x, y1: y, x2: Math.min(PX + PW - 20, x + (h ? 60 + 90 * rnd(`pl${i}`) : 0)), y2: Math.min(PY + PH - 20, y + (h ? 0 : 60 + 90 * rnd(`pl${i}`))), lvl: 2, k: i % 3 === 0 ? 'p' : 'd'});
  }
  L.push({x1: PX + 120, y1: PY + 40, x2: PX + 120, y2: PY + PH - 40, lvl: 2, k: 'p', keep: true});
  L.push({x1: PX + 600, y1: PY + 120, x2: PX + 700, y2: PY + 120, lvl: 2, k: 'w', keep: true});
  return L;
})();
export const F22: React.FC = () => {
  const {S, e, l} = useP();
  const chs: Ch[] = [{n: 5, at: 's1', q: 'What level of fidelity?'}, {n: 6, at: '14.48s', q: 'What can\'t be abstracted away?'}];
  const dialIn = e('3.76s', 16);
  const ang = S.on('10.72s') ? lerp(-80, 80, e('10.72s', 16)) : S.on('7.76s') ? lerp(0, -80, e('7.76s', 16)) : 0;
  const det = S.on('10.72s') ? lerp(0, 2, e('10.72s', 20)) : S.on('7.76s') ? lerp(1, 0, e('7.76s', 14)) : 1;
  // eraser
  const eA = S.at('19.76s'), eB = S.at('23.12s'), eC = S.at('28.16s');
  const ex = S.f < eA ? -1 : S.f < eB ? lerp(PX - 30, PX + 470, (S.f - eA) / (eB - eA)) : lerp(PX + 470, PX + PW + 20, clamp01((S.f - eB) / (eC - eB)));
  const lock = e('28.16s', 14);
  const mirror = e('15.28s', 18);
  const dialOut = l('14.48s', 12);
  return (
    <>
      <Dock area={1} at="0.00s" chs={chs} />
      <Svg>
        {S.on('3.76s') ? (
          <g opacity={l('3.76s', 12)}>
            <rect x={PX} y={PY} width={PW} height={PH} rx={6} fill={C.panel} stroke={C.slate} strokeWidth={5} />
            {PLAN.map((p, i) => {
              const vis = p.lvl === 1 ? clamp01(det) : clamp01(det - 1);
              if (vis <= 0) return null;
              const erased = ex >= 0 && !p.keep && Math.min(p.x1, p.x2) < ex;
              if (erased) return null;
              const kept = p.keep && ex >= 0 && Math.min(p.x1, p.x2) < ex;
              const col = kept ? C.amber : p.k === 'p' ? rgba(C.slate, 0.8) : rgba(C.slate, 0.6);
              return <line key={i} x1={p.x1} y1={p.y1} x2={p.x2} y2={p.y2} stroke={col} strokeWidth={kept ? 5 + 2 * lock : p.k === 'p' ? 4 : 2.5} strokeDasharray={p.k === 'd' ? '18 8' : undefined} opacity={vis} />;
            })}
            {det > 1 ? Array.from({length: 30}, (_, i) => {
              const x = PX + 30 + rnd(`jx${i}`) * (PW - 60), y = PY + 30 + rnd(`jy${i}`) * (PH - 60);
              if (ex >= 0 && x < ex) return null;
              return <circle key={'j' + i} cx={x} cy={y} r={6} fill="none" stroke={rgba(C.slate, 0.7)} strokeWidth={2} opacity={clamp01(det - 1)} />;
            }) : null}
            {ex >= 0 && lock < 1 ? <rect opacity={1 - lock} x={ex - 22} y={PY - 14} width={44} height={PH + 28} rx={10} fill={rgba(C.slate, 0.3)} stroke={C.slate} strokeWidth={3} /> : null}
          </g>
        ) : null}
        {/* the fidelity dial */}
        {dialIn > 0 && dialOut < 1 ? (
          <g opacity={dialIn * (1 - dialOut)} transform="translate(480 560)">
            <path d="M-110,0 A110,110 0 0 1 110,0" fill="none" stroke={C.line} strokeWidth={14} strokeLinecap="round" />
            <line x1={0} y1={0} x2={Math.sin(ang * Math.PI / 180) * 96} y2={-Math.cos(ang * Math.PI / 180) * 96} stroke={C.gold} strokeWidth={8} strokeLinecap="round" />
            <circle r={14} fill={C.slate} />
            <text x={-120} y={50} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={28} fill={C.dim}>abstract</text>
            <text x={120} y={50} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={28} fill={C.dim}>detailed</text>
            <text x={0} y={-140} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={30} fill={C.text}>fidelity</text>
          </g>
        ) : null}
        {/* mirror: chip 4 and chip 6 */}
        {mirror > 0 ? (
          <g opacity={mirror}>
            <line x1={480} y1={420} x2={480} y2={680} stroke={C.dim} strokeWidth={3} strokeDasharray="10 8" />
            <ChipD x={lerp(480, 380, mirror)} y={540} n={4} r={30} dim={0.2} />
            <ChipD x={lerp(480, 580, mirror)} y={540} n={6} r={30} />
          </g>
        ) : null}
      </Svg>
      {S.on('3.76s') ? <Illus x={PX} y={PY - 46} at="3.76s" /> : null}
      <Lab x={PX + 210} y={PY - 50} at="3.76s" s={28} c={C.slate} w={700}>pre-incident plan</Lab>
      <Lab x={1540} y={480} at="9.68s" out="10.72s" s={32} c={C.text} w={700} maxW={300}>tells you nothing</Lab>
      <Lab x={1540} y={600} at="12.88s" out="s3" s={32} c={C.text} w={700} maxW={300}>too complex to use</Lab>
      <Lab x={380} y={600} a="c" at="15.28s" s={28} c={C.dim} w={700}>add</Lab>
      <Lab x={580} y={600} a="c" at="15.28s" s={28} c={C.text} w={700}>prune</Lab>
      <Lab x={480} y={720} a="c" at="15.28s" d={10} s={26} c={C.dim} italic>mirror images</Lab>
      <Lab x={PX + PW / 2} y={935} a="c" at="28.16s" s={34} c={C.amber} w={700}>can't be abstracted away</Lab>
    </>
  );
};

// ---------------------------------------------------------------- S9-2 · Where requirements end: the winding path, the call card, the rope
const RB = {x: 960, y: 336, w: 400, h: 492}; // ribbon box
const T = 28, WL = 164, AMAX = 54;
const zz = (y: number, A: number) => { const ph = (((RB.h / 2 - y) / WL) % 1 + 1) % 1; return (1 - Math.abs(ph * 2 - 1) * 2) * A; };
/** SVG replica of the zigzag effect (vertical bands), in ribbon-local coordinates. */
const ZigReplica: React.FC<{A: number}> = ({A}) => {
  const ys: number[] = [];
  for (let k = -10; k <= 10; k++) { const y0 = RB.h / 2 - k * WL / 2; if (y0 > 0 && y0 < RB.h) ys.push(y0); }
  ys.push(0, RB.h); ys.sort((a, b) => a - b);
  const bands: React.ReactNode[] = [];
  for (let k = -12; k <= 12; k++) {
    const left = ys.map(y => `${RB.w / 2 + k * T - zz(y, A)},${y}`);
    const right = ys.slice().reverse().map(y => `${RB.w / 2 + (k + 1) * T - zz(y, A)},${y}`);
    bands.push(<polygon key={k} points={[...left, ...right].join(' ')} fill={((k % 2) + 2) % 2 === 0 ? C.violet : C.blue} />);
  }
  return <g>{bands}</g>;
};
export const F23: React.FC = () => {
  const {S, e, l} = useP();
  const chs: Ch[] = [{n: 7, at: '0.32s', q: 'Where do requirements stop?'}, {n: 8, at: '0.32s', show: 's2', q: 'Capture the implicit goals'}, {n: 9, at: '0.32s', show: 's3', q: 'Integrate performance, safety and security'}];
  const bands = e('s1', 18);
  const strL = e('10.24s', 18);
  const strX = S.on('10.24s', 22) ? e('10.24s', 12, 22) : 0;
  const zA = S.on('13.44s') ? AMAX * S.ease('13.44s', 60) : 0;
  const fxOn = S.on('13.44s') && !S.on('15.50s');
  const rep = S.on('15.50s');
  const up = e('16.64s', 60), down = e('21.04s', 24);
  const my = RB.h - 30 - (RB.h - 60) * (up - down);
  // s2
  const lines = e('25.08s', 18), lit = e('26.72s', 14);
  // s3: strands and braid
  const sk = ['31.36s', '31.96s', '32.64s'];
  const braid = e('35.12s', 40);
  const card = S.on('37.04s') ? S.sp('37.04s') : 0;
  const flip = e('43.36s', 18);
  const SY = [420, 540, 660];
  const strandCol = [C.text, C.slate, C.dim];
  const strand = (i: number) => {
    const p = e(sk[i], 18);
    if (p <= 0) return null;
    const pts: string[] = [];
    for (let k = 0; k <= 60; k++) {
      const x = lerp(500, 1500, k / 60);
      const into = clamp01((x - 860) / 160) * braid;
      const y = lerp(SY[i], 540 + 22 * Math.sin((x - 860) / 34 + (i * 2 * Math.PI) / 3), into);
      if (x > lerp(500, 860, p) && braid <= 0) break;
      pts.push(`${x},${y}`);
    }
    return <polyline key={i} points={pts.join(' ')} fill="none" stroke={strandCol[i]} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />;
  };
  return (
    <>
      <Dock area={1} at={-30} chs={chs} />
      <Out k="s2">
        {bands > 0 ? (
          <>
            <div style={{position: 'absolute', left: 360, top: 250, width: 1440, height: 86, borderRadius: 14, background: rgba(C.violet, 0.16), border: `3px solid ${C.violet}`, opacity: bands, display: 'flex', alignItems: 'center', paddingLeft: 30, boxSizing: 'border-box', ...txt(34, 800, C.violet)}}>specifying requirements</div>
            <div style={{position: 'absolute', left: 360, top: 828, width: 1440, height: 86, borderRadius: 14, background: rgba(C.blue, 0.16), border: `3px solid ${C.blue}`, opacity: bands, display: 'flex', alignItems: 'center', paddingLeft: 30, boxSizing: 'border-box', ...txt(34, 800, C.blue)}}>designing the system</div>
          </>
        ) : null}
        <Svg>
          {strL > 0 ? <line x1={560} y1={336} x2={560} y2={lerp(336, 828, strL)} stroke={C.dim} strokeWidth={5} strokeDasharray="14 12" /> : null}
          {strX > 0 ? <Cross x={560} y={582} s={70} o={strX} /> : null}
        </Svg>
        <Lab x={610} y={560} at="10.24s" d={22} s={30} c={C.dim} w={600} italic>no clean line</Lab>
        {S.on('13.44s') ? (
          <Fx x={RB.x} y={RB.y} w={RB.w} h={RB.h} effects={fxOn ? [zigzag({colors: [C.violet, C.blue], direction: 'vertical', thickness: T, gap: 0, amplitude: zA, wavelength: WL, maskToSourceAlpha: true})] : []}>
            <div style={{position: 'absolute', inset: 0, background: '#141a33', opacity: rep ? 0 : 1}} />
          </Fx>
        ) : null}
        {rep ? (
          <Svg>
            <defs><clipPath id="rib"><rect x={0} y={0} width={RB.w} height={RB.h} /></clipPath></defs>
            <g transform={`translate(${RB.x} ${RB.y})`} clipPath="url(#rib)"><ZigReplica A={AMAX} /></g>
          </Svg>
        ) : null}
        {up > 0 ? (
          <Svg>
            <circle cx={RB.x + RB.w / 2 - zz(my, AMAX)} cy={RB.y + my} r={20} fill={C.gold} stroke={C.bg} strokeWidth={5} />
          </Svg>
        ) : null}
        <Lab x={RB.x + RB.w + 30} y={RB.y + RB.h - 60} at="16.64s" s={30} c={C.blue} w={700}>a unit</Lab>
        <Lab x={RB.x + RB.w + 30} y={RB.y + 20} at="16.64s" d={40} s={30} c={C.violet} w={700}>a design choice</Lab>
      </Out>
      {/* s2: the call card */}
      <Out k="s3">
        {S.on('s2') ? (
          <div style={{position: 'absolute', left: 480, top: 300, width: 720, height: 460, borderRadius: 14, border: `3px solid ${C.slate}`, background: C.panel, opacity: l('s2', 12), transform: `translateY(${(1 - S.sp('s2')) * 30}px)`}}>
            <div style={{position: 'absolute', left: 30, top: 22, ...txt(28, 800, C.slate), letterSpacing: 3}}>CALL CARD</div>
            <div style={{position: 'absolute', left: 30, right: 30, top: 72, height: 2, background: rgba(C.slate, 0.4)}} />
            <svg width={720} height={460} style={{position: 'absolute', left: 0, top: 0}}>
              {lit > 0 ? <rect x={24} y={104} width={672} height={56} rx={10} fill={rgba(C.violet, 0.18 * lit)} stroke={rgba(C.violet, 0.7 * lit)} strokeWidth={2} /> : null}
              <path d={Array.from({length: 40}, (_, k) => `${k ? 'L' : 'M'}${50 + k * 15},${132 + 9 * Math.sin(k * 1.3) * (k % 3 ? 1 : -0.6)}`).join(' ')} fill="none" stroke={mix(C.text, C.violet, lit)} strokeWidth={4} strokeLinecap="round" />
              {[0, 1, 2].map(k => <line key={k} x1={50} y1={220 + k * 70} x2={50 + 620 * clamp01(lines * 3 - k)} y2={220 + k * 70} stroke={C.dim} strokeWidth={3} strokeDasharray="12 12" />)}
            </svg>
          </div>
        ) : null}
        {S.on('s2') ? <Illus x={480} y={780} at="s2" /> : null}
        <Lab x={1240} y={412} at="26.72s" s={34} c={C.violet} w={700}>explicit goals</Lab>
        <Lab x={1240} y={570} at="25.08s" s={34} c={C.dim} w={700}>implicit goals</Lab>
      </Out>
      {/* s3: three strands braided into one rope */}
      <Svg>
        {[0, 1, 2].map(i => strand(i))}
        {card > 0 ? <line x1={1420} y1={545} x2={1420} y2={lerp(560, 640, card)} stroke={C.slate} strokeWidth={3} /> : null}
      </Svg>
      {['performance', 'safety', 'security'].map((t, i) => <Lab key={t} x={475} y={SY[i] - 18} a="r" at={sk[i]} s={32} c={strandCol[i]} w={700}>{t}</Lab>)}
      {S.on('35.12s') ? <Illus x={470} y={700} at="35.12s" /> : null}
      <Lab x={1180} y={460} a="c" at="35.12s" d={20} s={28} c={C.slate} w={700}>one rope</Lab>
      {card > 0 ? (
        <div style={{position: 'absolute', left: 1220, top: 640, width: 400, height: 150, perspective: 900, opacity: Math.min(1, card * 1.5)}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 14, border: `3px solid ${C.slate}`, background: C.panel2, boxSizing: 'border-box', padding: '18px 22px', transform: `rotateY(${flip < 0.5 ? flip * 180 : (flip - 1) * 180}deg)`}}>
            <div style={{...txt(30, 800, C.text)}}>obstacle avoidance</div>
            <div style={{...txt(30, 700, C.text), marginTop: 18, opacity: flip < 0.5 ? (S.on('40.00s') ? S.lin('40.00s', 10) : 0) : 1}}>{flip < 0.5 ? 'judged by safety' : 'judged by the mission'}</div>
          </div>
        </div>
      ) : null}
    </>
  );
};
