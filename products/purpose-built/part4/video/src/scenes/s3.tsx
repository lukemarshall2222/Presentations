// Scenes for section 3: Board bring-up (S3-1 two ways, S3-2 the smallest step, S3-3 three rules)
import React from 'react';
import {C, rgba, useS, In, H, Svg} from '../kit';
import {Illus} from '../fx';
import {Lb, Pill, Board, BP, Role, Paper, Lines, Draw, Tick, Cross, Tx, Syringe, ScopePanel, tracePath, txt, lerp, clamp01, bump, mix, PAPER, INK, INK2} from '../motifs';
import {MONO} from '../kit';

// ================================================================ S3-1 Two ways bring-up goes
const Loop: React.FC<{x: number; y: number; r: number; c: string; th: number; o?: number}> = ({x, y, r, c, th, o = 1}) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={r} fill="none" stroke={rgba(c, 0.35)} strokeWidth={14} />
    <circle cx={x + r * Math.cos(th)} cy={y + r * Math.sin(th)} r={16} fill={c} stroke={C.bg} strokeWidth={4} />
  </g>
);
export const F11: React.FC = () => {
  const S = useS();
  const BX = 960, BY = 520;
  const LX = 420, RX = 1500, IY = 540;
  const back = S.ease('s3', 14) * (1 - S.ease('s4', 14));
  const loopsO = S.ease('s3', 14) * (1 - S.ease('s4', 14));
  // the exchange line
  const learnOn = S.on('2.80s') && !S.on('s3');
  const shout = S.ease('6.08s', 8) * (1 - S.ease('10.64s', 12));
  const tL = S.on('2.80s') ? (S.f - S.at('2.80s')) / 30 : 0;
  // two loops
  const fastT = S.on('13.76s') ? S.f - S.at('13.76s') : 0;
  const slowT = S.on('16.08s') ? S.f - S.at('16.08s') : 0;
  const count = Math.min(100, Math.round(100 * clamp01(fastT / (S.at('15.28s') - S.at('13.76s')))));
  const beam = S.on('24.00s') ? clamp01((S.f - S.at('24.00s')) / (S.at('25.52s') - S.at('24.00s'))) : 0;
  const note = S.on('27.28s');
  const gift = S.ease('32.72s', 14);
  const bag = S.ease('38.16s', 22);
  const code = 'motor_run(FULL_SPEDD);';
  const CX0 = 560, CW = code.length * 0.6 * 40; // mono 40 px
  const typoX = CX0 + 18 * 0.6 * 40; // the second D
  const bx = lerp(CX0 - 30, typoX + 12, beam);
  return (
    <>
      <H color={C.slate} at="0.30s">Two ways bring-up goes</H>
      <Svg>
        <g opacity={1 - back}>
          <Board x={BX} y={BY} s={0.55} o={S.ease('1.04s', 12)} />
        </g>
        {/* the two people, as flat icons */}
        <g opacity={S.ease('1.04s', 12) * (1 - back)}>
          <Role x={LX - 60 * back} y={IY} s={1.2} c={C.blue} />
          <Role x={RX + 60 * back} y={IY} s={1.2} c={C.slate} />
        </g>
        {/* learning: marks travelling, ? → ✓ */}
        {learnOn && shout < 0.5 ? Array.from({length: 5}, (_, i) => {
          const fr = ((tL * 0.45 + i / 5) % 1);
          const dir = i % 2 ? -1 : 1;
          const x = dir > 0 ? lerp(LX + 70, RX - 70, fr) : lerp(RX - 70, LX + 70, fr);
          const y = 330 - 60 * Math.sin(Math.PI * fr);
          return fr > 0.85 ? <Tick key={i} x={x} y={y} s={0.9} /> : <Tx key={i} x={x} y={y + 12} s={36} c={C.dim}>?</Tx>;
        }) : null}
        {learnOn ? <path d={`M${LX + 70},330 Q${960},210 ${RX - 70},330`} fill="none" stroke={rgba(C.dim, 0.5)} strokeWidth={3} strokeDasharray="4 12" opacity={1 - shout} /> : null}
        {shout > 0 ? (
          <path d={Array.from({length: 22}, (_, i) => `${i ? 'L' : 'M'}${lerp(LX + 70, RX - 70, i / 21)},${300 + (i % 2 ? -26 : 26)}`).join(' ')} fill="none" stroke={C.red} strokeWidth={5} strokeLinejoin="round" opacity={shout} />
        ) : null}
        {/* two loops at two speeds */}
        {loopsO > 0 ? (
          <g>
            <Loop x={560} y={500} r={110} c={C.blue} th={fastT * 0.75 - Math.PI / 2} o={loopsO} />
            <Loop x={1360} y={500} r={210} c={C.slate} th={slowT * 0.006 - Math.PI / 2} o={S.on('16.08s') ? loopsO : 0} />
          </g>
        ) : null}
        {/* the typo hunt */}
        {beam > 0 && loopsO > 0 ? <rect x={bx - 16} y={824} width={32} height={66} rx={6} fill={rgba(C.gold, 0.35)} stroke={C.gold} strokeWidth={3} opacity={loopsO} /> : null}
        {/* the bug, then the gift */}
        {S.on('31.20s') ? (
          <g transform={`translate(${BX + 40},${BY - 20})`} opacity={S.ease('31.20s', 10)}>
            {gift < 1 ? (
              <g opacity={1 - gift}>
                <ellipse rx={22} ry={30} fill={C.red} />
                {[-1, 1].map(k => [-14, 0, 14].map(y => <line key={k + '' + y} x1={k * 18} y1={y} x2={k * 36} y2={y - 8} stroke={C.red} strokeWidth={4} />))}
              </g>
            ) : null}
            {gift > 0 ? (
              <g opacity={gift} transform={`scale(${0.7 + 0.3 * gift})`}>
                <rect x={-50} y={-44} width={100} height={88} rx={8} fill={PAPER} stroke={INK2} strokeWidth={3} />
                <rect x={-8} y={-44} width={16} height={88} fill={C.red} /><rect x={-50} y={-8} width={100} height={16} fill={C.red} />
                <path d="M0,-44 C-30,-80 -40,-50 0,-44 C40,-50 30,-80 0,-44" fill="none" stroke={C.red} strokeWidth={6} />
              </g>
            ) : null}
          </g>
        ) : null}
        {/* the shop door */}
        {S.on('33.68s') ? (
          <g opacity={S.ease('33.68s', 12)} transform="translate(1770,520)">
            <rect x={-70} y={-130} width={140} height={260} rx={6} fill="none" stroke={C.dim} strokeWidth={4} />
            <rect x={-50} y={-110} width={100} height={110} rx={4} fill="none" stroke={rgba(C.dim, 0.6)} strokeWidth={3} />
            <circle cx={44} cy={20} r={7} fill={C.dim} />
          </g>
        ) : null}
        {/* the lunch bag */}
        {bag > 0 ? (
          <g transform={`translate(${lerp(LX + 80, RX - 80, bag)},${IY + 150 - 40 * bump(bag)})`}>
            <path d="M-34,-40 L34,-40 L40,44 L-40,44 Z" fill={PAPER} stroke={INK2} strokeWidth={3} />
            <path d="M-34,-40 L-26,-54 L26,-54 L34,-40" fill={mix(PAPER, INK2, 0.2)} stroke={INK2} strokeWidth={3} />
          </g>
        ) : null}
      </Svg>
      <Lb at="7.28s" x={BX - 300} y={BY + 140} w={600} s={34} c={C.text} center out="s3">same board, same bugs</Lb>
      {loopsO > 0 ? (
        <>
          <div style={{position: 'absolute', left: 560 - 200, top: 330, width: 400, textAlign: 'center', opacity: loopsO * S.ease('13.76s', 10), ...txt(30, 700, C.blue)}}>edit · compile · run</div>
          <div style={{position: 'absolute', left: 560 - 200, top: 640, width: 400, textAlign: 'center', opacity: loopsO * S.ease('13.76s', 10), ...txt(36, 800, C.blue, true)}}>{count}{count >= 100 ? ' a day' : ''}</div>
          <div style={{position: 'absolute', left: 1360 - 200, top: 236, width: 400, textAlign: 'center', opacity: loopsO * S.ease('16.08s', 10), ...txt(30, 700, C.slate)}}>design · fab · wait</div>
          <div style={{position: 'absolute', left: 1360 - 200, top: 740, width: 400, textAlign: 'center', opacity: loopsO * S.ease('18.72s', 10), ...txt(32, 800, C.slate)}}>weeks per try</div>
          {S.on('20.40s') ? (
            <div style={{position: 'absolute', left: CX0, top: 830, opacity: loopsO * S.ease('20.40s', 10), ...txt(40, 500, C.text, true)}}>
              motor_run(FULL_SPE<span style={{color: beam >= 1 ? C.red : C.text}}>DD</span>);
            </div>
          ) : null}
          {S.on('20.40s') ? <div style={{position: 'absolute', left: CX0 + CW + 30, top: 842, opacity: loopsO}}><Illus x={0} y={0} t="for example" /></div> : null}
        </>
      ) : null}
      {note ? (
        <Paper x={BX - 300} y={BY + 140} w={600} h={86} pad="18px 24px" rot={-1.5} style={{opacity: S.ease('27.28s', 10)}}>
          <div style={txt(34, 700, INK)}>ask for help finding <span style={{fontWeight: 900, borderBottom: `5px solid ${rgba(C.gold, S.ease('29.52s', 10))}`}}>your</span> problem</div>
        </Paper>
      ) : null}
      <Lb at="32.72s" d={6} x={BX - 100} y={BY - 150} w={280} s={30} c={C.green} center>found early</Lb>
      <Lb at="33.68s" d={4} x={1680} y={790} w={180} s={26} c={C.dim} center>customer</Lb>
    </>
  );
};

