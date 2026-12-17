// Section 1, what to carry in: S1-1, a rehearsal call sheet chalked up row by row.
import React from 'react';
import {C, FONT, MONO, rgba, useS, rnd} from '../kit';
import {Illus} from '../fx';
import {ZChip, mix, cl01} from '../motifs';
type K = string | number;

const CHALK = '#ece9df';
/** Chalks its children in: a left-to-right wipe on a key. */
const Chalk: React.FC<{at: K; x: number; y: number; dur?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({at, x, y, dur = 16, children, style}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const p = S.lin(at, dur);
  return <div style={{position: 'absolute', left: x, top: y, clipPath: `inset(-20px ${100 - p * 100}% -20px -20px)`, ...style}}>{children}</div>;
};
const ct = (t: React.ReactNode, c = CHALK, s = 32, mono = true, extra: React.CSSProperties = {}) => <div style={{fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: 700, color: c, whiteSpace: 'nowrap', textShadow: `0 0 2px ${rgba(c, 0.5)}`, ...extra}}>{t}</div>;

export const F03: React.FC = () => {
  const S = useS();
  const cues = ['s1', 's2', 's3', 's4'];
  let active = -1;
  cues.forEach((c, i) => { if (S.on(c)) active = i; });
  const Y = (i: number) => 172 + i * 206;
  const titles = ['A harness', 'Every input', 'Loops are unrolled', 'Experimental means -Z'];
  // row 2: the cloud, narrowed by the assume, one value picked out
  const dots = Array.from({length: 26}, (_, k) => ({x: 1160 + (k % 9) * 60 + (Math.floor(k / 9) % 2) * 28 + (rnd('dx' + k) - 0.5) * 10, y: 60 + Math.floor(k / 9) * 46 + (rnd('dy' + k) - 0.5) * 8, v: String(Math.floor(rnd('dv' + k) * 250))}));
  const cut = 1130 + 520 * mix(1, 0.62, S.ease('13.92s', 20));
  const pick = S.ease('17.92s', 22);
  return (
    <>
      <div style={{position: 'absolute', left: 90, top: 150, width: 1740, height: 850, borderRadius: 14, background: 'linear-gradient(180deg, #1f2924, #19211d)', border: '10px solid #5a4330', boxShadow: '0 20px 60px rgba(0,0,0,0.6)', boxSizing: 'border-box'}} />
      <Illus x={1620} y={110} t="illustration" />
      {[0, 1, 2].map(i => <div key={i} style={{position: 'absolute', left: 120, top: Y(i + 1) - 14, width: 1680, height: 2, background: rgba(CHALK, 0.18)}} />)}
      {titles.map((t, i) => (
        <div key={i} style={{position: 'absolute', left: 0, top: 0, opacity: S.on(cues[i]) ? (i === active ? 1 : 0.4) : 1}}>
          <Chalk at={cues[i]} x={130} y={Y(i) + 10}>{ct(<><span style={{color: rgba(CHALK, 0.55)}}>{i + 1}.</span> {t}</>, CHALK, 38, false)}</Chalk>
          {i === 0 ? (
            <>
              <Chalk at="4.40s" x={140} y={Y(0) + 80}>{ct('#[test]', C.dim, 32, true, {textDecoration: S.on('6.56s') ? 'line-through' : undefined, opacity: S.on('6.56s') ? 0.5 : 1})}</Chalk>
              <Chalk at="6.56s" x={330} y={Y(0) + 80}>{ct('#[kani::proof]', C.teal, 32)}</Chalk>
              <Chalk at="6.56s" x={140} y={Y(0) + 132}>{ct('looks like a test · checked for every input at once', rgba(CHALK, 0.8), 26, false)}</Chalk>
              {S.on('6.56s') ? (
                <svg style={{position: 'absolute', left: 1100, top: Y(0)}} width={600} height={190}>
                  {Array.from({length: 13}, (_, k) => {
                    const a = (-60 + k * 10) * Math.PI / 180, p = S.ease('6.56s', 20, k);
                    return <line key={k} x1={30} y1={95} x2={30 + Math.cos(a) * 540 * p} y2={95 + Math.sin(a) * 160 * p} stroke={rgba(C.violet, 0.7)} strokeWidth={3} strokeLinecap="round" />;
                  })}
                  <circle cx={30} cy={95} r={10} fill={C.teal} />
                </svg>
              ) : null}
            </>
          ) : null}
          {i === 1 ? (
            <>
              <Chalk at="10.08s" x={140} y={Y(1) + 74}>{ct('kani::any()   kani::any_where(|…| …)', C.violet, 30)}</Chalk>
              <Chalk at="13.92s" x={140} y={Y(1) + 124}>{ct('kani::assume(…)', C.gold, 30)}</Chalk>
              {S.on('10.08s') ? dots.map((d, k) => {
                const isPick = k === 4;
                const gone = d.x > cut ? 1 : 0;
                const o = S.ease('10.08s', 14, k) * (gone ? 0.12 : 1);
                const px = isPick ? mix(d.x, 1500, pick) : d.x, py = isPick ? mix(Y(1) + d.y, Y(1) + 20, pick) : Y(1) + d.y;
                return <div key={k} style={{position: 'absolute', left: px, top: py, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: isPick && S.on('17.92s') ? C.red : C.violet, opacity: o, transform: 'translate(-50%, -50%)'}}>{d.v}{isPick && S.on('17.92s') ? <div style={{position: 'absolute', left: -14, top: -10, width: 'calc(100% + 28px)', height: 48, borderRadius: 30, border: `3px solid ${C.red}`, boxSizing: 'border-box'}} /> : null}</div>;
              }) : null}
              {S.on('13.92s') ? <div style={{position: 'absolute', left: cut, top: Y(1) + 6, width: 5, height: 170, background: C.gold, borderRadius: 3}} /> : null}
              {S.on('17.92s') ? <div style={{position: 'absolute', left: 1560, top: Y(1) + 8, opacity: S.lin('17.92s', 14, 14), fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.red, whiteSpace: 'nowrap'}}>shown to you</div> : null}
            </>
          ) : null}
          {i === 2 ? (
            <>
              {Array.from({length: 6}, (_, k) => S.on('22.04s', k * 4) ? (
                <div key={k} style={{position: 'absolute', left: 140 + k * 176, top: Y(2) + 80, width: 156, height: 64, borderRadius: 10, border: `3px solid ${rgba(C.blue, 0.9)}`, background: rgba(C.blue, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: S.lin('22.04s', 8, k * 4), fontFamily: MONO, fontSize: 24, fontWeight: 700, color: CHALK}}>body {k + 1}</div>
              ) : null)}
              {S.on('25.00s') ? <div style={{position: 'absolute', left: 1194, top: Y(2) + 64, width: 8, height: 96 * S.ease('25.00s', 12), background: C.gold, borderRadius: 4}} /> : null}
              <Chalk at="25.00s" x={140} y={Y(2) + 150}>{ct('#[kani::unwind(6)]', C.gold, 28)}</Chalk>
              {S.on('29.84s') ? (
                <div style={{position: 'absolute', left: 1222, top: Y(2) + 82, opacity: S.lin('29.84s', 10), transform: `scale(${0.8 + 0.2 * S.sp('29.84s')})`, transformOrigin: 'left center', display: 'flex', alignItems: 'center', gap: 16}}>
                  <div style={{width: 156, height: 64, borderRadius: 10, border: `3px dashed ${C.red}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, color: C.red}}>7?</div>
                  {ct('unwinding assertion', C.red, 28, false)}
                </div>
              ) : null}
              <Chalk at="29.84s" x={560} y={Y(2) + 150}>{ct('could still go round ⇒ fails · never stops quietly', rgba(CHALK, 0.8), 26, false)}</Chalk>
            </>
          ) : null}
          {i === 3 ? (
            <>
              {['-Z stubbing', '-Z function-contracts', '-Z loop-contracts', '-Z quantifiers'].map((t, k) => S.on('39.20s', k * 5) ? (
                <div key={k} style={{position: 'absolute', left: [140, 440, 830, 1180][k], top: Y(3) + 70, opacity: S.lin('39.20s', 8, k * 5), transform: `scale(${0.7 + 0.3 * S.sp('39.20s', k * 5)})`, transformOrigin: 'left center'}}><ZChip t={t} s={24} /></div>
              ) : null)}
              <Chalk at="44.32s" x={140} y={Y(3) + 128} dur={24}>{ct('error: Using the stub attribute requires activating the unstable `stubbing` feature', C.red, 24)}</Chalk>
              <Chalk at="46.67s" x={850} y={Y(3) + 162}>{ct('↑ ignored without it', C.dim, 24, false)}</Chalk>
            </>
          ) : null}
        </div>
      ))}
    </>
  );
};
void cl01;
