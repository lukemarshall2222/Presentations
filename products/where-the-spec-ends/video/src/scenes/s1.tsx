// Scenes for section 1: Why it's hard
import React from 'react';
import {linearGradientTint} from '@remotion/effects/linear-gradient-tint';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow, Ring, rnd} from '../kit';
import {Fx, Illus} from '../fx';
import {Defs, Cap, Lbl, Sheet, RoverTop, CheckRing, GoldLine, stip, txt, lerp, clamp01, mix, smooth} from '../motifs';

// ---------------------------------------------------------------- F03 · Same input, same output
const Panel: React.FC<{x: number; y: number; w: number; h: number; t: string; children?: React.ReactNode}> = ({x, y, w, h, t, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: C.panel2, border: `2px solid ${C.line}`}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: h + 14, textAlign: 'center', ...txt(30, 700, C.slate)}}>{t}</div>
    {children}
  </div>
);
const DoorSquare: React.FC<{route: 'through' | 'back'; p: number; showOther?: number; o?: number}> = ({route, p, showOther = 0, o = 1}) => {
  const thr = 'M290,380 L290,40';
  const bk = 'M290,380 L290,300 C290,215 400,215 400,300 L400,440';
  return (
    <svg width={580} height={500} style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      <rect x={1} y={1} width={578} height={498} rx={10} fill={C.panel2} stroke={C.line} strokeWidth={2} />
      <rect x={13} y={13} width={554} height={474} rx={4} fill="none" stroke={rgba(C.dim, 0.3)} strokeWidth={1.5} />
      <line x1={20} y1={250} x2={230} y2={250} stroke={C.slate} strokeWidth={14} />
      <line x1={350} y1={250} x2={560} y2={250} stroke={C.slate} strokeWidth={14} />
      <text x={40} y={232} fill={C.dim} fontFamily={FONT} fontWeight={600} fontSize={24}>doorway</text>
      {route === 'through' || showOther > 0 ? <path d={thr} fill="none" stroke={C.blue} strokeWidth={7} strokeLinecap="round" pathLength={1} strokeDasharray={`${route === 'through' ? p : showOther} 1`} /> : null}
      {route === 'back' || showOther > 0 ? <path d={bk} fill="none" stroke={C.blue} strokeWidth={7} strokeLinecap="round" pathLength={1} strokeDasharray={`${route === 'back' ? p : showOther} 1`} /> : null}
      <RoverTop x={290} y={410} a={-90} s={1.1} />
    </svg>
  );
};

