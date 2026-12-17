// Scenes for section 0: Cold open (S0-1, S0-2)
import React from 'react';
import {tear} from '@remotion/effects/tear';
import {C, FONT, MONO, rgba, useS, In} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Tx, Board, Terminal, Draw, Tick, Cross, kf, ell, wedge, lerp, clamp01, mix, txt, CAUTION} from '../motifs';

// the loop: an ellipse with three stations (top, lower right, lower left)
const LX = 1290, LY = 760, RX = 300, RY = 150;
const ST: [string, number, number, number][] = [['change the code', -90, 0, -46], ['rebuild', 30, 0, 64], ['reload', 150, 0, 64]];
/** The change-rebuild-reload loop, drawn in local coordinates of a 900 × 460 box at (900, 520). */
const Loop: React.FC<{ang: number; draw: number; active: number; tok: number}> = ({ang, draw, active, tok}) => {
  const ox = 900, oy = 520;
  const [tx, ty] = ell(LX - ox, LY - oy, RX, RY, ang);
  return (
    <svg width={900} height={460} style={{position: 'absolute', left: 0, top: 0}}>
      <ellipse cx={LX - ox} cy={LY - oy} rx={RX} ry={RY} fill="none" stroke={rgba(C.blue, 0.5)} strokeWidth={6}
        strokeDasharray={`${2400 * draw} 2400`} />
      {ST.map(([t, a, , dy], i) => {
        const [sx, sy] = ell(LX - ox, LY - oy, RX, RY, a);
        const on = i === active;
        return (
          <g key={t} opacity={clamp01(draw * 2 - 0.6)}>
            <circle cx={sx} cy={sy} r={on ? 20 : 15} fill={on ? C.blue : '#1b1f27'} stroke={C.blue} strokeWidth={4} />
            <text x={sx} y={sy + dy} textAnchor="middle" fill={on ? C.text : C.dim} fontFamily={FONT} fontWeight={700} fontSize={32}>{t}</text>
          </g>
        );
      })}
      {tok > 0 ? <circle cx={tx} cy={ty} r={14} fill={C.text} stroke={C.blue} strokeWidth={5} opacity={tok} /> : null}
    </svg>
  );
};

/** The cockpit chronometer: a round clock with an elapsed-time hand and the sectors it has swept. */
const Chrono: React.FC<{x: number; y: number; r?: number; hand: number; sectors: number[]; fill: number; o?: number}> = ({x, y, r = 150, hand, sectors, fill, o = 1}) => {
  const hx = x + Math.sin(hand * Math.PI / 180) * r * 0.82, hy = y - Math.cos(hand * Math.PI / 180) * r * 0.82;
  let a0 = 0;
  return (
    <g opacity={o}>
      <circle cx={x} cy={y} r={r + 18} fill="#1d2129" stroke={C.slate} strokeWidth={5} />
      <circle cx={x} cy={y} r={r} fill="#0f1217" stroke={C.line} strokeWidth={2} />
      {sectors.map((a1, i) => {
        const d = wedge(x, y, r * 0.9, a0, a1);
        a0 = a1;
        return d ? <path key={i} d={d} fill={rgba(C.gold, 0.12 + 0.5 * fill)} stroke={C.gold} strokeWidth={2.5} /> : null;
      })}
      {Array.from({length: 60}, (_, i) => {
        const a = i * 6 * Math.PI / 180, big = i % 5 === 0;
        return <line key={i} x1={x + Math.sin(a) * (r - (big ? 22 : 10))} y1={y - Math.cos(a) * (r - (big ? 22 : 10))} x2={x + Math.sin(a) * r} y2={y - Math.cos(a) * r} stroke={big ? C.text : C.dim} strokeWidth={big ? 4 : 2} />;
      })}
      <text x={x} y={y + r * 0.42} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={26}>elapsed</text>
      <line x1={x} y1={y} x2={hx} y2={hy} stroke={C.gold} strokeWidth={6} strokeLinecap="round" />
      <circle cx={x} cy={y} r={11} fill={C.gold} />
    </g>
  );
};

