// Scenes for section 0: Cold open (S0-1, S0-2).
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, T, Svg, Chip} from '../kit';
import {CodeCard, CBMC, Stamp, Term, Ln} from '../kani';
import {Illus} from '../fx';
import {Tx, Move, Tray, Cells, Odo, pat, lerp, ly, lx, ch, BAD_REV, REV_HARNESS, clamp01} from '../motifs';

const badLines = (): Ln[] => BAD_REV.map(t => ({t, m: 'c'}));
const harnessLines = (sub?: (t: string, i: number) => string): Ln[] => REV_HARNESS.map((t, i) => ({t: sub ? sub(t, i) : t, m: i === 3 ? 'k' : 'h'}));

// ---------------------------------------------------------------- S0-1 · It passes for every vector
/** One casting of the fan: L cells along a blade from the pivot at angle a (degrees, 0 = right, 180 = left). */
const Blade: React.FC<{L: number; a: number; px: number; py: number; s: number; letters: boolean; o: number}> = ({L, a, px, py, s, letters, o}) => {
  const r0 = 50, step = s + 3;
  const rad = a * Math.PI / 180;
  const p = pat(L);
  return (
    <g opacity={o}>
      {L === 0 ? <circle cx={px + Math.cos(rad) * (r0 + s / 2)} cy={py - Math.sin(rad) * (r0 + s / 2)} r={s / 2 - 2} fill="none" stroke={rgba(C.violet, 0.8)} strokeWidth={2.5} strokeDasharray="5 4" /> : null}
      {Array.from({length: L}, (_, i) => {
        const r = r0 + i * step + s / 2;
        const cx = px + Math.cos(rad) * r, cy = py - Math.sin(rad) * r;
        return (
          <g key={i}>
            <rect x={-s / 2} y={-s / 2} width={s} height={s} rx={4} transform={`translate(${cx} ${cy}) rotate(${-a})`} fill={rgba(C.violet, 0.4)} stroke={C.violet} strokeWidth={2} />
            {letters ? <text x={cx} y={cy + s * 0.24} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={s * 0.64} fill={p[i] ? C.text : C.bg}>{p[i] ? 'T' : 'F'}</text> : null}
          </g>
        );
      })}
    </g>
  );
};

