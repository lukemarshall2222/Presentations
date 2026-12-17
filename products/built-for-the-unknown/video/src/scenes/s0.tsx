// Scenes for section 0: Cold open (S0-1, S0-2)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, Svg} from '../kit';
import {Illus} from '../fx';
import {Lb, Pill, Bot, lerp, clamp01, mix, txt, Draw} from '../motifs';

// S0-1: a tank overflowing past the instruction card's missing line
export const F01: React.FC = () => {
  const S = useS();
  const TX = 700, TW = 420, TT = 380, TB = 800, FULL = 470;
  // water level: rises to the full mark on "exactly" .. "asked.", climbs past it from "scramble", brims on "precisely"
  const rise = S.ease('3.92s', S.at('4.96s') - S.at('3.92s'));
  const climb = S.lin('9.04s', S.at('13.52s') - S.at('9.04s'));
  const lvl = lerp(lerp(TB, FULL, rise), TT, climb);
  const spill = S.ease('13.52s', 46);
  const swing = S.ease('2.72s', 16);
  const shoulder = {x: 470, y: 676};
  const ang = lerp(100, -52, swing) * Math.PI / 180; // degrees from +x, screen coords
  const armL = 340;
  const ax = shoulder.x + armL * Math.cos(ang), ay = shoulder.y + armL * Math.sin(ang);
  const gap = S.ease('7.76s', 14);
  const btn = S.ease('9.04s', 14);
  const pour = S.on('3.92s') && !S.on('13.52s', 40);
  return (
    <>
      <Svg>
        {/* floor */}
        <line x1={100} y1={TB} x2={1820} y2={TB} stroke={C.line} strokeWidth={4} />
        {/* far wall with the stop button */}
        <line x1={1760} y1={300} x2={1760} y2={TB} stroke={C.line} strokeWidth={4} />
        {/* inlet pipe */}
        <path d={`M${TX - 40},${TT - 50} L${TX + 70},${TT - 50} L${TX + 70},${TT - 18}`} fill="none" stroke={C.slate} strokeWidth={10} strokeLinejoin="round" opacity={S.ease('0.32s', 12)} />
        {/* water */}
        {lvl < TB ? <rect x={TX + 4} y={Math.max(TT, lvl)} width={TW - 8} height={TB - Math.max(TT, lvl)} fill={rgba(C.teal, 0.45)} /> : null}
        {pour ? <rect x={TX + 63} y={TT - 18} width={14} height={Math.max(0, lvl - TT + 18)} fill={rgba(C.teal, 0.6)} /> : null}
        {/* overflow: down both walls, then red across the floor */}
        {spill > 0 ? (
          <g>
            <rect x={TX - 10} y={TT} width={10} height={(TB - TT) * clamp01(spill * 2.2)} fill={mix(C.teal, C.red, spill)} opacity={0.8} />
            <rect x={TX + TW} y={TT} width={10} height={(TB - TT) * clamp01(spill * 2.2)} fill={mix(C.teal, C.red, spill)} opacity={0.8} />
            <rect x={TX - 10 - 380 * clamp01(spill * 1.6 - 0.5)} y={TB - 2} width={TW + 20 + 380 * clamp01(spill * 1.6 - 0.5) * 2} height={12} rx={6} fill={C.red} opacity={clamp01(spill * 2 - 0.4)} />
          </g>
        ) : null}
        {/* tank */}
        <g opacity={S.ease('0.32s', 12)}>
          <path d={`M${TX},${TT} L${TX},${TB} L${TX + TW},${TB} L${TX + TW},${TT}`} fill={rgba(C.slate, 0.05)} stroke={rgba(C.slate, 0.8)} strokeWidth={5} />
        </g>
        {/* the full mark */}
        <g opacity={S.ease('3.92s', 10)}>
          <line x1={TX + TW - 120} y1={FULL} x2={TX + TW + 30} y2={FULL} stroke={C.gold} strokeWidth={4} strokeDasharray="12 8" />
          <text x={TX + TW + 44} y={FULL + 10} fill={C.gold} fontFamily={FONT} fontWeight={700} fontSize={30}>full</text>
        </g>
        {/* the robot's arm onto the inlet */}
        <g opacity={S.ease('0.32s', 12)}>
          <line x1={shoulder.x} y1={shoulder.y} x2={ax} y2={ay} stroke={C.blue} strokeWidth={10} strokeLinecap="round" />
          <circle cx={shoulder.x} cy={shoulder.y} r={10} fill={C.bg} stroke={C.blue} strokeWidth={4} />
        </g>
        <g opacity={S.ease('0.32s', 12)}><Bot x={420} y={740} s={1.9} /></g>
        {/* the stop button, out of reach */}
        <g opacity={btn}>
          {btn > 0 ? <circle cx={1700} cy={500} r={58 + 16 * btn} fill={rgba(C.slate, 0.12 * btn)} /> : null}
          <rect x={1740} y={470} width={20} height={60} fill={C.slate} />
          <circle cx={1700} cy={500} r={46} fill={rgba(C.slate, 0.3)} stroke={C.slate} strokeWidth={5} />
          <text x={1700} y={510} textAnchor="middle" fill={C.text} fontFamily={FONT} fontWeight={800} fontSize={28}>stop</text>
          <line x1={TX + TW + 60} y1={600} x2={1620} y2={600} stroke={rgba(C.slate, 0.5)} strokeWidth={3} strokeDasharray="8 10" />
          <text x={(TX + TW + 1620) / 2 + 30} y={586} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontWeight={600} fontSize={26}>out of reach</text>
        </g>
      </Svg>
      {/* the instruction card, clipped to the robot */}
      <In at="1.20s" x={120} y={250} w={480} from="left">
        <div style={{borderRadius: 18, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.1), padding: '20px 28px', boxSizing: 'border-box'}}>
          <div style={{...txt(26, 700, C.gold), letterSpacing: 2, textTransform: 'uppercase'}}>instructions</div>
          <div style={{...txt(42, 700, C.text), marginTop: 8}}>Fill the tank.</div>
          <div style={{height: 62, marginTop: 10, borderRadius: 10, border: gap > 0 ? `3px dashed ${rgba(C.gold, gap)}` : '3px solid transparent', display: 'flex', alignItems: 'center', paddingLeft: 16}}>
            <span style={{...txt(36, 600, rgba(C.gold, 0.75 * gap)), fontStyle: 'italic'}}>…then stop</span>
          </div>
        </div>
      </In>
      {S.on('1.20s') ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><line x1={360} y1={530} x2={400} y2={640} stroke={rgba(C.gold, 0.7 * S.ease('1.20s', 12))} strokeWidth={4} /></svg> : null}
      <Lb at="13.52s" d={14} x={TX + TW + 40} y={724} s={32} c={C.red} it>precisely what you asked for</Lb>
      <Illus x={TX} y={818} at="0.32s" />
      {/* the caption */}
      <Lb at="16.56s" x={0} y={868} w={1920} s={54} wt={800} center>the sorcerer's apprentice problem</Lb>
      {S.on('19.76s') ? <div style={{position: 'absolute', left: 960 - 430 * S.ease('19.76s', 16), top: 940, width: 860 * S.ease('19.76s', 16), height: 4, borderRadius: 2, background: C.gold}} /> : null}
      <Lb at="16.56s" d={8} x={0} y={954} w={1920} s={30} wt={600} c={C.dim} center>Brian Christian, writer</Lb>
    </>
  );
};

