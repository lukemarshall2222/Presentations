// feline's project (S0201); reading a block at a time, under linearProgressiveBlur (S0202).
import React from 'react';
import {linearProgressiveBlur} from '@remotion/effects/linear-progressive-blur';
import {C, FONT, MONO, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {LeanCard, Info, paintLean} from '../lean';
import {Term} from '../term';
import {Fx, Illus, Lab} from '../motifs';
import {lerp, smooth} from '../world';
import {NEW_FILES, LAKEFILE, MAIN_TEMPLATE, BUILD_LAST, CAT_FLAGS, BUFSIZE, EVAL_BUFSIZE, EVAL_BUFSIZE_OUT, SIZE_T} from '../code';

// ------------------------------------------------------------------ S0201 feline
export const S0201: React.FC = () => {
  const S = useS();
  const flags = [{f: CAT_FLAGS[0], t: 'number the lines', cue: 'n'}, {f: CAT_FLAGS[1], t: 'show what you can\'t see', cue: 'v'}, {f: CAT_FLAGS[2], t: 'help text', cue: 'h'}];
  const folder = S.on('new', 40) ? S.ease('new', 18, 40) : 0;
  const flip = S.on('toml') ? S.ease('toml', 20) : 0;
  const fx = 740, fy = 230, fw = 560;
  const dimFile = (n: string) => n.includes('README') || n.includes('.github');
  return (<>
    <H color={C.blue}>feline</H>
    {/* the real cat's options, in grey, tipping over */}
    {S.on('name') ? <>
      {flags.map((k, i) => {
        const p = S.sp('name', 8 + i * 6);
        const wob = S.on('opts') && !S.on(k.cue) ? Math.sin((S.f - S.at('opts')) * 0.6) * 3 * (1 - S.lin('opts', 30)) : 0;
        const fall = S.on(k.cue) ? S.ease(k.cue, 18) : 0;
        return <div key={i} style={{position: 'absolute', left: 80 + i * 210, top: 240, width: 190, opacity: Math.min(1, p * 1.5) * (1 - fall), transformOrigin: '0% 100%', transform: `translateY(${(1 - p) * 20 + 30 * fall * fall}px) rotate(${wob + 80 * fall}deg)`}}>
          <div style={{fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.slate, background: rgba(C.slate, 0.12), border: `2px solid ${rgba(C.slate, 0.6)}`, borderRadius: 12, padding: '4px 0', textAlign: 'center'}}>{k.f}</div>
          <div style={{fontFamily: FONT, fontSize: 21, fontWeight: 600, color: C.slate, textAlign: 'center', marginTop: 8}}>{k.t}</div>
        </div>;
      })}
      <Illus x={80} y={384} t="cat's options · sketch" o={S.ease('name', 12, 8)} />
    </> : null}
    {S.on('tty') ? <div style={{position: 'absolute', left: 80, top: 428, width: 640, opacity: S.ease('tty', 12), fontFamily: FONT, fontSize: 25, fontWeight: 600, color: C.dim, lineHeight: 1.3}}>and standard input from a terminal: read once only</div> : null}
    {/* the one file */}
    <LeanCard x={80} y={490} w={620} s={26} title="Main.lean" lines={MAIN_TEMPLATE} at="main" />
    <Term x={80} y={668} s={22} w={620} at="new" lines={[{t: 'lake new feline exe', k: 'cmd'}, {t: 'lake build', k: 'cmd', at: 'build'}, {t: BUILD_LAST[0], at: 'build', d: 22, c: C.green}]} />
    {S.on('build', 22) ? <Illus x={520} y={866} t="output trimmed" o={S.ease('build', 10, 22)} /> : null}
    {/* the folder it made */}
    {folder > 0 ? <div style={{position: 'absolute', left: fx, top: fy, width: fw, opacity: Math.min(1, folder * 1.4), transform: `translateY(${(1 - folder) * 30}px)`}}>
      <div style={{width: 200, height: 40, borderRadius: '14px 14px 0 0', background: '#c9963f', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: '#2a1c0b', lineHeight: '40px', paddingLeft: 18}}>feline/</div>
      <div style={{borderRadius: '0 16px 16px 16px', background: 'linear-gradient(180deg, #3a3122, #2a241a)', border: '2px solid #c9963f', padding: '14px 18px'}}>
        {NEW_FILES.map((n: string, i: number) => {
          const p = interpolate(S.f, [S.at('new', 46 + i * 5), S.at('new', 54 + i * 5)], [0, 1], CL);
          const lf = n.includes('lakefile');
          return <div key={i} style={{fontFamily: MONO, fontSize: 22, lineHeight: '40px', color: dimFile(n) ? C.dim : lf ? C.gold : C.text, opacity: p * (dimFile(n) ? 0.6 : 1), whiteSpace: 'nowrap', fontWeight: lf ? 700 : 500}}>{n}</div>;
        })}
        <div style={{fontFamily: FONT, fontSize: 21, color: C.dim, marginTop: 6, opacity: S.ease('new', 10, 80)}}>dim: also made (README, CI workflow)</div>
      </div>
    </div> : null}
    {/* the lakefile turns over */}
    {flip > 0 ? (() => {
      const sx = Math.abs(Math.cos(Math.PI * (1 - flip)));
      const back = flip < 0.5;
      return <div style={{position: 'absolute', left: 1340, top: 230, width: 500, transform: `scaleX(${Math.max(0.02, sx)})`, transformOrigin: '50% 50%'}}>
        {back ? <div style={{height: 300, borderRadius: 16, background: rgba(C.gold, 0.12), border: `2px solid ${rgba(C.gold, 0.6)}`, fontFamily: MONO, fontSize: 28, color: C.gold, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>lakefile.toml</div>
          : <div style={{position: 'relative'}}><LeanCard x={0} y={0} w={500} s={26} title="lakefile.toml" lines={LAKEFILE} hl={[{at: S.at('toml', 26), a: 5, b: 7, c: C.blue}]} /></div>}
      </div>;
    })() : null}
    {S.on('toml', 30) ? <div style={{position: 'absolute', left: 1340, top: 640, width: 500, height: 110, borderRadius: 16, border: `2.5px dashed ${rgba(C.slate, 0.6)}`, opacity: S.ease('toml', 12, 30),
      display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.slate}}>no library block</div> : null}
    {S.on('toml', 30) ? <Lab x={1340} y={760} s={24} c={C.blue} o={S.ease('toml', 12, 34)}>one executable: <span style={{fontFamily: MONO}}>[[lean_exe]]</span></Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0202 A block at a time
const N = 220, A = 7;              // bytes drawn, perspective strength
const X0 = 70, X1 = 1850, YC = 560, HH = 64;
const proj = (u: number) => { const k = 1 / (1 + A * u); const x = X0 + (X1 - X0) * (1 - k) / (1 - 1 / (1 + A)); return {x, k}; };
const BW = 8;                       // block width in bytes (the window)
export const S0202: React.FC = () => {
  const S = useS();
  const blurP = S.on('never') ? S.ease('never', 40) : 0;
  // the one-byte window: steps slowly, then stops
  const charOn = S.on('char') && !S.on('block');
  const charSteps = S.on('char') ? Math.min(4, Math.floor((S.f - S.at('char')) / 22)) : 0;
  const charStop = S.on('slow');
  // the block window: settles on bytes 0..BW-1, then moves on to the next block
  const blk = S.on('block') ? S.sp('block', 0, {damping: 16}) : 0;
  const next = S.on('next') ? S.ease('next', 26) : 0;
  const lift = (i: number) => {
    if (!S.on('block')) return 0;
    const inFirst = i < BW, inSecond = i >= BW && i < 2 * BW;
    const up1 = S.ease('block', 14, 10), up2 = S.on('next') ? S.ease('next', 14, 16) : 0;
    return inFirst ? up1 : inSecond ? up2 : 0;
  };
  const gone = (i: number) => (i < BW && S.on('next') ? S.ease('next', 20) : 0); // the first block written out
  const pos = (i: number) => proj(i / N);
  const bytes: React.ReactNode[] = [];
  for (let i = N - 1; i >= 0; i--) {
    const a = pos(i), b = pos(i + 1);
    const w = (b.x - a.x) * 0.72, h = HH * 2 * a.k * 0.78;
    const up = lift(i) * 16 * a.k, g = gone(i);
    const shade = 140 + ((i * 37) % 50);
    bytes.push(<g key={i} opacity={1 - g}>
      <rect x={a.x + (b.x - a.x) * 0.14 - g * 80} y={YC - h / 2 - up - g * 30} width={Math.max(0.6, w)} height={h} rx={Math.max(0.5, 3 * a.k)} fill={`rgb(${shade},${shade + 6},${shade + 18})`} />
      <rect x={a.x + (b.x - a.x) * 0.14 - g * 80} y={YC - h / 2 - up - g * 30} width={Math.max(0.6, w)} height={h * 0.25} rx={Math.max(0.5, 3 * a.k)} fill="#ffffff" opacity={0.18} />
    </g>);
  }
  const winAt = (i0: number, i1: number) => { const a = pos(i0), b = pos(i1); return {x: a.x - 4, w: b.x - a.x + 8, h: HH * 2 * a.k + 26}; };
  const w1 = winAt(0, BW), w2 = winAt(BW, 2 * BW);
  const wx = lerp(w1.x, w2.x, next), ww = lerp(w1.w, w2.w, next), wh = lerp(w1.h, w2.h, next);
  const cw = winAt(charSteps, charSteps + 1);
  const usize = S.on('big') ? S.ease('big', 12) : 0;
  return (<>
    <H color={C.gold}>A block at a time</H>
    <Lab x={X0} y={YC - HH - 60} s={26} c={C.dim} o={S.ease('strip', 12) * (S.on('block') ? Math.min(1, 1 - S.ease('block', 8) + (S.on('next') ? S.ease('next', 10, 20) : 0)) : 1)}>input</Lab>
    <Fx x={40} y={YC - 120} w={1840} h={240} effects={blurP > 0.01 ? [linearProgressiveBlur({start: [0.22, 0.5], end: [1, 0.5], startBlur: 0, endBlur: 26 * blurP})] : []}>
      <svg width={1840} height={240} style={{position: 'absolute', left: 0, top: 0}}>
        <g transform={`translate(-40, ${-(YC - 120)})`}>
          <path d={`M${X0},${YC - HH - 8} L${X1},${YC - HH * proj(1).k - 3} L${X1},${YC + HH * proj(1).k + 3} L${X0},${YC + HH + 8} Z`} fill="#1c2028" />
          {bytes}
        </g>
      </svg>
    </Fx>
    {S.on('never') ? <Lab x={1500} y={YC + 90} s={26} c={C.dim} o={blurP}>… not read yet: unknown</Lab> : null}
    {/* memory can't hold it all */}
    {S.on('memory') ? (() => {
      const p = S.sp('memory');
      return <div style={{position: 'absolute', left: 1290, top: 210, opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 20}px)`}}>
        <svg width={420} height={150}>
          <rect x={10} y={30} width={300} height={78} rx={8} fill="#2f6b4c" stroke="#79c79c" strokeWidth={2} />
          {[0, 1, 2, 3, 4, 5].map(k => <rect key={k} x={26 + k * 46} y={44} width={34} height={42} rx={4} fill="#1e2228" stroke="#4a5260" strokeWidth={1.5} />)}
          {Array.from({length: 26}, (_, k) => <rect key={k} x={16 + k * 11} y={108} width={6} height={12} fill="#d8b45a" />)}
          <path d={`M330,40 L390,100 M390,40 L330,100`} stroke={C.red} strokeWidth={9} strokeLinecap="round" opacity={S.ease('memory', 10, 10)} />
        </svg>
        <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.text, marginTop: 4}}>can't read it all into memory first</div>
      </div>;
    })() : null}
    {/* one character at a time */}
    {charOn ? <div style={{position: 'absolute', left: cw.x, top: YC - cw.h / 2, width: cw.w, height: cw.h, borderRadius: 8, border: `3px solid ${charStop ? C.red : C.slate}`, background: rgba(charStop ? C.red : C.slate, 0.12)}} /> : null}
    {charOn ? <Lab x={X0} y={YC + 100} s={28} c={charStop ? C.red : C.dim} o={S.ease('char', 10)}>one byte at a time{charStop ? ': far too slow' : '…'}</Lab> : null}
    {/* a block */}
    {blk > 0 ? <>
      <div style={{position: 'absolute', left: wx, top: YC - wh / 2 - 8 * blk, width: ww, height: wh, borderRadius: 12, border: `4px solid ${C.gold}`, background: rgba(C.gold, 0.1), opacity: Math.min(1, blk * 1.5), transform: `scale(${1.15 - 0.15 * blk})`}} />
      <div style={{position: 'absolute', left: wx, top: YC - wh / 2 - 66, opacity: Math.min(1, blk * 1.5), fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.gold, whiteSpace: 'nowrap'}}>
        20480{usize > 0 ? <span style={{color: C.teal, opacity: usize}}> : USize</span> : null}
      </div>
      <Lab x={X0} y={YC + 100} s={28} c={C.text} o={S.ease('block', 12, 8)}>read a block, write it out{S.on('next') ? ', read the next' : ''}</Lab>
    </> : null}
    {S.on('next') ? <Lab x={X0 + 100} y={YC - 118} s={24} c={C.gold} o={S.ease('next', 10, 10) * (1 - S.ease('next', 10, 40))}>← written out</Lab> : null}
    {/* the definition */}
    <LeanCard x={X0} y={790} w={720} s={30} lines={BUFSIZE} at="def" marks={[{at: 'usize', line: 1, a: 14, b: 19, c: C.teal}]} />
    <Info x={840} y={770} w={480} s={28} lines={[EVAL_BUFSIZE[0], {t: EVAL_BUFSIZE_OUT[0], c: C.gold}]} at="def" d={20} />
    {S.on('usize') ? <div style={{position: 'absolute', left: 1380, top: 800, opacity: S.ease('usize', 14)}}>
      <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim}}>like C's</div>
      <div style={{fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.slate, marginTop: 4}}>{SIZE_T[0]}</div>
      <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim, marginTop: 6, width: 440}}>unsigned, big enough for any array size</div>
    </div> : null}
    {S.on('usize') ? <Illus x={1660} y={812} t="C · sketch" o={S.ease('usize', 12)} /> : null}
  </>);
};
