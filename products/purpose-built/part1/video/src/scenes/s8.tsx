// Scenes for section 8: Before main() (S8-1, S8-2, S8-3)
import React from 'react';
import {evolve} from '@remotion/effects/evolve';
import {C, rgba, useS, In, H, Svg, Arrow, Ring} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Pill, Tx, Monitor, Gear, Pencil, Scope, Bee, Hex, HEXW, Switch, Stopwatch, Thermo, Draw, poly, squareD, lerp, clamp01, mix, bump, txt, HONEY, WAX} from '../motifs';

const mono = (s: number, c: string = C.text, w = 500): React.CSSProperties => txt(s, w, c, true);

// ---------------------------------------------------------------- S8-1: a word typed on the command line travels into argv[1]
const FULL = ['#include <stdio.h>', '', 'int main(int argc, char *argv[]) {', '    if (argc > 1) {', '        printf("Hello, %s!\\n", argv[1]);', '    } else {', '        printf("Hello, world!\\n");', '    }', '    return 0;', '}'];
const NEW = [3, 4, 5, 7];
export const F25: React.FC = () => {
  const S = useS();
  const grow = S.ease('13.28s', 18);
  const elseHL = S.on('15.52s') && !S.on('17.76s');
  const ifHL = S.on('17.76s');
  const t1 = S.on('17.12s'), t2 = S.on('17.76s');
  const typed = (s: string, k: string, fr = 10, d = 0) => s.slice(0, Math.round(s.length * S.lin(k, fr, d)));
  const AX = 1080, AY = 300, TX = 1080, TY = 560;
  // the word "there": from the command line into argv[1], then into the output
  const fly1 = S.ease('17.76s', 16, 14);
  const fly2 = S.ease('17.76s', 16, 36);
  const out2 = S.on('17.76s', 34);
  return (
    <>
      <H color={C.blue} at="0.60s">Write hello world</H>
      <Svg>
        {S.on('3.36s') ? <g opacity={S.lin('3.36s', 8)}><Monitor x={1300} y={168} w={100} h={64} /></g> : null}
        {S.on('4.08s') ? <g opacity={S.lin('4.08s', 8)}><Gear x={1480} y={176} s={0.85} /></g> : null}
        {S.on('5.28s') ? <g opacity={S.lin('5.28s', 8)}><Pencil x={1660} y={176} s={0.9} /></g> : null}
      </Svg>
      <Lb at="3.36s" x={1220} y={234} w={160} center s={24} c={C.dim} wt={600}>computer</Lb>
      <Lb at="4.08s" x={1400} y={234} w={160} center s={24} c={C.dim} wt={600}>compiler</Lb>
      <Lb at="5.28s" x={1580} y={234} w={160} center s={24} c={C.dim} wt={600}>editor</Lb>
      {/* the code card, blue gutter */}
      <In at="8.00s" x={100} y={300} w={920}>
        <div style={{borderRadius: 18, background: '#0d1328', border: `2px solid ${rgba(C.blue, 0.45)}`, borderLeft: `10px solid ${C.blue}`, padding: '20px 26px', minHeight: 200}}>
          {FULL.map((ln, i) => {
            const isNew = NEW.includes(i);
            if (i === 0 && !S.on('9.44s')) return <div key={i} style={{height: 41}} />;
            if (i >= 2 && !S.on('11.20s')) return null;
            const h = isNew ? 41 * grow : 41;
            const shown = i === 6 && grow < 0.5 ? '    printf("Hello, world!\\n");' : ln;
            const hl = (elseHL && (i === 5 || i === 6)) || (ifHL && (i === 3 || i === 4)) || (t1 && !t2 && i === 6);
            return (
              <div key={i} style={{height: h, overflow: 'hidden', opacity: isNew ? grow : i === 0 ? S.lin('9.44s', 8) : S.lin('11.20s', 8), ...mono(28, C.text), lineHeight: '41px', whiteSpace: 'pre', background: hl ? rgba(C.gold, 0.12) : undefined, borderLeft: `5px solid ${hl ? C.gold : 'transparent'}`, paddingLeft: 8}}>{shown || ' '}</div>
            );
          })}
        </div>
      </In>
      {/* argc and argv */}
      <In at="14.16s" x={AX} y={AY} w={740}>
        <div style={{display: 'flex', gap: 18, alignItems: 'stretch'}}>
          {[['argc', t2 ? '2' : t1 ? '1' : ''], ['argv[0]', t1 ? './hello' : ''], ['argv[1]', fly1 >= 1 ? 'there' : '']].map(([k, v]) => (
            <div key={k} style={{flex: k === 'argc' ? '0 0 130px' : 1, borderRadius: 14, border: `2.5px solid ${rgba(C.violet, 0.7)}`, background: rgba(C.violet, 0.08), padding: '10px 14px', minHeight: 100}}>
              <div style={mono(24, C.dim, 700)}>{k}</div>
              <div style={{...mono(30, C.violet, 700), marginTop: 10}}>{v}</div>
            </div>
          ))}
        </div>
      </In>
      {/* the terminal */}
      <In at="14.16s" x={TX} y={TY} w={740} h={300}>
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 16, background: '#070b16', border: `2px solid ${C.line}`, padding: '18px 22px'}}>
          {t1 ? <div style={mono(28, '#cfe8d6')}>$ {typed('./hello', '17.12s', 8)}</div> : null}
          {S.on('17.12s', 10) ? <div style={mono(28, C.text)}>Hello, world!</div> : null}
          {t2 ? <div style={{...mono(28, '#cfe8d6'), marginTop: 10}}>$ {typed('./hello ', '17.76s', 6)}<span style={{color: fly1 > 0 ? rgba('#cfe8d6', 0.35) : '#cfe8d6'}}>{typed('there', '17.76s', 8, 6)}</span></div> : null}
          {out2 ? <div style={mono(28, C.text)}>Hello, <span style={{opacity: fly2 >= 1 ? 1 : 0, color: C.gold}}>there</span>!</div> : null}
        </div>
      </In>
      {fly1 > 0 && fly1 < 1 ? <div style={{position: 'absolute', left: lerp(TX + 190, AX + 474, fly1), top: lerp(TY + 92, AY + 44, fly1) - 40 * bump(fly1), ...mono(30, C.gold, 700)}}>there</div> : null}
      {fly2 > 0 && fly2 < 1 ? <div style={{position: 'absolute', left: lerp(AX + 474, TX + 140, fly2), top: lerp(AY + 44, TY + 130, fly2) - 40 * bump(fly2), ...mono(30, C.gold, 700)}}>there</div> : null}
      <In at="21.52s" x={100} y={900} from="left"><Pill c={C.blue} s={30}>the right header</Pill></In>
      <In at="22.56s" x={430} y={900} from="left"><Pill c={C.blue} s={30}>command-line arguments</Pill></In>
      <In at="24.40s" x={890} y={900} from="left"><Pill c={C.blue} s={30}>fixing compiler errors</Pill></In>
      <Illus x={TX + 560} y={TY + 316} t="illustration" at="17.76s" />
    </>
  );
};

