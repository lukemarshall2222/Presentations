// Chapter 2: procedures.
import React from 'react';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow} from '../kit';
import {Foot} from '../lib';
import {Illus, lerp, clamp01, kw, Code} from '../motifs';

const CW = 0.6; // JetBrains Mono advance, in ems
// ---------------------------------------------------------------- S0201 Calls
const Bracket: React.FC<{x: number; y: number; w: number; t: string; c?: string; at: string; d?: number; ly?: number}> = ({x, y, w, t, c = C.gold, at, d = 0, ly = 0}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.sp(at, d);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 12}px)`}}>
      <div style={{height: 14, borderLeft: `3px solid ${c}`, borderRight: `3px solid ${c}`, borderBottom: `3px solid ${c}`, borderRadius: '0 0 8px 8px'}} />
      <div style={{textAlign: 'center', marginTop: 6 + ly, fontFamily: FONT, fontWeight: 800, fontSize: 22, color: c, whiteSpace: 'nowrap'}}>{t}</div>
    </div>
  );
};
const Line: React.FC<{x: number; y: number; s?: number; at: string; d?: number; children: React.ReactNode}> = ({x, y, s = 40, at, d = 0, children}) => (
  <In at={at} d={d} x={x} y={y}><div style={{fontFamily: MONO, fontSize: s, color: C.text, whiteSpace: 'pre'}}>{children}</div></In>
);
export const S0201: React.FC = () => {
  const S = useS();
  const s = 40, w = s * CW, X = 220;
  const bx = (col: number) => X + col * w;
  const blink = S.on('parens') ? (Math.floor((S.f - S.at('parens')) / 15) % 2 === 0 ? 1 : 0.15) : 1;
  return (
    <>
      <H color={C.blue}>Calls</H>
      <Line x={X} y={270} at="fn">r * sin(angle)</Line>
      <Bracket x={bx(4)} y={322} w={10 * w} t="function, inside an expression" at="fn" d={10} />
      <Line x={1120} y={270} at="proc">read(ch)</Line>
      <Bracket x={1120} y={322} w={4 * w} t="procedure" at="proc" d={10} />
      <Bracket x={1120 + 5 * w} y={322} w={2 * w} t="actual" c={C.teal} at="proc" d={18} />
      <Line x={X} y={490} at="three">{'while '}<b style={{color: C.violet}}>eoln</b>{' do '}<b style={{color: C.violet}}>readln</b>{'; '}<b style={{color: C.violet}}>read(ch)</b></Line>
      <Bracket x={bx(6)} y={542} w={4 * w} t="function, no parameters" at="three" d={14} />
      <Bracket x={bx(14)} y={542} w={6 * w} t="procedure, none" at="three" d={30} ly={34} />
      <Bracket x={bx(22)} y={542} w={8 * w} t="procedure, one" at="three" d={46} />
      <In at="parens" x={X} y={720} w={1500}>
        <div style={{display: 'flex', gap: 160, alignItems: 'baseline'}}>
          <div><T s={24} w={800} c={C.amber}>C</T><div style={{fontFamily: MONO, fontSize: 44, whiteSpace: 'pre'}}>getch<span style={{color: C.gold, opacity: blink}}>()</span></div></div>
          <div><T s={24} w={800} c={C.blue}>Pascal</T><div style={{fontFamily: MONO, fontSize: 44, whiteSpace: 'pre'}}>getch</div></div>
        </div>
      </In>
      <Foot at="three" d={60} y={930} s={30} c={C.text}>A call: the name, then the actual parameters in parentheses.</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0202 The parts of a procedure
export const S0202: React.FC = () => {
  const S = useS();
  const s = 40, w = s * CW, X = 260, Y = 360;
  const apart = S.on('join') ? 1 - S.ease('join', 24) : S.ease('explode', 30, 10);
  const parts = [
    {col: 9, t: 'square', lab: 'name', c: C.gold, dx: -40, dy: -120},
    {col: 15, t: '(x: integer)', lab: 'formal parameter', c: C.teal, dx: 30, dy: -120},
    {col: 27, t: ': integer;', lab: 'result type', c: C.violet, dx: 110, dy: -120},
  ];
  const ret = S.ease('ret', 24);
  const leave = S.on('ret', 40) ? S.ease('ret', 30, 40) : 0;
  return (
    <>
      <H color={C.blue}>The parts of a procedure</H>
      <In at="explode" x={0} y={0} from="fade">
        <div style={{position: 'absolute', left: X, top: Y, fontFamily: MONO, fontSize: s, whiteSpace: 'pre'}}>{kw('function')}</div>
        {parts.map((p, i) => (
          <div key={i} style={{position: 'absolute', left: X + p.col * w + p.dx * apart, top: Y + p.dy * apart, fontFamily: MONO, fontSize: s, whiteSpace: 'pre', color: C.text}}>
            <span style={{borderBottom: `3px solid ${rgba(p.c, apart)}`}}>{p.t}</span>
            <div style={{position: 'absolute', left: 0, top: -40, fontFamily: FONT, fontSize: 24, fontWeight: 800, color: p.c, opacity: apart, whiteSpace: 'nowrap'}}>{p.lab}</div>
          </div>
        ))}
        <div style={{position: 'absolute', left: X + 30 * apart, top: Y + 70 + 90 * apart, fontFamily: MONO, fontSize: s, whiteSpace: 'pre', lineHeight: 1.4, borderLeft: `4px solid ${rgba(C.blue, apart)}`, paddingLeft: 12}}>
          {kw('begin')}{'\n  '}<span style={{color: S.on('ret') ? C.gold : C.text}}>square</span>{' := x * x\n'}{kw('end')};
          <div style={{position: 'absolute', left: -12, top: -36, fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.blue, opacity: apart, whiteSpace: 'nowrap'}}>body</div>
        </div>
      </In>
      {S.on('ret') ? (
        <>
          <div style={{position: 'absolute', left: lerp(1180, 1560, leave), top: 600, opacity: 1 - leave * 0.9, transform: `scale(${0.6 + 0.4 * ret})`}}>
            <T s={22} w={700} c={C.gold}>square</T>
            <div style={{width: 120, height: 70, borderRadius: 8, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.15), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 38, color: C.amber}}>{S.on('ret', 16) ? 9 : ''}</div>
          </div>
          <div style={{position: 'absolute', left: 1640, top: 560, width: 120, height: 180, borderRadius: '10px 10px 0 0', border: `3px solid ${C.slate}`, background: rgba(C.slate, 0.08), display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 10, boxSizing: 'border-box', opacity: ret}}>
            <T s={22} w={800} c={C.slate}>return</T>
          </div>
          <T s={26} w={700} c={C.dim} mono style={{position: 'absolute', left: 1180, top: 520, opacity: ret}}>square(3)</T>
          <Illus x={1180} y={780} />
        </>
      ) : null}
      <Foot at="ret" d={30} y={930} s={30} c={C.text}>Pascal returns a result by assigning to the function's name.</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0203 Area under a curve
const PX = 160, PY = 280, PW = 860, PH = 600, X0 = 1.5, X1 = 5.5, Y1 = 30;
const sx = (x: number) => PX + ((x - X0) / (X1 - X0)) * PW;
const sy = (y: number) => PY + PH - (y / Y1) * PH;
const trapArea = (n: number) => { let a = 0; const h = 3 / n; for (let i = 0; i < n; i++) { const x = 2 + i * h; a += h * (x * x + (x + h) * (x + h)) / 2; } return a; };
export const S0203: React.FC = () => {
  const S = useS();
  const curve = Array.from({length: 61}, (_, i) => { const x = X0 + (i / 60) * (5.3 - X0); return `${i ? 'L' : 'M'}${sx(x)},${sy(x * x)}`; }).join(' ');
  const under = `M${sx(2)},${sy(0)} ` + Array.from({length: 41}, (_, i) => { const x = 2 + (i / 40) * 3; return `L${sx(x)},${sy(x * x)}`; }).join(' ') + ` L${sx(5)},${sy(0)} Z`;
  const n = S.on('refine', 60) ? 8 : S.on('refine', 30) ? 4 : S.on('refine') ? 2 : 1;
  const trap = (k: number) => { const h = 3 / k; let d = `M${sx(2)},${sy(0)}`; for (let i = 0; i <= k; i++) { const x = 2 + i * h; d += ` L${sx(x)},${sy(x * x)}`; } return d + ` L${sx(5)},${sy(0)} Z`; };
  const flip = S.ease('flip', 24);
  const readout = n === 1 ? '43.5' : n === 2 ? '40.125' : n === 4 ? '39.28' : '39.07';
  return (
    <>
      <H color={C.blue}>Area under a curve</H>
      <In at="plot" x={0} y={0} from="fade">
        <Svg>
          <line x1={PX} y1={sy(0)} x2={PX + PW} y2={sy(0)} stroke={C.slate} strokeWidth={2} />
          <line x1={PX} y1={PY} x2={PX} y2={sy(0)} stroke={C.slate} strokeWidth={2} />
          {S.on('true') ? <path d={under} fill={rgba(C.teal, 0.28 * S.lin('true', 14))} /> : null}
          {S.on('trap') ? <path d={trap(n)} fill={rgba(C.gold, 0.22)} stroke={C.gold} strokeWidth={3} opacity={S.lin('trap', 14)} /> : null}
          <path d={curve} fill="none" stroke={C.blue} strokeWidth={5} />
          {[2, 3, 4, 5].map(x => <text key={x} x={sx(x)} y={sy(0) + 34} fill={C.dim} fontSize={24} fontFamily={MONO} textAnchor="middle">{x}</text>)}
          {[[2, 4], [5, 25]].map(([x, y]) => <text key={x} x={sx(x) + (x === 2 ? -14 : 14)} y={sy(y) - 10} fill={C.text} fontSize={24} fontFamily={MONO} textAnchor={x === 2 ? 'end' : 'start'}>{y}</text>)}
          <text x={sx(4.1)} y={sy(26)} fill={C.blue} fontSize={30} fontFamily={MONO}>y = x²</text>
        </Svg>
      </In>
      <In at="plot" d={10} x={1120} y={270}>
        <div style={{width: 680, height: 170, perspective: 900}}>
          <div style={{position: 'relative', width: '100%', height: '100%', transformStyle: 'preserve-3d', transform: `rotateX(${flip * 180}deg)`}}>
            <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden'}}>
              <Code x={0} y={0} w={680} s={24} lh={40} title="area: one segment" lines={[{t: <>{kw('function')} area(a, b, f)</>}, {t: <>area := (b-a)*(f(a)+f(b))/2</>, ind: 1}]} />
            </div>
            <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: 'rotateX(180deg)'}}>
              <Code x={0} y={0} w={680} s={24} lh={40} title="area: n segments" color={C.green} lines={[{t: <>{kw('function')} area(a, b, f)</>}, {t: <>sum of n trapezoids</>, ind: 1}]} />
            </div>
          </div>
        </div>
      </In>
      <In at="plot" d={16} x={1120} y={480}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
          <T s={30} w={700} mono>area(2, 5, square)</T>
          {S.on('flip') ? <T s={22} w={800} c={C.gold}>pinned · unchanged</T> : null}
        </div>
      </In>
      <In at="trap" x={1120} y={600}><T s={36} w={800} c={C.gold}>{n === 1 ? 'one segment' : `${n} segments`}: {readout}</T></In>
      <In at="true" x={1120} y={670}><T s={36} w={800} c={C.teal}>true area: 39</T></In>
      {S.on('refine') ? <T s={22} w={600} c={C.dim} style={{position: 'absolute', left: 1120, top: 740}}>computed: {[1, 2, 4, 8].map(k => +trapArea(k).toFixed(3)).join(' → ')}</T> : null}
      <div style={{display: 'none'}}>{clamp01(0)}</div>
    </>
  );
};

// ---------------------------------------------------------------- S0204 Recursion
export const S0204: React.FC = () => {
  const S = useS();
  const res = [6, 2, 1, 1];
  return (
    <>
      <H color={C.blue}>Recursion</H>
      <In at="down" x={1180} y={130}>
        <Code x={0} y={0} w={640} s={22} lh={36} lines={[{t: <>{kw('function')} f(n: integer): integer;</>}, {t: <>{kw('if')} n = 0 {kw('then')} f := 1</>, ind: 1}, {t: <>{kw('else')} f := n * f(n - 1)</>, ind: 1}]} />
      </In>
      {[0, 1, 2, 3].map(i => {
        if (!S.on('down', i * 22)) return null;
        const p = S.sp('down', i * 22);
        const back = 3 - i; // f(0) returns first
        const done = S.on('up', back * 18 + 12);
        return (
          <div key={i} style={{position: 'absolute', left: 200 + i * 380, top: 360 + i * 130, opacity: Math.min(1, p * 1.5)}}>
            <div style={{width: 360, height: 20, borderRadius: 4, background: rgba(C.blue, done ? 0.3 : 0.75), transform: `translateY(${(1 - p) * -40}px)`}} />
            <div style={{position: 'absolute', left: 40, top: -86, display: 'flex', alignItems: 'center', gap: 16}}>
              <div style={{padding: '8px 16px', borderRadius: 10, border: `3px solid ${C.blue}`, background: rgba(C.blue, done ? 0.08 : 0.25), fontFamily: MONO, fontWeight: 800, fontSize: 34, color: C.text}}>f({3 - i})</div>
              {S.on('up', back * 18) ? <div style={{padding: '6px 14px', borderRadius: 10, background: rgba(C.amber, 0.25), border: `2.5px solid ${C.amber}`, fontFamily: MONO, fontWeight: 800, fontSize: 32, color: C.amber, opacity: S.lin('up', 10, back * 18)}}>= {res[i]}</div> : null}
            </div>
          </div>
        );
      })}
      <Svg>
        {[0, 1, 2].map(i => <Arrow key={i} x1={400 + i * 380} y1={340 + i * 130} x2={540 + (i + 1) * 380 - 380 + 40} y2={300 + (i + 1) * 130 - 20} at="down" d={i * 22 + 12} color={rgba(C.blue, 0.7)} w={3} bend={-30} />)}
        {[2, 1, 0].map(i => <Arrow key={'u' + i} x1={300 + (i + 1) * 380} y1={250 + (i + 1) * 130} x2={330 + i * 380} y2={230 + i * 130} at="up" d={(2 - i) * 18 + 10} color={C.amber} w={3} bend={30} />)}
      </Svg>
      <In at="up" d={20} x={200} y={860}><T s={30} w={700} c={C.dim}>four activations in progress at once</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0205 Why procedures
const LBox: React.FC<{x: number; t: string; sub: string; lid?: number; c?: string; inner?: React.ReactNode}> = ({x, t, sub, lid = 0, c = C.blue, inner}) => (
  <div style={{position: 'absolute', left: x, top: 420, width: 260}}>
    <div style={{position: 'relative', height: 170, borderRadius: '0 0 12px 12px', border: `3px solid ${c}`, borderTop: 'none', background: rgba(c, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{opacity: lid > 0.3 ? 1 : 0, fontFamily: MONO, fontSize: 20, color: C.text, textAlign: 'center', padding: 10}}>{inner}</div>
    </div>
    <div style={{position: 'absolute', left: -4, top: -24, width: 268, height: 26, borderRadius: 8, background: c, transformOrigin: '0% 100%', transform: `rotate(${-lid * 32}deg)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 22, color: C.bg}}>{t}</div>
    <T s={22} w={700} c={C.dim} center style={{marginTop: 14}}>{sub}</T>
  </div>
);
export const S0205: React.FC = () => {
  const S = useS();
  const lid = S.on('lid') ? (S.on('lid', 60) ? 1 - S.ease('lid', 16, 60) : S.ease('lid', 18)) : 0;
  const swapped = S.on('lid', 34);
  return (
    <>
      <H color={C.blue}>Why procedures</H>
      <In at="shelf" x={0} y={0} from="fade"><div style={{position: 'absolute', left: 120, top: 700, width: 1680, height: 14, borderRadius: 7, background: C.line}} /></In>
      <In at="shelf" x={0} y={0}><LBox x={160} t="sort" sub="what, not how" /></In>
      <In at="lid" d={-14} x={0} y={0}>
        <Svg>{[0, 1, 2].map(k => <path key={k} d={`M${520 + k * 30},300 C${560 + k * 30},360 ${560},380 ${600},420`} stroke={rgba(C.slate, 0.6)} strokeWidth={3} fill="none" />)}</Svg>
        <T s={20} w={700} c={C.dim} style={{position: 'absolute', left: 500, top: 262}}>callers</T>
        <LBox x={500} t="getch" sub="the inside can change" lid={lid} c={C.gold} inner={swapped ? 'skips line ends, handles the end of input' : 'skips line ends'} />
      </In>
      <In at="mods" x={0} y={0}><LBox x={840} t="scan · parse" sub="understood alone" c={C.teal} /></In>
      {['sin', 'log', 'read'].map((t, i) => S.on('lib', i * 10) ? (
        <div key={t} style={{position: 'absolute', left: lerp(1900, 1190 + i * 200, S.ease('lib', 22, i * 10)), top: 560, width: 170, height: 130, borderRadius: 12, border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 32}}>{t}</div>
      ) : null)}
      <In at="lib" d={30} x={1190} y={730}><T s={22} w={700} c={C.dim}>libraries extend the language</T></In>
    </>
  );
};