export const F03: React.FC = () => {
  const S = useS();
  const clear = S.on('s2') ? S.lin('s2', 12) : 0;
  const PY = 380, PW = 440, PH = 300, PX = [140, 740, 1340];
  const press = S.on('4.04s') ? Math.sin(Math.PI * clamp01(S.lin('4.04s', 10))) : 0;
  const mP = S.on('9.44s') ? S.ease('9.44s', 20) : 0;
  const mStrike = S.on('9.44s', 20) ? S.lin('9.44s', 8, 20) : 0;
  const join = S.on('11.04s') ? S.ease('11.04s', 22) : 0;
  const kx = [PX[0] + 220, PX[1] + 150, PX[2] + 220], ky = [PY + 200, PY + 130, PY + 150];
  // squares
  const sq = S.on('s2') ? S.sp('s2', 6) : 0;
  const rP = S.on('21.52s') ? S.ease('21.52s', 30) : 0;
  const reg = S.on('27.44s') ? smooth(S.lin('27.44s', 24)) : 0;
  const LX = lerp(300, 670, reg), RX = lerp(1040, 670, reg), SY = 300;
  return (
    <>
      <H color={C.slate} at={0}>Same input, same output</H>
      {S.on('s1') && clear < 1 ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('s1', 12) * (1 - clear)}}>
          <Panel x={PX[0]} y={PY} w={PW} h={PH} t="keyboard">
            <div style={{position: 'absolute', left: 30, top: 60, display: 'grid', gridTemplateColumns: 'repeat(5, 66px)', gap: 12}}>
              {['h', 'j', 'k', 'l', ';', 'n', 'm', ',', '.', '/'].map((c, i) => (
                <div key={i} style={{height: 66, borderRadius: 10, background: c === 'k' && press > 0 ? rgba(C.blue, 0.5) : C.panel, border: `2px solid ${c === 'k' && S.on('4.04s') ? C.blue : C.line}`, transform: c === 'k' ? `translateY(${press * 6}px)` : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(34, 700, C.text, true)}}>{c}</div>
              ))}
            </div>
          </Panel>
          <Panel x={PX[1]} y={PY} w={PW} h={PH} t="document">
            {[0, 1].map(i => <div key={i} style={{position: 'absolute', left: 40, top: 50 + i * 40, width: 340 - i * 80, height: 10, borderRadius: 5, background: rgba(C.dim, 0.35)}} />)}
            {S.on('6.00s') ? <div style={{position: 'absolute', left: 130, top: 100, opacity: S.lin('6.00s', 6), ...txt(64, 700, C.text, true)}}>k</div> : null}
          </Panel>
          <Panel x={PX[2]} y={PY} w={PW} h={PH} t="screen">
            <div style={{position: 'absolute', inset: 24, borderRadius: 8, background: '#070b16', border: `2px solid ${C.line}`}} />
            {S.on('8.16s') ? <div style={{position: 'absolute', left: 200, top: 110, opacity: S.lin('8.16s', 6), ...txt(64, 700, C.text, true)}}>k</div> : null}
          </Panel>
          {S.on('9.44s') ? (
            <div style={{position: 'absolute', left: lerp(PX[0] + 200, PX[1] + 250, mP), top: PY + 100, opacity: 0.6, ...txt(64, 700, mStrike > 0 ? C.red : C.dim, true)}}>
              m{mStrike > 0 ? <div style={{position: 'absolute', left: -8, right: -8, top: 40, height: 6, background: C.red, transform: `scaleX(${mStrike})`}} /> : null}
            </div>
          ) : null}
          <Svg>
            {join > 0 ? <path d={`M${kx[0]},${PY + PH + 90} L${kx[2] + 60},${PY + PH + 90}`} stroke={C.teal} strokeWidth={6} pathLength={1} strokeDasharray={`${join} 1`} strokeLinecap="round" /> : null}
            {join > 0 ? [0, 1, 2].map(i => <circle key={i} cx={kx[i]} cy={PY + PH + 90} r={10} fill={C.teal} opacity={join} />) : null}
            <CheckRing x={kx[2] + 110} y={PY + PH + 90} r={38} p={S.on('16.88s') ? S.ease('16.88s', 14) : 0} tick={S.on('16.88s') ? S.lin('16.88s', 8, 12) : 0} />
          </Svg>
          <Lbl at="11.04s" d={10} x={960} y={PY + PH + 130} s={36} c={C.teal} anchor="c" w={700}>same input ⇒ same output</Lbl>
          <Illus x={PX[2] + PW - 200} y={PY - 50} at="s1" />
        </div>
      ) : null}
      {sq > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: Math.min(1, sq * 1.6)}}>
          <div style={{position: 'absolute', left: LX, top: SY}}><DoorSquare route="through" p={rP} /></div>
          <div style={{position: 'absolute', left: RX, top: SY}}><DoorSquare route="back" p={rP} o={reg > 0.98 ? 0 : 1} showOther={0} /></div>
          {reg > 0.98 ? <div style={{position: 'absolute', left: LX, top: SY}}><DoorSquare route="back" p={1} showOther={1} /></div> : null}
          {S.on('23.36s') && reg < 0.5 ? (
            <div style={{position: 'absolute', left: 930, top: 480, opacity: S.lin('23.36s', 10) * (1 - reg * 2)}}>
              <svg width={80} height={60}><line x1={22} y1={8} x2={14} y2={40} stroke={C.text} strokeWidth={6} strokeLinecap="round" /><line x1={50} y1={8} x2={42} y2={40} stroke={C.text} strokeWidth={6} strokeLinecap="round" /></svg>
            </div>
          ) : null}
          <Lbl at="23.36s" x={960} y={830} s={34} c={C.text} italic anchor="c" out="27.44s">looks the same</Lbl>
          <Lbl at="27.44s" d={20} x={960} y={830} s={34} c={C.text} italic anchor="c">is the same: one doorway, two routes</Lbl>
          <Illus x={LX} y={SY - 46} t="sketch" at="s2" />
          <Svg>
            <CheckRing x={670 + 470} y={SY + 330} r={40} p={S.on('34.00s') ? S.ease('34.00s', 12) : 0} q />
          </Svg>
          <Lbl at="34.00s" d={4} x={1300} y={SY + 300} s={30} c={C.teal} italic>check it against what?</Lbl>
          <Lbl at="29.20s" x={1300} y={SY + 60} s={40} w={800} c={C.text}>unpredictable <span style={{color: S.on('31.84s') ? mix(C.text, C.gold, S.lin('31.84s', 10)) : C.text}}>by design</span></Lbl>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- F04 · The lookup table you can't write