// ---------------------------------------------------------------- S8-2: the shaft under main() uncovered downward (pause beat 3)
const SH = {x: 620, w: 680};
const L1 = {y: 300, h: 300}, L2 = {y: 620, h: 180}, L3 = {y: 820, h: 170};
const CHIPS: [string, string, string][] = [['set up the stack', '19.24s', C.blue], ['initialise variables', '20.40s', C.blue], ['set the exception vectors (interrupts)', '22.80s', C.rose], ['initialise critical peripherals', '26.60s', C.blue], ['run C++ constructors', '29.72s', C.blue]];
const Reveal: React.FC<{k: string; y: number; h: number; children: React.ReactNode}> = ({k, y, h, children}) => {
  const S = useS();
  if (!S.on(k)) return null;
  const p = clamp01((S.f - S.at(k)) / 30);
  return (
    <Fx x={SH.x + 10} y={y} w={SH.w - 20} h={h} effects={p < 1 ? [evolve({progress: clamp01(p), direction: 'top', feather: 0.15})] : []}>
      {children}
    </Fx>
  );
};
export const F26: React.FC = () => {
  const S = useS();
  const qOut = S.ease('14.68s', 14);
  const rampP = S.ease('42.60s', 10);
  const settle = S.ease('43.40s', 18);
  return (
    <>
      <H color={C.rose} at="0.30s">Before main()</H>
      <Ring x={1760} y={190} />
      <In at="1.20s" x={SH.x} y={216} w={SH.w}>
        <div style={{...mono(28, C.text, 600), textAlign: 'center', padding: '10px 0', borderRadius: 12, border: `2.5px solid ${C.blue}`, background: rgba(C.blue, 0.12)}}>int main(int argc, char *argv[]) {'{'}</div>
      </In>
      <Svg>
        {S.on('1.20s') ? <g opacity={S.lin('1.20s', 12)}><rect x={SH.x} y={290} width={SH.w} height={710} rx={16} fill={rgba(C.text, 0.02)} stroke={rgba(C.dim, 0.7)} strokeWidth={3} strokeDasharray="14 10" /></g> : null}
        <Arrow x1={1200} y1={L2.y + 66} x2={1200} y2={L1.y + L1.h + 2} at="38.68s" color={C.rose} w={6} dur={12} />
        {/* bottom up, along the left */}
        <Arrow x1={560} y1={960} x2={560} y2={240} at="45.72s" color={C.gold} w={6} dur={12} />
      </Svg>
      <Lb at="1.20s" out="14.68s" x={SH.x + 24} y={310} s={30} c={C.dim} wt={600} it>before main</Lb>
      <In at="2.24s" x={100} y={330} w={460}>
        <div style={{...txt(38, 700, C.text), whiteSpace: 'normal', opacity: 1 - qOut}}>Before <span style={mono(36, C.blue, 600)}>main()</span> runs, what has to happen? Name as many steps as you can.</div>
      </In>
      {/* the wrong answer */}
      <In at="10.76s" x={1340} y={300} w={460}>
        <div style={{...txt(30, 600, C.dim), padding: '14px 20px', borderRadius: 14, border: `2.5px solid ${rgba(C.dim, 0.5)}`, background: rgba(C.panel2, 0.6), textDecoration: S.on('12.08s') ? 'line-through' : 'none', textDecorationThickness: 3, textDecorationColor: C.text}}>the program just runs</div>
      </In>
      {/* layer 1: startup code */}
      <Reveal k="14.68s" y={L1.y} h={L1.h}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: '#141b2c', border: `3px solid ${C.blue}`}}>
          <div style={{position: 'absolute', left: 20, top: 12, ...txt(32, 800, C.blue)}}>startup code</div>
          {S.on('17.40s') ? <div style={{position: 'absolute', right: 20, top: 16, ...mono(26, C.text, 600), opacity: S.lin('17.40s', 8)}}>start / cstart</div> : null}
          {CHIPS.map(([t, k, c], i) => S.on(k) ? (
            <div key={t} style={{position: 'absolute', left: 20, top: 62 + i * 46, opacity: S.lin(k, 8), transform: `translateY(${(1 - S.ease(k, 10)) * 12}px)`}}><Pill c={c} s={25}>{t}</Pill></div>
          ) : null)}
        </div>
      </Reveal>
      <Lb at="32.08s" x={1340} y={440} w={460} wrap s={30} c={C.text} wt={600}>some comes with the compiler, some is your own init code</Lb>
      {/* layer 2: the vector table */}
      <Reveal k="36.60s" y={L2.y} h={L2.h}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: '#22161f', border: `3px solid ${C.rose}`, padding: '10px 18px'}}>
          <div style={txt(30, 800, C.rose)}>vector table</div>
          {[0, 1, 2].map(i => {
            const lit = i === 0 && S.on('38.00s');
            return <div key={i} style={{marginTop: 8, height: 34, borderRadius: 8, width: 520, border: `2px solid ${rgba(C.rose, 0.6)}`, background: lit ? rgba(C.rose, 0.5) : rgba(C.rose, 0.08), ...txt(24, 700, lit ? C.bg : C.dim), paddingLeft: 12, lineHeight: '34px'}}>{i === 0 ? 'reset vector' : ''}</div>;
          })}
        </div>
      </Reveal>
      {/* layer 3: power on, on a small scope */}
      <Reveal k="42.12s" y={L3.y} h={L3.h}>
        <svg width={SH.w - 20} height={L3.h} style={{position: 'absolute', left: 0, top: 0}}>
          <Scope x={0} y={0} w={SH.w - 20} h={L3.h} grid={40} />
          <path d={poly([[20, 70], [60, 70], [60 + 100 * rampP, 70 - 44 * rampP], [580, 70 - 44 * rampP]])} fill="none" stroke={C.gold} strokeWidth={4} opacity={S.on('42.60s') ? 1 : 0.3} />
          {S.on('43.20s') ? (() => {
            const pts: [number, number][] = [];
            for (let x = 180; x <= 560; x += 4) {
              const ph = (x - 180) / 24;
              const rag = (1 - settle) * (Math.sin(x * 0.7) * 8 + Math.sin(x * 0.23) * 6);
              pts.push([x, 140 - (Math.sin(ph * Math.PI) > 0 ? 26 : 0) + rag]);
            }
            return <path d={poly(pts)} fill="none" stroke={C.gold} strokeWidth={3} opacity={S.lin('43.20s', 6)} />;
          })() : null}
          {S.on('45.72s') ? <rect x={470} y={8} width={110} height={L3.h - 16} rx={6} fill={rgba(C.text, 0.08)} stroke={rgba(C.text, 0.4)} strokeWidth={2} strokeDasharray="6 5" opacity={S.lin('45.72s', 8)} /> : null}
        </svg>
        <div style={{position: 'absolute', left: 14, top: 80, ...txt(24, 700, C.dim)}}>supply · clock</div>
      </Reveal>
      <Lb at="45.72s" x={SH.x + SH.w + 20} y={L3.y + 60} s={26} c={C.text}>out of reset</Lb>
      {/* the shaft, read from the bottom up */}
      <Lb at="14.68s" d={14} x={100} y={L1.y + 120} w={430} right s={30} c={C.blue}>startup code</Lb>
      <Lb at="36.60s" x={100} y={L2.y + 70} w={430} right s={30} c={C.rose}>reset vector</Lb>
      <Lb at="42.12s" x={100} y={L3.y + 60} w={430} right s={30} c={C.gold}>power on</Lb>
      <Lb at="14.68s" d={14} x={100} y={226} w={430} right s={30} c={C.text} mono>main()</Lb>
      <Illus x={1600} y={960} t="illustration" at="42.12s" />
    </>
  );
};

