// Scenes for section 3: The String type
import React from 'react';
import {duotone} from '@remotion/effects/duotone';
import {C, FONT, MONO, Svg, Arrow, useS, rgba, interpolate, CL} from '../kit';
import {monoStack} from '../palette';
import {rustGeom, TerminalCard} from '../rustkit';
import {Lab, useFade, Illus, Fx, Code, Under, Entry, Heap, HELLO, ptrAt, Mo, Tick} from '../motifs';

const Panel: React.FC<{x: number; y: number; w: number; h: number; c: string; o: number; title: React.ReactNode}> = ({x, y, w, h, c, o, title}) => (
  o <= 0 ? null :
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, transform: `translateY(${(1 - o) * 30}px)`, borderRadius: 22, boxSizing: 'border-box',
    background: rgba(c, 0.05), border: `2px solid ${rgba(c, 0.4)}`, borderTop: `6px solid ${c}`}}>
    <div style={{position: 'absolute', left: 34, top: 20, fontFamily: FONT, fontSize: 40, fontWeight: 800, color: c}}>{title}</div>
  </div>
);
const Lock: React.FC<{x: number; y: number; p: number; c?: string}> = ({x, y, p, c = C.gold}) => (
  p <= 0 ? null :
  <svg width={80} height={90} viewBox="-40 -50 80 90" style={{position: 'absolute', left: x - 40, top: y - 50, opacity: Math.min(1, p * 2)}}>
    <path d={`M -16 ${-6 - (1 - p) * 14} v -14 a 16 16 0 0 1 32 0 v ${14 + (1 - p) * 14}`} fill="none" stroke={c} strokeWidth={6} />
    <rect x={-26} y={-8} width={52} height={40} rx={6} fill={c} />
    <circle cx={0} cy={10} r={5} fill={C.bg} />
  </svg>
);

// ------------------------------------------------------------------ F08 A string that can grow
const WORLD = [',', ' ', 'w', 'o', 'r', 'l', 'd', '!'];
export const F08: React.FC = () => {
  const S = useS();
  const F = useFade();
  const LX = 100, RX = 920, PY = 160, PH = 830;
  const o = F('3.6s');
  // left: the literal
  const cX = LX + 40, cY = PY + 120, cs = 40;
  const g = rustGeom(cX, cY, cs);
  const stripY = PY + 600, stripX = LX + 40;
  const letters = ['h', 'e', 'l', 'l', 'o'];
  // right: the String
  const rX = RX + 40, inY = PY + 110, codeY = PY + 230, rs = 30;
  const heapY = PY + 470, cell = 50, gap = 6;
  const grown = S.on('29.84s') ? Math.min(8, Math.floor((S.f - S.at('29.84s')) / 4.6) + 1) : 0;
  const caret = S.on('20.48s') && Math.floor((S.f - S.at('20.48s')) / 14) % 2 === 0;
  return (<>
    <Panel x={LX} y={PY} w={780} h={PH} c={C.gold} o={o} title="string literal" />
    <Panel x={RX} y={PY} w={900} h={PH} c={C.blue} o={o} title="String" />
    <Code x={cX} y={cY} s={cs} at="5.04s" code={'let s = "hello";'} />
    {/* the program itself */}
    {S.on('9.04s') ? <>
      <div style={{position: 'absolute', left: stripX, top: stripY, width: 700, height: 110, borderRadius: 10, opacity: F('9.04s'), background: 'linear-gradient(180deg, #2b2f38, #23262e)', border: `2px solid ${rgba(C.slate, 0.5)}`, boxShadow: 'inset 0 4px 10px rgba(0,0,0,0.5)'}} />
      <Lab x={stripX} y={stripY + 124} s={28} c={C.dim} o={F('9.04s')}>the program itself</Lab>
    </> : null}
    {letters.map((ch, i) => {
      if (!S.on('9.04s', i * 4)) return null;
      const p = S.ease('9.04s', 22, i * 4);
      const x0 = g.colX(9 + i), y0 = g.lineTop(0);
      const x1 = stripX + 40 + i * 70, y1 = stripY + 22;
      return <div key={i} style={{position: 'absolute', left: interpolate(p, [0, 1], [x0, x1]), top: interpolate(p, [0, 1], [y0, y1]), fontFamily: monoStack(MONO), fontSize: interpolate(p, [0, 1], [cs, 56]), fontWeight: 700,
        color: p > 0.9 ? '#cdbf86' : R_STR, textShadow: p > 0.9 ? '0 -2px 0 rgba(0,0,0,0.7), 0 2px 0 rgba(255,255,255,0.12)' : undefined}}>{ch}</div>;
    })}
    <Lock x={stripX + 470} y={stripY + 56} p={S.on('12.48s') ? S.ease('12.48s', 14) : 0} />
    <Lab x={stripX + 420} y={stripY + 124} s={30} c={C.gold} wt={700} o={F('12.48s')}>can't change</Lab>
    <Lab x={stripX} y={stripY - 90} s={32} c={C.dim} wt={600} o={F('15.72s')}>known when compiling</Lab>
    {/* right: run-time text */}
    {S.on('20.48s') ? <>
      <div style={{position: 'absolute', left: rX, top: inY, width: 560, height: 70, borderRadius: 10, opacity: F('20.48s'), border: `2px solid ${rgba(C.text, 0.45)}`, background: rgba(C.text, 0.04)}}>
        {caret ? <div style={{position: 'absolute', left: 18, top: 14, width: 4, height: 42, background: C.text}} /> : null}
      </div>
      <Illus x={rX + 590} y={inY + 20} at="20.48s" />
    </> : null}
    <Code x={rX} y={codeY} s={rs} at="23.44s" lineAt={['23.44s', '28.44s', '31.84s']} code={'let mut s = String::from("hello");\ns.push_str(", world!");\nprintln!("{s}");'} />
    <Heap x={rX} y={heapY} chars={[...HELLO, ...WORLD.slice(0, grown)]} cell={cell} gap={gap} o={S.on('23.44s') ? S.ease('23.44s', 14, 6) : 0} />
    {S.on('23.44s') ? <Lab x={rX} y={heapY + cell + 12} s={26} c={C.blue} wt={700} o={S.ease('23.44s', 14, 6)}>on the heap</Lab> : null}
    <TerminalCard x={rX} y={heapY + 130} at="31.84s" cmd="" title="output" s={30} w={560} lines={[{t: 'hello, world!', at: '32.88s'}]} />
  </>);
};
const R_STR = '#e8d48a';

