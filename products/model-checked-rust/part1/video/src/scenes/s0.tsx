// Scenes for section 0: Cold open (S0-1, S0-2)
import React from 'react';
import {gridlines} from '@remotion/effects/gridlines';
import {C, MONO, rgba, useS, In, T, H, Svg, Arrow} from '../kit';
import {CodeCard, Term, CBMC} from '../kani';
import {Fx, Illus} from '../fx';
import {ROUND_UP, TEST, HARN, Cloud, Readout, Cap, Pill, geo, lerp, flapText, txt} from '../motifs';

// ---------------------------------------------------------------- F01 · S0-1 It passes its test
const P = {x: 1010, y: 290, s: 600};
export const F01: React.FC = () => {
  const S = useS();
  const shrink = S.ease('s2', 24);
  const tS1 = S.at('s1');
  const lines = [
    ...ROUND_UP.map((t, i) => ({t, m: (i === 0 ? '' : 'c') as any, c: i === 0 ? C.dim : undefined})),
    {t: ''},
    ...TEST.map((t, i) => ({t, at: tS1 + i * 4})),
  ];
  // the plane of all (x, align) pairs
  const plane = S.on('s2');
  const open = S.ease('s2', 22, 6);
  const gp = S.lin('20.64s', S.at('24.48s') - S.at('20.64s'));
  const gOn = S.on('20.64s') && !S.on('25.5s');
  const gs = Math.max(2, Math.min(240, 240 * Math.pow(2 / 240, gp)));
  const lw = Math.max(0.6, Math.min(2.5, gs * 0.3));
  const haze = S.lin('24.0s', 14);
  const fill = S.ease('32.4s', 6);
  const blips = S.on('26.64s');
  const bx = P.x + 10, by = P.y + P.s - 10;
  return (
    <>
      <H color={C.blue}>It passes its test</H>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translateX(${-30 * shrink}px) scale(${1 - 0.18 * shrink})`, transformOrigin: '100px 250px'}}>
        <CodeCard x={100} y={250} w={900} s={28} gut lines={lines} />
        <Term x={100} y={720} w={900} s={28} at="12.0s" title="cargo test" rows={[{t: 'test result: ok. 1 passed; 0 failed', c: C.green}]} />
      </div>
      <Illus x={100} y={214} t="for example" />
      <In at="5.92s" out="s2" x={1060} y={330} from="left"><Pill c={C.blue} s={34} mono>10 ⇒ 16</Pill></In>
      <In at="7.92s" out="s2" x={1060} y={420} from="left"><Pill c={C.blue} s={34} mono>16 ⇒ 16</Pill></In>
      {plane ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: open}}>
          <Fx x={P.x} y={P.y} w={P.s} h={P.s} effects={gOn ? [gridlines({gridSize: gs, lineWidth: lw, lineColor: '#9aa3b5', backgroundColor: 'transparent'})] : []}>
            <div style={{position: 'absolute', inset: 0, background: '#0c1016', transform: `scale(${0.6 + 0.4 * open})`}} />
            {!gOn && S.on('25.5s') ? <div style={{position: 'absolute', inset: 0, background: rgba(C.slate, 0.32)}} /> : null}
          </Fx>
          <div style={{position: 'absolute', left: P.x, top: P.y, width: P.s, height: P.s, boxSizing: 'border-box', border: `3px solid ${rgba(C.slate, 0.7)}`, background: rgba(C.violet, 0.6 * fill)}} />
          {gOn ? <div style={{position: 'absolute', left: P.x, top: P.y, width: P.s, height: P.s, background: rgba(C.slate, 0.3 * haze)}} /> : null}
        </div>
      ) : null}
      {/* axes */}
      <In at="15.84s" x={P.x} y={P.y + P.s + 14} w={P.s} from="fade">
        <div style={{display: 'flex', justifyContent: 'space-between', ...txt(24, 500, C.dim, true)}}><span>0</span><span style={{...txt(30, 700, C.violet, true)}}>x: u32</span><span>4294967295</span></div>
      </In>
      <In at="18.88s" x={P.x - P.s / 2 - 22} y={P.y + P.s / 2 - 18} w={P.s} from="fade" style={{transform: 'rotate(-90deg)'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', ...txt(24, 500, C.dim, true)}}><span>0</span><span style={{...txt(30, 700, C.violet, true)}}>align: u32</span><span>4294967295</span></div>
      </In>
      <In at="24.48s" x={P.x - 200} y={P.y + P.s + 58} w={P.s + 400} from="fade">
        <T s={32} w={700} c={C.text} center mono>4,294,967,296 × 4,294,967,296 <span style={{fontFamily: 'inherit', color: C.dim}}>pairs</span></T>
      </In>
      {blips ? (
        <Svg>
          <line x1={bx} y1={by} x2={P.x + 150} y2={P.y + P.s - 130} stroke={C.green} strokeWidth={2.5} opacity={S.lin('26.64s', 8)} />
          <line x1={bx + 8} y1={by} x2={P.x + 150} y2={P.y + P.s - 130} stroke={C.green} strokeWidth={2.5} opacity={S.lin('26.64s', 8)} />
          <circle cx={bx} cy={by} r={5} fill={C.green} />
          <circle cx={bx + 8} cy={by} r={5} fill={C.green} />
        </Svg>
      ) : null}
      <In at="26.64s" d={4} x={P.x + 120} y={P.y + P.s - 190} from="fade"><Pill c={C.green} s={28}>what the test tried: (10, 8), (16, 8)</Pill></In>
      <Illus x={P.x + P.s - 160} y={P.y - 40} t="illustration" at="s2" d={10} />
      <In at="32.4s" x={P.x} y={P.y + P.s / 2 - 30} w={P.s} from="fade"><div style={{textAlign: 'center'}}><Pill c={C.violet} s={32}>every pair: the cloud of inputs</Pill></div></In>
    </>
  );
};

// ---------------------------------------------------------------- F02 · S0-2 Kani checks every input
const ROWS = ['attempt to add with overflow', 'attempt to subtract with overflow', 'attempt to divide by zero'];
const N = 33, CW = 24, CG = 2, BX = 980, BY = 286, RH = 46;
const Board: React.FC = () => {
  const S = useS();
  const t = S.on('48.64s');
  const keys = ['32.24s', '34.16s', '36.0s'];
  const title = ['', 'Read the Verdict', ''];
  return (
    <In at="s3" x={BX - 14} y={BY - 44} w={N * (CW + CG) + 26} from="fade">
      <div style={{...txt(22, 700, C.dim, true), marginLeft: 4, marginBottom: 6}}>Failed Checks:</div>
      {[0, 1, 2].map(r => {
        let s: string;
        if (t) {
          const tt = title[r];
          const pad = Math.floor((N - tt.length) / 2);
          s = flapText(S.f, S.at('48.64s'), ROWS[r], ' '.repeat(pad) + tt, N, 0.5);
        } else s = S.on(keys[r]) ? flapText(S.f, S.at(keys[r]), '', ROWS[r], N, 0.9) : ' '.repeat(N);
        const settled = t ? S.on('48.64s', 6 + N * 0.5) : S.on(keys[r], 6 + N * 0.9);
        const col = t ? (r === 1 ? C.text : C.dim) : settled ? C.red : C.text;
        const big = t && r === 1 && settled;
        return (
          <div key={r} style={{display: 'flex', gap: CG, marginBottom: 6}}>
            {s.split('').map((ch, i) => (
              <div key={i} style={{width: CW, height: RH, borderRadius: 4, background: '#0b0c10', border: `1px solid #2b303a`, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden'}}>
                <div style={{position: 'absolute', left: 0, right: 0, top: RH / 2 - 0.5, height: 1, background: '#000'}} />
                <span style={{fontFamily: MONO, fontSize: big ? 34 : 28, fontWeight: 800, color: col}}>{ch}</span>
              </div>
            ))}
          </div>
        );
      })}
    </In>
  );
};