// S0-1: a cockpit chronometer that times every change-rebuild-reload lap
export const F01: React.FC = () => {
  const S = useS();
  const lapEnd = (k: string) => S.at(k) + 18;
  // the token: station angles -90 (change), 30 (rebuild), 150 (reload), 270 (back to change)
  const ang = kf(S, [
    ['12.56s', -90], ['13.52s', 30], ['14.60s', 150], [lapEnd('14.60s'), 270],
    ['17.44s', 270], ['18.28s', 390], ['19.32s', 510], [lapEnd('19.32s'), 630],
  ], 14) + 360 * S.ease('21.52s', 34);
  const a = ((ang % 360) + 360) % 360;
  const active = !S.on('12.56s') ? -1 : Math.abs(a - 270) < 12 ? 0 : Math.abs(a - 30) < 12 ? 1 : Math.abs(a - 150) < 12 ? 2 : -1;
  const s1 = 100 * S.ease(lapEnd('14.60s'), 18), s2 = 100 * S.ease(lapEnd('19.32s'), 18), s3 = 100 * S.ease(S.at('21.52s') + 34, 18);
  const hand = s1 + s2 + s3;
  const boardIn = S.sp('0.64s');
  const lit = (k: string, i: number) => S.on('7.44s', i * 6) ? 1 : 0;
  const flashC = S.on('9.44s') ? C.red : lit('7.44s', 0) ? C.text : null;
  const ledC = S.on('16.08s') ? CAUTION : lit('7.44s', 1) ? C.text : null;
  const senC = S.on('20.48s') ? CAUTION : lit('7.44s', 2) ? C.text : null;
  return (
    <>
      <Lb at="0.64s" x={100} y={128} s={64} wt={800}>bring-up</Lb>
      <Lb at="1.88s" x={104} y={212} s={34} wt={600} c={C.dim}>the first time software meets a new board</Lb>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <g opacity={Math.min(1, boardIn * 1.5)} transform={`translate(0,${(1 - boardIn) * 40})`}>
          <Board x={110} y={560} code={S.sp('3.84s')} lamps={[flashC, ledC, senC]} lampsO={S.ease('6.16s', 12)} power={C.green}
            codeTag={S.on('5.12s') ? <g opacity={S.ease('5.12s', 10)}><rect x={104} y={226} width={162} height={44} rx={10} fill={C.blue} /><Tx x={185} y={257} s={26} c={C.bg} w={800}>test build</Tx></g> : null} />
          {S.on('9.44s') ? <Cross x={110 + 110} y={560 + 52} s={0.7} p={S.ease('9.44s', 8)} w={5} c={C.bg} /> : null}
        </g>
        <g opacity={S.ease('8.48s', 14)}>
          <Chrono x={1600} y={310} hand={hand} sectors={[s1, s1 + s2, s1 + s2 + s3]} fill={S.ease('22.72s', 16)} />
        </g>
      </svg>
      <div style={{position: 'absolute', left: 900, top: 520, width: 900, height: 460}}>
        <Loop ang={ang} draw={S.ease('9.44s', 26, 10)} active={active} tok={S.ease('12.56s', 6)} />
      </div>
      <In at="25.04s" x={1440} y={496} w={320} from="fade">
        <div style={{...txt(44, 800, C.gold, true), textAlign: 'center'}}>+ 40 min</div>
      </In>
      <Illus x={1520} y={560} at="25.04s" />
    </>
  );
};

