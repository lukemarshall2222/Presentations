// Scenes for section 5: Bad input (S5-1 … S5-4)
import React from 'react';
import {flannel} from '@remotion/effects/flannel';
import {speckle} from '@remotion/effects/speckle';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow, Ring, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, rustGeom, termGeom} from '../rustkit';
import {R, monoStack} from '../palette';
import {Fx, Illus} from '../fx';
import {Lab, Cap, Rs, Val, Tick, RingBox, Strike, Strip, Meter, NEEDLE, Fork, ForkTag, ToolStand, KeyCap, Stave, RepeatSign, FinalBar, Playhead, txt, lerp, clamp01, mix} from '../motifs';

const win = (S: ReturnType<typeof useS>, a: string, b: string) => {
  const f0 = S.at(a), f1 = S.at(b);
  return {on: S.f >= f0 && S.f <= f1, p: clamp01((S.f - f0) / (f1 - f0))};
};

// ---------------------------------------------------------------- S5-1 Bad input: ask again
const MATCHP = `let guess: u32 = guess.trim().parse().expect("Please type a number!");
let guess: u32 = match guess.trim().parse() {
    Ok(num) => num,
    Err(_) => continue,
};`;
export const F18: React.FC = () => {
  const S = useS();
  const X = 250, Y = 380, s = 32;
  const g = rustGeom(X, Y, s);
  const RE = X + Math.round(70 * s * 0.6 + 72);
  const old = S.lin('10.32s', 10);
  const okY = g.lineTop(2) + 4, okX = lerp(RE + 20, g.colX(22), S.ease('15.20s', 16));
  const split = S.ease('16.72s', 14);
  const ride = S.ease('20.88s', 22);
  const n76x = g.colX(22) + 62, n76y = g.lineTop(2) + 4;
  const errY = g.lineTop(3) + 4, errX = lerp(RE + 20, g.colX(25), S.ease('22.80s', 16));
  const fade = S.ease('25.76s', 16);
  const jump = S.ease('27.20s', 10, 10);
  return (
    <>
      <H at="0.0s" color={C.red}>Bad input: ask again</H>
      {S.on('s2') ? <Lab x={g.colX(0)} y={Y - 52} s={30} mono c={C.dim} o={0.8 * S.ease('s2', 10)}><span style={{color: rgba(C.violet, 0.8)}}>loop</span> {'{ …'}</Lab> : null}
      <RustCard x={X} y={Y} s={s} at="0.0s" code={MATCHP} lineAt={[undefined, '10.32s', '10.32s', '10.32s', '10.32s']}
        hl={[{line: 0, at: '3.52s', from: 37, to: 70, color: C.red, out: '10.32s'}, {line: 2, at: '15.20s', color: C.green}, {line: 3, at: '22.80s', color: C.red}]}>
        {old > 0 ? <div style={{position: 'absolute', left: 8, right: 8, top: g.lineTop(0) - Y, height: g.lh, background: rgba(R.code, 0.6 * old)}} /> : null}
      </RustCard>
      <Strike x={g.colX(0) - 4} y={g.lineY(0)} w={70 * g.cw + 8} at="10.32s" color={C.red} th={3} />
      {/* Ok(76) unwrapped */}
      {S.on('15.20s') && !S.on('20.88s', 4) ? <div style={{position: 'absolute', left: okX, top: okY, display: 'flex', alignItems: 'center', ...txt(30, 800, C.green, true), opacity: S.ease('15.20s', 8) * (1 - S.lin('20.88s', 4))}}>
        <span style={{transform: `translateX(${-30 * split}px)`, opacity: 1 - 0.7 * split, padding: '2px 0 2px 12px', background: rgba(C.green, 0.15), border: `2px solid ${C.green}`, borderRight: 'none', borderRadius: '10px 0 0 10px'}}>Ok(</span>
        <span style={{width: 54, color: C.gold, opacity: 1 - split, textAlign: 'center', padding: '2px 0', background: rgba(C.green, 0.15), borderTop: `2px solid ${C.green}`, borderBottom: `2px solid ${C.green}`}}>76</span>
        <span style={{transform: `translateX(${30 * split}px)`, opacity: 1 - 0.7 * split, padding: '2px 12px 2px 0', background: rgba(C.green, 0.15), border: `2px solid ${C.green}`, borderLeft: 'none', borderRadius: '0 10px 10px 0'}}>)</span>
      </div> : null}
      {S.on('16.72s') ? <div style={{position: 'absolute', left: n76x, top: n76y, opacity: S.ease('16.72s', 8, 6) * (1 - S.lin('20.88s', 10))}}>
        <Val t="76" s={28} />
        <div style={{position: 'absolute', left: 84, top: 6, ...txt(26, 700, C.gold, true)}}>num</div>
      </div> : null}
      {S.on('20.88s') ? <div style={{position: 'absolute', left: X - 118, top: g.lineTop(1) + 2, opacity: S.ease('20.88s', 10, 6), transform: `scale(${0.7 + 0.3 * S.ease('20.88s', 12, 6)})`}}><Val t="76" s={28} /></div> : null}
      <Svg><Arrow x1={X - 26} y1={g.lineY(1)} x2={X + 6} y2={g.lineY(1)} at="20.88s" d={12} color={C.gold} w={4} /></Svg>
      {S.on('15.20s') && !S.on('20.88s') ? <Illus x={g.colX(22) + 220} y={g.lineTop(2) + 8} t="for example" /> : null}
      <RingBox x={g.colX(4) - 4} y={g.lineTop(1) + 2} w={5 * g.cw + 8} h={g.lh - 4} at="20.88s" d={20} color={C.gold} />
      <Cap at="20.88s" d={16} x={X} y={706} s={34} c={C.gold}>the number inside becomes guess</Cap>
      {/* Err(…) swallowed by _ */}
      {S.on('22.80s') ? <div style={{position: 'absolute', left: errX, top: errY, display: 'flex', alignItems: 'center', ...txt(30, 800, C.red, true), opacity: S.ease('22.80s', 8) * (1 - 0.5 * S.lin('27.20s', 8)), padding: '2px 12px', background: rgba(C.red, 0.15), border: `2px solid ${C.red}`, borderRadius: 10}}>
        Err(<span style={{display: 'inline-block', width: 30, opacity: 1 - fade, transform: `scale(${1 - 0.5 * fade})`}}>…</span>)
      </div> : null}
      <RingBox x={g.colX(8) - 4} y={g.lineTop(3) + 2} w={g.cw + 8} h={g.lh - 4} at="23.68s" color={C.red} />
      <Cap at="23.68s" x={X} y={760} s={34} c={C.red}><span style={{fontFamily: MONO, fontStyle: 'normal'}}>_</span> matches any error</Cap>
      {/* continue: the playhead jumps back to the top of the loop */}
      {S.on('27.20s') ? (() => {
        const y = lerp(g.lineY(3), Y - 84, jump);
        return <Svg>
          <line x1={X + 10} y1={y} x2={RE - 10} y2={y} stroke={C.green} strokeWidth={3} opacity={0.8} />
          <polygon points={`${X - 16},${y - 10} ${X - 16},${y + 10} ${X},${y}`} fill={C.green} />
          <Arrow x1={X - 40} y1={g.lineY(3)} x2={X - 40} y2={Y - 82} at="27.20s" color={C.green} w={4} bend={40} />
        </Svg>;
      })() : null}
      <TerminalCard x={X} y={836} s={32} at="30.64s" cmd="" title="Terminal" lines={['Please input your guess.']} />
    </>
  );
};