export const F02: React.FC = () => {
  const S = useS();
  const tS1 = S.at('s1');
  const g = geo(100, 240, 23, true);
  const lines = [
    ...ROUND_UP.map((t, i) => ({t, m: (i === 0 ? '' : 'c') as any, c: i === 0 ? C.dim : undefined})),
    {t: ''},
    ...TEST.map(t => ({t, c: undefined})),
    {t: ''},
    ...HARN.map((t, i) => ({t, at: tS1 + i * 5, m: (i === 5 ? (S.on('14.56s') ? 'h' : '') : 'h') as any})),
  ];
  // the cloud pours into the two kani::any() lines
  const pour = S.on('8.56s');
  const cx = 1020, cy = 700;
  const anyX = g.col(17) + 80;
  const red = S.ease('39.6s', 18);
  return (
    <>
      <H color={C.teal}>Kani checks every input</H>
      <CodeCard x={100} y={240} w={790} s={23} gut lines={lines} hl={[{at: '8.56s', a: 14, b: 15, c: C.violet, until: '14.56s'}, {at: '14.56s', a: 17, b: 17, c: C.teal, until: 's2'}]} />
      <Illus x={760} y={204} t="for example" />
      {/* the lilac plane of every pair, shrinking to a small cloud */}
      {!S.on('8.56s', 24) ? (() => {
        const k = S.ease('8.56s', 24);
        const sz = lerp(P.s, 120, k), l = lerp(P.x, cx - 60, k), t = lerp(P.y, cy - 50, k);
        return (
          <div style={{position: 'absolute', left: l, top: t, width: sz, height: lerp(P.s, 100, k), borderRadius: `${50 * k}%`, background: rgba(C.violet, 0.6), border: `3px solid ${rgba(C.slate, 0.7 * (1 - k))}`, opacity: S.lin(0, 10)}}>
            <div style={{position: 'absolute', left: 0, right: 0, top: '46%', textAlign: 'center', opacity: 1 - k}}><Pill c={C.violet} s={30}>every (x, align)</Pill></div>
          </div>
        );
      })() : null}
      {pour ? (
        <>
          <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('8.56s', 10, 14)}}>
            <Cloud cx={cx} cy={cy} rx={60} ry={50} n={40} seed="f02" r={5} />
          </div>
          <Svg>
            {Array.from({length: 18}, (_, i) => {
              const p = S.lin('8.56s', 26, 8 + i * 2.5);
              if (p <= 0 || p >= 1) return null;
              const ty = i % 2 ? g.mid(13) : g.mid(14);
              const x = lerp(cx - 40, anyX, p), y = lerp(cy, ty, p) - Math.sin(p * Math.PI) * 50;
              return <circle key={i} cx={x} cy={y} r={6} fill={C.violet} opacity={0.9} />;
            })}
          </Svg>
        </>
      ) : null}
      <Term x={100} y={890} w={790} s={24} at="s2" title="terminal" rows={[{t: 'kani round_up.rs', cmd: true, at: 's2'}]} />
      {/* the checker, fed by both panels */}
      <Svg>
        <Arrow x1={895} y1={g.mid(2)} x2={1556} y2={612} at="22.44s" d={8} color={C.blue} w={4} bend={-60} out="s3" />
        <Arrow x1={895} y1={g.mid(15)} x2={1530} y2={612} at="22.44s" d={14} color={C.teal} w={4} bend={40} out="s3" />
      </Svg>
      <CBMC x={1440} y={620} s={0.9} at="22.44s" busy={['22.44s', '27.6s']} />
      <Readout x={980} y={480} w={858} s={32} at="22.44s" state={S.on('27.6s') ? 'bad' : 'off'} />
      <Board />
      {/* one input that does it */}
      {S.on('39.6s') ? (
        <Svg>
          <circle cx={lerp(cx + 10, 1170, red)} cy={lerp(cy - 10, 660, red)} r={11} fill={C.red} opacity={1 - S.lin('39.6s', 6, 16)} />
        </Svg>
      ) : null}
      <In at="39.6s" d={16} x={1150} y={636} from="pop"><Pill c={C.red} s={36} mono>align = 0</Pill></In>
      <Cap at="45.92s" x={1150} y={716} w={280} s={28}>nothing was run</Cap>
      <Cap at="48.64s" d={10} x={980} y={556} w={858} center c={C.dim} s={30}>using Kani, and reading its results</Cap>
    </>
  );
};
