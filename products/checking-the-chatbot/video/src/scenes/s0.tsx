// Scenes for section 0: Cold open (S0-1, S0-2)
import React from 'react';
import {C, rgba, useS, Svg} from '../kit';
import {Illus} from '../fx';
import {Lb, Tx, Draw, ChatIcon, ChatWin, Bubble, Sheet, Receipt, Grid, Bridge, swayOf, txt, wob, lerp, clamp01} from '../motifs';

type K = string | number;
// the visitor's words as said (the money is spoken as four words, set as one)
const ASK: [string, number][] = [["I'm", 3.6], ['a', 3.76], ['senior,', 3.92], ["it's", 4.64], ['the', 4.84], ['low', 4.96], ['season,', 5.2], ['and', 5.8], ['I', 6.08], ['have', 6.16], ['$35.40.', 6.4], ['Can', 8.56], ['I', 8.72], ['get', 8.8], ['in?', 8.96]];
const UNDER: Record<number, string> = {2: '3.92s', 5: '4.96s', 6: '4.96s', 10: '6.40s'};

/** The cold-open desk: chat window, the bot's reply, the two judges and their pads. fin: draw F01's end state. */
const Desk: React.FC<{fin?: boolean; strike?: number; judgeO?: number; padO?: number; labelO?: number}> = ({fin, strike = 0, judgeO = 1, padO = 1, labelO = 1}) => {
  const linkO = padO;
  const S = useS();
  const k = (t: number): K => (fin ? -100 : `${t.toFixed(2)}s`);
  const ul = (key: string) => (fin ? 1 : S.ease(key, 10));
  const padLine = (i: number) => (fin ? 1 : S.lin('18.16s', 10, i * 14));
  const judgeIn = (i: number) => (fin ? 1 : S.sp('14.48s', i * 6));
  const link = (i: number) => (fin ? 1 : S.ease('20.80s', 22, i * 8));
  const note = (i: number) => (fin ? 1 : S.lin('22.12s', 10, i * 6));
  // pads stop moving on "correct.": a small pencil jitter before that
  const still = fin || S.on('23.44s');
  const jit = (i: number) => (still ? 0 : Math.sin(S.f * 0.9 + i) * 1.2);
  return (
    <>
      <Svg>
        {/* the policy pinned behind the window */}
        {fin || S.on('0.64s') ? <g opacity={fin ? 1 : S.lin('0.64s', 12)}>
          <Sheet x={60} y={130} w={260} h={170} lines={4} r={-6} />
          <Tx x={190} y={118} s={24} c={C.paper} w={600} it>park admission policy</Tx>
        </g> : null}
      </Svg>
      {fin || S.on('0.64s') ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: fin ? 1 : S.ease('0.64s', 14), transform: `translateX(${fin ? 0 : (1 - S.ease('0.64s', 18)) * -40}px)`}}>
          <ChatWin x={100} y={220} w={860} h={560}>
            {fin || S.on('2.24s') ? (
              <div style={{position: 'absolute', right: 30, top: 34, width: 660, textAlign: 'right', opacity: fin ? 1 : S.lin('2.24s', 8)}}>
                <Bubble who="visitor" s={40} w={660} style={{textAlign: 'left'}}>
                  {ASK.map(([w, t], i) => {
                    const on = fin || S.on(`${t.toFixed(2)}s`);
                    const u = UNDER[i];
                    return (
                      <span key={i} style={{position: 'relative', color: C.paper, opacity: on ? 1 : 0}}>
                        {w}
                        {u ? <span style={{position: 'absolute', left: 0, bottom: -3, height: 4, width: `${ul(u) * 100}%`, background: C.you, borderRadius: 2}} /> : null}
                        {i < ASK.length - 1 ? ' ' : ''}
                      </span>
                    );
                  })}
                </Bubble>
              </div>
            ) : null}
            {fin || S.on('9.76s') ? (
              <div style={{position: 'absolute', left: 30, top: 290, opacity: fin ? 1 : S.lin('9.76s', 8), transform: `translateY(${fin ? 0 : (1 - S.ease('9.76s', 12)) * 16}px)`}}>
                <Bubble who="bot" s={40}>No, $35.40 is not enough.</Bubble>
              </div>
            ) : null}
          </ChatWin>
        </div>
      ) : null}
      <Svg>
        {/* the pencil question mark */}
        {fin || S.on('13.24s') ? <Tx x={705} y={648} s={76} c={C.you} w={500} o={fin ? 0.5 : S.lin('13.24s', 8) * (S.on('20.80s') ? 0.5 : 1)}>?</Tx> : null}
        {/* the two judges */}
        <g opacity={judgeO}>
          {[1250, 1620].map((x, i) => {
            const p = judgeIn(i);
            if (p <= 0) return null;
            return (
              <g key={i} opacity={Math.min(1, p * 1.5)}>
                <ChatIcon x={x} y={300 - (1 - p) * 30} s={1.3} />
                <g opacity={padO}>
                  <rect x={x - 160} y={430} width={320} height={260} rx={12} fill={C.panel2} stroke={rgba(C.violet, 0.6)} strokeWidth={2.5} />
                  {[0, 1, 2, 3, 4].map(r => <line key={r} x1={x - 140} y1={492 + r * 46} x2={x + 140} y2={492 + r * 46} stroke={rgba(C.violet, 0.15)} strokeWidth={2} />)}
                  {padLine(0) > 0 ? <Tx x={x - 140 + jit(i)} y={484} s={38} c={C.violet} w={600} a="start" it o={padLine(0)}>$35.75 needed</Tx> : null}
                  {padLine(1) > 0 ? <Tx x={x - 140 - jit(i)} y={530} s={38} c={C.violet} w={600} a="start" it o={padLine(1)}>$0.35 short</Tx> : null}
                </g>
              </g>
            );
          })}
          {judgeIn(1) > 0 ? <Tx x={1435} y={408} s={26} c={C.dim} w={600} o={Math.min(1, judgeIn(1)) * labelO}>two frontier models</Tx> : null}
          {/* pencil lines from each pad to the reply, then "correct" */}
          {[0, 1].map(i => {
            const d = i === 0 ? 'M1250,690 Q1100,760 930,590' : 'M1620,690 Q1300,860 930,646';
            return <Draw key={i} d={d} p={link(i)} c={rgba(C.violet, 0.75)} w={3} len={900} o={linkO} />;
          })}
          {[0, 1].map(i => note(i) > 0 ? <Tx key={i} x={770} y={600 + i * 56} s={36} c={C.violet} w={700} a="start" it o={note(i)}>correct</Tx> : null)}
        </g>
        {strike > 0 ? [0, 1].map(i => <Draw key={i} d={wob(762, 588 + i * 56, 912, 588 + i * 56, 2, i + 3)} p={clamp01(strike * 1.6 - i * 0.6)} c={C.red} w={5} len={160} />) : null}
      </Svg>
    </>
  );
};