const SITS = ['temperature', 'visibility', 'earthquake', 'downpour', 'bystander', 'battery level', 'tire tread', 'worn or blocked sensor'];
const SIT_AT = ['s1', '7.76s', '8.88s', '10.32s', '11.36s', '12.56s', '13.68s', '15.84s'];
export const F04: React.FC = () => {
  const S = useS();
  const away = S.on('s3') ? smooth(S.lin('s3', 20)) : 0;
  const IX = lerp(150, -1000, away), IY = 260, IW = 900, RH = 62;
  // combinations: after "combination", rows keep arriving faster than they can be written
  const cf = S.on('17.44s') ? Math.min(S.f, S.at('19.52s')) - S.at('17.44s') : 0;
  const nCombo = Math.floor(cf / 3);
  const scroll = cf > 0 ? Math.max(0, (8 + nCombo) * RH - 640) : 0;
  const combos = Array.from({length: nCombo}, (_, i) => {
    const k = 2 + (i % 2);
    return Array.from({length: k}, (_, j) => SITS[Math.floor(rnd('c' + i + j) * SITS.length)]).filter((v, j, a) => a.indexOf(v) === j).join(' + ');
  });
  const doIt = S.on('23.68s') && !S.on('24.08s', 6);
  const tableDo = S.on('23.68s') ? 1 : 0;
  // the map frame
  const FX = 820, FY = 330, FW = 900, FH = 560;
  const fIn = S.on('s3') ? S.sp('s3', 10) : 0;
  const topT = S.on('27.12s') ? S.ease('27.12s', 16) : 0, leftT = S.on('27.68s') ? S.ease('27.68s', 16) : 0;
  const litTop = S.on('29.60s') ? S.lin('29.60s', 8) : 0, litLeft = S.on('30.88s') ? S.lin('30.88s', 8) : 0;
  const creep = S.on('33.20s') ? S.ease('33.20s', 60) : 0;
  const moves = ['stop', 'left', 'right', 'back', 'forward'];
  return (
    <>
      <H color={C.slate} at={0}>The lookup table you can't write</H>
      {S.on('5.60s') && away < 1 ? (
        <div style={{position: 'absolute', left: IX, top: IY, width: IW, height: 1080 - IY + 40, opacity: S.lin('5.60s', 10), overflow: 'hidden', borderRadius: '12px 12px 0 0', background: C.panel2, border: `2px solid ${C.line}`}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 64, background: '#283257', display: 'flex', alignItems: 'center', zIndex: 2}}>
            <div style={{width: 560, paddingLeft: 30, ...txt(28, 800, C.dim), letterSpacing: 2, textTransform: 'uppercase'}}>situation</div>
            <div style={{...txt(28, 800, C.dim), letterSpacing: 2, textTransform: 'uppercase'}}>action</div>
          </div>
          <div style={{position: 'absolute', left: 0, top: 70 - scroll, width: IW}}>
            {[...SITS.map((t, i) => ({t, at: SIT_AT[i]})), ...combos.map(t => ({t, at: undefined as string | undefined}))].map((r, i) => {
              if (r.at && !S.on(r.at)) return null;
              return (
                <div key={i} style={{height: RH, display: 'flex', alignItems: 'center', borderBottom: `1.5px solid ${rgba(C.line, 0.8)}`, opacity: r.at ? S.lin(r.at, 6) : 1}}>
                  <div style={{width: 530, paddingLeft: 30, ...txt(i < 8 ? 32 : 26, 600, C.text), overflow: 'hidden'}}>{r.t}</div>
                  <div style={{width: 300, height: 40, borderRadius: 6, border: `2px dashed ${rgba(C.dim, 0.5)}`, background: doIt ? rgba(C.blue, 0.3) : undefined, display: 'flex', alignItems: 'center', paddingLeft: 14, ...txt(26, 700, C.blue)}}>{doIt ? 'do this' : ''}</div>
                </div>
              );
            })}
          </div>
        </div>
      ) : null}
      {S.on('5.60s') && away < 1 ? <Illus x={IX + IW - 200} y={IY - 44} at="5.60s" /> : null}
      {tableDo && away < 1 ? (
        <div style={{position: 'absolute', left: 1200, top: 460, opacity: (1 - away) * S.lin('23.68s', 8)}}>
          <svg width={300} height={160}><RoverTop x={150} y={60} s={1.8} o={0.35} /></svg>
          <div style={{textAlign: 'center', width: 300, ...txt(32, 600, C.dim), fontStyle: 'italic'}}>the table would do</div>
        </div>
      ) : null}
      {fIn > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: Math.min(1, fIn * 1.6), transform: `translateX(${(1 - fIn) * 60}px)`}}>
          <div style={{position: 'absolute', left: FX, top: FY, width: FW, height: FH, borderRadius: 6, background: C.panel2, border: `3px solid ${C.slate}`, overflow: 'hidden'}}>
            <div style={{position: 'absolute', inset: 0, ...stip(1), opacity: creep, WebkitMaskImage: `radial-gradient(ellipse at center, transparent ${lerp(100, 34, creep)}%, black ${lerp(100, 72, creep)}%)`, maskImage: `radial-gradient(ellipse at center, transparent ${lerp(100, 34, creep)}%, black ${lerp(100, 72, creep)}%)`}} />
          </div>
          <Svg>
            {Array.from({length: 9}, (_, i) => <line key={'t' + i} x1={FX + 60 + i * 100} y1={FY - 4} x2={FX + 60 + i * 100} y2={FY - 4 - 26 * topT} stroke={mix(C.violet, '#ffffff', 0.3 * litTop)} strokeWidth={4 + 2 * litTop} />)}
            {moves.map((_, i) => <line key={'l' + i} x1={FX - 4} y1={FY + 70 + i * 105} x2={FX - 4 - 26 * leftT} y2={FY + 70 + i * 105} stroke={mix(C.violet, '#ffffff', 0.3 * litLeft)} strokeWidth={4 + 2 * litLeft} />)}
            {topT > 0 && litTop > 0 ? <rect x={FX - 6} y={FY - 40} width={FW + 12} height={36} rx={6} fill={rgba(C.violet, 0.18 * litTop)} /> : null}
            {litLeft > 0 ? <rect x={FX - 44} y={FY - 6} width={40} height={FH + 12} rx={6} fill={rgba(C.violet, 0.18 * litLeft)} /> : null}
            {S.on('36.56s') ? <RoverTop x={FX + FW / 2} y={FY + FH / 2} s={1.3} a={-30} c={C.blue} o={S.lin('36.56s', 10)} /> : null}
          </Svg>
          <Lbl at="27.12s" x={FX + FW / 2} y={FY - 88} s={30} c={C.violet} anchor="c">what it can sense</Lbl>
          {moves.map((m, i) => <Lbl key={i} at="27.68s" d={i * 3} x={FX - 60} y={FY + 50 + i * 105} s={28} c={C.violet} anchor="r">{m}</Lbl>)}
          <Lbl at="27.68s" x={FX - 60} y={FY - 40} s={28} c={C.violet} anchor="r" w={700}>how it can move</Lbl>
          <Lbl at="30.88s" d={8} x={FX + FW + 30} y={FY + 10} s={30} c={C.violet} italic>stated<br />in advance</Lbl>
          <Lbl at="36.56s" d={6} x={FX + FW / 2} y={FY + FH / 2 + 50} s={30} c={C.blue} anchor="c" italic>the system chooses</Lbl>
          <Lbl at="33.20s" d={20} x={FX + FW + 30} y={FY + FH - 90} s={28} c={C.amber} italic>which goes<br />with which?</Lbl>
          <Illus x={FX + FW - 200} y={FY + FH + 16} at="s3" />
        </div>
      ) : null}
      <Cap at="38.32s" y={950} s={36} c={C.text}>unknown to whoever writes the specification</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F05 · Said in the negative