export const F01: React.FC = () => {
  const S = useS();
  const s = 22;
  const HX = 60, HY = 480;
  const move = S.ease('s3', 22);
  const PX = 560, PY = 950; // the fan's pivot
  const t0 = S.at('25.2s'), t1 = S.at('25.8s');
  const into = S.ease('s4', 22, 8);
  const callY = ly(HY, s, 4);
  const arc = (c0: number, c1: number, k: string, hgt: number) => {
    const x0 = lx(HX, s, c0), x1 = lx(HX, s, c1);
    const p = S.ease(k, 14);
    if (p <= 0 || S.on('s3')) return null;
    const len = (x1 - x0) * 1.3;
    return <path d={`M${x0},${callY + 4} Q${(x0 + x1) / 2},${callY - hgt} ${x1},${callY + 4}`} fill="none" stroke={C.violet} strokeWidth={4} strokeLinecap="round" strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - p)} />;
  };
  return (
    <>
      {/* the function with the bug */}
      <CodeCard x={60} y={60} w={910} s={s} gut lines={badLines()} out="s3" from="left"
        hl={[{at: '4.3s', a: 4, b: 4, until: 's2'}]} marks={[{at: '7.4s', line: 7, a: 26, b: 38}]} />
      <In at="10.3s" out="s3" x={1010} y={ly(60, s, 6) - 6} from="left"><Chip color={C.red} mono size={28}>bool::default() == false</Chip></In>
      {/* the harness, which moves left when the tray comes in */}
      <Move dy={lerp(0, 70 - HY, move)}>
        <CodeCard x={HX} y={HY} w={1100} s={s} gut lines={harnessLines()} at="s2" from="right"
          hl={[{at: '14.0s', a: 4, b: 4, c: C.violet, until: '17.4s'}, {at: '17.4s', a: 5, b: 5, c: C.violet, until: '20.4s'}, {at: '20.4s', a: 7, b: 7, c: C.teal, until: 's3'}]}
          marks={[{at: '14.0s', line: 4, a: 50, b: 52, c: C.gold}]} />
        <Svg>{arc(45, 63, '17.4s', 26)}{arc(26, 44, '17.4s', 40)}</Svg>
      </Move>
      {/* the casting tray */}
      {S.on('s3') ? (
        <In at="s3" d={8} x={0} y={0} from="fade">
          <Tray x={70} y={430} s={44} gap={4} stop={16} pour={S.ease('22.2s', 26)} />
          <Illus x={1060} y={444} />
          <Tx at="22.2s" x={70 + 8 + 16 * 48 - 60} y={510} s={26} c={C.gold} wt={700}>stop: 16</Tx>
        </In>
      ) : null}
      {/* the fan of castings, one per length */}
      {S.on('24.6s') ? (
        <Move dx={lerp(0, 1520 - PX, into)} dy={lerp(0, 560 - PY, into)} sc={lerp(1, 0.08, into)} o={1 - S.lin('s4', 8, 26)} ox={PX} oy={PY}>
          <Svg>
            {Array.from({length: 17}, (_, L) => {
              const at = t0 + (L * (t1 - t0)) / 16;
              const p = S.sp(at, 0, {damping: 18, stiffness: 120});
              if (S.f < at) return null;
              const a = 180 - L * (180 / 16);
              return (
                <g key={L} transform={`translate(${(1 - p) * (78 + L * 48 - PX)} ${(1 - p) * (452 - PY)})`}>
                  <Blade L={L} a={a} px={PX} py={PY} s={27} letters={S.on('27.0s')} o={Math.min(1, p * 2)} />
                </g>
              );
            })}
            <circle cx={PX} cy={PY} r={26} fill={C.panel2} stroke={C.slate} strokeWidth={4} />
          </Svg>
          <Tx at="25.2s" x={PX - 200} y={PY + 8} s={26} c={C.dim}>length 0</Tx>
          <Tx at="25.8s" x={PX + 50 + 16 * 30 + 14} y={PY - 20} s={26} c={C.dim}>length 16</Tx>
        </Move>
      ) : null}
      {/* the checker and the verdict */}
      <CBMC x={1380} y={430} s={1.1} at="s4" busy={['s4', '30.9s']} verdict={{at: '30.9s', kind: 'ok'}} />
      <Stamp x={1150} y={830} ok at="30.9s" s={32} sum=" ** 0 of 605 failed (10 unreachable)" />
    </>
  );
};

