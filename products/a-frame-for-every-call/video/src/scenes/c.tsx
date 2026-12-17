// Chapters 3 and 4: passing by value and reference; copy in, copy out.
import React from 'react';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow, Ring} from '../kit';
import {Foot} from '../lib';
import {Illus, lerp, clamp01, kw, Code, FC, PArrow, PtrBox, along} from '../motifs';

/** A named variable box. */
export const VB: React.FC<{x: number; y: number; name: React.ReactNode; v?: React.ReactNode; c?: string; w?: number; hi?: boolean; o?: number; dim?: boolean}> = ({x, y, name, v, c = FC.loc, w = 130, hi, o = 1, dim}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o}}>
    <T s={24} w={800} c={dim ? C.dim : C.text} mono center style={{marginBottom: 6}}>{name}</T>
    <div style={{height: 70, borderRadius: 10, border: `3px solid ${hi ? C.text : c}`, background: rgba(c, hi ? 0.3 : 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 36, color: FC.val}}>{v}</div>
  </div>
);

// ---------------------------------------------------------------- S0301 What does A[j] stand for?
const LAYERS = [
  {t: 'text', v: 'A[j]', m: 'call by name', c: FC.byName, langs: ''},
  {t: 'location', v: 'address 208', m: 'call by reference', c: FC.byRef, langs: 'Pascal (var) · C++'},
  {t: 'value', v: '42', m: 'call by value', c: FC.byVal, langs: 'Pascal · C · C++'},
];
export const S0301: React.FC = () => {
  const S = useS();
  const peel = S.ease('peel', 36, 8);
  return (
    <>
      <H color={FC.byRef}>What does A[j] stand for?</H>
      <In at="peel" x={160} y={300}><T s={40} w={700} mono>P(A[j])</T></In>
      {LAYERS.map((L, i) => (
        <In key={i} at="peel" x={560} y={290 + i * 175 * peel} from="fade">
          <div style={{width: 520, height: 130, borderRadius: 16, border: `3px solid ${L.c}`, background: rgba(L.c, 0.16), transform: `skewX(${-8 * peel}deg)`, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 30px', boxSizing: 'border-box', boxShadow: '0 14px 30px rgba(0,0,0,0.45)'}}>
            <T s={22} w={800} c={L.c} style={{letterSpacing: 2, textTransform: 'uppercase'}}>its {L.t}</T>
            <T s={40} w={800} mono>{L.v}</T>
          </div>
        </In>
      ))}
      {LAYERS.map((L, i) => (
        <In key={i} at="lbl" d={i * 10} x={1150} y={330 + i * 175}>
          <T s={32} w={800} c={L.c}>{L.m}</T>
          {L.langs && S.on('badges', i * 12) ? <div style={{marginTop: 8, display: 'inline-block', padding: '4px 14px', borderRadius: 8, background: rgba(L.c, 0.25), fontFamily: FONT, fontWeight: 700, fontSize: 24, opacity: S.lin('badges', 10, i * 12)}}>{L.langs}</div> : null}
        </In>
      ))}
      <Illus x={560} y={830} />
    </>
  );
};

// ---------------------------------------------------------------- S0302 Call-by-value
const Wall: React.FC = () => (
  <>
    <div style={{position: 'absolute', left: 950, top: 250, width: 18, height: 660, borderRadius: 9, background: `linear-gradient(90deg, ${rgba('#bfe9ff', 0.08)}, ${rgba('#bfe9ff', 0.3)}, ${rgba('#bfe9ff', 0.08)})`, border: `1.5px solid ${rgba('#bfe9ff', 0.45)}`}} />
    <T s={26} w={800} c={C.dim} style={{position: 'absolute', left: 600, top: 250}}>caller</T>
    <T s={26} w={800} c={C.dim} style={{position: 'absolute', left: 1220, top: 250}}>callee</T>
  </>
);
export const S0302: React.FC = () => {
  const S = useS();
  const col = S.ease('copy', 16, 8);
  const fly = S.ease('copy', 26, 30);
  const sw = S.ease('swap', 26, 30);
  return (
    <>
      <H color={FC.byVal}>Call-by-value</H>
      <In at="copy" x={0} y={0} from="fade"><Wall /></In>
      <In at="copy" x={160} y={330}><T s={26} w={700} c={C.dim} mono>square(2+3)</T></In>
      <In at="copy" x={560} y={300}><VB x={0} y={0} name="actual" v={col > 0.5 ? '5' : <span style={{fontSize: 30}}>2+3</span>} /></In>
      {S.on('copy', 30) ? <div style={{position: 'absolute', left: lerp(560, 1220, fly), top: 334, width: 130, height: 70, borderRadius: 10, border: `2px dashed ${FC.byVal}`, background: rgba(FC.byVal, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 36, color: FC.val, opacity: 1 - (fly > 0.98 ? 1 : 0)}}>5</div> : null}
      <In at="copy" d={10} x={1220} y={300}><VB x={0} y={0} name="x" v={fly > 0.98 ? '5' : ''} /></In>
      <In at="copy" d={60} x={1400} y={334}><T s={34} w={800} c={FC.val}>x * x = 25</T></In>
      <In at="nget" x={160} y={540}><T s={26} w={700} c={C.dim} mono>nget(ch)</T></In>
      <In at="nget" x={560} y={510}><VB x={0} y={0} name="ch" v="" /></In>
      <In at="nget" d={8} x={1220} y={510}><VB x={0} y={0} name="c" v={S.on('nget', 30) ? "'a'" : ''} /></In>
      <In at="nget" d={36} x={1400} y={545}><T s={26} w={700} c={C.dim}>read(c): only the copy fills</T></In>
      <In at="swap" x={160} y={760}><T s={26} w={700} c={C.dim} mono>muchAdo(a, b)</T></In>
      <In at="swap" x={420} y={720}><VB x={0} y={0} name="a" v="1" w={110} /></In>
      <In at="swap" x={560} y={720}><VB x={0} y={0} name="b" v="2" w={110} /></In>
      <In at="swap" d={10} x={1220} y={720}>
        <VB x={0} y={0} name="x" v="" w={110} />
        <VB x={150} y={0} name="y" v="" w={110} />
        <div style={{position: 'absolute', left: lerp(0, 150, sw), top: 32, width: 110, textAlign: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 36, color: FC.val}}>1</div>
        <div style={{position: 'absolute', left: lerp(150, 0, sw), top: 32, width: 110, textAlign: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 36, color: FC.val}}>2</div>
      </In>
      <In at="swap" d={60} x={400} y={870} from="pop"><div style={{padding: '4px 16px', border: `3px solid ${C.red}`, borderRadius: 8, fontFamily: FONT, fontWeight: 800, fontSize: 26, color: C.red, transform: 'rotate(-4deg)'}}>unchanged</div></In>
      <Illus x={1400} y={600} />
    </>
  );
};

// ---------------------------------------------------------------- S0303 Call-by-reference
const Tag: React.FC<{x: number; y: number; t: string; lock?: boolean; o?: number}> = ({x, y, t, lock, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, display: 'flex', alignItems: 'center', gap: 6}}>
    <div style={{width: 10, height: 34, borderRadius: 4, background: C.slate}} />
    <div style={{padding: '4px 16px', borderRadius: 8, background: FC.byRef, fontFamily: MONO, fontWeight: 800, fontSize: 28, color: C.bg}}>{t}</div>
    {lock ? <div style={{width: 26, height: 22, borderRadius: 4, background: C.slate, position: 'relative', marginLeft: 4}}><div style={{position: 'absolute', left: 5, top: -12, width: 16, height: 14, border: `3px solid ${C.slate}`, borderBottom: 'none', borderRadius: '8px 8px 0 0'}} /></div> : null}
  </div>
);
export const S0303: React.FC = () => {
  const S = useS();
  const step = S.on('run') ? Math.min(3, 1 + Math.floor((S.f - S.at('run')) / 24)) : 0;
  const i = step >= 2 ? 99 : 2, a2 = step >= 3 ? 2 : 99, z = step >= 1 ? 2 : '';
  const tagX = S.ease('clip', 20), tagY = S.ease('lock', 20);
  const fs = S.ease('fortran', 20, 30);
  return (
    <>
      <H color={FC.byRef}>Call-by-reference</H>
      <In at="clip" x={160} y={280}><T s={30} w={700} mono>swap(i, A[i])</T></In>
      <In at="clip" x={160} y={350}>
        <Code x={0} y={0} w={560} s={26} lh={42} active={step ? step - 1 : -1} lines={[{t: <>z := x;</>}, {t: <>x := y;</>}, {t: <>y := z</>}]} />
      </In>
      <VB x={900} y={330} name="i" v={i} c={FC.loc} hi={step === 2} />
      {[1, 2, 3].map(k => <VB key={k} x={1150 + (k - 1) * 150} y={330} name={`A[${k}]`} v={k === 2 ? a2 : '·'} w={130} hi={k === 2 && step === 3} />)}
      <VB x={1660} y={330} name="z" v={z} c={C.slate} w={110} />
      {S.on('clip') ? <Tag x={lerp(700, 905, tagX)} y={lerp(560, 440, tagX)} t="x" /> : null}
      {S.on('lock') ? <Tag x={lerp(700, 1305, tagY)} y={lerp(560, 440, tagY)} t="y" lock /> : null}
      <In at="lock" d={20} x={1150} y={510}><T s={24} w={700} c={C.dim}>A[i] evaluated once, at the call: A[2]</T></In>
      <In at="fortran" x={160} y={700} w={1600}>
        <div style={{borderTop: `2px solid ${C.line}`, paddingTop: 20}}>
          <T s={26} w={800} c={C.amber}>early Fortran: swap(1, 2)</T>
        </div>
      </In>
      {S.on('fortran') ? (
        <>
          <VB x={700} y={760} name="the constant 1" v={fs > 0.5 ? 2 : 1} w={220} c={C.red} />
          <VB x={980} y={760} name="the constant 2" v={fs > 0.5 ? 1 : 2} w={220} c={C.red} />
          <Tag x={760} y={870} t="x" o={S.lin('fortran', 10, 10)} />
          <Tag x={1040} y={870} t="y" o={S.lin('fortran', 10, 14)} />
          <T s={24} w={700} c={C.red} style={{position: 'absolute', left: 1240, top: 800, width: 520, opacity: fs}}>every later use of the constant 1 would read 2</T>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0304 References by hand, in C
export const S0304: React.FC = () => {
  const S = useS();
  const per = 34;
  const step = S.on('pulse') ? Math.min(3, Math.floor((S.f - S.at('pulse')) / per) + 1) : 0;
  const u = S.on('pulse') ? clamp01(((S.f - S.at('pulse')) % per) / 22) : 0;
  const a = step >= 2 && !(step === 2 && u < 1) ? 2 : 1;
  const b = step >= 3 && u >= 1 ? 1 : 2;
  const z = step >= 1 && !(step === 1 && u < 1) ? 1 : '';
  const pa = 'M380,420 Q900,300 1390,420', pb = 'M380,640 Q900,760 1390,640';
  const path = step === 1 || step === 2 && false ? pa : step === 3 ? pb : step === 2 ? pa : '';
  const dot = path && step <= 3 && u < 1 ? along(path, u) : null;
  return (
    <>
      <H color={FC.byRef}>References by hand, in C</H>
      <In at="ptrs" x={120} y={250}><T s={32} w={700} mono>swapc(&a, &b);</T></In>
      <In at="ptrs" d={6} x={0} y={0} from="fade">
        <PtrBox x={350} y={420} name="px" />
        <PtrBox x={350} y={640} name="py" />
        <PArrow x1={380} y1={420} x2={1390} y2={420} bend={-120} p={S.ease('ptrs', 20, 10)} />
        <PArrow x1={380} y1={640} x2={1390} y2={640} bend={120} p={S.ease('ptrs', 20, 16)} />
      </In>
      <VB x={1400} y={370} name="a" v={a} />
      <VB x={1400} y={590} name="b" v={b} />
      <VB x={1620} y={480} name="z" v={z} c={C.slate} w={110} />
      {dot ? <div style={{position: 'absolute', left: dot.x - 14, top: dot.y - 14, width: 28, height: 28, borderRadius: 28, background: C.gold, boxShadow: `0 0 24px ${C.gold}`}} /> : null}
      <In at="pulse" d={-10} x={500} y={800}>
        <Code x={0} y={0} w={900} s={28} lh={44} active={step - 1} lines={[{t: <>z = *px;      <span style={{color: C.dim}}>/* z gets a */</span></>}, {t: <>*px = *py;    <span style={{color: C.dim}}>/* a gets b */</span></>}, {t: <>*py = z;      <span style={{color: C.dim}}>/* b gets z */</span></>}]} />
      </In>
      <Illus x={1400} y={300} />
    </>
  );
};

// ---------------------------------------------------------------- S0401 Copy-in / copy-out
const Ticket: React.FC<{x: number; y: number; t: string; hi?: boolean; o?: number}> = ({x, y, t, hi, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o}}>
    <div style={{width: 4, height: 30, marginLeft: 50, background: C.slate}} />
    <div style={{padding: '6px 14px', borderRadius: 6, background: hi ? C.teal : '#e9e3cf', fontFamily: MONO, fontWeight: 800, fontSize: 24, color: C.bg, border: `2px dashed ${C.bg}`}}>{t}</div>
  </div>
);
export const S0401: React.FC = () => {
  const S = useS();
  const vin = S.ease('in', 26, 10), body = S.on('in', 50), vout = S.ease('out', 26, 10);
  const x = vout >= 1 ? '' : body ? 99 : vin > 0.98 ? 2 : '', y = vout >= 1 ? '' : body ? 2 : vin > 0.98 ? 99 : '';
  const i = vout >= 1 ? 99 : 2, a2 = vout >= 1 ? 2 : 99;
  return (
    <>
      <H color={FC.byVR}>Copy-in / copy-out</H>
      <In at="in" x={160} y={270}><T s={30} w={700} mono>swap(i, A[i]), by value-result</T></In>
      <VB x={200} y={400} name="i" v={i} hi={vout >= 1} />
      <VB x={200} y={600} name="A[2]" v={a2} hi={vout >= 1} />
      <div style={{position: 'absolute', left: 860, top: 360, width: 20, height: 420, borderRadius: 6, background: C.line}} />
      <T s={22} w={700} c={C.dim} style={{position: 'absolute', left: 820, top: 790}}>the door</T>
      <div style={{position: 'absolute', left: 1180, top: 360, width: 520, height: 420, borderRadius: 18, border: `2px solid ${rgba(FC.byVR, 0.5)}`, background: rgba(FC.byVR, 0.05)}}>
        <T s={24} w={800} c={FC.byVR} style={{padding: 16}}>swap's frame</T>
      </div>
      <VB x={1260} y={430} name="x" v={x} c={FC.byVR} />
      <VB x={1460} y={430} name="y" v={y} c={FC.byVR} />
      {S.on('in', 50) && !S.on('out') ? <T s={22} w={700} c={C.dim} style={{position: 'absolute', left: 1260, top: 600}}>body runs: x and y swap; i := 99</T> : null}
      {S.on('in', 10) && vin < 1 ? [2, 99].map((v, k) => <div key={k} style={{position: 'absolute', left: lerp(340, 1260 + k * 200, vin), top: lerp(470 + k * 200, 462, vin), fontFamily: MONO, fontWeight: 800, fontSize: 36, color: FC.val}}>{v}</div>) : null}
      {S.on('out', 10) && vout < 1 ? [99, 2].map((v, k) => <div key={k} style={{position: 'absolute', left: lerp(1260 + k * 200, 250, vout), top: lerp(462, 430 + k * 200, vout), fontFamily: MONO, fontWeight: 800, fontSize: 36, color: FC.val}}>{v}</div>) : null}
      <In at="in" d={20} x={900} y={380}><Ticket x={0} y={0} t="&i" /></In>
      <In at="in" d={28} x={900} y={540}><Ticket x={0} y={0} t="&A[2]" hi={S.on('swap')} /></In>
      <In at="swap" x={1180} y={820} w={620}><T s={26} w={700} c={FC.byVR}>the ticket says A[2], kept from entry, though i is now 99</T></In>
      <Svg>
        <Arrow x1={340} y1={430} x2={840} y2={430} at="in" color={rgba(FC.byVR, 0.6)} w={3} />
        <Arrow x1={840} y1={700} x2={340} y2={700} at="out" color={rgba(FC.byVR, 0.6)} w={3} />
      </Svg>
      <In at="in" x={480} y={380}><T s={22} w={700} c={C.dim}>copy in</T></In>
      <In at="out" x={480} y={710}><T s={22} w={700} c={C.dim}>copy out</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0402 Ada lets the compiler choose
const Pipe: React.FC<{y: number; t: string; dir: 'in' | 'out' | 'both'; at: string; d?: number; extra?: React.ReactNode}> = ({y, t, dir, at, d = 0, extra}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const flow = ((S.f - S.at(at, d)) % 40) / 40;
  const dots = [0, 0.33, 0.66].map(o => (flow + o) % 1);
  return (
    <div style={{position: 'absolute', left: 260, top: y, opacity: S.lin(at, 12, d)}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 820, height: 44, borderRadius: 22, background: rgba(C.slate, 0.12), border: `3px solid ${C.slate}`}} />
      {dots.map((u, k) => <div key={k} style={{position: 'absolute', left: (dir === 'out' ? 1 - u : u) * 780 + 10, top: 12, width: 20, height: 20, borderRadius: 20, background: dir === 'both' ? (k % 2 ? C.teal : C.gold) : dir === 'in' ? C.blue : C.amber, transform: dir === 'both' && k % 2 ? `translateX(${(1 - 2 * u) * 780}px)` : undefined}} />)}
      <T s={34} w={800} mono style={{position: 'absolute', left: -180, top: 0}}>{t}</T>
      {extra}
    </div>
  );
};
export const S0402: React.FC = () => {
  const S = useS();
  const flip = S.on('switch') ? Math.floor((S.f - S.at('switch')) / 24) % 2 : 0;
  return (
    <>
      <H color={FC.byVR}>Ada lets the compiler choose</H>
      <In at="pipes" x={1100} y={300}>
        <div style={{width: 300, height: 380, borderRadius: 18, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.08), display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={30} w={800} c={C.blue}>procedure</T></div>
      </In>
      <Pipe y={330} t="in" dir="in" at="pipes" />
      <Pipe y={470} t="out" dir="out" at="pipes" d={14} />
      <Pipe y={610} t="in out" dir="both" at="switch" d={-10} extra={S.on('switch') ? (
        <div style={{position: 'absolute', left: 300, top: 60, display: 'flex', gap: 0, borderRadius: 10, overflow: 'hidden', border: `2px solid ${C.slate}`}}>
          {['reference', 'copy in / copy out'].map((t, k) => <div key={k} style={{whiteSpace: 'nowrap', padding: '6px 16px', background: flip === k ? C.gold : 'transparent', color: flip === k ? C.bg : C.dim, fontFamily: FONT, fontWeight: 800, fontSize: 22}}>{t}</div>)}
        </div>
      ) : null} />
      <In at="alias" x={1460} y={700}>
        <Svg style={{left: -1460, top: -700}}>
          <path d="M1480,760 C1560,820 1600,840 1640,880" stroke={C.red} strokeWidth={4} fill="none" />
          <path d="M1800,760 C1720,820 1680,840 1650,880" stroke={C.red} strokeWidth={4} fill="none" />
        </Svg>
        <T s={28} w={800} mono style={{position: 'absolute', left: 0, top: 10}}>i</T>
        <T s={28} w={800} mono style={{position: 'absolute', left: 330, top: 10}}>x</T>
        <div style={{position: 'absolute', left: 140, top: 190, width: 90, height: 56, borderRadius: 8, border: `3px solid ${C.red}`, background: rgba(C.red, 0.15)}} />
        <T s={26} w={800} c={C.red} style={{position: 'absolute', left: 60, top: 262, whiteSpace: 'nowrap'}}>an alias: erroneous</T>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0403 Copy back (pause)
const STEPS = ['i := 2;  j := 3', 'foo(i, j)', 'i := y', 'return'];
export const S0403: React.FC = () => {
  const S = useS();
  const step = S.on('lanes') ? Math.min(2, Math.floor((S.f - S.at('lanes', 40)) / 40)) : -1;
  const fin = S.on('ref') ? 3 : step;
  const laneRow = (y: number, title: string, c: string, vals: {i: React.ReactNode; j: React.ReactNode; x?: React.ReactNode; y?: React.ReactNode; note?: string}) => (
    <div style={{position: 'absolute', left: 160, top: y}}>
      <T s={28} w={800} c={c} style={{whiteSpace: 'nowrap'}}>{title}</T>
      <div style={{position: 'relative', height: 120}}>
        <VB x={0} y={20} name="i" v={vals.i} w={110} c={FC.loc} />
        <VB x={140} y={20} name="j" v={vals.j} w={110} c={FC.loc} />
        {vals.x !== undefined ? <VB x={340} y={20} name="x" v={vals.x} w={110} c={c} /> : null}
        {vals.y !== undefined ? <VB x={480} y={20} name="y" v={vals.y} w={110} c={c} /> : null}
        {vals.note ? <T s={24} w={700} c={c} style={{position: 'absolute', left: 640, top: 60, width: 560}}>{vals.note}</T> : null}
      </div>
    </div>
  );
  const refVals = fin < 0 ? {i: '', j: ''} : fin === 0 ? {i: 2, j: 3} : fin === 1 ? {i: 2, j: 3, note: 'x is i, y is j'} : {i: 3, j: 3, note: fin === 3 ? 'i is 3: done' : 'x is i, y is j'};
  const vrOut = S.on('vr', 10);
  const vrVals = fin < 0 ? {i: '', j: ''} : fin === 0 ? {i: 2, j: 3} : fin === 1 ? {i: 2, j: 3, x: 2, y: 3} : fin === 2 ? {i: 3, j: 3, x: 2, y: 3} : {i: vrOut ? 2 : 3, j: 3, x: 2, y: 3, note: vrOut ? 'copy out: i := x, back to 2' : ''};
  return (
    <>
      <H color={FC.byVR}>Copy back</H>
      <In at="lanes" x={1180} y={130}>
        <Code x={0} y={0} w={560} s={24} lh={38} lines={[{t: <>{kw('procedure')} foo(x, y);</>}, {t: <>{kw('begin')} i := y {kw('end')};</>, ind: 1}]} />
      </In>
      <In at="lanes" d={10} x={1280} y={320}>
        {STEPS.map((s, k) => <T key={k} s={26} w={700} mono c={k === fin ? C.gold : k < Math.max(0, fin) ? C.text : C.dim} style={{marginBottom: 10}}>{k === fin ? '▶ ' : '  '}{s}</T>)}
        <T s={22} w={700} c={C.dim} style={{marginTop: 6}}>step {Math.max(0, fin) + 1} of 4</T>
      </In>
      <In at="lanes" d={20} x={0} y={0} from="fade">
        {laneRow(300, 'by reference', FC.byRef, refVals)}
        <div style={{position: 'absolute', left: 160, top: 545, width: 1000, height: 2, background: C.line}} />
        {laneRow(580, 'by value-result', FC.byVR, vrVals)}
      </In>
      <Ring x={1640} y={720} />
    </>
  );
};
