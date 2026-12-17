// Scenes for section 0: Cold open (S0-1, S0-2)
import React from 'react';
import {C, FONT, rgba, useS, In, H, interpolate, CL} from '../kit';
import {TerminalCard} from '../rustkit';
import {Illus} from '../fx';
import {Lab, PaperTag, Crate, useP, lerp, MS} from '../motifs';

// ---------------------------------------------------------------- S0-1 A game in a terminal
// the program's silhouette: about thirty bars, as lines of code seen from far off (sketch)
const BARS = Array.from({length: 30}, (_, i) => {
  const ind = [0, 1, 1, 2, 2, 1, 0, 1, 2, 2, 3, 2, 1, 1, 2, 3, 3, 2, 1, 1, 2, 2, 1, 2, 3, 2, 1, 1, 0, 0][i];
  const w = [220, 300, 360, 260, 400, 180, 120, 330, 280, 380, 240, 300, 200, 340, 260, 420, 300, 220, 160, 280, 360, 240, 190, 320, 260, 300, 150, 120, 80, 40][i];
  return {ind, w};
});
const TAGS = [
  {bar: 4, at: '19.28s', t: 'variables', c: C.violet},
  {bar: 9, at: '20.40s', t: 'input', c: C.blue},
  {bar: 13, at: '21.12s', t: 'errors', c: C.red},
  {bar: 17, at: '21.68s', t: "other people's code", c: C.orange},
  {bar: 21, at: '23.00s', t: 'comparisons', c: C.gold},
  {bar: 25, at: '23.92s', t: 'loops', c: C.green},
];
const JOBS = [
  {t: 'read', at: '26.68s', c: C.blue},
  {t: 'pick', at: '27.68s', c: C.gold},
  {t: 'compare', at: '28.92s', c: C.violet},
  {t: 'repeat', at: '30.24s', c: C.green},
];
export const F01: React.FC = () => {
  const {S, e} = useP();
  const BX = 1000, BY = 250, BH = 17;
  const win = e('9.20s', 18, 6);
  return (
    <>
      <H at="0.56s" color={C.blue}>A game in a terminal</H>
      <TerminalCard x={110} y={250} s={28} at="0.56s" title="one run, sketched" cmd="cargo run" w={500} lines={[
        {t: 'Guess the number!', at: '0.56s', d: 16},
        {t: 'Please input your guess.', at: '0.56s', d: 20},
        {t: '50', at: '5.52s', c: C.gold},
        {t: 'You guessed: 50', at: '5.52s', d: 6},
        {t: 'Too big!', at: '7.20s'},
        {t: 'Please input your guess.', at: '7.20s', d: 6},
        {t: '25', at: '8.00s', c: C.gold},
        {t: 'You guessed: 25', at: '8.00s', d: 4},
        {t: 'Too small!', at: '8.00s', d: 10},
        {t: '…', at: '9.20s'},
        {t: 'You guessed: 37', at: '9.20s', d: 4},
        {t: 'You win!', at: '9.20s', d: 8, c: C.green},
      ]} />
      {/* the secret: a price tag, blank side out, turned over on the win */}
      <In at="2.72s" x={650} y={230} from="down">
        <PaperTag w={250} h={190} string={70} flip={win} back={<div style={{fontFamily: MS, fontSize: 84, fontWeight: 700, color: '#2a241a'}}>37</div>}>
          <div style={{fontSize: 30, fontWeight: 800, color: '#2a241a'}}>secret</div>
          <div style={{fontSize: 26, fontWeight: 600, color: '#5b4a22'}}>1 to 100</div>
        </PaperTag>
        <div style={{position: 'absolute', left: 20, top: 280}}><Illus x={0} y={0} /></div>
      </In>
      {/* s1: the program's silhouette */}
      {BARS.map((b, i) => {
        const o = S.on('11.36s') ? S.ease('11.36s', 10, i * 0.7) : 0;
        if (o <= 0) return null;
        const tag = TAGS.find(t => t.bar === i);
        const lit = tag && S.on(tag.at);
        return (
          <div key={i} style={{position: 'absolute', left: BX + b.ind * 34, top: BY + i * BH, width: b.w * (0.4 + 0.6 * o), height: 9, borderRadius: 5, background: lit ? tag!.c : rgba(C.slate, 0.42), opacity: o}} />
        );
      })}
      {S.on('11.36s') ? <>
        <Lab x={BX} y={BY + 30 * BH + 10} s={28} c={C.dim} o={e('11.36s', 14, 10)}>about 30 lines</Lab>
        <div style={{position: 'absolute', left: BX + 230, top: BY + 30 * BH + 12, opacity: e('11.36s', 14, 10)}}><Illus x={0} y={0} t="sketch" /></div>
      </> : null}
      {TAGS.map((t, i) => {
        if (!S.on(t.at)) return null;
        const b = BARS[t.bar];
        const p = S.sp(t.at);
        const x0 = BX + b.ind * 34 + b.w + 14;
        return (
          <div key={i} style={{position: 'absolute', left: 1500, top: BY + t.bar * BH - 17, opacity: Math.min(1, p * 1.5), transform: `translateX(${(1 - p) * 30}px)`}}>
            <div style={{position: 'absolute', left: x0 - 1500, top: 17, width: 1500 - x0 - 6, height: 2, background: rgba(t.c, 0.6)}} />
            <div style={{padding: '2px 14px', borderRadius: 8, background: rgba(t.c, 0.16), border: `2px solid ${t.c}`, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: t.c, whiteSpace: 'nowrap'}}>{t.t}</div>
          </div>
        );
      })}
      {/* s2: four jobs */}
      {JOBS.map((j, i) => {
        if (!S.on('25.36s')) return null;
        const x = BX + i * 205, y = 830;
        const fill = e(j.at, 12);
        const half = i === 1 ? (S.on('34.40s') ? 0.5 * e('34.40s', 14) : 0) : 0;
        const ring = i === 0 ? e('32.32s', 14) : 0;
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, width: 190, height: 64, opacity: S.ease('25.36s', 12, i * 2)}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 32, border: `3px solid ${fill > 0 ? j.c : rgba(C.slate, 0.6)}`, overflow: 'hidden', background: rgba(C.slate, 0.06)}}>
              <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${(i === 1 ? half : 1) * 100}%`, background: rgba(j.c, i === 1 ? 0.4 : 0.28 * fill)}} />
            </div>
            <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 800, color: fill > 0 ? j.c : C.dim, opacity: 0.35 + 0.65 * fill}}>{j.t}</div>
            {ring > 0 ? <div style={{position: 'absolute', left: -10, top: -10, right: -10, bottom: -10, borderRadius: 42, border: `5px solid ${C.blue}`, opacity: ring, transform: `scale(${1.15 - 0.15 * ring})`}} /> : null}
          </div>
        );
      })}
      <Lab x={BX} y={925} s={30} c={C.text} o={e('34.40s', 14, 4)}>this video: <span style={{color: C.blue}}>read</span>, plus the ingredients for <span style={{color: C.gold}}>pick</span></Lab>
    </>
  );
};

// ---------------------------------------------------------------- S0-2 Title and road map
const STOPS = [
  {n: 1, t: 'a new project', at: '3.44s', c: C.blue},
  {n: 2, t: 'reading a line', at: '4.64s', c: C.violet},
  {n: 3, t: 'when reading fails', at: '6.72s', c: C.red},
  {n: 4, t: 'a crate for randomness', at: '9.36s', c: C.orange},
];
export const F02: React.FC = () => {
  const {S, e} = useP();
  const un = e('0.36s', 18);
  const title = e('0.36s', 18, 6);
  const AW = 1720, AX = 100, AY = 110, AH = 200;
  const stripes = 12;
  return (
    <>
      {/* the awning unrolls from the left */}
      <div style={{position: 'absolute', left: AX, top: AY, width: AW * un, height: AH + 60, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: AW, height: AH, background: `repeating-linear-gradient(90deg, ${rgba(C.red, 0.85)} 0 ${AW / stripes / 2}px, #efe4c8 ${AW / stripes / 2}px ${AW / stripes}px)`, clipPath: 'polygon(3% 0, 97% 0, 100% 100%, 0 100%)'}} />
        {/* valance: scallops */}
        <div style={{position: 'absolute', left: 0, top: AH - 4, width: AW, height: 60, display: 'flex'}}>
          {Array.from({length: stripes * 2}, (_, i) => <div key={i} style={{width: AW / stripes / 2, height: 50, borderRadius: '0 0 40px 40px', background: i % 2 ? '#efe4c8' : rgba(C.red, 0.85)}} />)}
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 50, height: 110, background: rgba(C.bg, 0.86), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{fontFamily: FONT, fontSize: 92, fontWeight: 800, color: C.text, opacity: title, letterSpacing: 1}}>A Line and a Crate</div>
        </div>
      </div>
      <Illus x={100} y={385} at="0.96s" />
      {/* the rail */}
      {S.on('2.08s') ? <div style={{position: 'absolute', left: 160, top: 440, width: 1600 * e('2.08s', 16), height: 12, borderRadius: 6, background: C.slate}} /> : null}
      {STOPS.map((s, i) => {
        if (!S.on(s.at)) return null;
        const p = S.sp(s.at, 0, {damping: 9, stiffness: 120});
        const x = 190 + i * 400;
        return (
          <div key={i} style={{position: 'absolute', left: x, top: 446 + (p - 1) * 120, opacity: Math.min(1, p * 2)}}>
            <PaperTag w={340} h={170} string={64}>
              <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '0 18px'}}>
                <div style={{width: 48, height: 48, borderRadius: 24, background: s.c, color: C.bg, fontFamily: MS, fontWeight: 700, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{s.n}</div>
                <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: '#2a241a', lineHeight: 1.1, textAlign: 'left'}}>{s.t}</div>
              </div>
            </PaperTag>
          </div>
        );
      })}
      {S.on('10.32s') ? (
        <div style={{position: 'absolute', left: 190 + 3 * 400 + 40, top: 790 + (1 - S.sp('10.32s')) * -60, opacity: e('10.32s', 10)}}>
          <Crate w={260} h={150} lid={0.6} label={<span style={{fontFamily: FONT, fontSize: 26, fontWeight: 800}}>someone else's code</span>} />
        </div>
      ) : null}
    </>
  );
};