// ---------------------------------------------------------------- S0-2 · One element more
export const F02: React.FC = () => {
  const S = useS();
  const s = 22;
  const HX = 60, HY = 200;
  const stop = 16 + S.ease('3.9s', 18);
  const title = S.ease('s4', 26);
  // the red casting: drops out of the tray, flips end over end twice
  const drop = S.ease('12.1s', 22);
  const flip = 180 * S.ease('17.0s', 18) + 180 * S.ease('17.0s', 18, 26);
  const sub = (t: string, i: number) => i === 1 ? t.replace('17', '  ') : i === 3 ? t.replace('16', '  ') : t;
  return (
    <>
      {/* the tray, small, with its green readout; at s4 it grows to the centre, faint, under the title */}
      <Move dx={lerp(0, 330, title)} dy={lerp(0, 300, title)} sc={lerp(1, 2.0, title)} ox={70} oy={60}>
        <Tray x={70} y={60} s={28} gap={3} stop={stop} pour={1} faint={title} />
      </Move>
      <Stamp x={770} y={52} ok s={22} sum=" ** 0 of 605 failed (10 unreachable)" out="s3" />
      <In at="1.1s" out="s3" x={1230} y={70} from="pop"><Chip color={C.green} size={26}>✓ the proof</Chip></In>
      {/* the code: the harness with its two numbers on odometers, and the guard in the broken function */}
      <CodeCard x={HX} y={HY} w={1100} s={s} gut lines={harnessLines(sub)} out="s3" />
      {!S.on('s3', 8) ? <div style={{opacity: 1 - S.lin('s3', 8)}}>
        <Odo at="3.9s" x={lx(HX, s, 50) - 2} y={ly(HY, s, 3)} s={s} h={s * 1.45} from="16" to="17" />
        <Odo at="8.1s" x={lx(HX, s, 15) - 2} y={ly(HY, s, 1)} s={s} h={s * 1.45} from="17" to="18" />
      </div> : null}
      <Tx at={0} out="s3" x={1230} y={208} s={26} c={C.dim}>in {'bad_reverse_vector'}:</Tx>
      <CodeCard x={1230} y={252} w={330} s={26} gut lines={[{t: 'if i < 16 {', m: 'c'}]} out="s3" hl={[{at: '2.6s', a: 1, b: 1, c: C.red, until: '3.6s'}]} />
      <In at="2.6s" out="s3" x={1590} y={258} from="pop"><Chip color={C.red} size={26}>✗ the code</Chip></In>
      {/* the counterexample */}
      {S.on('12.1s') && !S.on('s3', 10) ? (() => {
        const x0 = 70 + 8, y0 = 66, x1 = 1200, y1 = 610, sc = lerp(31 / 38, 1, drop);
        const first = S.on('20.9s') ? 'F' : S.on('16.1s') ? 'T' : null;
        const ring = S.ease('19.8s', 10);
        return (
          <div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - S.lin('s3', 10)}}>
            <div style={{position: 'absolute', left: lerp(x0, x1, drop), top: lerp(y0, y1, drop), transform: `scale(${sc})`, transformOrigin: '0 0'}}>
              <div style={{position: 'relative', width: 17 * 38, height: 34, perspective: 1400}}>
                <div style={{position: 'absolute', left: 0, top: 0, width: 17 * 38, height: 34, transform: `rotateY(${flip}deg)`, transformStyle: 'preserve-3d'}}>
                  <Cells x={0} y={0} n={17} s={34} gap={4} c={C.red} letters={[first]} />
                </div>
              </div>
              {ring > 0 ? <div style={{position: 'absolute', left: -8, top: -8, width: 50, height: 50, borderRadius: 12, border: `4px solid ${C.red}`, opacity: ring, boxShadow: `0 0 18px ${rgba(C.red, 0.7)}`}} /> : null}
            </div>
            <Tx at="12.1s" d={10} x={x1} y={y1 - 66} s={28} c={C.red} wt={700}>17 bools, the first one true</Tx>
            <Tx at="19.8s" x={x1 - 10} y={y1 + 56} s={26} c={C.red} wt={700}>position 0</Tx>
            <Tx at="17.0s" x={x1 + 230} y={y1 + 56} s={26} c={C.dim}>reversed twice</Tx>
          </div>
        );
      })() : null}
      <Term x={60} y={560} w={1110} s={22} at="22.8s" out="s3" rows={[
        {t: 'Check 34: check_reverse_is_its_own_inverse.assertion.1'},
        {t: '         - Status: FAILURE', c: C.red},
        {t: '         - Description: "assertion failed: input[i] == double_reversed[i]"'},
        {t: '…', c: C.dim},
        {t: ' ** 1 of 605 failed (10 unreachable)', c: C.red},
        {t: '…', c: C.dim},
        {t: 'VERIFICATION:- FAILED', c: C.red},
      ]} />
      {/* the two readouts, side by side */}
      <In at="s3" d={6} out="s4" x={190} y={430} from="fade"><T s={64} w={800} c={C.gold} mono>16</T></In>
      <Stamp x={190} y={540} ok at="s3" d={8} out="s4" s={34} rot={0} sum=" ** 0 of 605 failed (10 unreachable)" />
      <In at="s3" d={14} out="s4" x={1000} y={430} from="fade"><T s={64} w={800} c={C.gold} mono>17</T></In>
      <Stamp x={1000} y={540} ok={false} at="s3" d={16} out="s4" s={34} rot={0} sum=" ** 1 of 605 failed (10 unreachable)" />
      {/* the title */}
      <In at="s4" d={10} x={0} y={330} w={1920} from="pop"><T s={132} w={800} center>Up to Sixteen</T></In>
      {[['30.5s', 'what goes into a harness'], ['31.9s', 'what goes on top of it'], ['33.2s', 'how far a proof reaches']].map(([k, t], i) => (
        <In key={k} at={k} x={0} y={560 + i * 68} w={1920}><T s={42} w={600} c={[C.violet, C.teal, C.gold][i]} center>{t}</T></In>
      ))}
    </>
  );
};
void FONT; void ch; void clamp01;
