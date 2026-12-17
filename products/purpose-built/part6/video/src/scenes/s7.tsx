// Scenes for section 7: Degrade or stop (S7-1 … S7-3)
import React from 'react';
import {turbulentDisplace} from '@remotion/effects/turbulent-displace';
import {C, MONO, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Tx, Layer, CodeCard, Board, Station, Medical, CapLamp, Draw, Tick, Cross, lerp, clamp01, mix, bump, txt, PANEL, CAPOFF} from '../motifs';

// ---------------------------------------------------------------- S7-1: code outlives you, then fails
const BugIcon: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    {[-1, 1].map(k => [-8, 0, 8].map(dy => <line key={`${k}${dy}`} x1={0} y1={dy} x2={k * 18} y2={dy + (dy === 0 ? 0 : dy > 0 ? 6 : -6)} stroke={C.red} strokeWidth={3} strokeLinecap="round" />))}
    <ellipse cx={0} cy={0} rx={10} ry={14} fill={C.red} />
    <circle cx={0} cy={-16} r={6} fill={C.red} />
  </g>
);

export const F24: React.FC = () => {
  const S = useS();
  const pull = S.ease('6.88s', 36);
  const sc = lerp(1, 0.22, pull);
  const failed = S.ease('12.64s', 10);
  const bug = S.ease('14.16s', 10);
  // the turbulence window: 15.28 s to about 16.7 s, back to still before "respond."
  const tw = (S.f - S.at('15.28s')) / (1.42 * 30);
  const tAmt = tw > 0 && tw < 1 ? Math.max(0, 26 * bump(tw)) : 0;
  const fx = tAmt > 0.01 ? [turbulentDisplace({displacement: 'turbulent', amount: tAmt, size: 120, complexity: 2, evolution: (S.f % 360) * 12, seed: 7, pinning: 'all'})] : [];
  const modC = mix(C.blue, C.red, failed);
  const cols = 44, rows = 16;
  const st = S.ease('18.96s', 14);
  const lost = S.ease('24.00s', 8);
  const chartP = S.lin('18.96s', 300);
  const stopP = (24.0 - 18.96) * 30 / 300;
  const med = S.ease('28.40s', 14);
  const medPhase = S.on('32.24s') ? S.at('32.24s') : S.f;
  const alarm = S.on('33.60s') ? (Math.floor((S.f - S.at('33.60s')) / 8) % 2 === 0 ? 1 : 0.35) : 0;
  const tags = S.ease('39.12s', 10);
  const sheet = S.ease('41.20s', 10);
  const years = (n: number) => n;
  void years;
  return (
    <>
      {/* the panel layer: the only turbulentDisplace in the video */}
      <Fx x={160} y={120} w={1600} h={450} effects={fx}>
        <svg width={1600} height={450} style={{position: 'absolute', left: 0, top: 0}}>
          <g transform={`translate(800,215) scale(${sc})`}>
            {/* the widebody panel, hundreds of slots */}
            {pull > 0.02 ? (
              <g opacity={clamp01(pull * 1.6)}>
                <rect x={-22 * 150 - 120} y={-8 * 100 - 110} width={cols * 150 + 120} height={rows * 100 + 120} rx={80} fill={PANEL} stroke={C.slate} strokeWidth={10} />
                {Array.from({length: cols * rows}, (_, i) => {
                  const c = i % cols, r = Math.floor(i / cols);
                  if (c === 22 && r === 8) return null;
                  const x = (c - 22) * 150, y = (r - 8) * 100;
                  const round = (c * 7 + r * 3) % 5 === 0;
                  return round ? <circle key={i} cx={x} cy={y} r={34} fill={CAPOFF} stroke={C.line} strokeWidth={6} /> : <rect key={i} x={x - 60} y={y - 35} width={120} height={70} rx={10} fill={CAPOFF} stroke={C.line} strokeWidth={6} />;
                })}
              </g>
            ) : null}
            {/* the light aircraft's small panel */}
            {pull < 0.98 ? (
              <g opacity={1 - clamp01(pull * 1.4)}>
                <rect x={-470} y={-185} width={680} height={330} rx={40} fill={PANEL} stroke={C.slate} strokeWidth={4} />
                {[[-380, -90], [-260, -90], [-140, -90], [-380, 50], [-260, 50], [-140, 50]].map(([x, y], k) => (
                  <g key={k}>
                    <circle cx={x} cy={y} r={48} fill={CAPOFF} stroke={C.line} strokeWidth={4} />
                    <line x1={x} y1={y} x2={x + 30 * Math.cos(k * 1.3)} y2={y - 30 * Math.abs(Math.sin(k * 1.3 + 0.4))} stroke={C.text} strokeWidth={4} strokeLinecap="round" />
                  </g>
                ))}
                <rect x={60} y={-120} width={110} height={70} rx={10} fill={CAPOFF} stroke={C.line} strokeWidth={4} />
              </g>
            ) : null}
            {/* the module, the same in both */}
            {S.on('2.72s') ? (
              <g opacity={S.ease('2.72s', 8)}>
                <rect x={-60} y={-35} width={120} height={70} rx={10} fill={rgba(modC, 0.3)} stroke={modC} strokeWidth={lerp(4, 14, pull)} />
                {bug > 0 ? <BugIcon x={0} y={0} s={lerp(0.9, 1.4, pull)} o={bug} /> : null}
              </g>
            ) : null}
          </g>
          {/* find it among hundreds, and a close-up */}
          {pull > 0.6 ? (
            <g opacity={clamp01((pull - 0.6) / 0.4)}>
              <circle cx={800} cy={215} r={28} fill="none" stroke={C.gold} strokeWidth={4} />
              <line x1={826} y1={202} x2={1180} y2={110} stroke={C.gold} strokeWidth={3} />
              <rect x={1180} y={40} width={300} height={150} rx={16} fill="#0f1218" stroke={C.gold} strokeWidth={3} />
              <rect x={1250} y={80} width={160} height={80} rx={12} fill={rgba(modC, 0.3)} stroke={modC} strokeWidth={4} />
              <text x={1330} y={70} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={22} fontWeight={700}>same module</text>
              {bug > 0 ? <BugIcon x={1330} y={122} s={1.1} o={bug} /> : null}
            </g>
          ) : null}
        </svg>
      </Fx>
      <Lb at="2.72s" out="6.88s" x={560} y={580} w={800} s={32} c={C.dim} wt={600} center>written at a small start-up</Lb>
      <Lb at="6.88s" d={20} out="15.28s" x={560} y={580} w={800} s={32} c={C.dim} wt={600} center>a very large company</Lb>
      <Lb at="15.28s" out="17.68s" x={560} y={580} w={800} s={32} c={C.red} wt={700} center>or from the world around it</Lb>
      {/* year marks */}
      <Layer o={1 - S.ease('s2', 12)}>
        {S.on('5.04s') ? <line x1={240} y1={660} x2={1680} y2={660} stroke={C.line} strokeWidth={3} opacity={S.ease('5.04s', 8)} /> : null}
        {Array.from({length: 16}, (_, i) => {
          const k = i < 10 ? '5.04s' : '9.84s';
          const d = (i < 10 ? i : i - 10) * 3;
          return S.on(k, d) ? <line key={i} x1={300 + i * 88} y1={642} x2={300 + i * 88} y2={678} stroke={C.gold} strokeWidth={5} strokeLinecap="round" opacity={S.ease(k, 6, d)} /> : null;
        })}
        {S.on('5.04s', 30) ? <Tx x={300 + 9 * 88} y={716} s={26} c={C.gold} w={700} o={S.ease('5.04s', 8, 30)}>a decade</Tx> : null}
      </Layer>
      {/* degrade: the sensor station */}
      <Layer o={st}>
        {st > 0 ? <Station x={330} y={800} s={0.9} stopped={[0, lost, 0]} phase={S.f} /> : null}
        {st > 0 ? (
          <g>
            <rect x={600} y={690} width={300} height={200} rx={14} fill="#0f1218" stroke={C.line} strokeWidth={2.5} />
            {[0, 1, 2].map(i => {
              const end = i === 1 ? Math.min(chartP, stopP) : chartP;
              const pts: string[] = [];
              for (let k = 0; k <= 40 * end; k++) pts.push(`${620 + 260 * k / 40},${730 + i * 55 + 10 * Math.sin(k * 0.9 + i * 2)}`);
              return pts.length > 1 ? <polyline key={i} points={pts.join(' ')} fill="none" stroke={i === 1 && lost > 0 ? C.red : C.gold} strokeWidth={3} /> : null;
            })}
          </g>
        ) : null}
        {lost > 0 ? <Cross x={398} y={713} s={0.9} p={lost} /> : null}
      </Layer>
      {S.on('25.52s') ? <div style={{position: 'absolute', left: 660, top: 640, padding: '2px 14px', borderRadius: 10, border: `2px solid ${C.slate}`, background: rgba(C.slate, 0.18), ...txt(26, 700, C.slate), opacity: S.ease('25.52s', 8)}}>degraded</div> : null}
      <Lb at="18.96s" x={600} y={898} w={300} s={28} c={C.text} center>degrade</Lb>
      {/* stop: the medical device */}
      <Layer o={med}>
        {med > 0 ? <Medical x={1380} y={780} s={0.95} phase={medPhase * 2} halt={S.ease('32.24s', 10) * 0.45} alarm={alarm} /> : null}
        {S.on('31.36s') ? <Cross x={1470} y={770} s={1} p={S.ease('31.36s', 8)} /> : null}
      </Layer>
      <Lb at="28.40s" x={1230} y={898} w={300} s={28} c={C.text} center>stop, raise the alarm</Lb>
      {/* either way, fail safely */}
      {S.on('36.00s') ? (
        <div style={{position: 'absolute', left: 560, top: 956, width: 800, height: 46, borderRadius: 12, background: rgba(C.green, 0.18), border: `2.5px solid ${C.green}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(28, 800, C.green), opacity: S.ease('36.00s', 10), transform: `scaleX(${lerp(0.4, 1, S.ease('36.00s', 14))})`}}>either way, fail safely</div>
      ) : null}
      {S.on('37.76s') ? <div style={{position: 'absolute', left: 1600, top: 670, padding: '4px 16px', borderRadius: 10, border: `2.5px solid ${C.gold}`, background: rgba(C.gold, 0.14), ...txt(28, 700, C.gold), opacity: S.ease('37.76s', 8)}}>per product</div> : null}
      {/* per subsystem: tags on the station's sensors, pinned to a design sheet */}
      {sheet > 0 ? <div style={{position: 'absolute', left: 90, top: 650, width: 200, height: 270, borderRadius: 10, background: rgba(C.text, 0.06), border: `2px solid ${C.slate}`, opacity: sheet}}><div style={{position: 'absolute', left: 0, right: 0, top: 230, textAlign: 'center', ...txt(24, 700, C.dim)}}>design</div></div> : null}
      {tags > 0 ? ['degrade', 'degrade', 'stop'].map((t, i) => (
        <div key={i} style={{position: 'absolute', left: lerp(170, 110, sheet), top: 681 + i * 63, width: 150, height: 40, borderRadius: 8, border: `2px solid ${i === 2 ? C.red : C.slate}`, background: rgba(i === 2 ? C.red : C.slate, 0.16), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(24, 700, i === 2 ? C.red : C.text), opacity: tags}}>
          {sheet > 0.5 ? <span style={{position: 'absolute', left: -6, top: -6, width: 12, height: 12, borderRadius: 6, background: C.gold}} /> : null}
          {t}
        </div>
      )) : null}
      {tags > 0 ? <Illus x={90} y={598} at="39.12s" t="for example" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S7-2: handle, return, check
const BOXES = [{t: 'caller', y: 210}, {t: 'caller', y: 450}, {t: 'function', y: 690}];
const BXX = 160, BW = 560, BH = 170, PX = BXX + 440;

export const F25: React.FC = () => {
  const S = useS();
  const ports = S.ease('2.80s', 10);
  const vx = kfv(S);
  const pop = S.ease('11.52s', 10), rise1 = S.ease('12.92s', 18);
  const catchP = S.ease('14.24s', 8);
  const ghost = S.ease('15.44s', 24);
  const rise2 = S.ease('16.48s', 18);
  const tokY = lerp(lerp(lerp(BOXES[2].y - 12, BOXES[2].y - 60, pop), BOXES[1].y - 12, rise1), BOXES[0].y - 12, rise2);
  const half1 = S.ease('20.88s', 10), half2 = S.ease('23.16s', 10);
  const testDim = S.ease('25.44s', 10), tag = S.ease('27.12s', 10), tagLit = S.ease('30.00s', 8);
  return (
    <>
      {BOXES.map((b, i) => (
        <div key={i} style={{position: 'absolute', left: BXX, top: b.y, width: BW, height: BH, borderRadius: 18, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.1), opacity: S.ease('0.56s', 10, i * 4)}}>
          <div style={{position: 'absolute', left: 26, top: 16, ...txt(30, 700, C.text)}}>{i === 0 ? 'caller' : i === 1 ? 'caller' : 'function'}</div>
        </div>
      ))}
      <Layer>
        {/* the error ports, one per box, all the same */}
        {BOXES.map((b, i) => {
          const hit = i === 1 ? bump(S.lin('14.24s', 16)) : 0;
          const lit = Math.max(ports * (1 - S.ease('2.80s', 12, 30) * 0.6), hit);
          return S.on('0.56s', i * 4) ? (
            <g key={i}>
              {lit > 0 ? <rect x={PX - 10} y={b.y - 24} width={100} height={44} rx={10} fill={rgba(C.red, 0.25 * lit)} /> : null}
              <rect x={PX} y={b.y - 14} width={80} height={24} rx={6} fill={mix(CAPOFF, C.red, lit * 0.8)} stroke={mix(C.slate, C.red, lit)} strokeWidth={3} />
            </g>
          ) : null;
        })}
        {/* the rail with an end stop at each end, inside the bottom box */}
        {S.on('4.48s') ? (
          <g opacity={S.ease('4.48s', 8)}>
            <line x1={240} y1={790} x2={600} y2={790} stroke={C.slate} strokeWidth={6} strokeLinecap="round" />
            {[240, 600].map(x => <rect key={x} x={x - 6} y={760} width={12} height={60} rx={4} fill={C.text} />)}
            <circle cx={vx} cy={790} r={20} fill={rgba(C.lilac, 0.35)} stroke={C.lilac} strokeWidth={4} />
            {vx > 600 ? <Tx x={vx} y={752} s={24} c={C.red} w={700}>!</Tx> : null}
          </g>
        ) : null}
        {/* the error token, popping out and handed up */}
        {S.on('11.52s') ? (
          <g>
            <rect x={PX + 4} y={tokY - 50} width={72} height={40} rx={10} fill={rgba(C.red, 0.35)} stroke={C.red} strokeWidth={3} />
            <Tx x={PX + 40} y={tokY - 22} s={24} c={C.text} w={800} mono>err</Tx>
          </g>
        ) : null}
        {S.on('15.44s') ? (
          <g opacity={1 - ghost} transform={`translate(${PX + 40 + 120 * ghost},${BOXES[1].y - 30}) scale(${1 + 0.4 * ghost})`}>
            <rect x={-36} y={-20} width={72} height={40} rx={10} fill={rgba(C.red, 0.2)} stroke={C.red} strokeWidth={2} strokeDasharray="6 4" />
          </g>
        ) : null}
        {catchP > 0 ? null : null}
      </Layer>
      <Lb at="2.80s" x={BXX + BW + 60} y={194} s={28} c={C.red} wt={700} out="11.52s">one way, everywhere</Lb>
      <Lb at="8.76s" x={BXX + 30} y={866} s={24} c={C.lilac} wt={600} mono>log: value out of range, fixed</Lb>
      <Lb at="15.44s" x={BXX + BW + 60} y={BOXES[1].y - 40} s={28} c={C.dim} wt={700}>handle it here…</Lb>
      <Lb at="16.48s" x={BXX + BW + 60} y={BOXES[0].y - 40} s={28} c={C.dim} wt={700}>…or pass it up</Lb>
      {/* the rule card */}
      {S.on('18.24s') ? (
        <div style={{position: 'absolute', left: 900, top: 520, width: 900, padding: '26px 34px', boxSizing: 'border-box', borderRadius: 18, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.08), opacity: S.ease('18.24s', 10), display: 'flex', gap: 18, alignItems: 'center', flexWrap: 'wrap'}}>
          <span style={{...txt(34, 800, mix(C.dim, C.text, half1))}}>not worth checking</span>
          <span style={{...txt(34, 800, C.gold)}}>⇒</span>
          <span style={{...txt(34, 800, mix(C.dim, C.text, half2))}}>not worth returning</span>
        </div>
      ) : null}
      {/* a code only for testing */}
      {S.on('24.40s') ? (
        <div style={{position: 'absolute', left: 900, top: 720, opacity: S.ease('24.40s', 10)}}>
          {['ERROR_A', 'ERROR_B', 'ERROR_C'].map((t, i) => (
            <div key={t} style={{display: 'flex', alignItems: 'center', gap: 20, height: 60}}>
              <span style={{...txt(30, 700, i === 2 ? mix(C.text, C.slate, testDim) : C.text, true), opacity: i === 2 ? 1 - 0.45 * testDim : 1}}>{t}</span>
              {i === 2 && tag > 0 ? <span style={{padding: '4px 14px', borderRadius: 10, border: `2px solid ${mix(C.slate, C.green, tagLit)}`, background: rgba(mix(C.slate, C.green, tagLit), 0.14), ...txt(26, 600, mix(C.dim, C.green, tagLit), true), opacity: tag, transform: `translateX(${(1 - tag) * 40}px)`}}>// test only: for assert()</span> : null}
            </div>
          ))}
        </div>
      ) : null}
      <Illus x={1600} y={732} at="24.40s" t="for example" />
    </>
  );
};
/** The value on the rail: in the middle, past the right stop, pushed back against it. */
const kfv = (S: ReturnType<typeof useS>) => {
  let v = 420;
  v = lerp(v, 680, S.ease('6.88s', 16));
  v = lerp(v, 578, S.ease('8.76s', 12));
  return v;
};

// ---------------------------------------------------------------- S7-3: ways to assert
const OUT = ['console', 'log', 'breakpoint', 'I/O pin, LED'];
const ox = (i: number) => 560 + i * 310;
const OY = 560;

export const F26: React.FC = () => {
  const S = useS();
  const leads = S.ease('6.72s', 16);
  const phase1 = 1 - S.ease('27.04s', 14);
  const fireK = ['8.72s', '10.48s', '11.60s', '13.76s'];
  const gapW = 170 * S.ease('17.68s', 14);
  const shifted = S.ease('19.44s', 10);
  const hair = 6 * S.ease('21.04s', 8);
  const unclip = S.ease('24.08s', 14);
  const spelled = ['30.88s', '31.60s', '32.30s'];
  const pcY = S.on('35.92s') ? 1 : S.lin('34.56s', Math.round((35.92 - 34.56) * 30));
  const ledLit = S.ease('15.28s', 8);
  const pin = S.ease('13.76s', 8);
  return (
    <>
      {/* phase 1: assert and its four outlets */}
      {phase1 > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: phase1}}>
          <div style={{position: 'absolute', left: 100, top: 440, width: 380, height: 100, borderRadius: 16, background: '#0f1218', border: `2px solid ${rgba(C.blue, 0.5)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(34, 700, C.text, true)}}>
            assert(<span style={{color: S.on('5.12s') ? C.red : C.text}}>x</span>);
          </div>
          <Layer>
            {OUT.map((_, i) => {
              const sx = 480, sy = i === 3 ? lerp(490, 530, unclip) : 490;
              const ex = ox(i) + 135, ey = OY;
              const d = `M${sx + (i === 3 ? 30 * unclip : 0)},${sy} C${sx + 200},${sy} ${ex},${ey - 160} ${ex},${ey}`;
              return <Draw key={i} d={d} p={leads} c={i === 3 && unclip > 0 ? mix(C.copper, C.teal, unclip) : C.copper} w={4} len={1600} />;
            })}
            {unclip > 0 ? <circle cx={480} cy={490} r={8} fill={C.copper} /> : null}
            {/* outlets */}
            {OUT.map((t, i) => {
              const on = S.on(fireK[i]);
              const fire = i === 1 ? Math.max(S.ease(fireK[i], 8), bump(S.lin('17.68s', 20))) : i === 3 ? Math.max(pin, bump(S.lin('21.04s', 20))) : S.ease(fireK[i], 8);
              return (
                <g key={i} opacity={leads}>
                  <rect x={ox(i)} y={OY} width={270} height={200} rx={16} fill={PANEL} stroke={on ? mix(C.line, C.copper, fire) : C.line} strokeWidth={3} />
                  <Tx x={ox(i) + 135} y={OY + 244} s={28} c={on ? C.text : C.dim} w={700}>{t}</Tx>
                  {i === 0 && on ? <g opacity={S.ease(fireK[0], 8)}><rect x={ox(0) + 20} y={OY + 30} width={230} height={140} rx={8} fill="#0b0d12" /><Tx x={ox(0) + 40} y={OY + 80} s={22} c="#cfd6c6" w={500} mono a="start">assert failed:</Tx><Tx x={ox(0) + 40} y={OY + 112} s={22} c="#cfd6c6" w={500} mono a="start">x</Tx></g> : null}
                  {i === 1 && on ? <g opacity={S.ease(fireK[1], 8)}>{[0, 1, 2].map(k => <rect key={k} x={ox(1) + 30} y={OY + 50 + k * 40} width={k === 2 ? 210 * S.ease(fireK[1], 14) : 210} height={14} rx={7} fill={k === 2 ? C.gold : rgba(C.slate, 0.4)} />)}</g> : null}
                  {i === 2 && on ? <g opacity={S.ease(fireK[2], 8)}><polygon points={Array.from({length: 8}, (_, k) => { const a = (22.5 + k * 45) * Math.PI / 180; return `${ox(2) + 135 + 70 * Math.cos(a)},${OY + 100 + 70 * Math.sin(a)}`; }).join(' ')} fill={C.red} /><Tx x={ox(2) + 135} y={OY + 110} s={28} c={C.text} w={800} mono>BKPT</Tx></g> : null}
                  {i === 3 && on ? (
                    <g>
                      <polyline points={`${ox(3) + 24},${OY + 150} ${ox(3) + 70},${OY + 150} ${ox(3) + 70},${lerp(OY + 150, OY + 110, pin)} ${ox(3) + 120},${lerp(OY + 150, OY + 110, pin)}`} fill="none" stroke={C.copper} strokeWidth={4} />
                      <CapLamp x={ox(3) + 140} y={OY + 40} w={110} h={70} c={C.red} lit={ledLit} label="LED" s={24} />
                    </g>
                  ) : null}
                </g>
              );
            })}
            {/* the tick row: the code running */}
            {S.on('s2') ? (
              <g opacity={S.ease('s2', 10)}>
                {Array.from({length: 30}, (_, k) => {
                  let x = 560 + k * 40;
                  if (k >= 11) x += gapW;
                  if (k >= 24) x += hair;
                  if (x > 1800) return null;
                  const after = k >= 11 && shifted > 0;
                  return <line key={k} x1={x} y1={330} x2={x} y2={380} stroke={after ? mix(C.gold, C.copper, shifted) : C.gold} strokeWidth={5} strokeLinecap="round" />;
                })}
                {gapW > 2 ? <rect x={560 + 10 * 40 + 14} y={340} width={gapW + 12} height={30} rx={6} fill={rgba(C.copper, 0.25)} stroke={C.copper} strokeWidth={2} /> : null}
              </g>
            ) : null}
          </Layer>
          <Lb at="17.68s" x={860} y={262} w={420} s={28} c={C.copper} center>printing takes time</Lb>
          <Lb at="21.04s" x={1450} y={262} w={360} s={28} c={C.green} center>almost free</Lb>
          <Lb at="24.08s" x={ox(3)} y={OY + 270} w={270} s={28} c={C.teal} center>separable</Lb>
        </div>
      ) : null}
      {/* phase 2: the macro, compiled in */}
      <CodeCard x={100} y={200} w={900} s={28} at="27.04s" lines={[
        {t: '#define BKPT() __asm__("BKPT")', g: 'b'},
        {t: '// or, on other processors:', g: '', f: true},
        {t: '#define BKPT() __asm__("bkpt #0")', g: '', f: !S.on(spelled[1])},
        {t: '#define BKPT() __asm__("break")', g: '', f: !S.on(spelled[2])},
      ]} hl={i => (i === 0 ? S.ease(spelled[0], 8) * (1 - S.ease(spelled[1], 8)) : i === 2 ? S.ease(spelled[1], 8) * (1 - S.ease(spelled[2], 8)) : i === 3 ? S.ease(spelled[2], 8) : 0)} hc={() => C.gold} />
      <Lb at="27.04s" d={10} x={1040} y={286} s={28} c={C.dim} wt={600} it>on other processors</Lb>
      {/* phase 3: a debugger attached, the processor stops right there */}
      <CodeCard x={100} y={560} w={520} s={28} at="33.52s" lines={[{t: 'read(&x);', g: 'b'}, {t: 'if (!x) BKPT();', g: 'b'}, {t: 'use(x);', g: 'b'}]}
        hl={i => (i === 1 ? S.ease('35.92s', 8) : 0)} hc={() => C.red} />
      {S.on('34.56s') ? (
        <Layer>
          <path d={`M90,${lerp(560 + 38, 560 + 38 + 42, pcY)} l-30,-16 l0,32 Z`} fill={S.on('35.92s') ? C.red : C.gold} />
        </Layer>
      ) : null}
      <Illus x={100} y={760} at="33.52s" t="for example" />
      <Layer><Board x={980} y={600} s={0.55} o={S.ease('33.52s', 10)} labels={false} /></Layer>
      {S.on('34.56s') ? (
        <Layer>
          <Draw d={`M1500,540 C1500,600 1430,620 1400,660`} p={S.ease('34.56s', 12)} c={C.slate} w={6} len={300} />
          <rect x={1478} y={500} width={44} height={44} rx={8} fill={C.slate} opacity={S.ease('34.56s', 8)} />
          <Tx x={1600} y={530} s={26} c={C.dim} w={700} a="start" o={S.ease('34.56s', 8)}>debugger</Tx>
        </Layer>
      ) : null}
      {S.on('38.96s') ? (
        <Layer o={S.ease('38.96s', 10)}>
          {[0, 1, 2, 3].map(k => <rect key={k} x={1440 + k * 90} y={780} width={70} height={70} rx={10} fill="none" stroke={C.slate} strokeWidth={3} strokeDasharray="8 6" />)}
          <Tx x={1590} y={892} s={26} c={C.dim} w={700}>hardware breakpoints</Tx>
          {S.on('39.28s') ? <Tx x={1590} y={930} s={26} c={C.green} w={700} o={S.ease('39.28s', 8)}>none used</Tx> : null}
        </Layer>
      ) : null}
      <Illus x={1440} y={720} at="38.96s" t="for example" />
    </>
  );
};
void Tick; void CAPOFF;