// ------------------------------------------------------------------ F09 Freed at the closing brace
const F09CODE = `{
    let s = String::from("hello"); // memory requested
    // do stuff with s
}   // s goes out of scope`;
export const F09: React.FC = () => {
  const S = useS();
  const F = useFade();
  const X = 90, Y = 190, s = 34;
  const g = rustGeom(X, Y, s);
  const HX = 1300, HY = 220;
  const LX = 1290, LY = 430, LW = 500;
  const ghost = (k: string, n: string) => {
    if (!S.on(k)) return 0;
    const t = S.f - S.at(k);
    return interpolate(t, [0, 4, 22, 30], [0, 1, 1, 0], CL);
  };
  const balanced = S.on('29.76s');
  const dimRow = S.ease('29.76s', 14);
  return (<>
    <Code x={X} y={Y} s={s} at="0.16s" code={F09CODE} hl={[{line: 3, at: '25.12s', from: 0, to: 1, color: C.green}]} />
    <Heap x={HX} y={HY} chars={HELLO} cell={84} o={F('1.6s')} dim={dimRow} />
    <Lab x={HX} y={HY + 100} s={28} c={C.blue} wt={600} o={F('1.6s') * (1 - S.lin('29.76s', 10))}>allocated by <Mo c={C.blue}>String::from</Mo></Lab>
    <Lab x={HX} y={HY + 100} s={28} c={C.slate} wt={700} o={F('29.76s')}>memory returned</Lab>
    {/* the ledger */}
    {S.on('6.4s') ? <div style={{position: 'absolute', left: LX, top: LY, width: LW, height: 400, opacity: F('6.4s'), borderRadius: 16, background: '#1d2027', border: `2px solid ${rgba(C.slate, 0.45)}`}}>
      <div style={{position: 'absolute', left: LW / 2, top: 20, bottom: 110, width: 2, background: rgba(C.slate, 0.4)}} />
      {['allocations', 'frees'].map((t, i) => <div key={t} style={{position: 'absolute', left: i * LW / 2, width: LW / 2, top: 26, textAlign: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.dim}}>{t}</div>)}
      <div style={{position: 'absolute', left: 20, right: 20, top: 80, height: 2, background: rgba(C.slate, 0.4)}} />
      {S.on('8.32s') ? <>
        <div style={{position: 'absolute', left: 0, width: LW / 2, top: 110, textAlign: 'center', fontFamily: monoStack(MONO), fontSize: 84, fontWeight: 700, color: C.blue, opacity: F('8.32s')}}>1</div>
        <div style={{position: 'absolute', left: LW / 2, width: LW / 2, top: 110, textAlign: 'center', fontFamily: monoStack(MONO), fontSize: 84, fontWeight: 700, color: balanced ? C.green : C.text, opacity: F('8.32s')}}>{balanced ? '1' : '0'}</div>
      </> : null}
      {[['16.16s', '0'], ['17.12s', '2'], ['18.48s', '1']].map(([k, n]) => {
        const go = ghost(k, n);
        return go > 0 ? <div key={k} style={{position: 'absolute', left: LW / 2, width: LW / 2, top: 110, textAlign: 'center', fontFamily: monoStack(MONO), fontSize: 84, fontWeight: 700, color: C.red, opacity: go, background: '#1d2027'}}>{n}</div> : null;
      })}
      <div style={{position: 'absolute', left: 20, right: 20, top: 290, height: 3, background: S.on('12.96s') ? (balanced ? C.green : C.gold) : rgba(C.slate, 0.4)}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 310, textAlign: 'center', fontFamily: FONT, fontSize: 32, fontWeight: 800, color: balanced ? C.green : S.on('12.96s') ? C.gold : C.dim, opacity: S.on('12.96s') ? 1 : 0.4}}>must match {balanced ? '✓' : ''}</div>
    </div> : null}
    {S.on('6.4s') ? <Lab x={LX} y={LY + 410} s={24} c={C.dim} o={F('6.4s')} style={{letterSpacing: 2, textTransform: 'uppercase'}}>a tally (illustration)</Lab> : null}
    {/* "too soon": a ghost free pinned beside the use */}
    {ghost('18.48s', '1') > 0 ? <div style={{position: 'absolute', left: g.colX(24), top: g.lineTop(2) + 4, opacity: ghost('18.48s', '1'), padding: '2px 14px', borderRadius: 8, border: `2px dashed ${C.red}`, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.red}}>free here? too soon</div> : null}
    {/* drop at the brace */}
    {S.on('28.32s') ? <>
      <Svg><Arrow x1={X + 250} y1={Y + 330} x2={g.colX(0) + 12} y2={g.lineTop(3) + g.lh + 4} at="28.32s" color={C.green} w={4} bend={30} /></Svg>
      <Lab x={X + 270} y={Y + 310} s={36} c={C.green} wt={800} o={F('28.32s')}><Mo c={C.green}>drop(s)</Mo> runs here</Lab>
    </> : null}
    <Lab x={X} y={880} s={32} c={C.dim} wt={600} o={F('32.16s')}>C++ calls this pattern RAII</Lab>
  </>);
};

