// Video 1, chapters 8 and 9: constructors along the hierarchy; close.
import React from 'react';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow, Ring, interpolate, CL} from '../kit';
import {Listing, ShapeEl, layout, SCT, lerp, clamp01, MSG, CLS, OBJ, CPP} from '../motifs';

const Chip: React.FC<{c?: string; children?: React.ReactNode}> = ({c = CPP, children}) => (
  <span style={{display: 'inline-block', padding: '8px 18px', borderRadius: 10, background: rgba(c, 0.15), border: `2.5px solid ${rgba(c, 0.8)}`, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{children}</span>
);

// ---------------------------------------------------------------- S0801 Base first, then derived (pause)
const RINGS = [
  {t: 'Shape(0.5, 0.5)', d: '~Shape', w: 560, c: CPP},
  {t: 'Ellipse(0.5, 0.5)', d: '~Ellipse', w: 440, c: CLS},
  {t: 'Circle(0.5)', d: '~Circle', w: 320, c: OBJ},
];
export const S0801: React.FC = () => {
  const S = useS();
  const qOut = 1 - S.lin('q', 12);           // earlier material clears for the question
  const early = S.on('q') ? qOut : 1;
  const CX = 1330, BASE = 900, RH = 84;
  const ansT = (i: number) => S.at('ans', 30 + i * 55);
  const downT = (i: number) => S.at('down', 30 + i * 40); // i = 0 top ring first
  return (
    <>
      <H color={CPP}>Base first, then derived</H>
      {/* new Circle: the order, as plain chips */}
      <div style={{opacity: early}}>
        <In at="base" x={120} y={270} w={800}><Listing x={0} y={0} w={420} s={30} lang="cpp" code="new Circle;" /></In>
        <In at="base" d={40} x={120} y={380} w={900} from="left">
          <div style={{display: 'flex', gap: 16, alignItems: 'center'}}>
            {['Shape()', 'Ellipse()', 'Circle()'].map((t, i) => (
              <React.Fragment key={t}>
                <span style={{opacity: S.ease('base', 12, 60 + i * 35)}}><Chip>{t}</Chip></span>
                {i < 2 ? <span style={{fontSize: 34, color: C.dim, opacity: S.ease('base', 12, 75 + i * 35)}}>→</span> : null}
              </React.Fragment>
            ))}
          </div>
        </In>
        <In at="init" x={120} y={520} w={1100}>
          <Listing x={0} y={0} w={1100} s={28} lang="cpp" code={'Circle(float rad) : Ellipse(rad, rad) {}\nEllipse::Ellipse(float w, float h) : Shape(w, h) {}'} hl={[{at: 'init', a: 1, b: 1, until: 'q'}]} />
        </In>
        <In at="init" d={60} x={120} y={680} w={1100}><T s={28} w={600} c={C.dim}>empty body: the work is done after the colon, passing the radius up</T></In>
      </div>
      {/* the question: alone during the countdown */}
      <In at="q" x={120} y={270} w={760}>
        <div style={{padding: '24px 30px', borderRadius: 16, background: rgba(C.amber, 0.08), border: `2.5px solid ${rgba(C.amber, 0.7)}`}}>
          <T s={24} w={800} c={C.amber} style={{letterSpacing: 2, textTransform: 'uppercase'}}>Try it</T>
          <T s={38} w={700} mono style={{marginTop: 10}}>new Circle(0.5);</T>
          <T s={30} w={600} style={{marginTop: 8}}>Which constructors run, and in what order?</T>
        </div>
      </In>
      <Ring x={500} y={680} />
      {/* the answer: a ring-stacking toy */}
      {S.on('ans') ? (
        <>
          <div style={{position: 'absolute', left: CX - 330, top: BASE + 10, width: 660, height: 40, borderRadius: 20, background: '#7a5a3a', boxShadow: '0 8px 0 #4e3a25', opacity: S.lin('ans', 10)}} />
          <div style={{position: 'absolute', left: CX - 14, top: BASE - 3 * RH - 60, width: 28, height: 3 * RH + 70, borderRadius: 14, background: '#a07a50', opacity: S.lin('ans', 10)}} />
          {RINGS.map((r, i) => {
            const t = ansT(i);
            if (S.f < t - 22) return null;
            const drop = S.sp(t, 0, {damping: 13});
            const off = S.on('down') ? (() => { const k = 2 - i; const tt = downT(k); return interpolate(S.f, [tt, tt + 20], [0, 1], CL); })() : 0;
            const y = BASE - (i + 1) * RH + (1 - drop) * -260 - off * 420;
            const tag = interpolate(S.f, [t - 22, t - 2], [0, 1], CL);
            return (
              <React.Fragment key={i}>
                {/* the 0.5 travelling up from Circle's initializer to this ring */}
                {tag < 1 ? <div style={{position: 'absolute', left: lerp(330, CX + r.w / 2 + 20, tag), top: lerp(490, y + 20, tag), fontFamily: MONO, fontSize: 28, fontWeight: 800, color: MSG, opacity: Math.sin(Math.PI * tag)}}>0.5</div> : null}
                <div style={{position: 'absolute', left: CX - r.w / 2, top: y, width: r.w, height: RH - 6, opacity: S.f >= t ? Math.min(1, drop * 1.5) * (1 - off) : 0, borderRadius: RH / 2, background: `linear-gradient(180deg, ${rgba(r.c, 0.75)}, ${rgba(r.c, 0.4)}), #1b2444`, border: `3px solid ${r.c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 800, color: C.text, boxShadow: '0 6px 0 rgba(0,0,0,0.35)'}}>{r.t}</div>
              </React.Fragment>
            );
          })}
          <In at="ans" d={20} x={120} y={580} w={760}><T s={26} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>constructors, in order</T></In>
          {RINGS.map((r, i) => <In key={i} at="ans" d={30 + i * 55} x={120} y={630 + i * 62} w={700}><span style={{fontFamily: MONO, fontSize: 32, fontWeight: 700}}><span style={{color: C.dim}}>{i + 1}.</span> {r.t}</span></In>)}
          <Listing x={120} y={490} w={760} s={24} lang="cpp" code="Circle(float rad) : Ellipse(rad, rad) {}" o={S.lin('ans', 12) * (S.on('down') ? 0 : 1)} />
        </>
      ) : null}
      {S.on('down') ? (
        <>
          <In at="down" d={10} x={120} y={830} w={900}><T s={26} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>destructors, the other way</T></In>
          <In at="down" d={20} x={120} y={880} w={1000} from="left">
            <div style={{display: 'flex', gap: 14, alignItems: 'center'}}>
              {[...RINGS].reverse().map((r, i) => (
                <React.Fragment key={i}>
                  <span style={{opacity: interpolate(S.f, [downT(i), downT(i) + 10], [0, 1], CL)}}><Chip c={r.c}>{r.d}</Chip></span>
                  {i < 2 ? <span style={{fontSize: 30, color: C.dim}}>→</span> : null}
                </React.Fragment>
              ))}
            </div>
          </In>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0901 The thread (callback: each shape draws itself)
const Ruler: React.FC<{x: number; y: number; w: number; o: number}> = ({x, y, w, o}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 18, opacity: o, background: '#d9c79a', borderRadius: 3, backgroundImage: 'repeating-linear-gradient(90deg, #6b5537 0 2px, transparent 2px 14px)', transform: 'rotate(4deg)', transformOrigin: '0 0'}} />
);
const Compass: React.FC<{x: number; y: number; a: number; o: number}> = ({x, y, a, o}) => (
  <svg style={{position: 'absolute', left: x - 40, top: y - 80, overflow: 'visible', opacity: o}} width={80} height={90}>
    <g transform={`rotate(${a} 40 10)`}><line x1={40} y1={10} x2={18} y2={80} stroke="#cfd6e8" strokeWidth={4} /><line x1={40} y1={10} x2={62} y2={80} stroke="#cfd6e8" strokeWidth={4} /><circle cx={40} cy={10} r={6} fill="#cfd6e8" /></g>
  </svg>
);
export const S0901: React.FC = () => {
  const S = useS();
  const list = SCT;
  const P = layout(list, 640, 330, -4, 1.15);
  // shape i draws during its own window
  const order = list.map((_, i) => i);
  const t0 = S.at('redraw', 15), per = 32;
  const prog = (i: number) => interpolate(S.f, [t0 + order[i] * per, t0 + (order[i] + 1) * per], [0, 1], CL);
  const active = list.findIndex((_, i) => prog(i) > 0 && prog(i) < 1);
  const lines = ['The receiver decides what a message means.', 'Subclasses inherit, add and override.', 'A derived object stands in for its base.'];
  const title = S.ease('thread', 30, Math.max(200, (S.dur - S.at('thread')) * 0.55));
  return (
    <>
      <div style={{position: 'absolute', inset: 0}}>
        {list.map((sp, i) => <ShapeEl key={i} x={P[i].x} y={P[i].y} sp={sp} s={1.15} draw={prog(i)} rot={sp.k === 'line' ? 4 : 0} color={prog(i) < 1 ? MSG : C.text} />)}
      </div>
      {/* each shape's own tool */}
      {active >= 0 && list[active].k === 'box' ? <Ruler x={P[active].x - 120} y={P[active].y + 40} w={240} o={1} /> : null}
      {active >= 0 && list[active].k === 'ellipse' ? <Compass x={P[active].x} y={P[active].y} a={-40 + 80 * prog(active)} o={1} /> : null}
      {active >= 0 && list[active].k === 'text' ? <div style={{position: 'absolute', left: P[active].x + 60, top: P[active].y - 22, width: 4, height: 40, background: C.text}} /> : null}
      {lines.map((t, i) => (
        <In key={i} at="thread" d={i * 50} x={300} y={500 + i * 70} w={1320} from="left">
          <T s={38} w={700} c={i === 0 ? MSG : C.text} center>{t}</T>
        </In>
      ))}
      {title > 0 ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 790, textAlign: 'center', opacity: title, transform: `translateY(${(1 - title) * 30}px)`, fontFamily: FONT, fontSize: 96, fontWeight: 800, color: C.text}}>
          The Receiver <span style={{color: MSG}}>Decides</span>
        </div>
      ) : null}
    </>
  );
};
