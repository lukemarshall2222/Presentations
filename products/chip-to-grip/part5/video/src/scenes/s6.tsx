// Scenes for section 6: Senses and smarter control (S6-1 senses for a hand, S6-2 fuzzy logic, S6-3 one neuron)
import React from 'react';
import {radialProgressiveBlur} from '@remotion/effects/radial-progressive-blur';
import {brightness} from '@remotion/effects/brightness';
import {C, FONT, MONO, rgba, useS, In, H, Svg, rnd} from '../kit';
import {Fx, Illus} from '../fx';
import {BotTop, Arr, Sans, Mono, GREY, txt, lerp, clamp01, mix, bell, useFade, useEase} from '../motifs';

const DEG = Math.PI / 180;

// ---------------------------------------------------------------- S6-1 Senses for a hand
export const F20: React.FC = () => {
  const S = useS();
  const fd = useFade(), ez = useEase();
  const slide = ez('s4', 24);
  const squeeze = ez('11.68s', 10) * 6 + ez('20.48s', 10) * 5;
  const slip = ez('17.92s', 14) * 14;
  const bow = ez('24.16s', 18);
  const CX = 640; // gripper centre
  const BW = 150, BT = 520, BHh = 150; // block width, top, height
  const fL = CX - BW / 2 - 40 + squeeze, fR = CX + BW / 2 + squeeze * -1; // finger x (left edge of left finger, left edge of right finger)
  const gridO = fd('5.84s', 10);
  const lit = fd('10.84s', 12);
  const spread = ez('11.68s', 14);
  const rollRot = slip * 22;
  const tri = fd('s4', 14, 10);
  // triangulation geometry
  const E = {x: 1100, y: 900}, b = 110, th = 80;
  const Cm = {x: E.x + b, y: E.y};
  const d = b * Math.tan(th * DEG);
  const spot = {x: E.x, y: E.y - d};
  const beam = S.on('32.64s') ? S.ease('32.64s', 18) : 0;
  const arc = S.on('38.40s') ? S.ease('38.40s', 14) : 0;
  const reading = 1 - 0.35 * ez('26.56s', 16);
  return (
    <>
      <H color={C.amber} at="0.20s">Senses for a hand</H>
      <Svg>
        <g transform={`translate(${-330 * slide}, 0) translate(${CX}, 270) scale(1.5) translate(${-CX}, -270)`} opacity={fd('1.36s', 12) * (1 - 0.3 * slide)}>
          {/* wrist with its force membrane */}
          <rect x={CX - 80} y={290} width={160} height={90} rx={14} fill={rgba(C.violet, 0.25)} stroke={C.violet} strokeWidth={4} />
          {S.on('23.44s') ? <path d={`M${CX - 70},335 Q${CX},${335 + 26 * bow} ${CX + 70},335`} fill="none" stroke={C.amber} strokeWidth={5} opacity={fd('23.44s')} /> : null}
          {/* palm */}
          <rect x={CX - 170} y={380} width={340} height={44} rx={12} fill={rgba(C.violet, 0.35)} stroke={C.violet} strokeWidth={4} />
          {/* block */}
          <rect x={CX - BW / 2} y={BT + slip} width={BW} height={BHh} rx={8} fill={rgba(GREY, 0.35)} stroke={GREY} strokeWidth={4} />
          {/* fingers */}
          {[fL, fR].map((x, i) => (
            <g key={i}>
              <rect x={x} y={424} width={40} height={300} rx={12} fill={rgba(C.violet, 0.35)} stroke={C.violet} strokeWidth={4} />
              {/* pressure grid on the inner face */}
              {gridO > 0 ? Array.from({length: 2 * 9}, (_, k) => {
                const col = k % 2, row = Math.floor(k / 2);
                const dx = i === 0 ? 40 - 10 - col * 14 : 10 + col * 14;
                const y = 440 + row * 30;
                const dist = Math.abs(y - (BT + BHh / 2 + slip * 0.5)) / (60 + 40 * spread);
                const p = lit * clamp01(1.2 - dist) * (y > BT - 10 + slip && y < BT + BHh + 10 + slip ? 1 : 0.15);
                return <circle key={k} cx={x + dx} cy={y} r={5 + 2 * p} fill={mix(rgba(C.amber, 0.25), '#fff2c8', p)} opacity={gridO} />;
              }) : null}
            </g>
          ))}
          {/* slip roller on the left finger */}
          {S.on('14.32s') ? (
            <g opacity={fd('14.32s')} transform={`rotate(${rollRot} ${fL + 40 - 4} ${BT + 40})`}>
              <circle cx={fL + 40 - 4} cy={BT + 40} r={16} fill={rgba(C.amber, 0.4)} stroke={C.amber} strokeWidth={4} />
              <line x1={fL + 36} y1={BT + 40} x2={fL + 36} y2={BT + 26} stroke={C.amber} strokeWidth={4} />
            </g>
          ) : null}
          {S.on('17.92s') ? <Arr x1={CX} y1={BT + BHh + 30} x2={CX} y2={BT + BHh + 30 + 50 * bell(S.lin('17.92s', 40))} c={C.red} w={5} o={1 - fd('20.48s', 10)} /> : null}
          {/* force readout */}
          {S.on('23.44s') ? (
            <g opacity={fd('23.44s')}>
              <rect x={CX + 110} y={300} width={30} height={70} rx={6} fill="none" stroke={C.amber} strokeWidth={3} />
              <rect x={CX + 113} y={300 + 67 - 64 * reading} width={24} height={64 * reading} rx={4} fill={C.amber} />
            </g>
          ) : null}
        </g>
        {/* triangulation */}
        {tri > 0 ? (
          <g opacity={tri}>
            <line x1={E.x - 60} y1={E.y} x2={Cm.x + 60} y2={E.y} stroke={C.dim} strokeWidth={3} />
            <rect x={E.x - 22} y={E.y - 10} width={44} height={30} rx={6} fill={rgba(C.red, 0.3)} stroke={C.red} strokeWidth={3} />
            {beam > 0 ? <line x1={E.x} y1={E.y - 10} x2={E.x} y2={lerp(E.y - 10, spot.y, beam)} stroke={C.red} strokeWidth={4} /> : null}
            {beam >= 1 ? <circle cx={spot.x} cy={spot.y} r={12} fill={C.red} /> : null}
            {S.on('35.36s') ? (
              <g opacity={fd('35.36s')}>
                <rect x={Cm.x - 24} y={Cm.y - 12} width={48} height={34} rx={6} fill={rgba(C.amber, 0.3)} stroke={C.amber} strokeWidth={3} />
                <line x1={Cm.x} y1={Cm.y - 12} x2={spot.x + 6} y2={spot.y + 10} stroke={C.amber} strokeWidth={3} strokeDasharray="10 8" />
                <path d={`M${E.x},${E.y + 40} L${E.x},${E.y + 52} L${Cm.x},${E.y + 52} L${Cm.x},${E.y + 40}`} fill="none" stroke={C.teal} strokeWidth={3} />
                <Mono x={(E.x + Cm.x) / 2} y={E.y + 88} s={30} c={C.teal} a="middle">b</Mono>
              </g>
            ) : null}
            {arc > 0 ? (
              <g>
                <path d={`M${Cm.x - 70},${Cm.y} A70,70 0 0 1 ${Cm.x - 70 * Math.cos(th * arc * DEG)},${Cm.y - 70 * Math.sin(th * arc * DEG)}`} fill="none" stroke={C.teal} strokeWidth={4} />
                <Mono x={Cm.x - 110} y={Cm.y - 40} s={32} c={C.teal}>θ</Mono>
              </g>
            ) : null}
            {S.on('41.12s') ? <Mono x={E.x - 40} y={(E.y + spot.y) / 2} s={34} c={C.red} a="end" o={fd('41.12s')}>d</Mono> : null}
          </g>
        ) : null}
      </Svg>
      {/* what each sensor is */}
      <div style={{position: 'absolute', left: 1050, top: 330, width: 760, opacity: 1 - fd('s4', 12)}}>
        {[['s1', 'tactile', 'a grid of tiny pressure points, like skin'], ['14.32s', 'slip', 'a roller: if the object slides, it turns'], ['23.44s', 'force', 'a membrane in the wrist that bends under load']].map(([k, a, bb]) => S.on(k) ? (
          <div key={a} style={{opacity: fd(k, 12), marginBottom: 34}}>
            <div style={{...txt(38, 800, C.amber)}}>{a}</div>
            <div style={{...txt(30, 600, C.text), whiteSpace: 'normal'}}>{bb}</div>
          </div>
        ) : null)}
      </div>
      {S.on('s4') ? <div style={{position: 'absolute', left: 1380, top: 300, ...txt(34, 800, C.amber), opacity: fd('s4', 12, 10)}}>triangulation</div> : null}
      {S.on('41.12s') ? (
        <div style={{position: 'absolute', left: 1380, top: 420, opacity: fd('41.12s')}}>
          <div style={{...txt(48, 800, C.text, true)}}>d = b tan θ</div>
          <div style={{...txt(30, 600, C.dim, true), marginTop: 14}}>b = 10 cm, θ = 80°</div>
          <div style={{...txt(30, 700, C.green, true), marginTop: 4}}>⇒ d ≈ 57 cm</div>
        </div>
      ) : null}
      {S.on('41.12s') ? <Illus x={1380} y={380} t="for example" /> : null}
      {S.on('24.16s') && !S.on('s4') ? <Illus x={100} y={960} t="sketch" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S6-2 Fairly near: fuzzy logic
const MPX = 170; // px per metre
const near = (m: number) => clamp01((2 - m) / 1.5);

export const F21: React.FC = () => {
  const S = useS();
  const fd = useFade(), ez = useEase();
  const roll = ez('33.84s', 22);
  const RX = 470 + 0.45 * MPX * roll, RY = 590;
  const wallX = 470 + 1.1 * MPX;
  const discIn = fd('2.40s', 12);
  // blur window: 5.68 → 6.40 builds; handover to a plain gradient by "wall" (7.68)
  const blurK = S.on('5.68s') ? S.ease('5.68s', S.at('6.40s') - S.at('5.68s')) : 0;
  const hand = S.on('7.20s') ? S.lin('7.20s', S.at('7.68s') - S.at('7.20s')) : 0;
  const fxOn = S.on('5.68s') && !S.on('7.68s');
  const FB = 1000; // the disc's layer, square, centred on the robot
  const plot = {x: 1120, y: 290, w: 640, h: 330};
  const pm = (m: number, v: number) => [plot.x + (m / 2.5) * plot.w, plot.y + plot.h - v * plot.h];
  const memIn = fd('9.76s', 12), memOut = fd('s3', 14);
  const mk = S.on('10.88s') ? S.ease('10.88s', 20) * 0.6 : 0;
  const flow = S.on('22.24s') ? S.ease('22.24s', 24) : 0;
  const sp = {x: 1120, y: 290, w: 640, h: 330};
  const spm = (m: number, v: number) => [sp.x + (m / 2.5) * sp.w, sp.y + sp.h - v * sp.h];
  const crisp = S.on('27.20s') ? S.ease('27.20s', 16) : 0, slam = S.on('28.40s') ? S.ease('28.40s', 8) : 0, fz = S.on('32.56s') ? S.ease('32.56s', 20) : 0;
  return (
    <>
      <H color={C.amber} at="0.20s">Fairly near: fuzzy logic</H>
      {/* the "near" disc: crisp, then blurred by distance, then a plain gradient of the same shape */}
      {discIn > 0 ? (
        <>
          {hand < 1 ? (
            <Fx x={RX - FB / 2} y={RY - FB / 2} w={FB} h={FB} style={{opacity: discIn * (1 - hand)}} effects={fxOn && blurK > 0.01 ? [radialProgressiveBlur({center: [0.5, 0.5], width: (4 * MPX) / FB, height: (4 * MPX) / FB, start: 0.25, startBlur: 0, endBlur: Math.max(0.5, 110 * blurK)})] : []}>
              <div style={{position: 'absolute', left: FB / 2 - MPX, top: FB / 2 - MPX, width: 2 * MPX, height: 2 * MPX, borderRadius: '50%', background: rgba(C.amber, 0.38), border: `4px solid ${C.amber}`, boxSizing: 'border-box'}} />
            </Fx>
          ) : null}
          {hand > 0 ? <div style={{position: 'absolute', left: RX - 2 * MPX, top: RY - 2 * MPX, width: 4 * MPX, height: 4 * MPX, borderRadius: '50%', opacity: hand, background: `radial-gradient(circle closest-side, ${rgba(C.amber, 0.45)} 0%, ${rgba(C.amber, 0.45)} 25%, ${rgba(C.amber, 0)} 100%)`}} /> : null}
        </>
      ) : null}
      <Svg>
        {discIn > 0 ? <BotTop x={RX} y={RY} s={0.9} o={discIn} /> : null}
        {S.on('7.68s') ? (
          <g opacity={fd('7.68s')}>
            <rect x={wallX} y={RY - 300} width={26} height={600} fill={GREY} />
            <path d={`M${470},${RY + 330} L${470},${RY + 342} L${wallX},${RY + 342} L${wallX},${RY + 330}`} fill="none" stroke={C.text} strokeWidth={3} />
            <Mono x={(470 + wallX) / 2} y={RY + 380} s={28} c={C.text} a="middle">1.1 m</Mono>
          </g>
        ) : null}
        {/* membership plot */}
        {memIn > 0 && memOut < 1 ? (
          <g opacity={memIn * (1 - memOut)}>
            <line x1={plot.x} y1={plot.y + plot.h} x2={plot.x + plot.w} y2={plot.y + plot.h} stroke={C.dim} strokeWidth={3} />
            <line x1={plot.x} y1={plot.y} x2={plot.x} y2={plot.y + plot.h} stroke={C.dim} strokeWidth={3} />
            {[0.5, 1, 1.5, 2].map(m => <Mono key={m} x={pm(m, 0)[0]} y={plot.y + plot.h + 32} s={24} c={C.dim} w={500} a="middle">{`${m}`}</Mono>)}
            <Mono x={plot.x - 12} y={plot.y + 8} s={24} c={C.dim} w={500} a="end">1</Mono>
            <Mono x={plot.x - 12} y={plot.y + plot.h + 8} s={24} c={C.dim} w={500} a="end">0</Mono>
            <Sans x={plot.x + plot.w} y={plot.y + plot.h + 64} s={24} c={C.dim} a="end">distance (m)</Sans>
            <Sans x={plot.x + 10} y={plot.y - 16} s={26} c={C.amber} w={700}>near</Sans>
            <polyline points={[pm(0, 1), pm(0.5, 1), pm(2, 0), pm(2.5, 0)].map(p => p.join(',')).join(' ')} fill="none" stroke={C.amber} strokeWidth={5} />
            {mk > 0 ? (
              <g>
                <line x1={pm(1.1, 0)[0]} y1={pm(1.1, 0)[1]} x2={pm(1.1, 0)[0]} y2={pm(1.1, mk)[1]} stroke={C.text} strokeWidth={4} />
                <circle cx={pm(1.1, mk)[0]} cy={pm(1.1, mk)[1]} r={10} fill={C.text} />
                <line x1={plot.x} y1={pm(1.1, mk)[1]} x2={pm(1.1, mk)[0]} y2={pm(1.1, mk)[1]} stroke={C.text} strokeWidth={2} strokeDasharray="6 6" />
              </g>
            ) : null}
            {S.on('14.48s') ? <Mono x={pm(1.1, 0.6)[0] + 20} y={pm(1.1, 0.6)[1] - 14} s={36} c={C.text} o={fd('14.48s')}>0.6</Mono> : null}
            {S.on('16.08s') ? <Sans x={pm(1.1, 0.6)[0] + 100} y={pm(1.1, 0.6)[1] - 14} s={32} c={C.amber} w={700} it o={fd('16.08s')}>fairly near</Sans> : null}
          </g>
        ) : null}
        {/* 0.6 flowing into the rule */}
        {flow > 0 && flow < 1 ? <circle cx={lerp(pm(1.1, 0.6)[0], 1290, flow)} cy={lerp(pm(1.1, 0.6)[1], 790, flow)} r={14} fill={C.amber} /> : null}
        {/* speed against distance */}
        {S.on('s3') ? (
          <g opacity={fd('s3', 14, 6)}>
            <line x1={sp.x} y1={sp.y + sp.h} x2={sp.x + sp.w} y2={sp.y + sp.h} stroke={C.dim} strokeWidth={3} />
            <line x1={sp.x} y1={sp.y} x2={sp.x} y2={sp.y + sp.h} stroke={C.dim} strokeWidth={3} />
            <Sans x={sp.x + sp.w} y={sp.y + sp.h + 66} s={24} c={C.dim} a="end">distance to the wall (m)</Sans>
            <Sans x={sp.x + 10} y={sp.y - 16} s={26} c={C.text} w={700}>speed</Sans>
            {[0.5, 1, 1.5, 2].map(m => <Mono key={m} x={spm(m, 0)[0]} y={sp.y + sp.h + 32} s={22} c={C.dim} w={500} a="middle">{`${m}`}</Mono>)}
            {crisp > 0 ? <polyline points={[spm(2.5, 0.9), spm(2.5 - 1.5 * crisp, 0.9)].map(p => p.join(',')).join(' ')} fill="none" stroke={C.red} strokeWidth={5} /> : null}
            {slam > 0 ? <line x1={spm(1, 0.9)[0]} y1={spm(1, 0.9)[1]} x2={spm(1, 0.9)[0]} y2={lerp(spm(1, 0.9)[1], spm(1, 0)[1], slam)} stroke={C.red} strokeWidth={5} /> : null}
            {slam > 0 ? <Sans x={spm(1, 0)[0] - 10} y={spm(1, 0.5)[1]} s={24} c={C.red} w={700} a="end">cut-off</Sans> : null}
            {fz > 0 ? <polyline points={Array.from({length: 41}, (_, i) => { const m = 2.5 - 2.5 * (i / 40) * fz; return spm(m, 0.9 * (1 - near(m))).join(','); }).join(' ')} fill="none" stroke={C.green} strokeWidth={6} /> : null}
            {fz > 0.5 ? <Sans x={spm(1.3, 0.5)[0] + 30} y={spm(1.3, 0.5)[1]} s={26} c={C.green} w={700} o={fz}>eases off</Sans> : null}
          </g>
        ) : null}
      </Svg>
      <In at="2.40s" x={470 - 30} y={RY - MPX - 56} out="5.68s"><div style={{...txt(30, 700, C.amber)}}>near</div></In>
      {S.on('2.40s') && !S.on('5.68s') ? <div style={{position: 'absolute', left: 470 + MPX + 16, top: RY - 20, ...txt(26, 600, C.dim), opacity: fd('2.40s')}}>yes inside 1 m, no outside</div> : null}
      {S.on('6.40s') ? <div style={{position: 'absolute', left: 120, top: 250, ...txt(30, 600, C.amber), opacity: fd('6.40s')}}>degrees of truth: fully near at 0.5 m, not at all at 2 m</div> : null}
      {/* the rule card */}
      <In at="18.16s" x={1120} y={720} w={640}>
        <div style={{boxSizing: 'border-box', borderRadius: 18, background: rgba(C.blue, 0.14), border: `3px solid ${C.blue}`, padding: '20px 26px'}}>
          <div style={{...txt(40, 800, C.text)}}>if <span style={{color: C.amber}}>near</span>{flow >= 1 ? <span style={{...txt(30, 700, C.amber, true)}}> (0.6)</span> : null}, then <span style={{color: C.blue}}>slow</span></div>
          <div style={{marginTop: 14, height: 22, borderRadius: 11, background: C.panel, border: `2px solid ${C.blue}`, overflow: 'hidden'}}>
            <div style={{width: `${60 * clamp01((flow - 0.6) / 0.4)}%`, height: '100%', background: C.blue}} />
          </div>
        </div>
      </In>
      {S.on('9.76s') ? <Illus x={1600} y={250} t="for example" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S6-3 One artificial neuron
const INS = [{x: 420, y: 380, v: 0.9, w: 0.8}, {x: 420, y: 560, v: 0.2, w: 0.3}, {x: 420, y: 740, v: 0.6, w: 0.5}];
const SUM = {x: 920, y: 560};
const ACT = {x: 1130, y: 470, w: 330, h: 200};
const OUT = {x: 1640, y: 560};
const sig = (z: number) => 1 / (1 + Math.exp(-z));

export const F22: React.FC = () => {
  const S = useS();
  const fd = useFade(), ez = useEase();
  const ins = fd('5.36s', 12);
  const wl = S.on('8.32s') ? S.ease('8.32s', 16) : 0;
  const glow = S.on('10.24s') ? bell(S.lin('10.24s', 20)) : 0;
  const fl = S.on('12.16s') ? S.ease('12.16s', 24) : -1;
  const thr = fd('15.12s', 10), curve = S.on('18.00s') ? S.ease('18.00s', 16) : 0;
  // the sum's dot slides along the axis from "activation" to "signal."
  const slideP = S.on('18.88s') ? clamp01((S.f - S.at('18.88s')) / (S.at('21.92s') - S.at('18.88s'))) : 0;
  const z = lerp(-6, 6, slideP); // axis value, threshold at 0
  const act = sig(z);
  const fxOn = S.on('18.88s') && !S.on('21.92s');
  const lampOn = S.on('21.92s');
  const field = fd('23.36s', 20);
  const shift = S.on('25.52s') ? S.ease('25.52s', 30) : 0;
  const muscle = S.on('36.48s') ? S.ease('36.48s', 18) : 0;
  const tilt = S.on('39.04s') ? S.ease('39.04s', 12) : 0;
  const wNow = (i: number) => lerp(INS[i].w, [0.4, 0.9, 0.35][i], shift);
  const ax = (zz: number) => ACT.x + ((zz + 6) / 12) * ACT.w;
  const ay = (v: number) => ACT.y + ACT.h - v * ACT.h;
  return (
    <>
      <H color={C.blue} at="0.20s">One artificial neuron</H>
      <Svg>
        {/* the field of many neurons behind */}
        {field > 0 ? (
          <g opacity={0.22 * field}>
            {Array.from({length: 60}, (_, i) => {
              const x = 160 + (i % 12) * 145 + rnd(`fx${i}`) * 40, y = 260 + Math.floor(i / 12) * 150 + rnd(`fy${i}`) * 40;
              const x2 = x + 145, y2 = y + (rnd(`fz${i}`) - 0.5) * 300;
              return (
                <g key={i}>
                  <line x1={x} y1={y} x2={x2} y2={y2} stroke={C.blue} strokeWidth={1 + 5 * Math.abs(Math.sin(i * 1.7 + shift * 3))} />
                  <circle cx={x} cy={y} r={10} fill={C.blue} />
                </g>
              );
            })}
          </g>
        ) : null}
        {/* lines with weights */}
        {INS.map((n, i) => wl > 0 ? (
          <g key={i}>
            <line x1={n.x + 40} y1={n.y} x2={lerp(n.x + 40, SUM.x - 60, wl)} y2={lerp(n.y, SUM.y, wl)} stroke={rgba(C.blue, 0.85)} strokeWidth={4 + 18 * wNow(i) + (i === 0 ? 10 * glow : 0)} strokeLinecap="round" />
            {i === 0 && glow > 0 ? <line x1={n.x + 40} y1={n.y} x2={SUM.x - 60} y2={SUM.y} stroke={rgba('#ffffff', 0.5 * glow)} strokeWidth={28} strokeLinecap="round" /> : null}
            {fl >= 0 && fl < 1 ? <circle cx={lerp(n.x + 40, SUM.x - 60, fl)} cy={lerp(n.y, SUM.y, fl)} r={8 + 10 * n.v * wNow(i)} fill={C.amber} /> : null}
          </g>
        ) : null)}
        {/* the activation axis and curve */}
        {thr > 0 ? (
          <g opacity={thr}>
            <line x1={ACT.x} y1={ACT.y + ACT.h} x2={ACT.x + ACT.w} y2={ACT.y + ACT.h} stroke={C.dim} strokeWidth={3} />
            <line x1={ax(0)} y1={ACT.y + ACT.h - 14} x2={ax(0)} y2={ACT.y + ACT.h + 14} stroke={C.red} strokeWidth={5} />
            <Sans x={ax(0)} y={ACT.y + ACT.h + 46} s={26} c={C.red} w={700} a="middle">threshold</Sans>
          </g>
        ) : null}
        {curve > 0 ? <polyline points={Array.from({length: Math.round(60 * curve) + 1}, (_, i) => { const zz = -6 + 12 * (i / 60); return `${ax(zz)},${ay(sig(zz * 1.2))}`; }).join(' ')} fill="none" stroke={C.blue} strokeWidth={5} /> : null}
        {S.on('18.88s') ? <circle cx={ax(z)} cy={ay(sig(z * 1.2))} r={12} fill={C.amber} stroke={C.text} strokeWidth={3} /> : null}
        {S.on('18.88s') ? <circle cx={ax(z)} cy={ACT.y + ACT.h} r={8} fill={C.amber} /> : null}
        <Arr x1={SUM.x + 80} y1={SUM.y} x2={ACT.x - 20} y2={SUM.y} c={C.slate} w={4} o={thr} />
        <Arr x1={ACT.x + ACT.w + 20} y1={SUM.y} x2={OUT.x - 80} y2={SUM.y} c={C.slate} w={4} o={curve} />
        {lampOn ? <Arr x1={OUT.x + 76} y1={OUT.y} x2={OUT.x + 200} y2={OUT.y} c={C.green} w={6} o={fd('21.92s')} /> : null}
        {/* the muscle signal (sketch) */}
        {muscle > 0 ? (
          <g opacity={muscle}>
            <polyline points={Array.from({length: 80}, (_, i) => `${100 + i * 3.2},${560 + (rnd(`m${i}`) - 0.5) * 90 * (0.4 + Math.sin(i / 9) ** 2)}`).join(' ')} fill="none" stroke={C.amber} strokeWidth={3} />
            {INS.map((n, i) => <Arr key={i} x1={360} y1={560} x2={n.x - 46} y2={n.y} c={rgba(C.amber, 0.7)} w={3} />)}
          </g>
        ) : null}
        {/* the hand at the output */}
        {S.on('39.04s') ? (
          <g opacity={fd('39.04s', 6)} transform={`rotate(${-20 * tilt} ${OUT.x} ${OUT.y + 330})`}>
            <rect x={OUT.x - 40} y={OUT.y + 240} width={80} height={90} rx={20} fill={rgba(GREY, 0.3)} stroke={GREY} strokeWidth={4} />
            {[0, 1, 2, 3].map(k => <rect key={k} x={OUT.x - 38 + k * 20} y={OUT.y + 180} width={16} height={64} rx={8} fill={rgba(GREY, 0.3)} stroke={GREY} strokeWidth={3} />)}
          </g>
        ) : null}
      </Svg>
      {/* inputs */}
      {INS.map((n, i) => (
        <div key={i} style={{position: 'absolute', left: n.x - 46, top: n.y - 46, width: 92, height: 92, borderRadius: 46, boxSizing: 'border-box', background: rgba(C.amber, 0.2), border: `4px solid ${C.amber}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: ins, ...txt(34, 700, C.text, true)}}>
          x<sub style={{fontSize: 22, color: C.text}}>{i + 1}</sub>
        </div>
      ))}
      {INS.map((n, i) => <div key={i} style={{position: 'absolute', left: n.x - 26, top: n.y - 92, ...txt(30, 700, C.amber, true), opacity: ins}}>{n.v.toFixed(1)}</div>)}
      {INS.map((n, i) => wl > 0 ? (
        <div key={i} style={{position: 'absolute', left: lerp(n.x, SUM.x, 0.45) - 34, top: lerp(n.y, SUM.y, 0.45) - 58, ...txt(28, 700, C.blue, true), opacity: wl, padding: '2px 12px', borderRadius: 999, background: C.panel2, border: `2px solid ${C.blue}`}}>w<sub style={{fontSize: 18, color: C.blue}}>{i + 1}</sub></div>
      ) : null)}
      {S.on('10.24s') ? <div style={{position: 'absolute', left: 520, top: 260, ...txt(26, 600, C.dim), opacity: fd('10.24s') * (1 - fd('s3', 10))}}>thicker line: cares more</div> : null}
      {/* the sum node */}
      {wl > 0 ? (
        <div style={{position: 'absolute', left: SUM.x - 80, top: SUM.y - 64, width: 160, height: 128, borderRadius: 30, boxSizing: 'border-box', background: rgba(C.blue, 0.2), border: `4px solid ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: wl, ...txt(32, 700, C.text, true)}}>
          {fl >= 0.6 ? <span style={{color: C.text}}>Σ w<sub style={{fontSize: 18}}>i</sub> x<sub style={{fontSize: 18}}>i</sub></span> : <span style={{color: C.text}}>Σ</span>}
        </div>
      ) : null}
      {S.on('18.00s') ? <div style={{position: 'absolute', left: ACT.x, top: ACT.y - 60, ...txt(28, 700, C.blue), opacity: fd('18.00s')}}>activation function</div> : null}
      {/* the output lamp: its brightness follows the curve */}
      {S.on('15.12s') ? (
        <Fx x={OUT.x - 80} y={OUT.y - 80} w={160} h={160} effects={fxOn ? [brightness({amount: Math.max(-1, Math.min(1, -0.9 + 0.9 * act))})] : []} style={{opacity: fd('15.12s')}}>
          <div style={{position: 'absolute', left: 10, top: 10, width: 140, height: 140, borderRadius: 70, boxSizing: 'border-box', background: S.on('18.88s') ? '#ffe7a8' : '#3a3528', border: `5px solid ${C.amber}`, boxShadow: lampOn ? `0 0 40px ${rgba('#ffe7a8', 0.7)}` : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(44, 800, S.on('18.88s') ? '#2a2418' : C.text, true)}}>
            {lampOn ? 'y' : ''}
          </div>
        </Fx>
      ) : null}
      {lampOn ? <div style={{position: 'absolute', left: OUT.x - 80, top: OUT.y + 96, width: 160, textAlign: 'center', ...txt(28, 700, C.green), opacity: fd('21.92s')}}>one signal</div> : null}
      {/* example cards */}
      {S.on('26.88s') ? [0, 1, 2, 3].map(k => {
        const p = S.ease('26.88s', 16, k * 5);
        return <div key={k} style={{position: 'absolute', left: 560 + k * 170, top: lerp(1100, 880, p), width: 150, height: 90, borderRadius: 12, background: C.panel2, border: `2px solid ${C.slate}`, ...txt(24, 600, C.dim), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>example</div>;
      }) : null}
      {S.on('36.48s') ? <Illus x={100} y={660} t="sketch" /> : null}
    </>
  );
};