// ================================================================ S3-2 The smallest step
const PTS: [string, string, number, number][] = [['power', '17.28s', -70, -110], ['clock', '17.92s', 60, -110], ['toolchain', '18.56s', -90, 40], ['debugger', '19.36s', -90, 90], ['pin', '20.48s', -118, -80]];
export const F12: React.FC = () => {
  const S = useS();
  const BX = 640, BY = 520, s = 0.95;
  const SYX = 1420, SYY = 330;
  // plunger level
  const level = (() => {
    let l = 0;
    if (S.on('3.92s')) l = S.ease('3.92s', 18);
    if (S.on('8.24s')) l = lerp(1, 0, S.ease('8.24s', 18));
    if (S.on('9.92s')) l = 0.2 * S.ease('9.92s', 14);
    if (S.on('25.60s')) l = lerp(0.2, 0.4, S.ease('25.60s', 14));
    return l;
  })();
  const blink = S.on('16.32s') ? bump(S.lin('16.32s', 20)) : 0;
  const twitch = S.on('27.20s') ? Math.sin(clamp01(S.lin('27.20s', 16)) * Math.PI * 2) * 14 : 0;
  const pulse3 = S.on('23.28s') ? bump(S.lin('23.28s', 18)) : 0;
  const lit: (string | number)[] = [S.on('9.92s', 14) ? C.gold : 0, S.on('29.36s') ? C.green : S.on('25.60s', 14) ? C.gold : 0, 0, 0, S.on('28.16s') ? '#555b66' : S.on('3.92s', 18) && !S.on('8.24s') ? C.blue : 0];
  // scope pulse: high from "on" to "off"
  const SCX = 1140, SCY = 790, SCW = 620, SCH = 170;
  const tOn = S.at('12.88s'), tOff = S.at('14.64s'), t0 = S.at('12.40s'), t1 = S.at('15.30s');
  const prog = clamp01((S.f - t0) / (t1 - t0));
  const a = (tOn - t0) / (t1 - t0), b = (tOff - t0) / (t1 - t0);
  const pts: [number, number][] = [[0, 0], [a, 0], [a, 1], [b, 1], [b, 0], [1, 0]];
  return (
    <>
      <H color={C.lilac} at="0.30s">The smallest step</H>
      <Svg>
        <Board x={BX} y={BY} s={s} o={S.ease('1.84s', 12)} lit={blink} ang={twitch} />
        {twitch !== 0 ? <circle cx={BX + BP.mot[0] * s} cy={BY + BP.mot[1] * s - 60} r={8} fill={C.gold} /> : null}
        {/* the five links back from the LED */}
        {PTS.map(([t, k, px, py], i) => {
          const p = S.ease(k, 12);
          if (p <= 0) return null;
          const x = BX + px * s, y = BY + py * s;
          const lx = 380 + i * 150, ly = 860;
          return (
            <g key={t}>
              <Draw d={`M${BX + BP.led[0] * s},${BY + BP.led[1] * s} Q${(BX + BP.led[0] * s + x) / 2},${y - 80} ${x},${y}`} p={p} c={C.green} w={3} dash="5 9" />
              <circle cx={x} cy={y} r={9} fill={C.green} opacity={p} />
              <line x1={x} y1={y + 10} x2={lx} y2={ly - 34} stroke={rgba(C.green, 0.4)} strokeWidth={2} opacity={p} />
            </g>
          );
        })}
        {/* the syringe */}
        <g opacity={S.ease('1.84s', 12)}>
          <Syringe x={SYX} y={SYY} level={level} lit={lit} s={1.05} />
        </g>
        {/* the scope */}
        {S.on('12.40s') ? (
          <ScopePanel x={SCX} y={SCY} w={SCW} h={SCH} o={S.ease('12.40s', 10)}>
            <Tx x={SCX + 20} y={SCY + 40} s={24} c={C.dim} a="start">LED pin</Tx>
            <path d={tracePath(pts, SCX + 150, SCW - 180, SCY + 50, SCY + SCH - 30, prog)} fill="none" stroke={C.gold} strokeWidth={4} />
          </ScopePanel>
        ) : null}
      </Svg>
      <Illus x={SYX - 200} y={SYY + 64} t="illustration" at="1.84s" d={6} />
      {/* the motor-controller card on the plunger */}
      {S.on('3.92s') && !S.on('9.28s') ? (
        <div style={{position: 'absolute', left: 1180, top: 450, width: 560, opacity: S.ease('3.92s', 12) * (1 - S.ease('8.24s', 18)), padding: '22px 28px', borderRadius: 16, background: rgba(C.blue, 0.18), border: `3px solid ${C.blue}`}}>
          <span style={{...txt(40, 800, C.text), textDecoration: S.on('8.24s') ? 'line-through' : undefined, textDecorationColor: C.red, textDecorationThickness: 5}}>motor controller</span>
        </div>
      ) : null}
      {/* the three-line card */}
      {S.on('12.88s') ? (
        <div style={{position: 'absolute', left: 1140, top: 470, width: 620, padding: '18px 28px', borderRadius: 16, background: rgba(C.lilac, 0.12 + 0.2 * pulse3), border: `3px solid ${C.lilac}`, opacity: S.ease('12.88s', 8)}}>
          {[['LED pin on', '12.88s'], ['wait', '13.52s'], ['LED pin off', '14.64s']].map(([t, k]) => (
            <div key={t} style={{...txt(36, 700, C.text), opacity: S.ease(k, 8), lineHeight: 1.5}}>{t}</div>
          ))}
        </div>
      ) : null}
      <Illus x={1640} y={430} t="sketch" at="12.88s" />
      {PTS.map(([t, k], i) => <Lb key={t} at={k} x={380 + i * 150 - 80} y={860 - 30} w={160} s={27} c={C.green} center>{t}</Lb>)}
      <Lb at="16.32s" x={BX + BP.led[0] * s - 120} y={BY + BP.led[1] * s - 120} w={240} s={30} c={C.green} center>blink ✓</Lb>
      <Lb at="27.20s" x={BX + BP.mot[0] * s - 80} y={BY + BP.mot[1] * s + 50} w={220} s={30} c={C.gold}>twitch</Lb>
    </>
  );
};