// ---------------------------------------------------------------- S8-3: a bee that can't fly until it has warmed up
export const F27: React.FC = () => {
  const S = useS();
  const SC = {x: 100, y: 360, w: 1720, h: 600};
  const grow = S.ease('0.96s', 22);
  const flip = S.ease('1.84s', 8);
  const X0 = 300, XR = 600, XC1 = 1000, XC2 = 1200, XD = 1440;
  const sy = 640, sh = 170, cy = 900, ch = 110;
  const ramp = S.ease('7.08s', Math.max(8, S.at('8.56s') - S.at('7.08s')));
  const clk = clamp01((S.f - S.at('9.40s')) / Math.max(8, S.at('11.92s') - S.at('9.40s')));
  const settle = S.ease('10.56s', 30);
  const delay = S.ease('13.52s', Math.max(8, S.at('15.76s') - S.at('13.52s')));
  const split = S.ease('16.80s', 14);
  const railB = S.ease('18.32s', 18);
  const ready = S.on('23.92s');
  // the bee: shivers while warming, wings uneven then even
  const warm = clamp01(ramp);
  const shiver = S.on('7.08s') && !S.on('8.56s', 10) ? Math.sin(S.f * 2.3) * 2.5 : 0;
  const buzz = S.on('9.40s') ? 1 : 0;
  const flap = S.on('9.40s') ? (settle < 1 ? S.f * 1.3 + Math.sin(S.f * 0.9) * 2 * (1 - settle) : S.f * 2.2) : 0;
  const BX = 1640, BY = 560;
  // supply trace: 0 until the switch, then a ramp to its level
  const supply = poly([[X0, sy], [X0 + 20, sy], [lerp(X0 + 20, XR, ramp), lerp(sy, sy - sh, ramp)], ...(ramp >= 1 ? [[clk < 1 ? XR + (XC2 - XR) * clk : XC2 + (XD - XC2) * delay, sy - sh] as [number, number]] : [])]);
  const clockPts: [number, number][] = [];
  if (clk > 0) {
    for (let x = XR; x <= XR + (XC2 - XR) * clk; x += 3) {
      const ph = (x - XR) / 30;
      const clean = x > XC1 ? 1 : settle;
      const sq = Math.sin(ph * Math.PI) > 0 ? ch : 0;
      const rag = (1 - clean) * (Math.sin(x * 0.31) * 30 + Math.sin(x * 0.07) * 24);
      clockPts.push([x, cy - lerp(ch / 2 + Math.sin(ph * Math.PI) * ch / 2, sq, clean) + rag * 0.5]);
    }
    if (delay > 0) for (let x = XC2; x <= XC2 + (XD - XC2) * delay; x += 3) clockPts.push([x, cy - (Math.sin(((x - XR) / 30) * Math.PI) > 0 ? ch : 0)]);
  }
  return (
    <>
      <H color={C.gold} at="0.30s">Not running yet</H>
      <Svg>
        <g opacity={grow} transform={`translate(${(1 - grow) * 700},${(1 - grow) * 500}) scale(${lerp(0.3, 1, grow)})`} style={{transformOrigin: '0 0'}}>
          <Scope x={SC.x} y={SC.y} w={SC.w} h={SC.h} />
          <Tx x={X0 + 30} y={sy - sh - 16} s={26} c={C.dim} a="start" w={700}>supply</Tx>
          <Tx x={X0 + 30} y={cy - ch - 20} s={26} c={C.dim} a="start" w={700}>clock</Tx>
          <line x1={X0} y1={sy} x2={XD + 40} y2={sy} stroke={rgba(C.text, 0.12)} strokeWidth={2} />
          <line x1={X0} y1={cy} x2={XD + 40} y2={cy} stroke={rgba(C.text, 0.12)} strokeWidth={2} />
          <Switch x={190} y={sy + 120} s={1.3} on={flip} />
          {/* comb strip and the bee at the far end */}
          {Array.from({length: 7}, (_, i) => <Hex key={i} x={1700 + (i % 2) * 40} y={430 + i * 72} r={40} fill={HONEY} fo={0.35} sw={2.5} />)}
        </g>
        {/* the reset delay */}
        {delay > 0 ? <rect x={XC2} y={SC.y + 20} width={(XD - XC2) * delay} height={SC.h - 40} fill={rgba(C.text, 0.07)} stroke={rgba(C.text, 0.3)} strokeDasharray="6 6" strokeWidth={2} /> : null}
        {S.on('7.08s') ? <path d={supply} fill="none" stroke={C.gold} strokeWidth={5} strokeLinejoin="round" /> : null}
        {/* power sequencing: a second rail rises after the first */}
        {split > 0 ? <path d={poly([[X0, sy + 50], [lerp(X0, 480, railB), sy + 50], [lerp(X0, 720, railB), lerp(sy + 50, sy - sh + 70, railB)], [lerp(X0, XD, railB), lerp(sy + 50, sy - sh + 70, railB)]])} fill="none" stroke="#ffe2a8" strokeWidth={4} opacity={split} /> : null}
        {clockPts.length > 1 ? <path d={poly(clockPts)} fill="none" stroke={C.gold} strokeWidth={4} /> : null}
        {/* one microsecond after the switch */}
        {S.on('3.12s') ? <line x1={X0 + 12} y1={SC.y + 20} x2={X0 + 12} y2={SC.y + SC.h - 20} stroke={C.gold} strokeWidth={S.on('22.04s') ? 3 + 3 * bump(S.lin('22.04s', 20)) : 3} opacity={S.lin('3.12s', 8)} /> : null}
        {S.on('3.12s') ? <g opacity={S.lin('3.12s', 8)}><Stopwatch x={390} y={278} s={0.9} ang={0.4} /></g> : null}
        {/* the bee */}
        {grow > 0.9 ? <Bee x={BX + shiver} y={BY} s={1.8} fold={ready ? 0.1 : buzz ? 0.2 : 0.85} buzz={buzz * (ready ? 0.15 : 1)} flap={flap} /> : null}
        {S.on('7.08s') ? <g opacity={S.lin('7.08s', 8)}><Thermo x={BX - 90} y={BY - 10} s={0.8} level={0.15 + 0.8 * warm} /></g> : null}
        {S.on('6.12s') && !S.on('7.08s') ? <Tx x={BX} y={BY - 60} s={60} c={C.dim} w={800} o={S.lin('6.12s', 8)}>?</Tx> : null}
      </Svg>
      <Lb at="3.12s" x={440} y={256} s={34} c={C.gold} mono>1 µs</Lb>
      <Lb at="22.04s" x={560} y={256} s={30} c={C.text}>1 µs is still here, before every stretch</Lb>
      <Lb at="8.56s" x={XR - 120} y={sy - sh - 60} s={28} c={C.gold} out="16.80s">supply ramps up</Lb>
      <Lb at="11.92s" x={XC1 + 50} y={cy - ch - 64} s={28} c={C.gold}>clean clock</Lb>
      <Lb at="15.76s" x={XC2 + 20} y={SC.y + 30} s={28} c={C.text}>reset delay</Lb>
      <Lb at="19.28s" x={XR + 140} y={sy + 66} s={28} c="#ffe2a8">power sequencing</Lb>
      <Lb at="7.08s" x={1370} y={300} w={450} right s={26} c={C.dim} wt={600}>a bee warms up before it can fly</Lb>
      <Lb at="23.92s" x={1500} y={BY + 70} s={28} c={C.green}>ready</Lb>
      <Illus x={1660} y={970} t="illustration" at="0.96s" />
    </>
  );
};
