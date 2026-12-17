// Scenes for section 4: Again and again (S4-1, S4-2)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {RustCard, TerminalCard, rustGeom} from '../rustkit';
import {R} from '../palette';
import {Illus} from '../fx';
import {Lab, Cap, RingBox, KeyCap, Stave, RepeatSign, FinalBar, Playhead, txt, lerp, clamp01} from '../motifs';

type Run = {k: string; dur: number; cap?: number};
/** Playhead progress 0..1 through a body: each run starts at the top on its key and goes to the bottom, then
    jumps back to the top and waits; cap stops a run part-way. Returns null before the first run. */
export const usePlay = (runs: Run[]) => {
  const S = useS();
  let cur: Run | null = null;
  for (const r of runs) if (S.on(r.k)) cur = r;
  if (!cur) return null;
  const p = (S.f - S.at(cur.k)) / cur.dur;
  if (cur.cap !== undefined) return Math.min(cur.cap, p);
  return p >= 1 ? 0 : p;
};

// ---------------------------------------------------------------- S4-1 loop
const LOOP = `loop {
    println!("Please input your guess.");
    // … read, parse, compare …
}`;
export const F16: React.FC = () => {
  const S = useS();
  const X = 100, Y = 250, s = 30;
  const g = rustGeom(X, Y, s);
  const W = 810;
  const top = g.lineTop(1), bot = g.lineTop(3);
  const brk = S.ease('1.92s', 16);
  const signs = S.on('5.76s') ? S.ease('5.76s', 8) * (1 - S.ease('7.70s', 10)) : 0;
  const play = usePlay([{k: '5.76s', dur: 26}, {k: '6.80s', dur: 26}, {k: '10.80s', dur: 26}, {k: '12.72s', dur: 22}, {k: '17.44s', dur: 26}, {k: '18.56s', dur: 36, cap: 0.5}]);
  const sign = (y: number, open: boolean) => (
    <g opacity={signs}>
      <rect x={X + 20} y={y - 5} width={W - 40} height={10} fill={C.green} />
      <rect x={X + 20} y={y + (open ? 12 : -15)} width={W - 40} height={3} fill={C.green} />
      <circle cx={X + W * 0.4} cy={y + (open ? 30 : -30)} r={6} fill={C.green} />
      <circle cx={X + W * 0.6} cy={y + (open ? 30 : -30)} r={6} fill={C.green} />
    </g>
  );
  return (
    <>
      <H at="0.0s" color={C.green}>loop</H>
      <RustCard x={X} y={Y} s={s} at="1.92s" lineAt={['4.56s', undefined, undefined, '4.56s']} code={LOOP} hl={[{line: 0, at: '4.56s', from: 0, to: 4, color: C.green}]}>
        {signs > 0 ? <>
          <div style={{position: 'absolute', left: 32 + 5 * g.cw - 2, top: g.lineTop(0) - Y, width: g.cw + 6, height: g.lh, background: R.code, opacity: signs}} />
          <div style={{position: 'absolute', left: 30, top: g.lineTop(3) - Y, width: g.cw + 6, height: g.lh, background: R.code, opacity: signs}} />
        </> : null}
      </RustCard>
      <Svg>
        {brk > 0 && !S.on('4.56s') ? <path d={`M${X + 16},${top + 4} h-10 v${(bot - top - 8) * brk} h10`} fill="none" stroke={C.green} strokeWidth={4} /> : null}
        {signs > 0 ? <>
          <RepeatSign x={g.colX(5) + 6} y={g.lineTop(0) + 4} g={(g.lh - 8) / 4} open o={signs} />
          <RepeatSign x={g.colX(1) + 2} y={g.lineTop(3) + 4} g={(g.lh - 8) / 4} o={signs} />
        </> : null}
        {play !== null ? <g>
          <line x1={X + 14} y1={lerp(top + 6, bot - 6, play)} x2={X + W - 14} y2={lerp(top + 6, bot - 6, play)} stroke={C.green} strokeWidth={3} opacity={0.75} />
          <polygon points={`${X - 4},${lerp(top + 6, bot - 6, play) - 10} ${X - 4},${lerp(top + 6, bot - 6, play) + 10} ${X + 12},${lerp(top + 6, bot - 6, play)}`} fill={C.green} />
        </g> : null}
      </Svg>
      {S.on('5.76s') ? <Illus x={X + W - 170} y={Y + 236} t="illustration" /> : null}
      <Cap at="5.76s" out="7.70s" x={X} y={Y + 240} s={30} c={C.green}>the body, played again</Cap>
      <TerminalCard x={1000} y={250} s={26} w={720} at="s1" cmd="" title="one run · secret 63" rows={9}
        lines={[{t: 'Please input your guess.', at: 's1'}, {t: '50', at: '10.80s', c: C.gold}, {t: 'You guessed: 50', at: '10.80s', d: 4}, {t: 'Too small!', at: '11.76s'}, {t: 'Please input your guess.', at: '11.76s', d: 4},
          {t: '40', at: '12.72s', c: C.gold}, {t: 'You guessed: 40', at: '12.72s', d: 4}, {t: 'Too small!', at: '13.52s'}, {t: 'Please input your guess.', at: '13.52s', d: 4}]} />
      <Cap at="16.40s" x={X} y={540} s={32} c={C.dim}>even a right answer loops back <span style={{opacity: S.ease('17.44s', 10)}}>… forever</span></Cap>
      <In at="19.92s" x={X} y={610} from="up"><div style={{display: 'flex', alignItems: 'center', gap: 22}}><KeyCap t="Ctrl-C" s={34} /><span style={{...txt(32, 600, C.text)}}>interrupts the program</span></div></In>
      <TerminalCard x={X} y={730} s={24} at="23.20s" cmd="" title="typing quit · trimmed"
        lines={[{t: 'quit', at: '23.20s', c: C.gold}, {t: "thread 'main' (20538317) panicked at src/main.rs:22:47:", at: '25.76s'}, {t: 'Please type a number!: ParseIntError { kind: InvalidDigit }', at: '26.56s', c: C.red}]} />
      <Cap at="30.24s" x={1080} y={770} w={740} s={32} c={C.text}>it works, but only by accident<br /><span style={{color: C.dim, fontSize: 26}}>the number in brackets varies from run to run</span></Cap>
    </>
  );
};

