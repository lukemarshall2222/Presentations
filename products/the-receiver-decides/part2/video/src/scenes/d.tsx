// Video 2, chapters 4–5: Smalltalk objects have a self (S0401–S0403); Close (S0501–S0502).
import React from 'react';
import {barrelDistortion} from '@remotion/effects/barrel-distortion';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow, Ring, interpolate, CL} from '../kit';
import {Envelope, ClassBox, Listing, Quote, Illus, Fx, lerp, clamp01, MSG, CLS, OBJ, ST, CPP, PRIV} from '../motifs';

type K = string | number;
type SS = ReturnType<typeof useS>;
const btw = (S: SS, a: K, b: K | 'END', f: number) => {
  const A = S.at(a), B = b === 'END' ? S.dur - 12 : S.at(b);
  return A + (B - A) * f;
};
const fade = (S: SS, f0: number, dur = 12) => interpolate(S.f, [f0, f0 + dur], [0, 1], CL);

// ---------------------------------------------------------------- S0401 Inheritance rules
const DOTS: [number, number][] = [[270, 390], [880, 340], [260, 860], [700, 900], [920, 760], [520, 330], [330, 450], [560, 470], [790, 470], [870, 540], [360, 600], [470, 760], [240, 700], [610, 880], [820, 860]];
const XD: [number, number] = [430, 680];
const REG = [
  {n: 'Shape', x: 140, y: 300, w: 840, h: 650, c: C.slate},
  {n: 'Ellipse', x: 200, y: 400, w: 440, h: 500, c: OBJ},
  {n: 'Circle', x: 300, y: 540, w: 270, h: 280, c: C.gold},
  {n: 'Line', x: 720, y: 400, w: 220, h: 200, c: CPP},
];
/** The classification field: dots, x, and the regions as far as they are drawn. */
const Field: React.FC<{reg: number[]}> = ({reg}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080}}>
    {REG.map((r, i) => reg[i] > 0 ? (
      <div key={i} style={{position: 'absolute', left: r.x, top: r.y, width: r.w, height: r.h, borderRadius: 18, border: `3px solid ${rgba(r.c, 0.9)}`, background: rgba(r.c, 0.06), opacity: reg[i], transform: `scale(${0.94 + 0.06 * reg[i]})`}}>
        <div style={{position: 'absolute', left: 14, top: 8, fontFamily: FONT, fontSize: 26, fontStyle: 'italic', fontWeight: 700, color: r.c}}>{r.n}</div>
      </div>
    ) : null)}
    {DOTS.map(([x, y], i) => <div key={i} style={{position: 'absolute', left: x - 11, top: y - 11, width: 22, height: 22, borderRadius: 11, border: `3px solid ${C.text}`}} />)}
    <div style={{position: 'absolute', left: XD[0] - 14, top: XD[1] - 14, width: 28, height: 28, borderRadius: 14, border: `4px solid ${C.gold}`, background: rgba(C.gold, 0.3)}} />
    <div style={{position: 'absolute', left: XD[0] - 8, top: XD[1] - 52, fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: 34, color: C.gold}}>x</div>
  </div>
);
export const S0401: React.FC = () => {
  const S = useS();
  const reg = REG.map((_, i) => S.ease('classify', 24, 30 + i * 10));
  // the lens
  const L0 = btw(S, 'classify', 'rules', 0.4), L1 = btw(S, 'classify', 'rules', 0.62), L2 = btw(S, 'classify', 'rules', 0.8);
  const lensOn = S.f >= L0;
  const travel = interpolate(S.f, [L0, L1], [0, 1], {...CL, easing: (t: number) => 1 - Math.pow(1 - t, 3)});
  const R = 150;
  const lx = lerp(160, XD[0], travel), ly = XD[1];
  const amt = 0.45 * travel;
  const lensOut = S.lin('rules', 14, 90);
  const label = S.f < L2 ? 'seen as a Shape' : 'seen as an Ellipse';
  const RULES = ['single inheritance · Object at the root', 'variables and methods are inherited', 'a subclass may add variables', 'a subclass\'s method overrides the superclass\'s'];
  const rAt = (i: number) => btw(S, 'rules', 'END', 0.05 + 0.15 * i);
  const ref = btw(S, 'rules', 'END', 0.68);
  return (
    <>
      <H color={ST}>Inheritance rules</H>
      <Field reg={reg} />
      {lensOn && lensOut < 1 ? (
        <div style={{position: 'absolute', left: lx - R, top: ly - R, width: 2 * R, height: 2 * R, borderRadius: R, overflow: 'hidden', border: `5px solid ${C.text}`, boxShadow: '0 10px 30px rgba(0,0,0,0.6)', opacity: 1 - lensOut, background: C.bg}}>
          <Fx x={-5} y={-5} w={2 * R} h={2 * R} effects={[barrelDistortion({amount: amt})]}>
            <div style={{position: 'absolute', left: -(lx - R), top: -(ly - R), width: 1920, height: 1080, background: C.bg}}>
              <Field reg={reg} />
            </div>
          </Fx>
        </div>
      ) : null}
      {lensOn && lensOut < 1 ? (
        <div style={{position: 'absolute', left: lx - 140, top: ly + R + 10, width: 280, textAlign: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.text, opacity: (1 - lensOut) * fade(S, L0)}}>{label}</div>
      ) : null}
      {/* x's own tag: never changes */}
      {S.on('classify', 20) ? (
        <div style={{position: 'absolute', left: XD[0] + 30, top: XD[1] - 92, padding: '4px 14px', borderRadius: 999, background: C.gold, color: C.bg, fontFamily: MONO, fontSize: 24, fontWeight: 700, opacity: S.sp('classify', 20), zIndex: 4}}>x : Circle</div>
      ) : null}
      {/* the rules */}
      <In at="rules" x={1080} y={300} w={740}><T s={24} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>Smalltalk's rules</T></In>
      {RULES.map((r, i) => S.f >= rAt(i) ? (
        <div key={i} style={{position: 'absolute', left: 1080, top: 350 + i * 64, display: 'flex', gap: 14, alignItems: 'center', opacity: fade(S, rAt(i)), fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.text}}>
          <span style={{color: C.green, fontWeight: 800}}>✓</span>{r}
        </div>
      ) : null)}
      {S.f >= ref ? (
        <div style={{position: 'absolute', left: 1080, top: 640, opacity: fade(S, ref)}}>
          <ClassBox x={0} y={0} w={300} name="Ellipse" vars={['width', 'height']} s={24} color={OBJ} />
          <ClassBox x={360} y={0} w={330} name="Circle" sup="Ellipse" vars={[{t: 'width', c: C.red, strike: S.f >= ref + 30}]} s={24} color={C.gold} />
          {S.f >= ref + 30 ? <div style={{position: 'absolute', left: 360, top: 200, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.red, whiteSpace: 'nowrap', opacity: fade(S, ref + 30)}}>✕ add, don't redefine</div> : null}
          <Illus x={0} y={250} />
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0402 Messages to self
export const S0402: React.FC = () => {
  const S = useS();
  const POP = 'pop\n    self isEmpty\n        ifTrue: [self error: \'stack empty\']\n        ifFalse: [^ contents removeLast]';
  // the envelope's trip: instance -> Stack (no error:) -> Object (error:)
  const T0 = S.at('crumbs'), T1 = btw(S, 'crumbs', 'still', 0.45), T2 = btw(S, 'crumbs', 'still', 0.6), T3 = S.at('still') - 4;
  const P0 = {x: 1520, y: 930}, P1 = {x: 1520, y: 800}, P2 = {x: 1520, y: 430};
  const leg1 = interpolate(S.f, [T0, T1], [0, 1], CL), leg2 = interpolate(S.f, [T2, T3], [0, 1], CL);
  const ex = S.f < T2 ? lerp(P0.x, P1.x, leg1) : lerp(P1.x, P2.x, leg2);
  const ey = S.f < T2 ? lerp(P0.y, P1.y, leg1) : lerp(P1.y, P2.y, leg2);
  const crumbs: [number, number][] = [];
  if (S.on('crumbs')) {
    for (let k = 1; k <= 3; k++) if (leg1 >= k / 4) crumbs.push([lerp(P0.x, P1.x, k / 4) + 70, lerp(P0.y, P1.y, k / 4)]);
    for (let k = 1; k <= 6; k++) if (leg2 >= k / 7) crumbs.push([lerp(P1.x, P2.x, k / 7) + 70, lerp(P1.y, P2.y, k / 7)]);
  }
  const found = S.f >= T3;
  return (
    <>
      <H color={ST}>Messages to self</H>
      <Listing x={100} y={270} w={880} s={30} lang="st" code={POP} hl={[{at: 'self', a: 2, b: 2, c: C.gold}, {at: btw(S, 'self', 'crumbs', 0.62), a: 3, b: 3, c: C.red}]} />
      <In at="self" d={30} x={100} y={530} w={880}>
        <T s={26} w={600} c={C.dim}><span style={{color: ST, fontFamily: MONO}}>self</span> in an instance method: the instance · in a class method: the class</T>
      </In>
      {/* the class chain */}
      <ClassBox x={1180} y={270} w={380} name="Object" methods={['new', {t: 'error:', c: found ? C.gold : C.text}, '…']} s={26} color={C.slate} o={fade(S, S.at('self', 10))} hl={found} />
      <ClassBox x={1180} y={520} w={380} name="Stack" sup="Object" methods={['new', 'push:', 'pop', 'initialize', 'isEmpty']} s={22} o={fade(S, S.at('self', 20))} />
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
        <line x1={1370} y1={520} x2={1370} y2={470} stroke={C.slate} strokeWidth={3} opacity={fade(S, S.at('self', 20))} />
      </svg>
      {S.on('crumbs') ? (
        <>
          <div style={{position: 'absolute', left: 1280, top: 905, opacity: fade(S, T0)}}>
            <div style={{width: 180, height: 60, borderRadius: 22, border: `3px solid ${OBJ}`, background: rgba(OBJ, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700}}>a Stack</div>
          </div>
          {crumbs.map(([x, y], i) => <div key={i} style={{position: 'absolute', left: x - 6, top: y - 6, width: 12, height: 12, borderRadius: 6, background: MSG, opacity: 0.85}} />)}
          {S.f >= T1 ? <div style={{position: 'absolute', left: 1625, top: 770, fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.red, whiteSpace: 'nowrap', opacity: fade(S, T1)}}>✕ no error: here</div> : null}
          {!found || S.f < T3 + 20 ? <Envelope x={ex + 70} y={ey} label="error:" s={0.78} o={found ? 1 - S.lin(T3, 20) : 1} /> : null}
          {found ? <div style={{position: 'absolute', left: 1625, top: 330, fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.green, whiteSpace: 'nowrap', opacity: fade(S, T3)}}>✓ found in Object</div> : null}
        </>
      ) : null}
      {S.on('still') ? (
        <div style={{position: 'absolute', left: 1625, top: 380, padding: '6px 14px', borderRadius: 999, background: C.gold, color: C.bg, fontFamily: MONO, fontSize: 24, fontWeight: 700, whiteSpace: 'nowrap', opacity: S.sp('still', 6), transform: `scale(${0.7 + 0.3 * S.sp('still', 6)})`, transformOrigin: '0 50%'}}>self = a Stack</div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0403 Self and super
const Flag: React.FC<{x: number; y: number; c: string; o?: number; children?: React.ReactNode}> = ({x, y, c, o = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, display: 'flex', alignItems: 'flex-start', gap: 8}}>
    <svg width={34} height={56}><line x1={4} y1={2} x2={4} y2={56} stroke={C.text} strokeWidth={4} /><path d="M6,4 L32,13 L6,22 Z" fill={c} /></svg>
    <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, color: c, whiteSpace: 'nowrap', marginTop: 2}}>{children}</div>
  </div>
);
export const S0403: React.FC = () => {
  const S = useS();
  const A = 'class A\n    show\n        ^ \'1A\'\n    meShow\n        ^ self show';
  const B = 'class B   superclass A\n    show\n        ^ \'2B\'\n    bypass\n        ^ super show';
  const EXPR = ['a meShow', 'b meShow', 'b bypass'], RES = ['\'1A\'', '\'2B\'', '\'1A\''];
  const dimTop = S.on('q') ? 1 - 0.55 * S.lin('q', 14) : 1;
  return (
    <>
      <H color={ST}>Self and super</H>
      <div style={{opacity: dimTop}}>
        <Listing x={100} y={270} w={600} s={28} lang="st" title="Stack · class method" code={'new\n    ^ super new initialize'} />
        <In at="super" d={20} x={780} y={270} w={300}>
          <div style={{width: 260, height: 56, borderRadius: 12, border: `2.5px solid ${C.slate}`, background: rgba(C.slate, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700}}>Object</div>
          <div style={{width: 4, height: 34, background: C.slate, marginLeft: 128}} />
          <div style={{width: 260, height: 56, borderRadius: 12, border: `2.5px solid ${CLS}`, background: rgba(CLS, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700}}>Stack</div>
        </In>
        {S.on('super', 50) ? <Flag x={1050} y={272} c={C.amber} o={fade(S, S.at('super', 50))}>super: start the search here</Flag> : null}
      </div>
      {S.on('q') ? (
        <>
          <Listing x={100} y={520} w={520} s={28} lang="st" code={A} o={fade(S, S.at('q', 6))} />
          <Listing x={660} y={520} w={560} s={28} lang="st" code={B} o={fade(S, S.at('q', 14))} />
          {EXPR.map((e, i) => (
            <div key={i} style={{position: 'absolute', left: 1290, top: 560 + i * 110, display: 'flex', alignItems: 'center', gap: 24, opacity: fade(S, S.at('q', 24 + 8 * i))}}>
              <div style={{width: 220, fontFamily: MONO, fontSize: 32, fontWeight: 700}}>{e}</div>
              <div style={{width: 150, height: 72, borderRadius: 12, border: `3px solid ${rgba(C.gold, S.on('ans') ? 0.9 : 0.4)}`, background: S.on('ans', 30 + 16 * i) ? rgba(C.gold, 0.15) : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.gold}}>
                {S.on('ans', 30 + 16 * i) ? <span style={{opacity: S.sp('ans', 30 + 16 * i), transform: `translateY(${(1 - S.sp('ans', 30 + 16 * i)) * -24}px)`, display: 'inline-block'}}>{RES[i]}</span> : null}
              </div>
            </div>
          ))}
        </>
      ) : null}
      <Ring x={1720} y={380} />
      {S.on('ans') ? (
        <>
          <Flag x={680} y={880} c={C.green} o={fade(S, S.at('ans', 6))}>self show: starts at B, the receiver's class</Flag>
          <Flag x={120} y={880} c={C.amber} o={fade(S, S.at('ans', 16))}>super show: starts at A</Flag>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0501 On each other's feet
const HAMMING = 'whereas Newton could say, ‘If I have seen a little farther than others it is because I have stood on the shoulders of giants,’ I am forced to say, ‘Today we stand on each other’s feet.’';
export const S0501: React.FC = () => {
  const S = useS();
  const n = Math.round(interpolate(S.f, [S.at('quote', 8), btw(S, 'quote', 'map', 0.72)], [0, HAMMING.length], CL));
  const cap = btw(S, 'quote', 'map', 0.78);
  const ev = (d: number) => S.ease('map', 40, d);
  const SIM = {x: 380, y: 700}, SMT = {x: 1180, y: 590}, CPPS = {x: 1180, y: 810};
  const len = 1000;
  const station = (p: {x: number; y: number}, label: string, sub: string, c: string, d: number, below = false, above = false) => S.on('map', d) ? (
    <>
      <div style={{position: 'absolute', left: p.x - 20, top: p.y - 20, width: 40, height: 40, borderRadius: 20, background: '#f1f4ff', border: `7px solid ${c}`, boxSizing: 'border-box', opacity: S.sp('map', d)}} />
      <div style={{position: 'absolute', left: above ? p.x - 30 : p.x + 36, top: above ? p.y - 96 : p.y - (below ? 4 : 26), opacity: fade(S, S.at('map', d + 4))}}>
        <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.text, whiteSpace: 'nowrap'}}>{label}</div>
        <div style={{fontFamily: FONT, fontSize: 23, fontWeight: 600, color: C.dim, whiteSpace: 'nowrap'}}>{sub}</div>
      </div>
    </>
  ) : null;
  return (
    <>
      {S.on('quote', 4) ? (
        <div style={{opacity: fade(S, S.at('quote', 4))}}>
          <Quote x={160} y={150} w={1600} who="R. W. Hamming" year="1969" s={34}>{HAMMING.slice(0, n)}<span style={{opacity: 0}}>{HAMMING.slice(n)}</span></Quote>
        </div>
      ) : null}
      {S.f >= cap ? <div style={{position: 'absolute', left: 160, top: 400, width: 1600, fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.green, opacity: fade(S, cap)}}>Inheritance and data encapsulation: build on existing code, instead of redoing it.</div> : null}
      {S.on('map') ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <path d={`M${SIM.x},${SIM.y} L${SIM.x + 300},${SIM.y} L${SMT.x - 290},${SMT.y} L${SMT.x},${SMT.y}`} fill="none" stroke={ST} strokeWidth={12} strokeLinejoin="round" strokeDasharray={len} strokeDashoffset={len * (1 - ev(10))} />
          <path d={`M${SIM.x},${SIM.y} L${SIM.x + 300},${SIM.y} L${CPPS.x - 390},${CPPS.y} L${CPPS.x},${CPPS.y}`} fill="none" stroke={CPP} strokeWidth={12} strokeLinejoin="round" strokeDasharray={len} strokeDashoffset={len * (1 - ev(40))} />
        </svg>
      ) : null}
      {station(SIM, 'Simula 67', 'objects, classes, subclasses', C.text, 0, false, true)}
      {station(SMT, 'Smalltalk-80', 'Goldberg & Robson, 1983: “the visions of Alan Kay”', ST, 50)}
      {station(CPPS, 'C++', 'classes from Simula', CPP, 80, true)}
    </>
  );
};

// ---------------------------------------------------------------- S0502 The thread (callback to S0001's flip-book)
const Panel: React.FC<{i: number}> = ({i}) => {
  const box = (children: React.ReactNode) => <div style={{position: 'absolute', inset: 0}}>{children}</div>;
  if (i === 0) return box(<>
    <div style={{position: 'absolute', left: 520, top: 170, width: 220, height: 140, borderRadius: 30, border: `4px solid ${OBJ}`, background: rgba(OBJ, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700}}>an object</div>
    <Envelope x={280} y={240} label="draw(prev)" s={1} />
    <svg width={900} height={500} style={{position: 'absolute', left: 0, top: 0}}><line x1={410} y1={240} x2={505} y2={240} stroke={MSG} strokeWidth={5} /><path d="M505,230 L520,240 L505,250 Z" fill={MSG} /></svg>
  </>);
  if (i === 1) return box(<ClassBox x={270} y={70} w={360} name="Shape" methods={['draw', 'offset']} vars={['width', 'height']} s={28} />);
  if (i === 2) return box(<>
    <ClassBox x={110} y={110} w={300} name="Shape" methods={['draw', 'offset']} s={26} dashed />
    <ClassBox x={500} y={110} w={300} name="Text" sup="Shape" methods={['draw']} vars={['string']} s={26} />
  </>);
  if (i === 3) return box(<>
    <div style={{position: 'absolute', left: 110, top: 200, width: 200, height: 80, borderRadius: 12, border: `3px solid ${CPP}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700}}>Shape *</div>
    <svg width={900} height={500} style={{position: 'absolute', left: 0, top: 0}}><line x1={310} y1={240} x2={480} y2={240} stroke={CPP} strokeWidth={5} /><path d="M480,228 L500,240 L480,252 Z" fill={CPP} /></svg>
    <div style={{position: 'absolute', left: 510, top: 170, width: 260, height: 140, borderRadius: 30, border: `4px solid ${OBJ}`, background: rgba(OBJ, 0.1), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700}}>an Ellipse<div style={{fontSize: 22, color: C.gold, marginTop: 6}}>Ellipse::draw runs</div></div>
  </>);
  return box(<>
    {['everything is an object', 'data is private to its object', 'self and super, at run time'].map((t, k) => (
      <div key={k} style={{position: 'absolute', left: 140, top: 120 + k * 100, display: 'flex', alignItems: 'center', gap: 18, fontFamily: FONT, fontSize: 36, fontWeight: 800, color: C.text}}>
        <span style={{width: 46, height: 46, borderRadius: 23, background: ST, color: C.bg, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 26}}>{k + 1}</span>{t}
      </div>
    ))}
  </>);
};
export const S0502: React.FC = () => {
  const S = useS();
  // riffle 0 -> 3 quickly, hold 3, flip to 4 on {title}
  const f0 = S.at('flip', 6);
  const riffle = Math.min(3, Math.max(0, Math.floor((S.f - f0) / 9)));
  const page = S.on('title') ? 4 : riffle;
  const flipStart = S.on('title') ? S.at('title') : f0 + riffle * 9;
  const turn = S.on('title') ? S.lin('title', 12) : (riffle < 3 ? clamp01((S.f - flipStart) / 9) : 1);
  const titleAt = btw(S, 'title', 'END', 0.45);
  const CX = 510, CY = 220, CW = 900, CH = 500;
  return (
    <>
      <div style={{position: 'absolute', left: CX, top: CY, width: CW, height: CH, perspective: 1600, opacity: S.sp('flip')}}>
        {/* the page underneath */}
        <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: '#121a36', border: `2px solid ${rgba(C.slate, 0.5)}`, boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}}>
          <Panel i={page} />
          <div style={{position: 'absolute', right: 18, bottom: 12, fontFamily: MONO, fontSize: 22, color: C.dim}}>{page + 1} / 5</div>
        </div>
        {/* the page being turned away */}
        {turn < 1 && page > 0 ? (
          <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: '#18213f', border: `2px solid ${rgba(C.slate, 0.5)}`, transformOrigin: '50% 0%', transform: `rotateX(${turn * 100}deg)`, opacity: 1 - turn * 0.7, backfaceVisibility: 'hidden'}}>
            <Panel i={page - 1} />
          </div>
        ) : null}
      </div>
      {S.on('flip', 50) && !S.on('title') ? (
        <div style={{position: 'absolute', left: 160, top: 770, width: 1600, textAlign: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 700, color: CPP, opacity: fade(S, S.at('flip', 50))}}>
          C++ · public base: is-a · private base: shared code · private stays private, even from subclasses
        </div>
      ) : null}
      {S.on('title', 10) ? (
        <div style={{position: 'absolute', left: 160, top: 770, width: 1600, textAlign: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 700, color: ST, opacity: fade(S, S.at('title', 10))}}>
          Smalltalk · everything an object · all data private · self and super decide at run time
        </div>
      ) : null}
      {S.f >= titleAt ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 850, textAlign: 'center', fontFamily: FONT, fontSize: 84, fontWeight: 800, color: C.text, opacity: fade(S, titleAt, 18), transform: `translateY(${(1 - fade(S, titleAt, 18)) * 30}px)`}}>
          Everything Is an <span style={{color: ST}}>Object</span>
        </div>
      ) : null}
    </>
  );
};
