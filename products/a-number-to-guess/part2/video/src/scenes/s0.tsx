// Scenes for section 0: Cold open (S0-1, S0-2)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Svg} from '../kit';
import {RustCard, TerminalCard, termGeom} from '../rustkit';
import {Illus} from '../fx';
import {Lab, Cap, ToolStand, txt, lerp, clamp01, WOOD} from '../motifs';

export const ONE_GUESS = `use std::io;

fn main() {
    println!("Guess the number!");
    println!("Please input your guess.");

    let mut guess = String::new();

    io::stdin()
        .read_line(&mut guess)
        .expect("Failed to read line");

    println!("You guessed: {guess}");
}`;

// ---------------------------------------------------------------- S0-1 It listens, but it can't judge
export const F01: React.FC = () => {
  const S = useS();
  const TX = 1000, TY = 236, ts = 28;
  const tg = termGeom(TX, TY, ts);
  const ring = [0, S.ease('21.04s', 12), S.ease('22.48s', 12), S.ease('24.56s', 12)].map((v, i) => i === 0 ? 0 : Math.max(v * 1, 0));
  const outl = S.ease('19.48s', 14);
  return (
    <>
      <H at="1.20s" color={C.blue}>It listens, but it can't judge</H>
      <RustCard x={100} y={232} s={22} at="1.20s" title="src/main.rs" code={ONE_GUESS} />
      <TerminalCard x={TX} y={TY} s={ts} w={700} at="2.32s" title="one run · build lines omitted" rows={6}
        lines={['Guess the number!', 'Please input your guess.', {t: '6', c: C.gold}, {t: 'You guessed: 6', at: '6.64s'}, {t: '', at: '6.64s'}]}>
        {S.on('6.64s') ? <div style={{position: 'absolute', left: 26, right: 26, top: tg.lineTop(5) - TY + 4, height: tg.lh - 8, border: `2px dashed ${rgba(C.dim, 0.45)}`, borderRadius: 8, opacity: S.lin('6.64s', 12, 8)}}>
          <div style={{position: 'absolute', right: 12, top: 4, ...txt(22, 600, C.dim)}}>a blank line</div>
        </div> : null}
      </TerminalCard>
      <RustCard x={TX} y={586} s={28} at="7.96s" title="Cargo.toml" w={700} code={'[dependencies]\nrand = "0.8.5"'} border={C.gold}
        hl={[{line: 1, at: '11.28s', color: C.gold}]} />
      <Cap at="11.28s" d={4} x={TX + 400} y={700} s={28} c={C.gold}>a widely used crate</Cap>
      {/* the tool stand */}
      {S.on('15.12s') ? (
        <In at="15.12s" x={100} y={838} w={1160} h={180} from="up">
          <ToolStand x={0} y={0} fill={[1, 0, 0, 0]} ring={[0, ...ring.slice(1).map(v => v)]} tick={S.ease('15.12s', 14, 8)} />
          {outl > 0 ? <svg width={1160} height={180} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
            {[1, 2, 3].map(i => <rect key={i} x={290 * i + 145 - 56} y={60} width={112} height={60} rx={14} fill="none" stroke={rgba(C.text, 0.55 * outl * (1 - ring[i] * 0.6))} strokeWidth={2.5} strokeDasharray="8 7" />)}
          </svg> : null}
        </In>
      ) : null}
      <Illus x={1110} y={806} t="illustration" at="15.12s" />
      <Cap at="16.56s" x={1300} y={846} s={32} c={C.text}>it can listen, but it can't judge</Cap>
      <Cap at="26.72s" x={1300} y={916} s={32} c={C.dim}>still to build: <span style={{color: C.gold}}>pick</span>, <span style={{color: C.violet}}>compare</span>, <span style={{color: C.green}}>repeat</span></Cap>
    </>
  );
};

// ---------------------------------------------------------------- S0-2 Title and road map
const STOPS = [
  {k: '3.84s', t: '1 · a secret number', c: C.gold},
  {k: '5.16s', t: '2 · comparing', c: C.violet},
  {k: '6.80s', t: '3 · text to number', c: C.blue},
  {k: '9.12s', t: '4 · again and again', c: C.green},
  {k: '11.28s', t: '5 · bad input', c: C.red},
];
export const F02: React.FC = () => {
  const S = useS();
  const up = S.ease('0.32s', 16) * 18;
  const down = S.ease('1.20s', 16) * 18;
  const BX = 160, BY = 560, BW = 1600, BH = 200;
  const step = BW / 5;
  return (
    <>
      <In at="0.00s" x={0} y={230} w={1920} from="fade">
        <div style={{textAlign: 'center', fontFamily: FONT, fontSize: 132, fontWeight: 800, color: C.text, lineHeight: 1.1}}>
          <span style={{display: 'inline-block', transform: `translateY(${-up}px)`, color: C.text}}>Too Big,</span>{' '}
          <span style={{display: 'inline-block', transform: `translateY(${down}px)`, color: C.text}}>Too Small</span>
        </div>
      </In>
      {S.on('s1') ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: S.ease('s1', 16), transform: `translateY(${(1 - S.ease('s1', 18)) * 30}px)`}}>
          <Svg>
            <rect x={BX} y={BY} width={BW} height={BH} rx={22} fill={rgba(WOOD, 0.32)} stroke={rgba(WOOD, 0.85)} strokeWidth={3} />
            {[0, 1, 2, 3, 4, 5, 6].map(i => <line key={i} x1={BX + 20} y1={BY + 30 + i * 24} x2={BX + BW - 20} y2={BY + 30 + i * 24 + (i % 2 ? 4 : -3)} stroke={rgba(WOOD, 0.18)} strokeWidth={3} />)}
            {STOPS.map((s, i) => {
              const cx = BX + step * i + step / 2, cy = BY + BH / 2;
              const turn = S.ease(s.k, 16);
              const rot = 90 * turn;
              return (
                <g key={i}>
                  <circle cx={cx} cy={cy} r={52} fill={rgba('#000000', 0.3)} />
                  <circle cx={cx} cy={cy} r={42} fill={turn > 0.5 ? rgba(s.c, 0.35) : '#3b4250'} stroke={turn > 0 ? s.c : C.slate} strokeWidth={4} />
                  <g transform={`rotate(${rot} ${cx} ${cy})`}>
                    <rect x={cx - 30} y={cy - 9} width={60} height={18} rx={4} fill={turn > 0.5 ? s.c : C.slate} />
                  </g>
                </g>
              );
            })}
          </Svg>
          <Illus x={BX + BW - 170} y={BY - 44} t="illustration" />
        </div>
      ) : null}
      {STOPS.map((s, i) => (
        <In key={i} at={s.k} x={BX + step * i} y={BY + BH + 30} w={step} from="up">
          <div style={{textAlign: 'center', ...txt(32, 700, s.c), whiteSpace: 'normal'}}>{s.t}</div>
        </In>
      ))}
    </>
  );
};