// S0-2: a sounding line that finds no bottom; 27 tags into four bins
const ROLES: [string, string][] = [['roboticists', '4.40s'], ['computer scientists', '5.28s'], ['engineers', '6.76s'], ['verification specialists', '7.60s'], ['at least one translator', '10.16s']];
const BINS: [string, string][] = [['models', '28.24s'], ['abstraction', '29.08s'], ['testing', '30.32s'], ['tools', '31.12s']];
export const F02: React.FC = () => {
  const S = useS();
  const LX = 960, LY0 = 360;
  const out4 = S.ease('s4', 20); // line and bins slide down and out
  const topOut = S.ease('s4', 14);
  const drop1 = S.ease('13.12s', 26);
  const pass = S.ease('21.60s', 36);
  const lineEnd = lerp(lerp(LY0, 470, drop1), 1080, pass);
  const floorsO = 1 - S.ease('21.60s', 24, 10);
  const count = S.lin('24.08s', S.at('25.76s') - S.at('24.08s'));
  const n = Math.round(27 * count);
  const binX = (i: number) => 330 + i * 420;
  const BY = 880;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - topOut}}>
        <In at="0.24s" x={100} y={70} from="left"><Pill c={C.slate} s={36}><span style={{fontFamily: MONO}}>2014</span></Pill></In>
        <Lb at="0.24s" d={6} x={260} y={80} s={34} c={C.dim} wt={600}>a working group</Lb>
        {ROLES.map(([t, k], i) => (
          <In key={t} at={k} x={100 + [0, 214, 548, 742, 1126][i]} y={170} from="pop"><Pill c={C.slate} s={30}>{t}</Pill></In>
        ))}
      </div>
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${out4 * 700}px)`, opacity: 1 - out4}}>
        <In at="13.12s" x={LX - 170} y={280} w={340} from="pop"><div style={{textAlign: 'center'}}><Pill c={C.slate} s={32}>mathematicians</Pill></div></In>
        <Svg>
          {drop1 > 0 ? (
            <g>
              <line x1={LX} y1={LY0 - 10} x2={LX} y2={lineEnd} stroke={C.slate} strokeWidth={3} />
              {lineEnd < 1080 ? <path d={`M${LX - 14},${lineEnd} L${LX + 14},${lineEnd} L${LX + 8},${lineEnd + 30} L${LX - 8},${lineEnd + 30} Z`} fill={C.slate} /> : null}
            </g>
          ) : null}
          <g opacity={floorsO}>
            <Draw d={`M300,540 L1400,540`} p={S.ease('16.36s', 16)} c={C.gold} w={4} dash="16 12" />
            <Draw d={`M300,690 L1400,690`} p={S.ease('19.12s', 16)} c={C.gold} w={4} dash="16 12" />
          </g>
          {/* 27 tags rising up the line, then dropping into the bins */}
          {Array.from({length: 27}, (_, i) => {
            if (i >= n) return null;
            const col = i % 3, row = Math.floor(i / 3);
            const px = LX + 40 + col * 30, py = 420 + row * 30;
            const bin = i % 4;
            const kb = BINS[bin][1];
            const fall = S.ease(kb, 20, (i % 7) * 1.2);
            const bx = binX(bin) - 70 + ((i * 37) % 140), by = BY + 40 + ((i * 53) % 30);
            const x = lerp(px, bx, fall), y = lerp(py, by, fall);
            const rise = S.ease('24.08s', 10, i * 0.6);
            return <rect key={i} x={x - 11} y={lerp(1000, y, rise) - 11} width={22} height={22} rx={5} fill={rgba(C.teal, 0.35)} stroke={C.teal} strokeWidth={2.5} transform={`rotate(${fall * ((i * 41) % 50 - 25)} ${x} ${y})`} />;
          })}
          {BINS.map(([t, k], i) => {
            const o = S.ease('s3', 14, i * 3);
            const lit = S.ease(k, 10);
            return (
              <g key={t} opacity={o}>
                <path d={`M${binX(i) - 100},${BY} L${binX(i) - 84},${BY + 96} L${binX(i) + 84},${BY + 96} L${binX(i) + 100},${BY}`} fill={rgba(C.teal, 0.05 + 0.1 * lit)} stroke={mix(C.line, C.teal, lit)} strokeWidth={4} strokeLinejoin="round" />
              </g>
            );
          })}
        </Svg>
        {BINS.map(([t, k], i) => <Lb key={t} at="s3" d={i * 3} x={binX(i) - 160} y={BY - 52} w={320} s={32} c={S.on(k) ? C.teal : C.dim} center>{t}</Lb>)}
        <Lb at="16.36s" x={310} y={490} s={30} c={C.gold} wt={600} it out="21.60s">a space that tames the complexity</Lb>
        <Lb at="19.12s" x={310} y={640} s={30} c={C.gold} wt={600} it out="21.60s">or a proof that none exists</Lb>
        {S.on('24.08s') ? (
          <div style={{position: 'absolute', left: LX + 160, top: 430, opacity: S.ease('24.08s', 8)}}>
            <div style={{...txt(120, 800, C.teal, true), lineHeight: 1}}>{n}</div>
            <div style={{...txt(34, 700, C.text), marginTop: 8}}>open research challenges</div>
          </div>
        ) : null}
        <Illus x={LX - 640} y={380} at="13.12s" />
      </div>
      {/* the road map */}
      <Lb at="32.48s" x={0} y={180} w={1920} s={40} c={C.dim} wt={700} center>today</Lb>
      {[['what verification is', '33.60s'], ['why autonomy breaks it', '35.48s'], ['why we need it anyway', '37.60s']].map(([t, k], i) => (
        <Lb key={t} at={k} x={0} y={300 + i * 150} w={1920} s={72} wt={800} center>{t}</Lb>
      ))}
    </>
  );
};
