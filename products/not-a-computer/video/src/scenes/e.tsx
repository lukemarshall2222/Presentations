// Chapters 7 and 8: the hardest constraint is change; principles for a moving target.
import React from 'react';
import {sphere} from '@remotion/effects/sphere';
import {radialWipe} from '@remotion/effects/radial-wipe';
import {pageTurn} from '@remotion/effects/page-turn';
import {paper} from '@remotion/effects/paper';
import {shine} from '@remotion/effects/shine';
import {C, FONT, MONO, In, T, H, Svg, Arrow, rgba, useS} from '../kit';
import {Foot} from '../lib';
import {P, Fx, Illus, Tanks, BoardIcon, Figure, Mark, lerp, clamp01} from '../motifs';

const sm = (t: number) => t * t * (3 - 2 * t);

// ---------------------------------------------------------------- S0701 The job keeps moving
/** Animation S7-1: a destination flag hops and the route redraws; infrastructure blocks stack on
    the bench while the five gauges drain; a progress bar reaches 99 % and its 100 % mark recedes. */
const FLAGS: [number, number][] = [[820, 330], [600, 700], [880, 560]];
const START: [number, number] = [170, 520];
const Flag: React.FC<{x: number; y: number; o?: number}> = ({x, y, o = 1}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    <line x1={0} y1={0} x2={0} y2={-70} stroke={C.text} strokeWidth={5} strokeLinecap="round" />
    <path d="M0,-70 L52,-56 L0,-40 Z" fill={C.green} />
    <circle cx={0} cy={0} r={8} fill={C.green} />
  </g>
);
export const S0701: React.FC = () => {
  const S = useS();
  // which destination is current: 0, then 1 on {hop}, then 2 a moment later
  const moves = [S.at('map'), S.at('hop'), S.at('hop', 55)];
  let k = 0;
  moves.forEach((m, i) => { if (S.f >= m) k = i; });
  const routeP = S.ease(moves[k], 28, 8);
  const [fx, fy] = FLAGS[k];
  const hopP = k > 0 ? S.sp(moves[k]) : S.sp('map');
  const [px, py] = k > 0 ? FLAGS[k - 1] : FLAGS[0];
  const flagX = lerp(px, fx, hopP), flagY = lerp(py, fy, hopP) - Math.sin(Math.PI * clamp01(hopP)) * 60;
  const cx = (START[0] + fx) / 2 + 80, cy = (START[1] + fy) / 2 - 140;
  const route = `M${START[0]},${START[1]} Q${cx},${cy} ${fx},${fy}`;
  const L = 900;
  // infrastructure blocks land between {stack} and {drain}; each landing costs the tanks a little
  const blocks = ['debug support', 'robustness', 'flexibility'];
  const land = (i: number) => S.at('stack', 70 + i * 28);
  const drop = (i: number) => S.sp(land(i), 0, {damping: 12});
  const cost = blocks.reduce((a, _, i) => a + S.ease('drain', 14, i * 14) * 0.09, 0);
  const base = [0.62, 0.66, 0.6, 0.64, 0.58];
  const level = base.map((b, i) => (i === 3 ? b - cost * 0.4 : i === 4 ? b : b - cost));
  const slosh = base.map(() => (S.on('drain') ? Math.max(0, 1 - (S.f - S.at('drain')) / 60) : 0));
  // progress bar: fills to 99 %, then the 100 % mark slides right twice
  const fill = S.ease('bar', 40);
  const W0 = 680;
  const grow = S.ease('bar', 24, 50) * 130 + S.ease('bar', 24, 90) * 130;
  const W = W0 + grow;
  return (
    <>
      <H color={P.time}>The job keeps moving</H>
      {/* the road map */}
      <In at="map" x={100} y={250} w={880} h={530} from="fade">
        <div style={{width: '100%', height: '100%', borderRadius: 22, background: rgba('#1d3a33', 0.55), border: `2px solid ${rgba(C.teal, 0.35)}`}} />
      </In>
      {S.on('map') ? (
        <Svg>
          {[[150, 330, 960, 360], [300, 760, 940, 700], [430, 270, 560, 770]].map(([a, b, c, d], i) => <line key={i} x1={a} y1={b} x2={c} y2={d} stroke={rgba('#ffffff', 0.06)} strokeWidth={16} strokeLinecap="round" />)}
          <path d={route} fill="none" stroke={C.gold} strokeWidth={7} strokeLinecap="round" strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - routeP)} />
          {k > 0 ? <circle cx={FLAGS[k - 1][0]} cy={FLAGS[k - 1][1]} r={10} fill="none" stroke={rgba(C.green, 0.5)} strokeWidth={3} strokeDasharray="5 5" /> : null}
          <circle cx={START[0]} cy={START[1]} r={12} fill={C.blue} />
          <Flag x={flagX} y={flagY} />
          <text x={START[0] - 30} y={START[1] + 46} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={22}>start</text>
        </Svg>
      ) : null}
      <In at="map" d={10} x={120} y={270} w={600}><T s={26} w={800} c={C.green}>product goals</T></In>
      <Illus x={760} y={740} t="illustration" at="map" />
      {/* the five gauges, small, top right */}
      <In at="map" d={6} x={1150} y={262} w={640} h={260} from="fade">
        <Tanks x={0} y={0} scale={0.6} level={level} cap={base.map(b => b + 0.12)} slosh={slosh} />
      </In>
      {/* the bench and what gets built on it */}
      {S.on('stack') ? (
        <>
          <div style={{position: 'absolute', left: 1180, top: 916, width: 620, height: 16, borderRadius: 8, background: rgba(P.you, 0.3), opacity: S.lin('stack', 10)}} />
          <In at="stack" x={1230} y={836} w={220} h={80} from="pop">
            <BoardIcon x={0} y={0} w={130} h={80} chip />
          </In>
          <In at="stack" d={8} x={1380} y={856} w={240}><T s={22} w={700} c={C.dim}>hacked together</T></In>
          {blocks.map((b, i) => {
            const p = drop(i);
            if (S.f < land(i) - 14) return null;
            const yy = 762 - i * 76;
            return (
              <div key={b} style={{position: 'absolute', left: 1220 + i * 14, top: lerp(yy - 260, yy, clamp01(p)), width: 470, height: 66, opacity: Math.min(1, S.lin(land(i), 8, -14) * 1.5), borderRadius: 14, background: rgba(C.blue, 0.2), border: `3px solid ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 30, color: C.text, boxSizing: 'border-box'}}>{b}</div>
            );
          })}
        </>
      ) : null}
      <In at="drain" d={20} x={1160} y={522} w={680}><T s={24} w={700} c={P.res}>costs development time, RAM, code space and cycles</T></In>
      {/* the development progress bar */}
      {S.on('bar') ? (
        <div style={{position: 'absolute', left: 120, top: 830, opacity: S.lin('bar', 10)}}>
          <div style={{display: 'flex', gap: 30, alignItems: 'baseline', marginBottom: 8}}><T s={24} w={800} c={C.dim}>development</T><span style={{opacity: S.lin('bar', 14, 100), fontFamily: FONT, fontWeight: 800, fontSize: 30, color: C.text}}>rarely ever finished</span></div>
          <div style={{position: 'relative', width: W, height: 34, borderRadius: 17, background: rgba('#ffffff', 0.1), border: `2px solid ${C.line}`}}>
            <div style={{width: fill * 0.99 * W0, height: '100%', borderRadius: 17, background: C.blue}} />
            <div style={{position: 'absolute', left: W - 2, top: -12, width: 4, height: 58, background: C.text}} />
            <div style={{position: 'absolute', left: W - 40, top: -40, fontFamily: MONO, fontWeight: 700, fontSize: 24, color: C.text, whiteSpace: 'nowrap'}}>100 %</div>
            <div style={{position: 'absolute', left: fill * 0.99 * W0 - 70, top: 44, fontFamily: MONO, fontWeight: 700, fontSize: 24, color: C.blue}}>{Math.round(fill * 99)} %</div>
          </div>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0702 Purpose-built, and stuck with it
/** A key whose bitting is a list of cut depths. */
const KeyShape: React.FC<{cuts: number[]; c?: string}> = ({cuts, c = C.gold}) => {
  const step = 34, x0 = 120;
  let d = `M${x0},0`;
  cuts.forEach((h, i) => { d += ` L${x0 + i * step + 10},${h} L${x0 + i * step + 24},${h} L${x0 + (i + 1) * step},0`; });
  d += ` L${x0 + cuts.length * step + 20},10 L${x0 + cuts.length * step + 20},-26 L${x0},-26 Z`;
  return (
    <g>
      <circle cx={50} cy={-8} r={46} fill="none" stroke={c} strokeWidth={14} />
      <rect x={90} y={-26} width={40} height={36} fill={c} />
      <path d={d} fill={c} />
    </g>
  );
};
/** A lock body with a keyway whose pins match cut depths. */
const LockBody: React.FC<{cuts: number[]; c?: string; bad?: boolean}> = ({cuts, c = P.hw, bad}) => (
  <g>
    <rect x={0} y={-90} width={320} height={170} rx={24} fill={P.hwFill} stroke={bad ? P.bad : c} strokeWidth={5} />
    {cuts.map((h, i) => <rect key={i} x={20 + i * 34 + 10} y={-70} width={14} height={50 + h} rx={4} fill={rgba(c, 0.8)} />)}
    <rect x={0} y={-26} width={290} height={36} fill={rgba('#000000', 0.45)} />
  </g>
);
export const S0702: React.FC = () => {
  const S = useS();
  const cutsA = [18, 30, 10, 26, 14, 22];
  const cutsB = [18, 12, 30, 26, 8, 22];
  const swapped = S.on('lock');
  // key slides in and turns; after {lock} it slides in only halfway
  const inA = S.ease('key', 22), turn = S.ease('key', 16, 26);
  const inB = S.ease('lock', 22, 10);
  const lockSwap = S.ease('lock', 14);
  const keyX = swapped ? lerp(-180, 0, inB * 0.45) : lerp(-180, 0, inA);
  const squash = swapped ? 1 : Math.max(0.12, Math.cos(turn * Math.PI * 0.45));
  // the crystal ball: the futures map is wrapped onto a sphere
  const bp = S.sp('ball');
  const fk = S.ease('forks', 18);
  const R = 230, BW = 640, BH = 560, bcx = 1380, bcy = 520;
  const futures = (
    <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 50%, #1b3c6e, #0a1630 70%)'}}>
      <svg width={BW} height={BH} style={{position: 'absolute', transform: 'scaleX(0.57)'}}>
        <path d={`M${BW / 2},${BH / 2 + 130} V${BH / 2 + 50}`} stroke={C.text} strokeWidth={8} strokeLinecap="round" />
        {[[-110, 215, 'new sensor', true], [0, 150, 'lower price', false], [110, 215, 'more features', true]].map(([dx, top, t, lit], i) => {
          const hot = lit && fk > 0;
          const col = hot ? lerp(0, 1, fk) > 0.5 ? C.gold : C.text : rgba(C.text, 0.45);
          return (
            <g key={i}>
              <path d={`M${BW / 2},${BH / 2 + 50} Q${BW / 2 + (dx as number) * 0.3},${BH / 2} ${BW / 2 + (dx as number)},${(top as number) + 20}`} fill="none" stroke={col} strokeWidth={hot ? 10 : 6} strokeLinecap="round" />
              <text x={BW / 2 + (dx as number)} y={(top as number) + 4} textAnchor="middle" fill={col} fontFamily={FONT} fontWeight={800} fontSize={30}>{t as string}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
  return (
    <>
      <H color={C.gold}>Purpose-built, and stuck with it</H>
      {/* key and lock */}
      <In at="key" x={40} y={300} w={1000} h={400} from="fade">
        <svg width={1000} height={400} style={{overflow: 'visible'}}>
          <g transform="scale(1.35)">
          <g transform={`translate(${130 + keyX + 100},150)`}>
            <g transform={`translate(0,-8) scale(1,${squash}) translate(0,8)`}><KeyShape cuts={cutsA} /></g>
          </g>
          <g transform={`translate(380,150)`}>
            <g opacity={1 - lockSwap}><LockBody cuts={cutsA} c={turn > 0.9 && !swapped ? P.ok : P.hw} /></g>
            <g opacity={lockSwap}><LockBody cuts={cutsB} bad={S.on('lock', 30)} /></g>
          </g>
          </g>
        </svg>
      </In>
      <In at="key" d={34} x={90} y={660} w={700}><T s={30} w={700} c={C.green}>✓ built for one application</T></In>
      {swapped ? <In at="lock" d={30} x={90} y={716} w={700}><T s={30} w={700} c={P.bad}>✗ the application changed</T></In> : null}
      <Illus x={90} y={800} t="illustration" at="key" />
      {/* the crystal ball */}
      {S.on('ball') ? (
        <div style={{position: 'absolute', left: bcx - BW / 2, top: bcy - BH / 2, width: BW, height: BH, opacity: Math.min(1, bp * 1.5), transform: `scale(${0.85 + 0.15 * bp})`}}>
          <Fx w={BW} h={BH} effects={[sphere({radius: R, position: [0.5, 0.5], rotationX: -8, rotationY: 0, shading: 0.45, render: 'front'})]}>{futures}</Fx>
          <div style={{position: 'absolute', left: BW / 2 - R, top: BH / 2 - R, width: 2 * R, height: 2 * R, borderRadius: '50%', border: `3px solid ${rgba('#cfe6ff', 0.55)}`, boxShadow: `inset -30px -40px 80px ${rgba('#000000', 0.35)}, 0 0 40px ${rgba('#7fb6ff', 0.25)}`}} />
          <div style={{position: 'absolute', left: BW / 2 - 120, top: BH / 2 - R + 50, width: 80, height: 40, borderRadius: '50%', background: rgba('#ffffff', 0.28), transform: 'rotate(-30deg)'}} />
          <svg width={BW} height={120} style={{position: 'absolute', left: 0, top: BH / 2 + R - 30, overflow: 'visible'}}>
            <path d={`M${BW / 2 - 150},90 Q${BW / 2},30 ${BW / 2 + 150},90 L${BW / 2 + 120},120 L${BW / 2 - 120},120 Z`} fill={P.hwFill} stroke={P.hw} strokeWidth={4} />
          </svg>
        </div>
      ) : null}
      <Illus x={1580} y={280} t="illustration" at="ball" />
      <In at="forks" d={12} x={1130} y={260} w={420}><T s={28} w={800} c={C.gold}>the likely ones</T></In>
      <Foot at="caption" c={C.text} y={900}>“Get out your crystal ball.”</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0801 A jigsaw with a time dimension
const STAGES = ['conception', 'prototyping', 'board bring-up', 'debugging', 'testing', 'release', 'maintenance', 'repeat'];
/** A 3×2 jigsaw whose pieces share one picture. hue shifts the picture; crack draws fault lines. */
const Puzzle: React.FC<{x: number; y: number; s?: number; hue?: number; forced?: number; crack?: number; variant?: number}> = ({x, y, s = 1, hue = 0, forced = 0, crack = 0, variant = 0}) => {
  const PW = 140, PH = 140;
  const sunX = 300 + variant * 22, hillY = 200 - (variant % 3) * 14;
  const picture = (
    <g>
      <rect x={0} y={0} width={420} height={280} fill={`hsl(${210 + hue},55%,32%)`} />
      <circle cx={sunX} cy={70} r={34} fill={`hsl(${45 + hue / 3},95%,65%)`} />
      <path d={`M0,${hillY} Q110,${hillY - 70} 220,${hillY} T420,${hillY - 20} V280 H0 Z`} fill={`hsl(${140 + hue},45%,38%)`} />
      <path d={`M0,250 Q210,${200 + variant * 6} 420,240 V280 H0 Z`} fill={`hsl(${150 + hue},40%,26%)`} />
    </g>
  );
  const pieces = [];
  for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) {
    const i = r * 3 + c;
    const isF = i === 4 && forced > 0;
    const dx = isF ? -26 * forced : 0, dy = isF ? -18 * forced : 0, rot = isF ? 14 * forced : 0;
    pieces.push(
      <g key={i} transform={`translate(${c * PW + dx},${r * PH + dy}) rotate(${rot},${PW / 2},${PH / 2})`}>
        <clipPath id={`pz${i}-${variant}`}><rect x={0} y={0} width={PW} height={PH} rx={6} /></clipPath>
        <g clipPath={`url(#pz${i}-${variant})`}><g transform={`translate(${-c * PW},${-r * PH})`}>{picture}</g></g>
        <rect x={0} y={0} width={PW} height={PH} rx={6} fill="none" stroke={rgba('#0a0f1f', 0.8)} strokeWidth={3} />
        {c < 2 ? <circle cx={PW} cy={PH / 2} r={14} fill="none" stroke={rgba('#0a0f1f', 0.8)} strokeWidth={3} /> : null}
        {r < 1 ? <circle cx={PW / 2} cy={PH} r={14} fill="none" stroke={rgba('#0a0f1f', 0.8)} strokeWidth={3} /> : null}
      </g>,
    );
  }
  const cracks = ['M270,150 L230,120 L205,140 L160,95 L120,110', 'M270,170 L300,215 L340,205 L380,250', 'M250,160 L215,210 L170,230 L140,265'];
  return (
    <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible'}} width={420 * s} height={280 * s} viewBox="0 0 420 280">
      {pieces}
      {crack > 0 ? cracks.map((d, i) => <path key={i} d={d} fill="none" stroke="#f5f0e6" strokeWidth={3} strokeDasharray="300 300" strokeDashoffset={300 * (1 - crack)} />) : null}
    </svg>
  );
};
export const S0801: React.FC = () => {
  const S = useS();
  const forced = S.ease('force', 14);
  const crack = S.ease('force', 30, 12);
  const loop = S.ease('loop', 30);
  // the wipe reveals the stage ring over the narration of the eight stages
  const wipe = S.lin('loop', S.at('flex') - S.at('loop') - 10, 10);
  const stage = Math.min(7, Math.floor(wipe * 8));
  const cx = 960, cy = 585, R = 250;
  const pzS = lerp(1.25, 0.82, loop);
  const pzX = lerp(300, cx - 210 * 0.82, loop), pzY = lerp(370, cy - 140 * 0.82, loop);
  const ring = (
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={rgba(C.teal, 0.5)} strokeWidth={6} />
      {STAGES.map((t, i) => {
        const a = -Math.PI / 2 + (i / 8) * 2 * Math.PI;
        const lx = cx + Math.cos(a) * (R + 10), ly = cy + Math.sin(a) * (R + 10);
        const tx = cx + Math.cos(a) * (R + 40), ty = cy + Math.sin(a) * (R + 40);
        const anchor = Math.abs(Math.cos(a)) < 0.2 ? 'middle' : Math.cos(a) > 0 ? 'start' : 'end';
        const cur = i === stage && wipe > 0 && wipe < 1;
        return (
          <g key={t}>
            <circle cx={lx - Math.cos(a) * 10} cy={ly - Math.sin(a) * 10} r={13} fill={cur ? C.gold : C.teal} />
            <text x={tx} y={ty + 10} textAnchor={anchor} fill={cur ? C.gold : C.text} fontFamily={FONT} fontWeight={800} fontSize={32}>{t}</text>
          </g>
        );
      })}
      <path d={`M${cx + 40},${cy - R - 26} l22,4 l-16,16`} fill="none" stroke={C.teal} strokeWidth={5} />
    </svg>
  );
  return (
    <>
      <H color={C.teal}>A jigsaw with a time dimension</H>
      {/* box lid, top right, fades on {loop} */}
      <In at="puzzle" d={8} x={1240} y={300} w={460} h={360} out="loop">
        <div style={{width: '100%', height: '100%', borderRadius: 18, background: rgba(P.you, 0.08), border: `3px solid ${rgba(P.you, 0.5)}`, padding: 20, boxSizing: 'border-box'}}>
          <T s={24} w={800} c={C.dim}>the picture on the box</T>
          <div style={{position: 'relative', marginTop: 14}}><Puzzle x={0} y={0} s={0.98} /></div>
        </div>
      </In>
      {S.on('force') && !S.on('loop') ? <Mark x={1690} y={270} ok={false} at="force" d={30} s={64} /> : null}
      <In at="puzzle" x={0} y={0} w={1920} h={1080} from="fade">
        <Puzzle x={pzX} y={pzY} s={pzS} forced={S.on('loop') ? forced * (1 - loop) : forced} crack={crack * (1 - loop)} hue={S.on('loop') ? stage * 12 : 0} variant={S.on('loop') ? stage : 0} />
      </In>
      <In at="force" d={20} x={300} y={760} w={700} out="loop"><T s={34} w={800} c={P.bad}>forced pieces: the picture stops matching</T></In>
      {S.on('loop') ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('loop', 10)}}>
          <Fx w={1920} h={1080} effects={wipe < 1 ? [radialWipe({progress: 1 - wipe, center: [cx / 1920, cy / 1080], startAngle: 0, direction: 'counterclockwise', feather: 0.02})] : []}>{ring}</Fx>
        </div>
      ) : null}
      <Illus x={100} y={880} t="illustration" at="puzzle" />
      <Foot at="flex" c={C.green} y={955} s={32}>No single final picture: flexible over the whole life.</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0802 Modules behind interfaces
const HwObj: React.FC<{x: number; y: number; t: string; alt?: boolean}> = ({x, y, t, alt}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 300, height: 110}}>
    <svg width={300} height={120} style={{position: 'absolute', overflow: 'visible'}}>
      {[50, 100, 150, 200, 250].map(px => <rect key={px} x={px - 4} y={-16} width={8} height={18} fill={P.cu} />)}
      <rect x={0} y={0} width={300} height={110} rx={alt ? 54 : 16} fill={P.hwFill} stroke={P.hw} strokeWidth={4} />
    </svg>
    <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 32, color: P.hw}}>{t}</div>
  </div>
);
const ModBox: React.FC<{x: number; y: number; t: string; lid: number; upd?: number; ok?: boolean}> = ({x, y, t, lid, upd = 0}) => {
  const col = upd > 0 ? C.gold : C.blue;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 300, height: 170, borderRadius: 18, border: `3px solid ${col}`, background: rgba(col, 0.12), overflow: 'hidden', boxSizing: 'border-box'}}>
      <T s={28} w={800} c={C.text} center style={{marginTop: 10}}>{t}</T>
      <div style={{position: 'absolute', left: 40, top: 66, width: 220, height: 82, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8}}>
        {Array.from({length: 8}, (_, i) => <div key={i} style={{borderRadius: 6, background: rgba(C.gold, 0.55)}} />)}
      </div>
      <div style={{position: 'absolute', left: 30, top: 56, width: 240, height: 100, borderRadius: 12, background: C.panel2, border: `2px solid ${rgba(C.blue, 0.8)}`, transform: `translateX(${(1 - lid) * 260}px)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 22, color: C.dim}}>data hidden</div>
    </div>
  );
};
export const S0802: React.FC = () => {
  const S = useS();
  const lid = S.ease('mods', 18, 24);
  const swapOut = S.ease('swap', 16), swapIn = S.ease('swap', 18, 16);
  const upd = S.on('swap', 20) && !S.on('ripple', 90) ? 1 : 0;
  const XL = 300, XR = 1200;
  // ripple: rings from the swapped sensor, clipped at the interface bar between the modules
  const rings = [0, 14, 28].map(d => S.lin('ripple', 50, d));
  const barFlash = S.on('ripple', 30) ? Math.max(0, 1 - (S.f - S.at('ripple', 30)) / 40) : 0;
  return (
    <>
      <H color={C.blue}>Modules behind interfaces</H>
      {/* hardware */}
      <In at="hw" x={0} y={0} w={1920} h={1080} from="fade">
        <div style={{position: 'absolute', left: XL - 40 * swapOut, top: 760 + swapOut * 160, opacity: 1 - swapOut}}><HwObj x={0} y={0} t="sensor X" /></div>
        {S.on('swap') ? <div style={{position: 'absolute', left: XL, top: 760 + (1 - swapIn) * 160, opacity: swapIn}}><HwObj x={0} y={0} t="new sensor" alt /></div> : null}
        <HwObj x={XR} y={760} t="channel Y" />
      </In>
      <In at="hw" d={6} x={XL + 320} y={790} w={260}><T s={22} w={700} c={C.dim}>hardware</T></In>
      {/* modules */}
      <In at="mods" x={XL} y={440} w={300} h={170} from="pop"><ModBox x={0} y={0} t="sensor module" lid={lid} upd={upd} /></In>
      <In at="mods" d={8} x={XR} y={440} w={300} h={170} from="pop"><ModBox x={0} y={0} t="comms module" lid={lid} /></In>
      {/* interface bars */}
      {S.on('bars') ? (
        <Svg>
          {[[XL, XR]].map(() => null)}
          {[XL, XR].map((x, i) => {
            const p = S.ease('bars', 16, i * 6);
            return <rect key={i} x={x} y={660} width={300 * p} height={18} rx={9} fill={C.teal} />;
          })}
          <rect x={890} y={440} width={22} height={170 * S.ease('bars', 16, 14)} rx={11} fill={C.teal} style={{filter: barFlash > 0 ? `drop-shadow(0 0 ${20 * barFlash}px ${C.teal})` : undefined}} />
          <Arrow x1={620} y1={525} x2={880} y2={525} at="bars" d={20} color={C.teal} w={5} />
          <Arrow x1={922} y1={525} x2={1182} y2={525} at="bars" d={24} color={C.teal} w={5} />
        </Svg>
      ) : null}
      <In at="bars" d={10} x={820} y={630} w={260}><T s={24} w={800} c={C.teal} center>interface</T></In>
      {/* ripple */}
      {S.on('ripple') ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <clipPath id="rp"><rect x={0} y={250} width={890} height={690} /></clipPath>
          <g clipPath="url(#rp)">
            {rings.map((r, i) => r > 0 && r < 1 ? <circle key={i} cx={XL + 150} cy={815} r={60 + r * 560} fill="none" stroke={C.gold} strokeWidth={6} opacity={1 - r} /> : null)}
          </g>
        </svg>
      ) : null}
      <Mark x={XR + 320} y={460} at="ripple" d={40} s={64} />
      <Mark x={XR + 320} y={770} at="ripple" d={44} s={64} />
      <In at="ripple" d={36} x={XL} y={330} w={600}><T s={32} w={800} c={C.green}>changed here, nowhere else</T></In>
      <Foot at="cut" c={C.text} y={930} s={34}>Cut where parts can change independently.</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0803 Bugs caught early are gifts
const Bug: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible'}} width={80 * s} height={80 * s} viewBox="0 0 80 80">
    {[18, 34, 50].map(yy => <path key={yy} d={`M22,${yy} L6,${yy - 6} M58,${yy} L74,${yy - 6}`} stroke={P.bad} strokeWidth={4} strokeLinecap="round" />)}
    <ellipse cx={40} cy={40} rx={20} ry={28} fill={P.bad} />
    <circle cx={40} cy={12} r={10} fill={P.bad} />
    <line x1={40} y1={18} x2={40} y2={66} stroke={C.bg} strokeWidth={3} />
  </svg>
);
export const S0803: React.FC = () => {
  const S = useS();
  const untie = S.ease('gift', 24, 18);
  const lidUp = S.ease('gift', 16, 40);
  const bugP = S.sp('gift', 50);
  const tagP = S.ease('tag', 70, 6);
  const turn = sm(S.lin('turn', 46, 30));
  const fold = (t: number): [number, number] => [lerp(1.25, -0.45, t), lerp(1.25, -0.45, t)];
  const PW = 640, PH = 430;
  const bow = 'M210,170 C170,110 120,140 160,170 C120,200 170,230 210,170 C250,110 300,140 260,170 C300,200 250,230 210,170';
  const BL = 900;
  return (
    <>
      <H color={C.green}>Bugs caught early are gifts</H>
      {/* the gift */}
      <In at="gift" x={130} y={260} w={420} h={420} from="pop">
        <svg width={420} height={420} style={{overflow: 'visible'}}>
          <rect x={80} y={200} width={260} height={180} rx={10} fill={rgba(C.violet, 0.35)} stroke={C.violet} strokeWidth={4} />
          <rect x={196} y={200} width={28} height={180} fill={rgba(C.gold, 0.85 * (1 - untie))} />
          <g transform={`translate(0,${-lidUp * 90}) rotate(${-lidUp * 12},80,190)`}>
            <rect x={64} y={160} width={292} height={46} rx={10} fill={rgba(C.violet, 0.55)} stroke={C.violet} strokeWidth={4} />
            <rect x={196} y={160} width={28} height={46} fill={rgba(C.gold, 0.85 * (1 - untie))} />
            <path d={bow} fill="none" stroke={C.gold} strokeWidth={8} strokeLinecap="round" strokeDasharray={`${BL} ${BL}`} strokeDashoffset={BL * untie} />
          </g>
        </svg>
        {S.on('gift', 50) ? <div style={{position: 'absolute', left: 170, top: 240, transform: `scale(${bugP}) translateY(${(1 - bugP) * 40}px)`}}><Bug x={0} y={0} s={1} /></div> : null}
      </In>
      <In at="gift" d={52} x={130} y={690} w={420}><T s={30} w={800} c={C.green} center>caught before release</T></In>
      {/* cost timeline */}
      {S.on('tag') ? (
        <>
          <Svg>
            <line x1={140} y1={860} x2={980} y2={860} stroke={C.line} strokeWidth={6} strokeLinecap="round" opacity={S.lin('tag', 10)} />
            {[['writing', 140], ['testing', 420], ['release', 700], ['in the field', 980]].map(([t, x]) => (
              <g key={t as string} opacity={S.lin('tag', 10)}>
                <line x1={x as number} y1={848} x2={x as number} y2={872} stroke={C.dim} strokeWidth={4} />
                <text x={x as number} y={906} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={24}>{t as string}</text>
              </g>
            ))}
          </Svg>
          <div style={{position: 'absolute', left: lerp(140, 930, tagP) - 50, top: 830 - 40 - 30 * tagP, transform: `scale(${1 + 1.0 * tagP})`, transformOrigin: '50% 100%'}}>
            <svg width={100} height={64} style={{overflow: 'visible'}}>
              <path d="M18,6 H92 V58 H18 L2,32 Z" fill={rgba(C.gold, 0.25)} stroke={C.gold} strokeWidth={3} />
              <circle cx={20} cy={32} r={5} fill={C.gold} />
              <text x={58} y={42} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={26}>$</text>
            </svg>
          </div>
          <In at="tag" d={50} x={560} y={300} w={520}><T s={30} w={800} c={C.gold}>the later, the costlier</T></In>
          <Illus x={560} y={350} t="no amounts" at="tag" d={50} />
        </>
      ) : null}
      {/* test page that turns over into documentation */}
      <In at="turn" x={1150} y={280} w={PW} h={PH} from="right">
        <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: '#f4f6fb', padding: '28px 36px', boxSizing: 'border-box', borderLeft: `12px solid ${C.green}`}}>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 24, color: C.green, letterSpacing: 3}}>WHAT IT SHOULD DO</div>
          <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 30, color: '#1a2140', marginTop: 24, lineHeight: 1.4}}>When the log is full, a new message is dropped, and the count stays at the capacity.</div>
        </div>
        {turn < 1 ? (
          <Fx w={PW} h={PH} effects={turn > 0 ? [pageTurn({foldPosition: fold(turn), foldRadius: 70, backPageOpacity: 0.2, paperColor: '#dde2ee'})] : []}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: '#eef1f8', padding: '28px 36px', boxSizing: 'border-box', borderLeft: `12px solid ${C.blue}`}}>
              <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 24, color: C.blue, letterSpacing: 3}}>TEST</div>
              <div style={{fontFamily: MONO, fontSize: 26, color: '#1a2140', marginTop: 18, lineHeight: 1.5, whiteSpace: 'pre'}}>{'test_log_drops_when_full() {\n  fill(log, CAPACITY);\n  add(log, "one more");\n  CHECK(count(log) == CAPACITY);\n}'}</div>
            </div>
          </Fx>
        ) : null}
      </In>
      <Illus x={1150} y={725} t="for example" at="turn" />
      <In at="turn" d={70} x={1150} y={780} w={640}><T s={30} w={800} c={C.green}>tests document the code too</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0804 Comments for future-you
export const S0804: React.FC = () => {
  const S = useS();
  const strike = S.ease('bad', 16, 30);
  const age = S.ease('year', 70);
  const days = Math.round(365 * S.ease('year', 70));
  const typed = '// …what this does, and why';
  const n = Math.floor(S.lin('good', 40, 6) * typed.length);
  const tick = S.on('good', 50);
  const lines: {t: React.ReactNode; k?: string}[] = [
    {t: <span>while (i {'<'} count) {'{'}</span>},
    {t: <span>  total += samples[i];</span>},
    {t: <span>  i++; <span style={{position: 'relative', color: '#6a8a74'}}>// increment the index<span style={{position: 'absolute', left: 0, top: '52%', height: 4, width: `${strike * 100}%`, background: P.bad, borderRadius: 2}} /></span></span>},
    {t: <span>{'}'}</span>},
  ];
  const card = (
    <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: '#e9edf5', boxSizing: 'border-box', padding: '30px 40px'}}>
      <div style={{fontFamily: MONO, fontSize: 30, color: '#1642a8', fontWeight: 800, height: 44, whiteSpace: 'pre'}}>{typed.slice(0, n)}{S.on('good') && n < typed.length && Math.floor(S.f / 8) % 2 === 0 ? '▍' : ''}</div>
      {lines.map((l, i) => <div key={i} style={{fontFamily: MONO, fontSize: 34, color: '#1a2140', lineHeight: 1.55, whiteSpace: 'pre'}}>{l.t}</div>)}
    </div>
  );
  return (
    <>
      <H color={C.blue}>Comments for future-you</H>
      <In at="bad" x={160} y={300} w={900} h={380} from="up">
        <Fx w={900} h={380} effects={age > 0.01 ? [paper({amount: age, colorFront: '#f1e2b8', colorBack: '#e6d3a0', roughness: 0.6, fiber: 0.5, crumples: 0.3 * age, fade: 0.25 * age, seed: 7})] : []}>{card}</Fx>
      </In>
      <In at="bad" d={34} x={160} y={700} w={900}><T s={30} w={800} c={P.bad}>says nothing the code doesn't</T></In>
      {/* a year passes */}
      {S.on('year') ? (
        <div style={{position: 'absolute', left: 1420, top: 270, width: 360, textAlign: 'center', opacity: S.lin('year', 10)}}>
          <div style={{borderRadius: 18, overflow: 'hidden', border: `3px solid ${C.gold}`, background: C.panel2}}>
            <div style={{background: C.gold, color: C.bg, fontFamily: FONT, fontWeight: 800, fontSize: 26, padding: '6px 0', letterSpacing: 2}}>DAYS LATER</div>
            <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 96, color: C.text, lineHeight: 1.3}}>{days}</div>
          </div>
        </div>
      ) : null}
      {S.on('future') ? (
        <div style={{position: 'absolute', left: 1180, top: 0, width: 0, height: 0, opacity: S.lin('future', 12)}}>
          <Figure x={0} y={480} s={1.3} c={C.blue} />
          <div style={{position: 'absolute', left: 150, top: 470, fontFamily: FONT, fontWeight: 800, fontSize: 90, color: tick ? P.ok : C.gold, transform: `scale(${tick ? S.sp('good', 50) : 1})`}}>{tick ? '✓' : '?'}</div>
          <T s={28} w={800} c={C.blue} style={{position: 'absolute', left: -40, top: 720, width: 300, textAlign: 'center'}}>future-you</T>
        </div>
      ) : null}
      <Illus x={160} y={760} t="illustration" at="year" />
      <Foot at="good" d={45} c={C.green} y={890} s={34}>Say what the code does, and why: not how.</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0805 Optimize last
const FUNCS = [
  {t: 'filter()', v: 0.62, note: 'runs constantly'},
  {t: 'parse()', v: 0.18},
  {t: 'log()', v: 0.12},
  {t: 'self_test()', v: 0.05, note: 'runs rarely'},
];
export const S0805: React.FC = () => {
  const S = useS();
  const polish = S.lin('polish', 40, 10);
  const tinyCut = S.ease('polish', 20, 44) * 0.015;
  const shrinkBig = S.ease('shrink', 30, 10) * 0.32;
  const vals = FUNCS.map((f, i) => (i === 3 ? f.v - tinyCut : i === 0 ? f.v - shrinkBig : f.v));
  const total = vals.reduce((a, b) => a + b, 0);
  const X0 = 140, Y0 = 820, BW = 150, GAP = 70, HMAX = 620;
  const outline = S.on('measure');
  const steps = [['make it work', 'steps', 0], ['test it', 'steps', 30], ['measure', 'measure', 0], ['shrink or speed up the big one', 'shrink', 0]] as const;
  return (
    <>
      <H color={C.gold}>Optimize last</H>
      {/* total */}
      <In at="bars" x={X0} y={250} w={880}>
        <T s={24} w={800} c={C.dim}>total time</T>
        <div style={{position: 'relative', width: 880, height: 30, borderRadius: 15, background: rgba('#ffffff', 0.08), marginTop: 6}}>
          <div style={{width: `${total * 100}%`, height: '100%', borderRadius: 15, background: C.gold}} />
        </div>
      </In>
      {/* the chart: time spent per function */}
      {FUNCS.map((f, i) => {
        const p = S.ease('bars', 18, i * 5);
        const h = vals[i] * HMAX * p;
        const x = X0 + i * (BW + GAP);
        const bar = <div style={{position: 'absolute', left: 0, bottom: 0, width: BW, height: Math.max(4, h), borderRadius: 10, background: rgba(C.gold, 0.85), boxShadow: i === 0 && outline ? `0 0 0 6px ${C.text}` : undefined}} />;
        return (
          <div key={f.t} style={{position: 'absolute', left: x, top: Y0 - HMAX, width: BW, height: HMAX, opacity: S.on('bars', i * 5) ? 1 : 0}}>
            {i === 3 ? (
              <Fx x={-20} y={HMAX - 80} w={BW + 40} h={80} effects={polish > 0 && polish < 1 ? [shine({progress: polish, angle: 25, coreIntensity: 0.8, haloIntensity: 0.5})] : []}>
                <div style={{position: 'absolute', left: 20, bottom: 0, width: BW, height: Math.max(4, h), borderRadius: 10, background: rgba(C.gold, 0.85)}} />
              </Fx>
            ) : bar}
            <div style={{position: 'absolute', left: -20, right: -20, top: HMAX + 10, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 24, color: C.text}}>{f.t}</div>
            {f.note ? <div style={{position: 'absolute', left: -30, right: -30, top: HMAX - h - 40, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 22, color: C.dim, opacity: p}}>{f.note}</div> : null}
          </div>
        );
      })}
      <Illus x={X0} y={890} t="time per function: illustration" at="bars" />
      <In at="polish" d={50} x={X0 + 3 * (BW + GAP) - 140} y={660} w={440}><T s={28} w={800} c={P.bad}>polished the wrong one</T></In>
      {/* the order */}
      <div style={{position: 'absolute', left: 1140, top: 330, width: 680}}>
        {steps.map(([t, cue, d], i) => {
          if (!S.on(cue, d)) return null;
          const p = S.sp(cue, d);
          const lit = i === 3 ? S.on('shrink') : i === 2 ? S.on('measure') && !S.on('shrink') : !S.on('measure');
          return (
            <div key={t} style={{display: 'flex', alignItems: 'center', gap: 18, marginBottom: 22, opacity: Math.min(1, p * 1.5), transform: `translateX(${(1 - p) * 40}px)`}}>
              <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: C.bg, background: lit ? C.gold : C.slate, borderRadius: 10, minWidth: 44, textAlign: 'center'}}>{i + 1}</div>
              <T s={34} w={800} c={lit ? C.text : C.dim}>{t}</T>
            </div>
          );
        })}
      </div>
      <Foot at="shrink" d={40} c={C.green} y={900} s={32}>Know where the resources go before tuning.</Foot>
    </>
  );
};