// ================================================================ S3-3 Three rules for bring-up
export const F13: React.FC = () => {
  const S = useS();
  const LX = 140, LY = 240, LWd = 820, LH = 600;
  const rules: [string, string][] = [['each part testable alone', '3.92s'], ['lowest level, smallest steps', '11.04s'], ['tests that run without you', '16.12s']];
  const side = S.ease('6.48s', 14) * (1 - S.ease('s3', 12));
  const join = S.ease('8.20s', 16);
  const boardO = S.ease('17.92s', 12);
  const fixed = S.ease('19.68s', 14);
  const SCX = 1080, SCY = 690, SCW = 720, SCH = 200;
  const failPts: [number, number][] = [[0, 0], [0.2, 0], [0.2, 1], [0.45, 1], [0.45, 0], [0.55, 0], [0.55, 1], [0.6, 1], [0.6, 0.15], [1, 0.15]];
  const goodPts: [number, number][] = [[0, 0], [0.2, 0], [0.2, 1], [0.45, 1], [0.45, 0], [0.7, 0], [0.7, 1], [0.95, 1], [0.95, 0], [1, 0]];
  const run1 = S.ease('17.92s', 18), run2 = S.ease('17.92s', 18, 12);
  const sheet = S.ease('33.20s', 18), front = S.ease('35.12s', 14);
  const rows = S.on('28.40s');
  const Mod: React.FC<{x: number; y: number; t: string}> = ({x, y, t}) => (
    <div style={{position: 'absolute', left: x, top: y, width: 130, height: 54, borderRadius: 10, background: rgba(C.blue, 0.2), border: `2.5px solid ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(24, 700, C.text)}}>{t}</div>
  );
  return (
    <>
      <H color={C.gold} at="0.30s">Three rules for bring-up</H>
      {/* the datasheet sliding out from behind the label */}
      {sheet > 0 ? (
        <Paper x={LX + lerp(200, 620, sheet)} y={LY + lerp(80, 60, sheet)} w={420} h={520} rot={lerp(0, 4, sheet)} pad="30px 30px" style={{zIndex: front > 0.5 ? 5 : 0}}>
          <div style={{...txt(32, 800, INK), marginBottom: 16}}>datasheet</div>
          <Lines n={12} w={360} gap={28} h={9} seed={5} />
        </Paper>
      ) : null}
      <In at="0.80s" x={LX} y={LY} w={LWd} h={LH} style={{zIndex: 2}}>
        <Paper w={LWd} h={LH} pad="26px 36px" style={{position: 'relative'}} edge={C.gold}>
          <div style={{...txt(38, 900, INK), borderBottom: `3px solid ${INK}`, paddingBottom: 8}}>Bring-up · directions</div>
          {rules.map(([t, k], i) => (
            <div key={i} style={{display: 'flex', gap: 20, alignItems: 'center', height: 82, borderBottom: `1.5px solid ${rgba(INK, 0.18)}`}}>
              <span style={txt(40, 900, INK2, true)}>{i + 1}</span>
              <span style={{...txt(38, 700, INK), opacity: S.ease(k, 12)}}>{t}</span>
            </div>
          ))}
          <div style={{marginTop: 22, opacity: S.ease('24.72s', 12)}}>
            <div style={txt(32, 800, INK)}>Refills: 2</div>
            {[['next board revision', '26.08s'], ['factory line', '27.44s']].map(([t, k]) => (
              <div key={t} style={{display: 'flex', gap: 14, alignItems: 'center', marginTop: 10}}>
                <span style={{width: 30, height: 30, borderRadius: 6, border: `3px solid ${INK2}`, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', ...txt(26, 900, C.green)}}>{S.on(k) ? '✓' : ''}</span>
                <span style={{...txt(32, 600, INK), opacity: S.on(k) ? 1 : 0.3}}>{t}</span>
              </div>
            ))}
          </div>
        </Paper>
      </In>
      <Illus x={LX} y={LY + LH + 14} t="illustration" at="0.80s" d={6} />
      {/* main project and test project */}
      {side > 0 ? (
        <div style={{position: 'absolute', left: 1080, top: 260, width: 740, height: 360, opacity: side}}>
          {[['main project', 0], ['test project', 400]].map(([t, x]) => (
            <div key={t as string} style={{position: 'absolute', left: x as number, top: 0, width: 330, height: 340, borderRadius: 18, border: `3px ${x ? 'dashed' : 'solid'} ${rgba(C.blue, 0.7)}`, background: rgba(C.blue, 0.05)}}>
              <div style={{...txt(28, 800, C.blue), padding: '12px 20px'}}>{t}</div>
            </div>
          ))}
          {['LED', 'sensor', 'motor'].map((m, i) => <Mod key={m} x={100} y={80 + i * 80} t={m} />)}
          {['sensor'].map((m, i) => <Mod key={m} x={500} y={160} t={m} />)}
          <svg width={740} height={360} style={{position: 'absolute', left: 0, top: 0}}>
            <line x1={230} y1={187} x2={230 + 270 * join} y2={187} stroke={C.blue} strokeWidth={3} strokeDasharray="6 6" />
          </svg>
        </div>
      ) : null}
      <Svg>
        {boardO > 0 ? <Board x={1440} y={460} s={0.55} o={boardO} /> : null}
        {S.on('17.92s') ? (
          <ScopePanel x={SCX} y={SCY} w={SCW} h={SCH} o={boardO * (1 - S.ease('s4', 12))}>
            {fixed < 1 ? <g opacity={1 - fixed}>
              <path d={tracePath(failPts, SCX + 30, SCW - 60, SCY + 40, SCY + SCH - 40, run1)} fill="none" stroke={C.red} strokeWidth={8} opacity={0.6} />
              <path d={tracePath(failPts, SCX + 30, SCW - 60, SCY + 40, SCY + SCH - 40, run2)} fill="none" stroke={C.red} strokeWidth={3} />
            </g> : null}
            {fixed > 0 ? <path d={tracePath(goodPts, SCX + 30, SCW - 60, SCY + 40, SCY + SCH - 40, 1)} fill="none" stroke={C.green} strokeWidth={4} opacity={fixed} /> : null}
          </ScopePanel>
        ) : null}
        {/* the factory row of boards */}
        {rows ? Array.from({length: 5}, (_, i) => (
          <g key={i} opacity={S.ease('28.40s', 10, i * 3)}>
            <rect x={1090 + i * 145} y={930} width={110} height={56} rx={8} fill={rgba(C.slate, 0.15)} stroke={C.slate} strokeWidth={3} />
            <Tick x={1145 + i * 145} y={958} s={0.9} p={S.ease('28.40s', 10, i * 3 + 6)} />
          </g>
        )) : null}
      </Svg>
      <Lb at="17.92s" d={10} x={SCX} y={SCY - 50} s={28} c={C.red} out="19.68s">same failure, twice: reproducible</Lb>
      <Lb at="19.68s" x={SCX} y={SCY - 50} s={28} c={C.green} out="s4">fixed</Lb>
      <Lb at="28.40s" x={1090} y={880} s={26} c={C.slate}>manufacturing tests</Lb>
    </>
  );
};