// ------------------------------------------------------------------ F10 What a String is made of
export const F10: React.FC = () => {
  const S = useS();
  const F = useFade();
  const EX = 160, EY = 300, EW = 560;
  const HX = 1040, HY = 380, cell = 100, gap = 10;
  const p = ptrAt(EX, EY, EW);
  const rowO = [F('6.24s'), F('7.68s'), F('8.56s')];
  const lenG = S.on('21.6s') ? S.ease('21.6s', 10) * (1 - S.lin('25.92s', 10)) : 0;
  const capG = S.on('25.92s') ? S.ease('25.92s', 10) * (1 - S.lin('34.52s', 10)) : 0;
  const ptrG = S.on('34.52s') ? S.ease('34.52s', 10) : 0;
  const dimOthers = ptrG;
  const litAt = ['17.12s', '17.68s', '18.24s', '18.56s', '18.8s'];
  const lit = litAt.map((k, i) => S.on(k) ? (i === 4 ? 1 : 1 - 0.5 * S.lin(litAt[i + 1], 8)) * S.ease(k, 6) : 0).map((v, i) => S.on('20.72s') ? v * (1 - S.lin('20.72s', 10)) : v);
  const heapO = F('14.56s');
  const t0 = S.at('14.56s'), t1 = S.at('17s');
  const env = S.f >= t0 && S.f < t1 ? Math.min(interpolate(S.f, [t0, t0 + 6], [0, 1], CL), interpolate(S.f, [t1 - 16, t1], [1, 0], CL)) : 0;
  const stack = (
    <>
      <Entry x={EX} y={EY} w={EW} name="s1" rowO={rowO} glow={[ptrG, lenG, capG]} dimRows={[0, dimOthers, dimOthers]} o={F('1.28s')}
        notes={[{t: 'where the box is', o: rowO[0]}, {t: 'how much is packed', o: rowO[1]}, {t: 'how much it holds', o: rowO[2]}]} />
      {S.on('11.88s') ? <div style={{position: 'absolute', left: EX, top: EY + 270, opacity: F('11.88s')}}>
        <div style={{display: 'flex', gap: 10}}>{[0, 1, 2].map(i => <div key={i} style={{width: (EW - 20) / 3, height: 56, borderRadius: 8, border: `2.5px solid ${rgba(C.gold, 0.7)}`, background: rgba(C.gold, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: monoStack(MONO), fontSize: 26, color: C.gold}}>8 bytes</div>)}</div>
        <div style={{marginTop: 16, fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text}}>24 bytes on a 64-bit machine <span style={{color: C.dim, fontWeight: 500}}>(measured)</span></div>
      </div> : null}
    </>
  );
  const bracket = (y: number, n: number, label: string, o: number, c: string) => o > 0 ? <>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      <path d={`M ${HX} ${y} v 14 H ${HX + n * (cell + gap) - gap} v -14`} fill="none" stroke={c} strokeWidth={4} />
    </svg>
    <div style={{position: 'absolute', left: HX + n * (cell + gap) + 10, top: y - 6, opacity: o, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: c, whiteSpace: 'nowrap'}}>{label}</div>
  </> : null;
  const heap = (
    <>
      <Heap x={HX} y={HY} chars={HELLO} cell={cell} gap={gap} o={heapO} lit={lit} idx={F('20.72s')} />
      {heapO > 0 ? <Lab x={HX} y={HY - 100} s={30} c={C.blue} wt={700} o={heapO}>on the heap</Lab> : null}
      {bracket(HY + cell + 16, 5, 'len 5', F('21.6s'), C.gold)}
      {bracket(HY + cell + 76, 5, 'also 5', F('31.04s'), C.gold)}
      {S.on('24.96s') ? <div style={{position: 'absolute', left: HX, top: 650, width: 760, opacity: F('24.96s'), padding: '16px 26px', boxSizing: 'border-box', borderRadius: 14, background: C.panel, border: `2px solid ${rgba(C.gold, 0.5)}`, fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.text}}>
        <Mo>len</Mo>: bytes the text uses now</div> : null}
      {S.on('28.44s') ? <div style={{position: 'absolute', left: HX, top: 770, width: 760, opacity: F('28.44s'), padding: '16px 26px', boxSizing: 'border-box', borderRadius: 14, background: C.panel, border: `2px solid ${rgba(C.gold, 0.5)}`, fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.text}}>
        <Mo>capacity</Mo>: bytes received from the allocator</div> : null}
    </>
  );
  return (<>
    {stack}
    {heap}
    {heapO > 0 ? <Svg><Arrow x1={p.x} y1={p.y} x2={HX - 8} y2={HY + cell / 2} at="14.56s" color={C.blue} w={5} bend={-30} /></Svg> : null}
    {env > 0 ? <>
      <Fx x={0} y={0} w={940} h={1080} style={{opacity: env}} effects={[duotone({darkColor: '#16181d', lightColor: '#ffbf5e', threshold: 0.3})]}>{stack}</Fx>
      <Fx x={940} y={0} w={980} h={1080} style={{opacity: env}} effects={[duotone({darkColor: '#16181d', lightColor: '#6aa9ff', threshold: 0.3})]}>
        <div style={{position: 'absolute', left: -940, top: 0, width: 1920, height: 1080}}>{heap}</div>
      </Fx>
    </> : null}
    <Illus x={EX} y={EY - 56} at="1.28s" />
  </>);
};
void Under; void Tick;