// ---------------------------------------------------------------- S5-2 A full game
const GAME = ['Guess the number!', 'The secret number is: 33', 'Please input your guess.', '8', 'You guessed: 8', 'Too small!', 'Please input your guess.', '63', 'You guessed: 63', 'Too big!', 'Please input your guess.', 'foo', 'Please input your guess.', '33', 'You guessed: 33', 'You win!'];
const GAT: [string, number, string?][] = [
  ['0.88s', 0], ['3.60s', 0], ['3.60s', 6], ['4.88s', 0, C.gold], ['4.88s', 4], ['5.68s', 0], ['5.68s', 4], ['6.64s', 0, C.gold], ['6.64s', 4], ['7.84s', 0], ['7.84s', 4],
  ['9.36s', 0, C.gold], ['13.84s', 0], ['14.88s', 0, C.gold], ['14.88s', 4], ['16.24s', 0, C.green],
];
export const F19: React.FC = () => {
  const S = useS();
  const TX = 100, TY = 222, ts = 26, TW = 640;
  const tg = termGeom(TX, TY, ts);
  const ang = (() => {
    let a = NEEDLE.rest, prev = NEEDLE.rest;
    for (const [k, v] of [['5.68s', NEEDLE.less], ['7.84s', NEEDLE.greater], ['14.88s', NEEDLE.equal]] as [string, number][]) { a += (v - prev) * S.sp(k, 0, {damping: 11}); prev = v; }
    return a;
  })();
  const fw = win(S, '11.76s', '13.84s');
  const feltY = tg.lineTop(12) - 2, feltH = tg.lh + 4;
  const lay = S.ease('11.76s', 12);
  const blink = !S.on('17.60s') && S.on('16.24s') && Math.floor(S.f / 10) % 2 === 0;
  const felt = (
    <div style={{position: 'absolute', left: 0, top: 0, width: (TW - 20) * lay, height: feltH, borderRadius: 6, background: '#8b5a44', boxShadow: '0 4px 10px rgba(0,0,0,0.5)'}} />
  );
  const peekClosed = S.on('21.00s');
  return (
    <>
      <H at="0.0s" color={C.green}>A full game</H>
      <TerminalCard x={TX} y={TY} s={ts} w={TW} at="0.88s" title="one run" lines={GAME.map((t, i) => ({t, at: GAT[i][0], d: GAT[i][1], c: GAT[i][2]}))}>
        {blink ? <div style={{position: 'absolute', left: tg.colX(9) - TX, top: tg.lineTop(16) - TY + 6, width: 14, height: tg.lh - 12, background: rgba(C.text, 0.8)}} /> : null}
      </TerminalCard>
      {/* the felt mute over foo */}
      {S.on('11.76s') ? (
        fw.on ? <Fx x={TX + 10} y={feltY} w={TW - 20} h={feltH} effects={[flannel({amount: 0.85, size: 40, softness: 0.25, baseColor: '#8b5a44', stripeColor: '#3a2219'})]}>{felt}</Fx>
          : <div style={{position: 'absolute', left: TX + 10, top: feltY, width: TW - 20, height: feltH}}>{felt}</div>
      ) : null}
      {S.on('11.76s') ? <Illus x={TX + TW + 20} y={feltY + 6} t="illustration" /> : null}
      <Cap at="13.84s" x={TX + TW + 214} y={feltY + 2} s={30} c={C.text}>ignored, asked again</Cap>
      {/* the meter */}
      <Meter cx={1260} cy={600} r={170} ang={ang} subs={false} lit={S.on('14.88s') ? 1 : S.on('7.84s') ? 2 : S.on('5.68s') ? 0 : -1} o={S.ease('3.60s', 12)} />
      {/* delete the peek */}
      <RustCard x={820} y={850} s={24} at="20.16s" code={'println!("The secret number is: {secret_number}");'} border={C.gold} />
      <Strike x={846} y={850 + 22 + 18} w={51 * 14.4 + 8} at="20.16s" d={12} color={C.red} />
      {S.on('20.16s') ? <>
        <Fork x={1680} y={520} sc={0.6} o={S.ease('20.16s', 10)} />
        <ForkTag x={1620} y={790} s={0.8} v={peekClosed ? '?' : '33'} o={S.ease('20.16s', 10)} />
      </> : null}
      <Cap at="23.60s" x={820} y={956} s={32} c={C.gold}>delete the peek: the game is done</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S5-3 The whole game
const WHOLE = `use std::cmp::Ordering;
use std::io;
use rand::Rng;

fn main() {
    println!("Guess the number!");

    let secret_number = rand::thread_rng().gen_range(1..=100);

    loop {
        println!("Please input your guess.");

        let mut guess = String::new();
        io::stdin()
            .read_line(&mut guess)
            .expect("Failed to read line");

        let guess: u32 = match guess.trim().parse() {
            Ok(num) => num,
            Err(_) => continue,
        };

        println!("You guessed: {guess}");

        match guess.cmp(&secret_number) {
            Ordering::Less => println!("Too small!"),
            Ordering::Greater => println!("Too big!"),
            Ordering::Equal => {
                println!("You win!");
                break;
            }
        }
    }
}`.split('\n');
export const F20: React.FC = () => {
  const S = useS();
  const s = 20;
  const LX = 180, RX = 1100, Y = 226;
  const gl = rustGeom(LX, Y, s), gr = rustGeom(RX, Y, s);
  const left = WHOLE.slice(0, 16).join('\n'), right = WHOLE.slice(17).join('\n');
  const pull = S.ease('0.76s', 24);
  const sc = lerp(1.14, 1, pull);
  const bar = (g: typeof gl, x: number, a: number, b: number, p: number, c: string) => p > 0 ? <rect x={x} y={g.lineTop(a) + 3} width={9} height={(g.lineTop(b + 1) - g.lineTop(a) - 6) * clamp01(p)} rx={4} fill={c} /> : null;
  const gold = S.ease('5.20s', 12), green1 = S.ease('8.92s', 30), blue1 = S.ease('9.84s', 16), blue2 = S.ease('11.52s', 12), vio = S.ease('12.32s', 16), green2 = S.ease('14.08s', 26);
  return (
    <>
      <H at="0.0s" color={C.green}>The whole game</H>
      <Cap at="2.08s" x={1460} y={150} s={32} c={C.dim}>about 30 lines</Cap>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${sc})`, transformOrigin: '50% 40%', opacity: S.ease('0.76s', 10)}}>
        <RustCard x={LX} y={Y} s={s} at={0} code={left} />
        <RustCard x={RX} y={Y} s={s} at={0} code={right} hl={[{line: 12, at: '15.36s', from: 16, to: 22, color: C.green}]} />
        <Svg>
          {bar(gl, LX - 56, 9, 15, green1, C.green)}
          {bar(gl, LX - 40, 10, 15, blue1, C.blue)}
          {bar(gl, LX - 24, 7, 7, gold, C.gold)}
          {bar(gr, RX - 40, 0, 15, green2, C.green)}
          {bar(gr, RX - 24, 0, 3, blue2, C.blue)}
          {bar(gr, RX - 24, 7, 14, vio, C.violet)}
        </Svg>
        <Lab x={LX + 828 + 10} y={gl.lineTop(7) - 4} s={28} c={C.gold} wt={800} o={S.ease('6.32s', 8)}>1×</Lab>
      </div>
      <RingBox x={gr.colX(16) - 4} y={gr.lineTop(12)} w={6 * gr.cw + 8} h={gr.lh} at="15.36s" color={C.green} />
      {S.on('s1') ? <In at="s1" x={380} y={830} w={1160} h={180} from="up">
        <ToolStand x={0} y={0} fill={[1, gold, vio, green2]} bright={[blue2, 0, 0, 0]} />
      </In> : null}
      {S.on('s1') ? <Illus x={1560} y={850} t="illustration" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S5-4 Your turn: when the input runs out
const FIX = `let bytes = io::stdin().read_line(&mut guess)
    .expect("Failed to read line");
if bytes == 0 { break; }`;
export const F21: React.FC = () => {
  const S = useS();
  const TX = 100, TY = 500, ts = 26, TW = 820, ROWS = 7;
  const tg = termGeom(TX, TY, ts);
  // scrolling prompts: a row every 8 frames, then much faster on "hundreds"
  const t0 = S.at('13.41s'), tf = S.at('27.89s');
  const rowsDone = S.f < t0 ? 0 : S.f < tf ? (S.f - t0) / 8 : (tf - t0) / 8 + (S.f - tf) * 6;
  const sw = win(S, '27.89s', '30.25s');
  const spk = sw.on ? {density: Math.min(1, 0.15 + 0.75 * Math.sin(Math.PI * sw.p)), size: Math.max(1, Math.min(50, 3 + 13 * Math.sin(Math.PI * sw.p))), randomness: 1} : null;
  const term = (
    <div style={{position: 'absolute', left: 0, top: 0, width: TW, height: 46 + 44 + ROWS * tg.lh}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: R.term, border: `2px solid ${rgba(C.slate, 0.35)}`}} />
      <div style={{position: 'absolute', left: 18, top: 14, display: 'flex', gap: 10}}>{[C.red, C.gold, C.green].map((c, k) => <div key={k} style={{width: 14, height: 14, borderRadius: 7, background: rgba(c, 0.75)}} />)}</div>
      <div style={{position: 'absolute', left: 90, top: 10, ...txt(20, 600, C.dim)}}>the finished game, input closed</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 46 + 22, height: ROWS * tg.lh, overflow: 'hidden'}}>
        {S.on('13.41s') ? Array.from({length: ROWS + 1}, (_, i) => {
          const n = Math.floor(rowsDone);
          const frac = rowsDone - n;
          const shown = Math.min(ROWS, n + 1);
          if (i >= shown && n < ROWS) return null;
          const y = n < ROWS ? i * tg.lh : (i - frac) * tg.lh;
          return <div key={i} style={{position: 'absolute', left: 32, top: y, height: tg.lh, lineHeight: `${tg.lh}px`, ...txt(ts, 400, R.termText, true)}}>Please input your guess.</div>;
        }) : null}
      </div>
    </div>
  );
  // the small stave and its playhead: round and round, then out through the exit on "break."
  const SX = 100, SY = 900, SG = 18, OX = 190, CXs = 700, END = 820;
  const lapF = S.f >= tf ? 8 : 20;
  const lapPos = S.f < t0 ? 0 : S.f < tf ? ((S.f - t0) % 20) / 20 : (((tf - t0) % 20) / 20 + (S.f - tf) / lapF) % 1;
  const out = S.ease('37.89s', 18);
  const exitX = lerp(OX + 20 + (CXs - OX - 20) * lapPos, END - 10, out);
  const leaving = S.on('37.89s');
  const phX = leaving ? lerp(OX + 20 + (CXs - OX - 20) * 0.5, END - 10, out) : OX + 20 + (CXs - OX - 20) * lapPos;
  const gate = leaving ? Math.sin(Math.PI * clamp01(out * 1.3)) : 0;
  void exitX;
  const g = rustGeom(1000, 700, 24, 'x');
  const chain = [
    {k: '18.77s', n: <><Rs t="read_line" /> <span style={{fontFamily: FONT, color: C.dim}}>returns</span> <span style={{color: C.green}}>Ok(0)</span></>},
    {k: '20.85s', n: null},
    {k: '23.41s', n: <span style={{fontFamily: FONT, color: C.red}}>parse fails</span>},
    {k: '25.25s', n: <><Rs t="continue" /> <span style={{fontFamily: FONT, color: C.dim}}>⇒ ask again, forever</span></>},
  ];
  return (
    <>
      <H at="0.56s" color={C.gold}>Your turn: when the input runs out</H>
      <In at="0.56s" x={100} y={240} w={840} h={230} from="up">
        <div style={{boxSizing: 'border-box', width: '100%', height: '100%', borderRadius: 20, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.1), padding: '20px 30px'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 22, minHeight: 66}}>
            <span style={{opacity: S.ease('4.24s', 8)}}><KeyCap t="Ctrl-D" s={36} /></span>
            <span style={{...txt(34, 600, C.text), opacity: S.ease('5.72s', 8)}}>which closes the input</span>
          </div>
          <div style={{...txt(40, 800, C.text), marginTop: 30, opacity: S.ease('8.00s', 8)}}>What does the finished game do?</div>
        </div>
      </In>
      <Ring x={1760} y={190} />
      {/* the terminal, spinning */}
      {S.on('13.41s') ? (
        <Fx x={TX} y={TY} w={TW} h={46 + 44 + ROWS * tg.lh} effects={spk ? [speckle(spk)] : []} style={{opacity: S.ease('13.41s', 8)}}>{term}</Fx>
      ) : null}
      {S.on('13.41s') ? <div style={{opacity: S.ease('13.41s', 10)}}>
        <Svg>
          <Stave x={SX} y={SY} w={END - SX} g={SG} />
          <RepeatSign x={OX} y={SY} g={SG} open />
          <RepeatSign x={CXs} y={SY} g={SG} swing={60 * gate} />
          <FinalBar x={END} y={SY} g={SG} o={S.ease('37.89s', 10)} />
          <Playhead x={phX} y={SY - 18} h={4 * SG + 30} />
        </Svg>
        <Illus x={END + 24} y={SY + 66} t="illustration" />
      </div> : null}
      {/* why it spins */}
      {chain.map((c, i) => (
        <In key={i} at={c.k} x={1000} y={250 + i * 92} from="left">
          {c.n ? <div style={{...txt(34, 700, C.text, true)}}>{c.n}</div>
            : <div style={{position: 'relative', height: 84}}><Strip x={0} y={-4} cells={[]} brackets /><span style={{position: 'absolute', left: 330, top: 18, ...txt(30, 600, C.dim)}}>stays empty</span></div>}
        </In>
      ))}
      <Cap at="27.89s" x={1000} y={630} s={34} c={C.gold}>≈ 337,000 prompts a second, in one test</Cap>
      {/* the way out */}
      <RustCard x={1000} y={700} s={24} at="33.89s" title="an extra, beyond the usual game" border={C.gold} code={FIX}
        hl={[{line: 0, at: '34.69s', from: 4, to: 9, color: C.gold}, {line: 2, at: '37.89s', from: 16, to: 22, color: C.green}]} />
      <RingBox x={g.colX(3) - 4} y={g.lineTop(2)} w={10 * g.cw + 8} h={g.lh} at="37.45s" color={C.gold} />
      <Cap at="37.89s" d={4} x={1000} y={912} s={30} c={C.green}>0 bytes means the input has ended</Cap>
    </>
  );
};
