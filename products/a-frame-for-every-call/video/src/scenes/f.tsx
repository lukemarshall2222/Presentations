// Chapter 9: procedures in C.
import React from 'react';
import {tvSignalOff} from '@remotion/effects/tv-signal-off';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow, Ring} from '../kit';
import {Foot} from '../lib';
import {Fx, Illus, lerp, clamp01, kw, Code, FC, FrameCard, PArrow, PtrBox} from '../motifs';

// ---------------------------------------------------------------- S0901 Two places to look
export const S0901: React.FC = () => {
  const S = useS();
  const br = S.on('regions') ? Math.sin((S.f - S.at('regions')) / 14) : 0;
  const stackH = 150 + 50 * br, heapH = 110 - 30 * br;
  const pc = S.on('regions') ? ((S.f - S.at('regions')) % 60) / 60 : 0;
  const share = S.on('share') ? Math.floor((S.f - S.at('share')) / 22) % 2 : 0;
  const M = 260;
  return (
    <>
      <H color={FC.loc}>Two places to look</H>
      <In at="map" x={160} y={260} w={760}>
        <T s={30} w={800}>a name in a C procedure is</T>
        <div style={{display: 'flex', gap: 20, marginTop: 16}}>
          {['local to it', 'or global to all'].map(t => <div key={t} style={{padding: '10px 20px', borderRadius: 12, border: `2.5px solid ${C.blue}`, background: rgba(C.blue, 0.12), fontFamily: FONT, fontWeight: 800, fontSize: 28}}>{t}</div>)}
        </div>
        <T s={26} w={700} c={C.dim} style={{marginTop: 18}}>procedures can't nest: control links, no access links</T>
      </In>
      <In at="regions" x={1180} y={M} from="fade">
        <div style={{position: 'relative', width: 380, height: 680, borderRadius: 14, border: `2.5px solid ${C.slate}`, overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 380, height: 150, background: rgba(C.slate, 0.15), borderBottom: `2px solid ${C.line}`}}>
            <T s={24} w={800} style={{padding: 10}}>code</T>
            <div style={{position: 'absolute', left: 250, top: 20 + pc * 110, fontFamily: FONT, fontWeight: 800, fontSize: 20, color: C.gold}}>◀ pc</div>
          </div>
          <div style={{position: 'absolute', left: 0, top: 150, width: 380, height: 100, background: rgba(C.violet, 0.18), borderBottom: `2px solid ${C.line}`}}><T s={24} w={800} style={{padding: 10}}>static globals</T></div>
          <div style={{position: 'absolute', left: 0, top: 250, width: 380, height: stackH, background: rgba(C.blue, 0.22), borderBottom: `3px solid ${C.blue}`}}><T s={24} w={800} style={{padding: 10}}>stack ↓</T></div>
          <div style={{position: 'absolute', left: 0, bottom: 0, width: 380, height: heapH, background: rgba(C.green, 0.2), borderTop: `3px solid ${C.green}`}}><T s={24} w={800} style={{padding: 10}}>heap ↑</T></div>
        </div>
      </In>
      <In at="share" x={160} y={560} w={900}>
        <T s={26} w={700} c={C.dim}>{'{ int i; … }   { int j; … }'}</T>
        <div style={{marginTop: 14, display: 'flex', alignItems: 'center', gap: 20}}>
          <T s={24} w={700} c={C.dim}>one slot in the frame:</T>
          <div style={{width: 150, height: 64, borderRadius: 10, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.15), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 32}}>{share ? 'j' : 'i'}</div>
        </div>
      </In>
      <In at="plug" x={160} y={800} w={900}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <div style={{padding: '8px 18px', borderRadius: 10, border: `2.5px solid ${C.teal}`, fontFamily: MONO, fontWeight: 800, fontSize: 28}}>sort</div>
          <div style={{width: 60 - 40 * S.ease('plug', 20, 6), height: 6, background: C.slate}} />
          <div style={{padding: '8px 18px', borderRadius: 10, background: C.teal, fontFamily: MONO, fontWeight: 800, fontSize: 28, color: C.bg}}>compare</div>
        </div>
        <T s={24} w={700} c={C.dim} style={{marginTop: 10}}>a procedure as a parameter: its outside names are all globals</T>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0902 A C frame
const CF = [
  {k: 'incoming parameter 2', who: 0}, {k: 'incoming parameter 1', who: 0}, {k: 'saved state (control link)', who: 0},
  {k: 'local variables', who: 1}, {k: 'temporaries', who: 1}, {k: 'outgoing parameters', who: 2},
];
export const CFrame: React.FC<{x: number; y: number; n?: number; w?: number; glow?: number}> = ({x, y, n = 6, w = 520, glow = -1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w}}>
    {CF.slice(0, n).map((f, i) => (
      <div key={i} style={{height: 64, boxSizing: 'border-box', borderTop: `2px solid ${C.line}`, borderLeft: `3px solid ${C.slate}`, borderRight: `3px solid ${C.slate}`, borderBottom: i === n - 1 ? `3px solid ${C.slate}` : undefined, background: i === glow ? rgba(C.gold, 0.35) : f.who === 0 ? rgba(C.gold, 0.12) : f.who === 1 ? rgba(C.teal, 0.12) : rgba(C.slate, 0.22), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 26}}>{f.k}</div>
    ))}
  </div>
);
export const S0902: React.FC = () => {
  const S = useS();
  const n = S.on('build') ? Math.min(6, 1 + Math.floor((S.f - S.at('build')) / 16)) : 0;
  const ru = S.ease('ruler', 24);
  const X = 560, Y = 270;
  return (
    <>
      <H color={FC.loc}>A C frame</H>
      <CFrame x={X} y={Y} n={n} glow={S.on('printf') ? 1 : -1} />
      <In at="split" x={X + 540} y={Y}>
        <div style={{height: 192, borderLeft: `4px solid ${C.gold}`, paddingLeft: 14, display: 'flex', alignItems: 'center'}}><T s={26} w={800} c={C.gold}>caller fills: actuals, return address</T></div>
      </In>
      <In at="split" d={14} x={X + 540} y={Y + 192}>
        <div style={{height: 128, borderLeft: `4px solid ${C.teal}`, paddingLeft: 14, display: 'flex', alignItems: 'center'}}><T s={26} w={800} c={C.teal}>callee reserves: locals, temporaries</T></div>
      </In>
      <In at="split" d={24} x={X + 540} y={Y + 330}><T s={22} w={700} c={C.dim}>shaded: becomes the next frame's incoming parameters</T></In>
      {S.on('ruler') ? (
        <>
          <div style={{position: 'absolute', left: X - 200, top: Y + 186, fontFamily: FONT, fontWeight: 800, fontSize: 26, color: C.gold}}>fp ▶</div>
          <div style={{position: 'absolute', left: X - 30, top: Y + 192 - 128 * ru, width: 12, height: 256 * ru, background: `repeating-linear-gradient(${C.slate} 0 2px, transparent 2px 16px)`}} />
          <T s={24} w={700} mono c={C.amber} style={{position: 'absolute', left: X - 190, top: Y + 80, opacity: ru}}>fp + 8</T>
          <T s={24} w={700} mono c={C.amber} style={{position: 'absolute', left: X - 190, top: Y + 236, opacity: ru}}>fp − 4</T>
          <Illus x={X - 220} y={Y + 300} />
        </>
      ) : null}
      <In at="ruler" d={10} x={160} y={760} w={1300}><T s={28} w={700}>every variable: <b style={{color: C.gold}}>frame pointer + displacement</b>, fixed at compile time</T></In>
      <In at="printf" x={160} y={850} w={1400}><T s={26} w={700} c={C.dim}>printf("%d %s", n, s): the first argument, the format, says where the rest are</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0903 Returning the address of a local
export const S0903: React.FC = () => {
  const S = useS();
  const off = S.on('off') ? S.lin('off', 14) : 0;
  const handed = S.ease('f', 24, 30);
  return (
    <>
      <H color={C.red}>Returning the address of a local</H>
      <In at="f" x={160} y={270}>
        <Code x={0} y={0} w={620} s={26} lh={42} lines={[{t: <>{kw('int')} f(void) {'{'}</>}, {t: <>{kw('int')} x = 1;</>, ind: 1}, {t: <>{kw('return')} x;</>, ind: 1}, {t: <>{'}'}</>}]} />
      </In>
      <In at="f" d={10} x={900} y={270}>
        <FrameCard x={0} y={0} w={300} title="f" fields={[{k: 'x', v: '1'}]} o={1 - handed * 0.7} />
      </In>
      {S.on('f', 30) ? <div style={{position: 'absolute', left: lerp(1150, 1420, handed), top: 330, fontFamily: MONO, fontWeight: 800, fontSize: 36, color: C.amber}}>1</div> : null}
      <In at="f" d={30} x={1500} y={320}><T s={26} w={700} c={C.green}>the value is copied out ✓</T></In>
      <In at="g" x={160} y={560}>
        <Code x={0} y={0} w={620} s={26} lh={42} lines={[{t: <>{kw('int')} *g(void) {'{'}</>}, {t: <>{kw('int')} x = 1;</>, ind: 1}, {t: <>{kw('return')} &x;</>, ind: 1}, {t: <>{'}'}</>}]} />
      </In>
      <In at="g" d={10} x={0} y={0}>
        <div style={{opacity: S.on('off') ? 1 - S.lin('off', 12, 22) : 1}}><Fx x={880} y={540} w={360} h={200} effects={off > 0 ? [tvSignalOff({amount: off})] : []}>
          <div style={{position: 'absolute', inset: 0, background: C.bg}} />
          <FrameCard x={20} y={20} w={300} title="g" fields={[{k: 'x', v: '1'}]} />
        </Fx></div>
        {S.on('off', 30) ? <div style={{position: 'absolute', left: 900, top: 560, width: 320, height: 160, borderRadius: 12, border: `2px dashed ${rgba(C.red, 0.6)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: S.lin('off', 10, 30)}}><T s={22} w={700} c={C.dim}>popped</T></div> : null}
        <PtrBox x={1540} y={640} name="p" c={S.on('red') ? C.red : C.gold} />
        <PArrow x1={1510} y1={640} x2={1200} y2={630} bend={-60} c={S.on('red') ? C.red : C.gold} p={S.ease('g', 20, 20)} />
      </In>
      <In at="red" x={1300} y={760} w={520}><T s={28} w={800} c={C.red}>p dangles: unpredictable results</T></In>
    </>
  );
};

// ---------------------------------------------------------------- binary search pieces
export const XS = [0, 11, 22, 33, 44, 55, 66, 77];
const RX = 160, RY = 330, RU = 120;
export const Table: React.FC<{lo?: number; hi?: number; k?: number; o?: number; calip?: boolean}> = ({lo, hi, k, o = 1, calip}) => (
  <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
    {XS.map((v, i) => (
      <div key={i} style={{position: 'absolute', left: RX + i * RU, top: RY, width: RU - 8, height: 70, borderRadius: 8, border: `3px solid ${i === k ? C.gold : C.blue}`, background: rgba(i === k ? C.gold : C.blue, i === k ? 0.3 : lo !== undefined && hi !== undefined && i >= lo && i <= hi ? 0.18 : 0.04), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 32, opacity: i === 0 ? 0.4 : 1}}>
        {v}
        <div style={{position: 'absolute', top: 78, fontFamily: MONO, fontSize: 20, color: C.dim}}>X[{i}]</div>
      </div>
    ))}
    {calip && lo !== undefined && hi !== undefined ? (
      <>
        <div style={{position: 'absolute', left: RX + lo * RU - 14, top: RY - 30, width: 14, height: 130, borderRadius: 4, background: C.teal}} />
        <div style={{position: 'absolute', left: RX + hi * RU + RU - 8, top: RY - 30, width: 14, height: 130, borderRadius: 4, background: C.teal}} />
        <div style={{position: 'absolute', left: RX + lo * RU - 14, top: RY - 40, width: (hi - lo + 1) * RU + 6, height: 10, background: rgba(C.teal, 0.6)}} />
      </>
    ) : null}
  </div>
);

// ---------------------------------------------------------------- S0904 Binary search, recursively
const CALLS = [{lo: 1, hi: 7, k: 4, cue: 'c1'}, {lo: 5, hi: 7, k: 6, cue: 'c2'}, {lo: 5, hi: 5, k: 5, cue: 'c3'}];
export const S0904: React.FC = () => {
  const S = useS();
  const idx = S.on('c3') ? 2 : S.on('c2') ? 1 : S.on('c1') ? 0 : -1;
  const cur = idx >= 0 ? CALLS[idx] : undefined;
  const yes = S.ease('yes', 40);
  return (
    <>
      <H color={FC.loc}>Binary search, recursively</H>
      <In at="ruler" x={0} y={0}><Table lo={cur?.lo} hi={cur?.hi} k={cur?.k} calip /></In>
      <In at="ruler" d={10} x={160} y={500}>
        <Code x={0} y={0} w={760} s={22} lh={34} lines={[
          {t: <>{kw('if')}( lo {'>'} hi ) {kw('return')} no;</>}, {t: <>k = (lo + hi) / 2;</>}, {t: <>{kw('if')}( T == X[k] ) {kw('return')} yes;</>},
          {t: <>{kw('else if')}( T {'<'} X[k] ) {kw('return')} search(lo, k-1);</>}, {t: <>{kw('else if')}( T {'>'} X[k] ) {kw('return')} search(k+1, hi);</>},
        ]} />
      </In>
      {CALLS.map((c, i) => S.on(c.cue) ? (
        <FrameCard key={i} x={1200} y={500 + i * 140 - (i > 0 ? 0 : 0)} w={560} title={`search(${c.lo}, ${c.hi})`} fields={[{k: 'lo · hi · k', v: `${c.lo} · ${c.hi} · ${c.k}`}]} c={C.blue} o={S.lin(c.cue, 10)} />
      ) : null)}
      {S.on('yes') ? <div style={{position: 'absolute', left: 1640, top: lerp(800, 420, yes), padding: '6px 16px', borderRadius: 10, background: C.green, fontFamily: MONO, fontWeight: 800, fontSize: 30, color: C.bg}}>yes</div> : null}
      <In at="c1" x={1200} y={440}><T s={24} w={700} c={C.dim}>T = 55</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0905 Search for 40 (pause)
const C40 = [{lo: 1, hi: 7, k: 4 as number | null}, {lo: 1, hi: 3, k: 2}, {lo: 3, hi: 3, k: 3}, {lo: 4, hi: 3, k: null}];
export const S0905: React.FC = () => {
  const S = useS();
  const per = 24;
  const n = S.on('coins') ? Math.min(4, 1 + Math.floor((S.f - S.at('coins')) / per)) : 0;
  return (
    <>
      <H color={FC.loc}>Search for 40</H>
      <In at="q" x={0} y={0}><Table /></In>
      <In at="q" d={10} x={160} y={520} w={700}>
        <T s={30} w={700}>search(1, 7) for T = 40</T>
        <T s={26} w={700} c={C.dim} style={{marginTop: 10}}>40 is not in the table</T>
      </In>
      <In at="q" d={16} x={160} y={680}>
        <div style={{padding: '14px 26px', borderRadius: 14, border: `3px solid ${C.gold}`, display: 'inline-block'}}><T s={40} w={800} c={C.gold}>{n ? n : '?'} activations</T></div>
      </In>
      {C40.slice(0, n).map((c, i) => {
        const p = S.sp('coins', i * per, {damping: 9});
        const empty = c.k === null;
        return <FrameCard key={i} x={1200} y={lerp(160, 420 + i * 125, p)} w={560} title={`search(${c.lo}, ${c.hi})`} fields={[{k: empty ? 'lo > hi: empty' : 'k · X[k]', v: empty ? 'no' : `${c.k} · ${XS[c.k as number]}`, c: empty ? C.red : undefined, hi: empty && S.on('empty')}]} c={empty ? C.red : C.blue} />;
      })}
      <Ring x={980} y={800} />
    </>
  );
};

// ---------------------------------------------------------------- S0906 Tail calls become jumps
const ST = [{lo: 1, hi: 7, k: 4}, {lo: 5, hi: 7, k: 6}, {lo: 5, hi: 5, k: 5}];
export const S0906: React.FC = () => {
  const S = useS();
  const m = S.ease('morph', 24);
  const per = 30;
  const st = S.on('chalk') ? Math.min(2, Math.floor((S.f - S.at('chalk')) / per)) : 0;
  const el = S.on('chalk') ? S.f - S.at('chalk') : 0;
  const wipe = S.on('chalk') && el < 2 * per + 10 ? clamp01((el % per) / 10) : 1;
  const cur = ST[st];
  const L = (a: React.ReactNode, b: React.ReactNode) => <span style={{position: 'relative'}}><span style={{opacity: 1 - m}}>{a}</span><span style={{position: 'absolute', left: 0, top: 0, opacity: m, color: C.green, whiteSpace: 'pre'}}>{b}</span></span>;
  return (
    <>
      <H color={FC.loc}>Tail calls become jumps</H>
      <In at="tail" x={120} y={270}>
        <Code x={0} y={0} w={1020} s={26} lh={46} lines={[
          {t: <>{m > 0.5 ? <b style={{color: C.green}}>L: </b> : '   '}{kw('if')}( lo {'>'} hi ) {kw('return')} no;</>},
          {t: <>   k = (lo + hi) / 2;</>}, {t: <>   {kw('if')}( T == X[k] ) {kw('return')} yes;</>},
          {t: <>   {kw('else if')}( T {'<'} X[k] ) {L(<>{kw('return')} search(lo, k-1);</>, <>hi = k-1;</>)}</>},
          {t: <>   {kw('else if')}( T {'>'} X[k] ) {L(<>{kw('return')} search(k+1, hi);</>, <>lo = k+1;</>)}</>},
          {t: <>   {m > 0.5 ? <b style={{color: C.green}}>goto L;</b> : ''}</>},
        ]} />
      </In>
      <Svg>{m > 0.6 ? <path d="M140,540 C50,520 50,320 140,302" stroke={C.green} strokeWidth={5} fill="none" strokeDasharray="700" strokeDashoffset={700 * (1 - S.ease('morph', 20, 14))} /> : null}</Svg>
      <In at="tail" d={20} x={120} y={600} w={1000}><T s={26} w={700} c={C.dim}>{m > 0.5 ? 'one frame, reused' : 'each call is the last thing its activation does'}</T></In>
      <In at="chalk" x={1260} y={300}>
        <div style={{width: 520, borderRadius: 14, background: '#1f3a2c', border: `8px solid #6b4a2b`, padding: '20px 26px', boxSizing: 'border-box'}}>
          <T s={26} w={800} c="#e8f2e8">search's one frame</T>
          {(['lo', 'hi', 'k'] as const).map(f => {
            const changed = st > 0 && ST[st - 1][f] !== cur[f];
            return (
              <div key={f} style={{display: 'flex', justifyContent: 'space-between', marginTop: 14, fontFamily: MONO, fontSize: 36, color: '#e8f2e8', position: 'relative'}}>
                <span>{f}</span><span style={{opacity: changed ? wipe : 1}}>{cur[f]}</span>
                {changed && wipe < 1 ? <div style={{position: 'absolute', right: lerp(160, 0, wipe), top: 0, width: 70, height: 46, borderRadius: 8, background: '#c9b48a'}} /> : null}
              </div>
            );
          })}
        </div>
      </In>
      <In at="chalk" d={per * 2 + 10} x={1260} y={680} w={520}><T s={26} w={700} c={C.dim}>k: 4, then 6, then 5</T></In>
    </>
  );
};