// S0-2: the loop torn open; the board answers on a serial terminal
export const F02: React.FC = () => {
  const S = useS();
  // the loop keeps turning until "easier", then is torn top to bottom over "ask?" .. s1
  const ang = 270 + 2.2 * Math.min(S.f, S.at('0.72s'));
  const tp = 1.3 * clamp01((S.f - S.at('1.60s')) / Math.max(1, S.at('s1') - S.at('1.60s')));
  const loopGone = S.f > S.at('s1') + 6;
  const hand = 300 * (1 - S.ease('1.60s', S.at('s1') - S.at('1.60s')));
  const chronoO = 1 - S.ease('s1', 14, 6);
  // the board moves up to make room for the terminal and the three words
  const mv = S.ease('s1', 20);
  const bx = lerp(110, 100, mv), by = lerp(560, 330, mv);
  const open = S.ease('3.04s', 10) * (1 - S.ease('4.40s', 10));
  const code = 1 - 0.75 * open;
  const fin = S.ease('s5', 22);
  const ripple = S.on('9.84s') && !S.on('9.84s', 60) ? S.f - S.at('9.84s') : null;
  const flash = S.on('9.84s') ? 0.5 + 0.5 * Math.sin((S.f - S.at('9.84s')) / 3) : 0;
  const flashB = S.on('9.84s') && !S.on('9.84s', 60) ? flash : 0;
  // cable from the board's right edge to the terminal
  const cab = `M${bx + 760},${by + 300} C${bx + 820},${by + 300} 940,520 1000,520`;
  const reply = clamp01((S.f - S.at('12.00s') + 22) / 22);
  const words: [string, string, number][] = [['test', '18.08s', 330], ['command', '20.16s', 960], ['recover', '21.32s', 1590]];
  return (
    <>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - 0.94 * fin}}>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <g opacity={chronoO}><Chrono x={1600} y={310} hand={hand} sectors={[100 * (hand / 300), 200 * (hand / 300), hand]} fill={1 - S.ease('1.60s', 20)} /></g>
          <Board x={bx} y={by} code={code} power={C.green} flash={flashB} spi={ripple}
            lamps={[C.red, CAUTION, CAUTION]} lampsO={1 - S.ease('s1', 12)} labels />
          {/* three test chips dropping into the microcontroller */}
          {['flash', 'LED', 'sensor'].map((t, i) => {
            const p = S.ease('3.04s', 16, i * 4);
            if (p <= 0 || S.on('4.40s', 8)) return null;
            const cx = bx + 185, cy = lerp(by - 120, by + 165 + (i - 1) * 46, p);
            return (
              <g key={t} opacity={1 - S.ease('4.40s', 8)}>
                <rect x={cx - 70} y={cy - 18} width={140} height={36} rx={10} fill={rgba(C.blue, 0.3)} stroke={C.blue} strokeWidth={3} />
                <Tx x={cx} y={cy + 9} s={24} c={C.text} w={700}>{t}</Tx>
              </g>
            );
          })}
          {S.on('6.64s') ? <Draw d={cab} p={S.ease('6.64s', 16)} c={C.copper} w={6} len={600} /> : null}
          {S.on('6.64s') ? <g opacity={S.ease('6.64s', 12, 10)}><Tx x={930} y={by + 240} s={26} c={C.copper} w={700}>serial</Tx></g> : null}
          {reply > 0 && reply < 1 ? (() => {
            const t = reply; const x0 = bx + 760, y0 = by + 300;
            const px = (1 - t) ** 3 * x0 + 3 * (1 - t) ** 2 * t * (x0 + 60) + 3 * (1 - t) * t * t * 940 + t ** 3 * 1000;
            const py = (1 - t) ** 3 * y0 + 3 * (1 - t) ** 2 * t * y0 + 3 * (1 - t) * t * t * 520 + t ** 3 * 520;
            return <circle cx={px} cy={py} r={11} fill={C.lilac} />;
          })() : null}
          {S.on('13.12s') ? <Tick x={1215} y={417} s={1.1} p={S.ease('13.12s', 10)} /> : null}
        </svg>
        {!loopGone ? (
          <Fx x={900} y={520} w={900} h={460} effects={S.on('1.60s') ? [tear({progress: Math.max(0, tp), angle: 0, rotation: 15, jaggedness: 20})] : []}>
            <Loop ang={ang} draw={1} active={-1} tok={1} />
          </Fx>
        ) : null}
        <Terminal x={1000} y={300} w={820} h={440} at="6.00s" s={26} lines={[
          {t: 'flashTest', at: '8.00s', cmd: true},
          {t: 'errors: 0', at: '12.00s', c: C.green},
          {t: 'help', at: '14.40s', cmd: true},
          {t: 'ver        Display firmware version', at: '15.20s'},
          {t: 'flashTest  Runs the flash unit test…', at: '15.20s', d: 5},
          {t: 'blinkLed   Sets the LED to blink…', at: '15.20s', d: 10},
          {t: 'help       Prints out help messages', at: '15.20s', d: 15},
        ]} cursor="16.40s" />
        <Illus x={1000} y={752} at="15.20s" t="for example" />
        {words.map(([w, k, x], i) => {
          const g = S.ease('s5', 16);
          return (
            <In key={w} at={k} x={x - 200 + (960 - x) * g} y={880} w={400} from="up">
              <div style={{...txt(48, 800, [C.blue, C.teal, C.green][i]), textAlign: 'center', opacity: 1 - g}}>{w}</div>
            </In>
          );
        })}
      </div>
      <In at="s5" d={6} x={0} y={430} w={1920} from="pop">
        <div style={{...txt(128, 800, C.text), textAlign: 'center'}}>Tests on Command</div>
      </In>
      {S.on('s5') ? <div style={{position: 'absolute', left: 960 - 420 * S.ease('s5', 18, 12), top: 600, width: 840 * S.ease('s5', 18, 12), height: 8, borderRadius: 4, background: C.blue}} /> : null}
    </>
  );
};
void MONO; void mix;