// ---------------------------------------------------------------- S4-2 break
const BREAK = `Ordering::Equal => {
    println!("You win!");
    break;
}`;
export const F17: React.FC = () => {
  const S = useS();
  const X = 100, Y = 260, s = 34;
  const g = rustGeom(X, Y, s);
  const SY = 650, SG = 40, OX = 260, CX = 1000, END = 1700;
  const st = S.ease('10.48s', 14);
  const ext = S.ease('s1', 20);
  const px = OX + 30 + (CX + 40 - OX - 30) * S.ease('10.48s', 30) + (END - CX - 52) * S.ease('11.76s', 84);
  const gate = clamp01((px - (CX - 60)) / 60) * (1 - clamp01((px - CX - 120) / 80));
  return (
    <>
      <H at="0.0s" color={C.green}>break</H>
      <RustCard x={X} y={Y} s={s} at="1.20s" code={BREAK} hl={[{line: 2, at: '1.20s', from: 4, to: 10, color: C.green}, {line: 1, at: '7.64s', color: C.blue}, {line: 2, at: '8.96s', color: C.green}]} />
      <RingBox x={g.colX(19) - 4} y={g.lineTop(0) + 2} w={g.cw + 8} h={g.lh - 4} at="3.52s" color={C.violet} />
      <RingBox x={g.colX(0) - 4} y={g.lineTop(3) + 2} w={g.cw + 8} h={g.lh - 4} at="3.52s" color={C.violet} />
      <Cap at="3.52s" x={760} y={300} s={36} c={C.violet}><span style={{fontFamily: MONO, fontStyle: 'normal'}}>{'{ }'}</span> lets an arm run several statements</Cap>
      <Cap at="8.96s" x={760} y={376} s={36} c={C.green}>break leaves the loop</Cap>
      {/* the stave */}
      {S.on('10.48s') ? <div style={{opacity: st}}>
        <Svg>
          <Stave x={OX - 40} y={SY} w={lerp(CX + 80 - OX, END - OX + 40, ext)} g={SG} />
          <RepeatSign x={OX} y={SY} g={SG} open />
          <RepeatSign x={CX} y={SY} g={SG} swing={70 * gate} />
          {ext > 0 ? <FinalBar x={END} y={SY} g={SG} o={ext} /> : null}
          <Playhead x={px} y={SY - 30} h={4 * SG + 56} />
        </Svg>
        <Lab x={OX + 60} y={SY - 84} s={36} mono c={C.text}><span style={{color: C.violet}}>loop</span> {'{ … }'}</Lab>
        <Lab x={CX - 40} y={SY + 4 * SG + 34} s={32} c={C.green} wt={800} o={gate > 0.05 || S.on('11.76s') ? 1 : 0}>break</Lab>
        <Illus x={OX - 40} y={SY + 4 * SG + 40} t="illustration" />
      </div> : null}
      <Cap at="11.76s" x={CX + 260} y={SY - 84} s={34} c={C.dim}>end of main</Cap>
      <Cap at="16.16s" x={CX + 260} y={SY + 4 * SG + 34} s={38} c={C.text}>the program exits</Cap>
    </>
  );
};