export const F05: React.FC = () => {
  const S = useS();
  const SX = 220, SY = 270, SW = 1480, SH = 660;
  const HZ = {x: 720, y: 290};
  const RV = {x: 400, y: 290};
  const arrows = [
    {k: '9.36s', t: 'stop', d: `M${RV.x + 70},${RV.y - 40} L${RV.x + 70},${RV.y + 40}`, lx: RV.x + 86, ly: RV.y + 70},
    {k: '10.40s', t: 'left', d: `M${RV.x + 10},${RV.y - 40} C${RV.x + 10},${RV.y - 110} ${RV.x + 60},${RV.y - 150} ${RV.x + 130},${RV.y - 150}`, lx: RV.x + 150, ly: RV.y - 170},
    {k: '11.20s', t: 'right', d: `M${RV.x + 10},${RV.y + 40} C${RV.x + 10},${RV.y + 110} ${RV.x + 60},${RV.y + 150} ${RV.x + 130},${RV.y + 150}`, lx: RV.x + 150, ly: RV.y + 130},
    {k: '11.84s', t: 'back', d: `M${RV.x - 45},${RV.y} L${RV.x - 170},${RV.y}`, lx: RV.x - 200, ly: RV.y - 60},
  ];
  const flick = S.on('21.68s') && !S.on('s3') ? Math.floor((S.f - S.at('21.68s')) / 4) % 4 : -1;
  const arrO = S.on('30.84s') ? 1 - S.lin('30.84s', 14) : 1;
  const strips = [{k: '13.84s', t: 'its goals'}, {k: '15.36s', t: "the robot's state"}, {k: '17.12s', t: 'the world, right now'}];
  const stripOut = S.on('24.72s') ? S.ease('24.72s', 18) : 0;
  const room = S.on('28.64s') ? S.ease('28.64s', 20) : 0;
  // linearGradientTint: 28.64 → 31.92 s, then a plain gradient holds the tinted room
  const fxOn = S.on('28.64s') && !S.on('31.92s');
  const amt = fxOn ? clamp01(S.lin('28.64s', 9)) * 0.6 * (1 - clamp01(S.lin('31.20s', 22))) : 0;
  const hold = S.on('31.20s') ? S.lin('31.20s', 22) : 0;
  const RM = {x: 230, y: 70, w: 1160, h: 450};
  return (
    <>
      <H color={C.violet} at={0}>Said in the negative</H>
      {S.on('2.96s') ? (
        <div style={{position: 'absolute', left: SX, top: SY, width: SW, height: SH, opacity: S.lin('2.96s', 12)}}>
          <Fx w={SW} h={SH} effects={fxOn && amt > 0.001 ? [linearGradientTint({start: [RM.x / SW, 0.5], end: [1, 0.5], startColor: C.violet, endColor: C.amber, amount: clamp01(amt)})] : []}>
            <Sheet x={0} y={0} w={SW} h={SH} />
            <svg width={SW} height={SH} style={{position: 'absolute', left: 0, top: 0}}>
              <Defs />
              <defs><linearGradient id="f05room" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor={C.violet} stopOpacity={0.32} /><stop offset="1" stopColor={C.amber} stopOpacity={0.28} /></linearGradient></defs>
              {hold > 0 ? <rect x={RM.x} y={RM.y} width={RM.w} height={RM.h} rx={30} fill="url(#f05room)" opacity={hold} /> : null}
              {room > 0 ? <rect x={RM.x} y={RM.y} width={RM.w} height={RM.h} rx={30} fill="none" stroke={C.violet} strokeWidth={5} pathLength={1} strokeDasharray={`${room} 1`} /> : null}
              <g transform={`translate(${HZ.x},${HZ.y})`}>
                <polygon points="0,-62 58,40 -58,40" fill="url(#wse-rhatch)" stroke={C.red} strokeWidth={5} strokeLinejoin="round" />
                <text x={0} y={30} textAnchor="middle" fill={C.red} fontFamily={FONT} fontWeight={800} fontSize={44}>!</text>
                <text x={0} y={90} textAnchor="middle" fill={C.red} fontFamily={FONT} fontWeight={700} fontSize={30}>obstacle</text>
              </g>
              {S.on('s1') ? <RoverTop x={RV.x} y={RV.y} s={1.4} o={S.lin('s1', 10)} /> : null}
              {arrows.map((a, i) => S.on(a.k) ? (
                <g key={i} opacity={arrO * (flick >= 0 ? (flick === i ? 1 : 0.25) : 1)}>
                  <path d={a.d} fill="none" stroke={C.blue} strokeWidth={i === 0 ? 12 : 6} strokeLinecap="round" pathLength={1} strokeDasharray={`${S.ease(a.k, 10)} 1`} markerEnd={undefined} />
                  <text x={a.lx} y={a.ly} fill={C.blue} fontFamily={FONT} fontWeight={700} fontSize={30} textAnchor={i === 3 ? 'end' : 'start'}>{a.t}?</text>
                </g>
              ) : null)}
            </svg>
            {S.on('4.72s') ? <div style={{position: 'absolute', left: 0, right: 0, top: 560, textAlign: 'center', opacity: S.lin('4.72s', 12), ...txt(40, 700, C.violet), fontStyle: 'italic'}}>The system shall not hit things.</div> : null}
          </Fx>
          {strips.map((s, i) => S.on(s.k) ? (
            <div key={i} style={{position: 'absolute', left: lerp(980, 1700, stripOut) + (1 - S.ease(s.k, 14)) * 500, top: 120 + i * 110, width: 440, height: 80, borderRadius: 8, background: rgba(C.slate, 0.16), border: `2px solid ${rgba(C.slate, 0.6)}`, display: 'flex', alignItems: 'center', paddingLeft: 24, boxSizing: 'border-box', opacity: 1 - stripOut, ...txt(32, 700, C.text)}}>{s.t}</div>
          ) : null)}
        </div>
      ) : null}
      {S.on('2.96s') ? <Illus x={SX + SW - 200} y={SY - 46} at="2.96s" /> : null}
      <Lbl at="21.68s" x={SX + 1010} y={SY + 470} s={30} c={C.dim} italic out="24.72s">you can't pick</Lbl>
      <Cap at="30.84s" d={8} y={950} s={40} c={C.text}>defined, not decided</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F06 · Half an inch (pause 1)
const CARDS = [
  {k: 'a', t: 'The arm shall not damage the spacecraft.', side: -1, cap: 'a goal', at: '41.57s', capAt: '44.89s', row: 0},
  {k: 'b', t: 'When blocked, always turn left.', side: 1, cap: 'how it behaves', at: '47.49s', capAt: '51.45s', row: 0},
  {k: 'c', t: 'The motor shall reach the commanded angle within half a degree.', side: -1, cap: 'a measurable accuracy', at: '42.37s', capAt: '46.05s', row: 1},
  {k: 'd', t: 'Run avoidance as the lowest layer of a subsumption architecture.', side: 1, cap: "how it's built", at: '48.17s', capAt: '52.69s', row: 1},
];
export const F06: React.FC = () => {
  const S = useS();
  const grow = S.on('4.80s') ? S.ease('4.80s', 16) : 0;
  const clear1 = S.on('17.60s') ? S.lin('17.60s', 12) : 0;
  const clearRover = S.on('s3') ? S.lin('s3', 12) : 0;
  const fray = S.on('11.28s') ? S.ease('11.28s', 36) : 0;
  const strip = S.on('23.08s') ? Math.min(1, (Math.min(S.f, S.at('29.20s')) - S.at('23.08s')) / (S.at('29.20s') - S.at('23.08s'))) : 0;
  const stripO = S.on('s3') ? 1 - S.lin('s3', 12) : 1;
  const instr = ['forward', 'turn left', 'stop', 'forward', 'turn right', 'back up', 'turn left', 'forward', 'stop', 'turn right', '…'];
  const mastH = 120 + 26 * grow;
  const BX = 250, BY = 640; // rover side view base
  return (
    <>
      <H color={C.slate} at={0}>Half an inch</H>
      {/* the rover side view and its dimension line */}
      {S.on('3.20s') && clearRover < 1 ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('3.20s', 10) * (1 - clearRover)}}>
          <Svg>
            <rect x={BX} y={BY - 90} width={300} height={90} rx={14} fill={rgba(C.slate, 0.2)} stroke={C.slate} strokeWidth={4} />
            <circle cx={BX + 60} cy={BY + 10} r={34} fill={C.bg} stroke={C.slate} strokeWidth={4} />
            <circle cx={BX + 240} cy={BY + 10} r={34} fill={C.bg} stroke={C.slate} strokeWidth={4} />
            <rect x={BX + 200} y={BY - 90 - mastH} width={16} height={mastH} fill={C.slate} />
            <rect x={BX + 178} y={BY - 90 - mastH - 34} width={60} height={34} rx={8} fill={rgba(C.slate, 0.3)} stroke={C.slate} strokeWidth={4} />
            <line x1={BX + 290} y1={BY - 90} x2={BX + 290} y2={BY - 90 - mastH - 34} stroke={C.dim} strokeWidth={2.5} />
            <line x1={BX + 278} y1={BY - 90} x2={BX + 302} y2={BY - 90} stroke={C.dim} strokeWidth={2.5} />
            <line x1={BX + 278} y1={BY - 124 - mastH} x2={BX + 302} y2={BY - 124 - mastH} stroke={C.dim} strokeWidth={2.5} />
          </Svg>
          <div style={{position: 'absolute', left: BX + 316, top: BY - 140 - mastH / 2, ...txt(32, 700, grow > 0.5 ? C.gold : C.dim, true), overflow: 'hidden', height: 44}}>
            <div style={{transform: `translateY(${-44 * grow}px)`}}><div style={{height: 44}}>mast</div><div style={{height: 44}}>+1/2 in</div></div>
          </div>
          <Illus x={BX} y={BY + 60} at="3.20s" />
        </div>
      ) : null}
      {S.on('6.80s') && clear1 < 1 ? (
        <div style={{position: 'absolute', left: 820, top: 330, width: 440, opacity: S.lin('6.80s', 10) * (1 - clear1), boxSizing: 'border-box', padding: '20px 26px', borderRadius: 10, background: C.panel2, border: `2px solid ${C.slate}`}}>
          <div style={{...txt(24, 800, C.slate), letterSpacing: 2, textTransform: 'uppercase', marginBottom: 10}}>structure</div>
          {['load', 'balance', 'clearance'].map((t, i) => S.on('6.80s', 8 + i * 8) ? <div key={i} style={{...txt(32, 600, C.text), marginTop: 6}}><span style={{color: C.slate}}>✓</span> {t}</div> : null)}
          <div style={{...txt(24, 600, C.dim), marginTop: 10, fontStyle: 'italic'}}>predictable: work it out</div>
        </div>
      ) : null}
      {S.on('11.28s') && clear1 < 1 ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('11.28s', 8) * (1 - clear1)}}>
          <Svg>
            <line x1={200} y1={870} x2={520} y2={870} stroke={C.blue} strokeWidth={6} strokeLinecap="round" />
            {Array.from({length: 11}, (_, i) => {
              const dy = (i - 5) * 26 * fray, ex = 520 + 560 * fray;
              return <path key={i} d={`M520,870 C${620},870 ${700},${870 + dy * 0.4} ${ex},${870 + dy + (rnd('fr' + i) - 0.5) * 30 * fray}`} fill="none" stroke={rgba(C.blue, 0.75)} strokeWidth={3.5} />;
            })}
          </Svg>
          <Lbl at="11.28s" x={200} y={800} s={28} c={C.blue}>autonomous behavior</Lbl>
          {S.on('13.52s') ? <div style={{position: 'absolute', left: 1120, top: 820, opacity: S.lin('13.52s', 8), ...txt(80, 800, C.gold)}}>?</div> : null}
        </div>
      ) : null}
      {/* the instruction strip */}
      {S.on('23.08s') && stripO > 0 ? (
        <div style={{position: 'absolute', left: 1240, top: 250, width: 420, height: 60 + 680 * strip, overflow: 'hidden', opacity: stripO, borderRadius: 10, background: rgba(C.blue, 0.1), border: `2px solid ${rgba(C.blue, 0.6)}`}}>
          {instr.map((t, i) => <div key={i} style={{height: 62, display: 'flex', alignItems: 'center', gap: 18, paddingLeft: 22, borderBottom: `1px solid ${rgba(C.blue, 0.25)}`}}><span style={{...txt(26, 700, C.blue, true)}}>{i + 1}</span><span style={{...txt(32, 600, C.text)}}>{t}</span></div>)}
        </div>
      ) : null}
      {stripO > 0 ? (
        <>
          {[['24.16s', 'weeks', 300], ['25.00s', 'months', 470], ['25.68s', 'years', 640]].map(([k, t, y]) => <Lbl key={t as string} at={k as string} x={1690} y={y as number} s={34} c={C.text} o={stripO} italic>{t}</Lbl>)}
          {S.on('23.08s') ? <Illus x={1240} y={210} t="for example" at="23.08s" /> : null}
        </>
      ) : null}
      <Lbl at="17.60s" d={10} x={200} y={760} s={34} w={600} c={C.text} out="s3">systems engineers,<br />rarely trained in autonomy,<br /><span style={{color: C.blue}}>slide into design</span></Lbl>
      {/* the line and the four statements */}
      <Svg><GoldLine x={960} y1={250} y2={1000} p={S.on('s3') ? S.ease('s3', 20) : 0} o={0.55} labels={S.on('41.57s') ? S.lin('41.57s', 10) : 0} ly={880} /></Svg>
      {CARDS.map((c, i) => {
        if (!S.on('30.36s', i * 14)) return null;
        const deal = S.sp('30.36s', i * 14, {damping: 18, stiffness: 120});
        const mv = S.on(c.at) ? S.sp(c.at, 0, {damping: 18}) : 0;
        const y0 = 270 + i * 150, x0 = 960 - 380;
        const x1 = c.side < 0 ? 110 : 1050, y1 = 300 + c.row * 270;
        const col = c.side < 0 ? C.violet : C.blue;
        const x = lerp(x0, x1, mv), y = lerp(y0, y1, mv);
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y + (1 - deal) * 260, width: 760, height: 130, opacity: Math.min(1, deal * 1.6), transform: `rotate(${(1 - deal) * (i % 2 ? 6 : -6)}deg)`, boxSizing: 'border-box', borderRadius: 14, background: C.panel2, border: `3px solid ${mv > 0 ? mix(C.line, col, mv) : C.line}`, boxShadow: '0 14px 34px rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', gap: 18, padding: '0 26px'}}>
            <div style={{...txt(32, 800, mv > 0 ? col : C.dim, true)}}>({c.k})</div>
            <div style={{...txt(31, 600, C.text), whiteSpace: 'normal', lineHeight: 1.22}}>{c.t}</div>
          </div>
        );
      })}
      {CARDS.map((c, i) => <Lbl key={i} at={c.capAt} x={(c.side < 0 ? 110 : 1050) + 380} y={300 + c.row * 270 + 142} s={32} c={c.side < 0 ? C.violet : C.blue} anchor="c" italic>{c.cap}</Lbl>)}
      <Cap at="33.60s" y={900} s={38} c={C.text} out="s4"><span style={{background: C.bg, padding: '4px 18px', borderRadius: 10}}>Which say <span style={{color: C.violet}}>what</span> the system must achieve, and which say <span style={{color: C.blue}}>how</span>?</span></Cap>
      <Ring x={1760} y={190} />
    </>
  );
};