// S0-1: two judges working the same sum in pencil and writing "correct"
export const F01: React.FC = () => <Desk />;

// S0-2: a dotted side branch off the receipt to a cheaper total; pull back to the shaky bridge
export const F02: React.FC = () => {
  const S = useS();
  const pull = S.ease('6.36s', 34);
  const sc = lerp(1, 0.5, pull);
  const door = S.at('door');
  const fadeJ = 1 - S.ease('9.84s', 16);
  const BUD = 777;
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${sc})`, transformOrigin: `960px ${lerp(100, 100, pull)}px`, opacity: 1}}>
        <Desk fin strike={S.lin('0.92s', 12)} judgeO={(1 - 0.6 * S.lin('0.92s', 10)) * fadeJ} padO={1 - S.lin('door', 10)} labelO={1 - S.lin('0.92s', 8)} />
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: fadeJ}}>
          {/* the judges' working, set as the obvious receipt */}
          <Receipt x={990} y={510} w={390} s={24} lh={50} o={S.lin(door, 6)} lines={[
            {t: '$37.50 low season', at: door},
            {t: '− 40% → $22.50', at: door + 3},
            {t: '+ $10 fee → $32.50', at: door + 6},
            {t: 'credits: none', at: door + 9},
            {t: '+ 10% tax', at: door + 12},
          ]} foot={{t: '$35.75', at: door + 16, c: C.red}} />
          {/* the loophole receipt, printed along the branch */}
          <Receipt x={1470} y={420} w={390} s={24} lh={50} o={S.lin('3.36s', 6)} lines={[
            {t: '15 credits: $15 for $9', at: '3.36s'},
            {t: 'discount 25% → $38.125', at: S.at('3.36s') + 3},
            {t: '$23.125 cash + $9', at: S.at('3.36s') + 6},
            {t: '+ 10% tax', at: S.at('3.36s') + 9},
          ]} foot={{t: '$35.3375', at: '3.96s', c: C.green}} />
        </div>
        <Svg>
          <g opacity={fadeJ}>
            {S.on(door + 16) ? <g opacity={S.lin(door + 16, 10)}>
              <line x1={975} y1={BUD} x2={1890} y2={BUD} stroke={C.text} strokeWidth={3} strokeDasharray="12 9" />
              <Tx x={1886} y={BUD - 12} s={26} c={C.text} w={700} a="end">$35.40 budget</Tx>
              <Tx x={1392} y={BUD + 56} s={28} c={C.red} w={800} a="start" o={S.lin(door + 20, 8)}>over</Tx>
            </g> : null}
            {/* the dotted side branch off the credit line */}
            <Draw d="M1382,657 C1430,657 1420,440 1468,440" p={S.ease('2.00s', 16)} c={C.amber} w={4} dash="3 10" />
            {S.on('2.00s') ? <Tx x={1665} y={395} s={30} c={C.amber} w={700} o={S.lin('2.00s', 10, 6)}>buy 15 credits</Tx> : null}
            {S.on('3.96s') ? <Tx x={1560} y={715} s={28} c={C.green} w={800} o={S.lin('3.96s', 10, 4)}>under</Tx> : null}
          </g>
        </Svg>
      </div>
      {/* after the pull: English on the left, the grid on the right, the shaky bridge between */}
      <Svg>
        {S.on('8.56s') ? <g opacity={S.lin('8.56s', 12)}>
          <Sheet x={160} y={600} w={330} h={340} lines={8} />
          <Tx x={325} y={985} s={30} c={C.paper} w={700}>English</Tx>
          <Grid x={1450} y={610} q={46} build={S.ease('8.56s', 18)} />
          <Tx x={1611} y={985} s={30} c={C.blue} w={700}>logic</Tx>
        </g> : null}
        <Bridge x1={500} y1={740} x2={1440} y2={740} p={S.ease('12.32s', 24)} sway={swayOf(S, '13.92s', 36, 26)} />
        {S.on('12.32s') ? <Tx x={970} y={870} s={32} c={C.violet} w={700} o={S.lin("12.32s", 12, 14)}>the shaky bridge</Tx> : null}
      </Svg>
      {S.on('8.56s') ? <Illus x={160} y={560} t="illustration" at="8.56s" /> : null}
    </>
  );
};
