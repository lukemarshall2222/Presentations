// Video 2, chapter 3: Objects in Smalltalk (S0301–S0305).
import React from 'react';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow, interpolate, CL} from '../kit';
import {Foot} from '../lib';
import {Envelope, Listing, Illus, lerp, clamp01, MSG, CLS, OBJ, ST, PRIV, shade} from '../motifs';

type K = string | number;
type SS = ReturnType<typeof useS>;
/** A frame between two cues (b may be 'END'). */
const btw = (S: SS, a: K, b: K | 'END', f: number) => {
  const A = S.at(a), B = b === 'END' ? S.dur - 12 : S.at(b);
  return A + (B - A) * f;
};
const fade = (S: SS, f0: number, dur = 12) => interpolate(S.f, [f0, f0 + dur], [0, 1], CL);

/** An object: a rounded teal outline with a message slot on top. */
const Obj: React.FC<{x: number; y: number; w?: number; h?: number; o?: number; c?: string; badge?: number; children?: React.ReactNode}> = ({x, y, w = 150, h = 96, o = 1, c = OBJ, badge = 0, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 26, border: `3px solid ${c}`, background: rgba(c, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text, textAlign: 'center', lineHeight: 1.2}}>{children}</div>
    <div style={{position: 'absolute', left: w / 2 - 22, top: -5, width: 44, height: 10, borderRadius: 5, background: '#0a0f1f', border: `2px solid ${c}`}} />
    {badge > 0 ? (
      <div style={{position: 'absolute', right: -14, bottom: -16, opacity: badge, transform: `scale(${0.6 + 0.4 * badge})`, padding: '2px 10px', borderRadius: 999, background: C.gold, color: C.bg, fontFamily: MONO, fontSize: 22, fontWeight: 700}}>self</div>
    ) : null}
  </div>
);

// ---------------------------------------------------------------- S0301 Three principles
export const S0301: React.FC = () => {
  const S = useS();
  const PX = [100, 690, 1280], PY = 290, PW = 540, PH = 480;
  const panel = (i: number, at: K, title: string) => (
    <In at={at} x={PX[i]} y={PY} w={PW} h={PH}>
      <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 20, border: `2px solid ${rgba(C.slate, 0.4)}`, background: rgba(C.panel, 0.7), padding: '20px 26px'}}>
        <T s={21} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>principle {i + 1}</T>
        <T s={32} w={800} style={{marginTop: 4}}>{title}</T>
      </div>
    </In>
  );
  const badge = S.ease('p3', 18, 30);
  const stop = S.on('p2', 80);
  return (
    <>
      <H color={ST}>Three principles</H>
      {panel(0, 'p1', 'Everything is an object')}
      {panel(1, 'p2', 'Data is private')}
      {panel(2, 'p3', 'An object has a self')}
      {/* panel 1: a number, a class, a block — all objects */}
      {S.on('p1', 10) ? (
        <>
          <Obj x={PX[0] + 40} y={PY + 170} o={S.sp('p1', 10)} badge={badge}>3</Obj>
          <Obj x={PX[0] + 300} y={PY + 170} w={190} o={S.sp('p1', 22)} c={CLS} badge={badge}>Stack</Obj>
          <Obj x={PX[0] + 110} y={PY + 340} w={300} o={S.sp('p1', 34)} c={ST} badge={badge}>[max := x]</Obj>
          {['a number', 'a class', 'a block'].map((t, k) => (
            <div key={k} style={{position: 'absolute', left: [PX[0] + 40, PX[0] + 300, PX[0] + 110][k], top: [PY + 276, PY + 276, PY + 446][k], width: [150, 190, 300][k], textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 600, color: C.dim, opacity: S.sp('p1', 10 + 12 * k)}}>{t}</div>
          ))}
        </>
      ) : null}
      {/* panel 2: two stacks; one reaches into the other and is stopped */}
      {S.on('p2', 10) ? (
        <>
          {[0, 1].map(k => (
            <div key={k} style={{position: 'absolute', left: PX[1] + 40 + k * 250, top: PY + 160, opacity: S.sp('p2', 10 + 10 * k)}}>
              <Obj x={0} y={0} w={210} h={200} badge={badge}>{''}</Obj>
              <div style={{position: 'absolute', left: 14, top: 14, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>a Stack</div>
              <div style={{position: 'absolute', left: 20, top: 74, width: 170, height: 96, borderRadius: 12, background: `${shade(1.4)}, #0c1226`, border: `2px solid ${rgba(PRIV, 0.8)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, color: C.slate}}>contents</div>
            </div>
          ))}
          <Svg>
            <Arrow x1={PX[1] + 200} y1={PY + 300} x2={PX[1] + 296} y2={PY + 300} at="p2" d={50} color={C.red} w={5} head={false} dur={26} />
          </Svg>
          {stop ? (
            <>
              <div style={{position: 'absolute', left: PX[1] + 300, top: PY + 268, fontFamily: FONT, fontSize: 56, fontWeight: 800, color: C.red, opacity: fade(S, S.at('p2', 80))}}>✕</div>
              <div style={{position: 'absolute', left: PX[1] + 30, top: PY + 400, width: PW - 60, textAlign: 'center', fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.red, opacity: fade(S, S.at('p2', 90))}}>even the same class</div>
            </>
          ) : null}
        </>
      ) : null}
      {/* panel 3: self points back at the object running the method */}
      {S.on('p3', 10) ? (
        <>
          <Obj x={PX[2] + 60} y={PY + 170} w={230} h={130} o={S.sp('p3', 10)} badge={badge}>a Stack</Obj>
          <div style={{position: 'absolute', left: PX[2] + 60, top: PY + 360, width: 420, opacity: S.sp('p3', 30), fontFamily: MONO, fontSize: 26, color: C.text}}>
            running: <span style={{color: ST, fontWeight: 700}}>self</span> isEmpty
          </div>
          <Svg><Arrow x1={PX[2] + 200} y1={PY + 362} x2={PX[2] + 290} y2={PY + 290} at="p3" d={50} color={C.gold} w={4} bend={-40} /></Svg>
        </>
      ) : null}
      <Foot at="sys" y={850} s={32} c={C.text}>Programs are written and read in browsers, a method at a time.</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0302 System classes
const TREE: {t: string; lv: number; kids?: boolean}[] = [
  {t: 'Object', lv: 0, kids: true}, {t: 'Magnitude', lv: 1, kids: true}, {t: 'Character', lv: 2}, {t: 'Number', lv: 2, kids: true},
  {t: 'Integer', lv: 3}, {t: 'Float', lv: 3}, {t: 'Collection', lv: 1, kids: true}, {t: 'Set', lv: 2},
  {t: 'SequenceableCollection', lv: 2, kids: true}, {t: 'OrderedCollection', lv: 3}, {t: 'BitBlt', lv: 1, kids: true}, {t: 'Pen', lv: 2},
];
export const S0302: React.FC = () => {
  const S = useS();
  const n = TREE.length;
  const shown = (i: number) => i === 0 ? S.at('tree', 6) : btw(S, 'tree', 'oc', 0.1 + 0.8 * (i / (n - 1)));
  const X0 = 140, Y0 = 290, RH = 52;
  const hl = S.on('oc');
  // the sequence: elements and the appended one
  const add = S.ease('oc', 20, 70), rem = S.ease('oc', 20, 170);
  const CX = 1080, CY = 640, CW = 110;
  return (
    <>
      <H color={ST}>System classes</H>
      <div style={{position: 'absolute', left: X0 - 30, top: Y0 - 20, width: 760, height: n * RH + 40, borderRadius: 18, background: '#0d1328', border: `2px solid ${rgba(C.slate, 0.4)}`}} />
      {TREE.map((r, i) => {
        const f0 = shown(i);
        if (S.f < f0) return null;
        const o = fade(S, f0, 10);
        const open = r.kids && i + 1 < n && S.f >= shown(i + 1);
        const isOC = r.t === 'OrderedCollection';
        return (
          <div key={i} style={{position: 'absolute', left: X0 + r.lv * 46, top: Y0 + i * RH, opacity: o, transform: `translateX(${(1 - o) * -16}px)`, display: 'flex', alignItems: 'center', gap: 10, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: isOC && hl ? C.bg : C.text, background: isOC && hl ? C.gold : undefined, borderRadius: 8, padding: '2px 10px'}}>
            <span style={{color: isOC && hl ? C.bg : C.dim, width: 22, display: 'inline-block'}}>{r.kids ? (open ? '▾' : '▸') : ' '}</span>{r.t}
          </div>
        );
      })}
      {/* the sequence */}
      <In at="oc" d={10} x={CX} y={330} w={740}>
        <T s={30} w={800} c={C.gold} mono>OrderedCollection</T>
        <T s={26} w={500} c={C.dim} style={{marginTop: 6}}>holds a sequence</T>
      </In>
      <In at="oc" d={40} x={CX} y={460} w={740}>
        <div style={{fontFamily: MONO, fontSize: 28, color: C.text}}><span style={{color: ST}}>addLast:</span> anObject <span style={{color: C.dim, fontFamily: FONT, fontSize: 24}}>— add at the end</span></div>
        <div style={{fontFamily: MONO, fontSize: 28, color: C.text, marginTop: 8, opacity: fade(S, S.at('oc', 160))}}><span style={{color: ST}}>removeLast</span> <span style={{color: C.dim, fontFamily: FONT, fontSize: 24}}>— remove and return the last</span></div>
      </In>
      {S.on('oc', 20) ? (
        <>
          {['a', 'b', 'c'].map((v, k) => (
            <div key={k} style={{position: 'absolute', left: CX + k * (CW + 10), top: CY, width: CW, height: CW, borderRadius: 12, border: `3px solid ${rgba(C.slate, 0.9)}`, background: '#101833', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 44, fontWeight: 700, color: C.gold, opacity: S.sp('oc', 20 + 4 * k)}}>{v}</div>
          ))}
          {add > 0 ? (
            <div style={{position: 'absolute', left: CX + 3 * (CW + 10) + (1 - add) * 160, top: CY + rem * 170, width: CW, height: CW, borderRadius: 12, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.15), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 44, fontWeight: 700, color: C.gold, opacity: Math.min(1, add * 1.5)}}>d</div>
          ) : null}
          {rem > 0.95 ? <div style={{position: 'absolute', left: CX + 3 * (CW + 10) + CW + 18, top: CY + 210, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.green}}>← returned</div> : null}
          <Illus x={CX} y={CY + CW + 30 + 160} />
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0303 A Stack class
const METHODS: {n: string; side: string; code: string}[] = [
  {n: 'new', side: 'class', code: 'new\n    ^ super new initialize'},
  {n: 'push:', side: 'instance', code: 'push: anElement\n    contents addLast: anElement'},
  {n: 'pop', side: 'instance', code: 'pop\n    ^ contents removeLast'},
  {n: 'initialize', side: 'instance', code: 'initialize\n    contents := OrderedCollection new'},
];
export const S0303: React.FC = () => {
  const S = useS();
  const BX = 100, BY = 260, BW = 1720;
  // which method is selected: cycles between browser cue and cls cue
  const sel = S.on('browser', 40) ? Math.min(3, Math.floor((S.f - S.at('browser', 40)) / Math.max(1, (S.at('cls') - S.at('browser', 40)) / 4))) : -1;
  const m = sel >= 0 ? METHODS[sel] : null;
  const pane = (x: number, w: number, head: string, rows: React.ReactNode[], hl: number, d: number) => (
    <In at="browser" d={d} x={x} y={BY} w={w} h={190}>
      <div style={{width: '100%', height: '100%', boxSizing: 'border-box', background: '#f1ede2', border: '2px solid #6f6a5e', color: '#1e1c18', fontFamily: MONO, fontSize: 24}}>
        <div style={{background: '#d8d1bf', padding: '2px 10px', fontFamily: FONT, fontSize: 20, fontWeight: 800, letterSpacing: 1, textTransform: 'uppercase', color: '#4d483c'}}>{head}</div>
        {rows.map((r, i) => <div key={i} style={{padding: '2px 10px', background: i === hl ? '#2a2a2a' : undefined, color: i === hl ? '#f1ede2' : undefined}}>{r}</div>)}
      </div>
    </In>
  );
  const W4 = BW / 4;
  // lower row
  const clsIn = S.ease('cls', 20, 40), newOut = S.sp('cls', 150);
  const initFly = S.ease('init', 30, 70), filled = S.on('init', 104);
  return (
    <>
      <H color={ST}>A Stack class</H>
      {pane(BX, W4, 'category', ['Stacks'], 0, 0)}
      {pane(BX + W4, W4, 'class', ['Stack'], 0, 6)}
      {pane(BX + 2 * W4, W4, 'protocol', ['class methods', 'instance methods'], m ? (m.side === 'class' ? 0 : 1) : -1, 12)}
      {pane(BX + 3 * W4, W4, 'methods', m ? (m.side === 'class' ? ['new'] : ['push:', 'pop', 'initialize']) : [], m ? (m.side === 'class' ? 0 : sel - 1) : -1, 18)}
      <In at="browser" d={24} x={BX} y={BY + 190} w={BW} h={160}>
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', background: '#faf7ef', border: '2px solid #6f6a5e', borderTop: 'none', color: '#1e1c18', fontFamily: MONO, fontSize: 28, padding: '12px 18px', whiteSpace: 'pre'}}>
          {m ? m.code : 'Object subclass: #Stack\n    instanceVariableNames: \'contents\''}
        </div>
      </In>
      <In at="browser" d={30} x={BX + BW - 640} y={BY + 362} w={640}>
        <div style={{textAlign: 'right', fontFamily: FONT, fontSize: 22, fontStyle: 'italic', color: C.dim}}>one way of laying out what the browser shows</div>
      </In>
      {/* classes are objects */}
      {S.on('cls') ? (
        <>
          <In at="cls" x={BX} y={680} w={600}><T s={26} w={600} mono><span style={{color: ST}}>aShapeClass</span> := Ellipse</T></In>
          <div style={{position: 'absolute', left: BX, top: 740, width: 260, height: 120, borderRadius: 14, border: `2.5px dashed ${rgba(C.slate, 0.8)}`}}>
            <div style={{position: 'absolute', left: 10, top: -30, fontFamily: MONO, fontSize: 22, color: C.dim}}>aShapeClass</div>
          </div>
          <div style={{position: 'absolute', left: BX + 20 + (1 - clsIn) * 260, top: 760, opacity: Math.min(1, clsIn * 1.5)}}>
            <Obj x={0} y={0} w={220} h={80} c={CLS}>class Ellipse</Obj>
          </div>
          <In at="cls" d={120} x={BX} y={890} w={600}><T s={26} w={600} mono><span style={{color: ST}}>aShapeClass</span> new</T></In>
          {S.on('cls', 150) ? (
            <div style={{position: 'absolute', left: BX + 330, top: 750, opacity: newOut, transform: `scale(${0.6 + 0.4 * newOut})`}}>
              <svg width={220} height={110}><ellipse cx={110} cy={55} rx={100} ry={45} fill="none" stroke={OBJ} strokeWidth={4} /></svg>
              <div style={{position: 'absolute', left: 0, right: 0, top: 112, textAlign: 'center', fontFamily: FONT, fontSize: 22, color: C.dim}}>an ellipse</div>
            </div>
          ) : null}
        </>
      ) : null}
      {/* new sends initialize */}
      {S.on('init') ? (
        <>
          <In at="init" x={760} y={680} w={520}><T s={26} w={600} mono>Stack new</T></In>
          <div style={{position: 'absolute', left: 860, top: 780, opacity: S.sp('init', 14)}}>
            <Obj x={0} y={0} w={320} h={180}>{''}</Obj>
            <div style={{position: 'absolute', left: 16, top: 12, fontFamily: MONO, fontSize: 24, fontWeight: 700, whiteSpace: 'nowrap'}}>a Stack</div>
            <div style={{position: 'absolute', left: 20, top: 60, width: 280, height: 96, borderRadius: 12, background: `${shade(1.4)}, #0c1226`, border: `2px solid ${rgba(PRIV, 0.8)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 21, color: filled ? C.gold : C.dim, textAlign: 'center', whiteSpace: 'pre-line'}}>
              {filled ? 'contents:\nan OrderedCollection' : 'contents: nil'}
            </div>
          </div>
          {initFly > 0 && initFly < 1 ? <Envelope x={lerp(780, 1020, initFly)} y={lerp(720, 830, initFly)} label="initialize" s={0.75} /> : null}
        </>
      ) : null}
      {/* class variables are shared */}
      {S.on('shared') ? (
        <>
          <In at="shared" x={1400} y={680} w={420}><T s={24} w={700} c={C.dim}>class variable, shared</T></In>
          <div style={{position: 'absolute', left: 1480, top: 780, width: 250, height: 76, borderRadius: 12, border: `3px solid ${CLS}`, background: rgba(CLS, 0.15), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, opacity: S.sp('shared', 10)}}>MonthNames</div>
          {[0, 1, 2].map(k => (
            <div key={k} style={{position: 'absolute', left: 1410 + k * 140, top: 920, width: 120, height: 56, borderRadius: 18, border: `2.5px solid ${OBJ}`, background: rgba(OBJ, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 22, opacity: S.sp('shared', 20 + 6 * k)}}>a Date</div>
          ))}
          <Svg>
            {[0, 1, 2].map(k => <Arrow key={k} x1={1605} y1={858} x2={1470 + k * 140} y2={918} at="shared" d={40 + 6 * k} color={CLS} w={3} head={false} />)}
          </Svg>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0304 Messages, written out
type Seg = {t: string; c?: string};
const Line: React.FC<{x: number; y: number; segs: Seg[]; s?: number; o?: number; under?: number}> = ({x, y, segs, s = 36, o = 1, under = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: MONO, fontSize: s, fontWeight: 700, whiteSpace: 'pre', color: C.text}}>
    {segs.map((g, i) => (
      <span key={i} style={{color: g.c ? g.c : C.text, borderBottom: g.c ? `5px solid ${rgba(g.c, under)}` : undefined, paddingBottom: 4}}>{g.t}</span>
    ))}
  </div>
);
export const S0304: React.FC = () => {
  const S = useS();
  const t1 = btw(S, 'kinds', 'prec', 0.08), t2 = btw(S, 'kinds', 'prec', 0.32), t3 = btw(S, 'kinds', 'prec', 0.72);
  const UN = C.teal, KW = C.amber, BI = C.violet;
  const row = (f0: number, y: number, segs: Seg[], label: string, c: string) => S.f >= f0 ? (
    <>
      <Line x={160} y={y} segs={segs} o={fade(S, f0)} under={fade(S, f0 + 12)} />
      <div style={{position: 'absolute', left: 1000, top: y + 6, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: c, opacity: fade(S, f0 + 14)}}>{label}</div>
    </>
  ) : null;
  // w*w + h*h tiers
  const W0 = S.at('wh', 10), W1 = btw(S, 'wh', 'END', 0.28), W2 = btw(S, 'wh', 'END', 0.42), W3 = btw(S, 'wh', 'END', 0.56), W4 = btw(S, 'wh', 'END', 0.74);
  const ch = 44 * 0.6; // mono char width
  const EX = 160, EY = 720;
  const tier = (f0: number, c0: number, c1: number, depth: number, val: string, c: string) => S.f >= f0 ? (
    <>
      <div style={{position: 'absolute', left: EX + c0 * ch, top: EY + 66 + depth * 46, width: (c1 - c0) * ch, height: 5, borderRadius: 3, background: c, opacity: fade(S, f0)}} />
      <div style={{position: 'absolute', left: EX + c1 * ch + 12, top: EY + 50 + depth * 46, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: c, opacity: fade(S, f0 + 6)}}>{val}</div>
    </>
  ) : null;
  return (
    <>
      <H color={ST}>Messages, written out</H>
      {row(t1, 290, [{t: 'contents'}, {t: ' size', c: UN}], 'unary', UN)}
      {row(t2, 370, [{t: 'months'}, {t: ' at: 6 put: \'June\'', c: KW}], 'keyword · at:put:', KW)}
      {row(t3, 450, [{t: '2'}, {t: ' + 3', c: BI}], 'binary · + sent to 2', BI)}
      <In at="prec" x={160} y={560} w={1600}>
        <div style={{display: 'flex', gap: 18, alignItems: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 800}}>
          <span style={{color: UN}}>unary</span><span style={{color: C.dim}}>binds tighter than</span><span style={{color: BI}}>binary</span><span style={{color: C.dim}}>than</span><span style={{color: KW}}>keyword</span>
          <span style={{color: C.dim, fontWeight: 600, marginLeft: 30}}>· left to right · all binary operators equal</span>
        </div>
      </In>
      {S.on('wh') ? (
        <>
          <div style={{position: 'absolute', left: EX, top: EY, fontFamily: MONO, fontSize: 44, fontWeight: 700, whiteSpace: 'pre', opacity: fade(S, S.at('wh'))}}>w*w + h*h</div>
          <div style={{position: 'absolute', left: EX, top: EY - 58, opacity: fade(S, S.at('wh'))}}><Illus x={0} y={0} t="for example · w = 3, h = 4" /></div>
          {tier(W1, 0, 3, 0, '9', C.teal)}
          {tier(W2, 0, 7, 1, '13', C.violet)}
          {tier(W3, 0, 9, 2, '52', C.gold)}
          {S.f >= W3 ? <div style={{position: 'absolute', left: EX + 330, top: EY + 152, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim, opacity: fade(S, W3 + 10)}}>= ((w*w) + h) * h</div> : null}
          {S.f >= W4 ? (
            <div style={{position: 'absolute', left: 1080, top: EY, opacity: fade(S, W4)}}>
              <div style={{fontFamily: MONO, fontSize: 44, fontWeight: 700, whiteSpace: 'pre'}}>((w*w) + (h*h))</div>
              <div style={{fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.green, marginTop: 14}}>= 25</div>
              <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim, marginTop: 10}}>the parentheses are needed</div>
            </div>
          ) : null}
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0305 Returns, blocks and conditionals
/** A fortune cookie with a slip; crack (0..1) splits it open and shows the slip. */
const Cookie: React.FC<{x: number; y: number; slip: string; crack?: number; o?: number}> = ({x, y, slip, crack = 0, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 220, height: 150, opacity: o}}>
    <svg width={220} height={150} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <g transform={`translate(${-70 * crack},${-20 * crack}) rotate(${-30 * crack} 110 80)`}>
        <path d="M20,90 C30,20 100,10 110,60 L110,110 C80,120 40,115 20,90 Z" fill="#e2b264" stroke="#a87a32" strokeWidth={3} />
      </g>
      <g transform={`translate(${70 * crack},${-20 * crack}) rotate(${30 * crack} 110 80)`}>
        <path d="M200,90 C190,20 120,10 110,60 L110,110 C140,120 180,115 200,90 Z" fill="#d9a755" stroke="#a87a32" strokeWidth={3} />
      </g>
    </svg>
    {crack > 0 ? (
      <div style={{position: 'absolute', left: 0, top: 80 + 40 * crack, width: 220, padding: '6px 8px', boxSizing: 'border-box', background: '#fffdf5', border: '1px solid #d9cfb4', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: '#2a2418', textAlign: 'center', opacity: crack, zIndex: 2}}>{slip}</div>
    ) : null}
  </div>
);
export const S0305: React.FC = () => {
  const S = useS();
  const br = S.ease('ret', 18, 70);
  const code = 'x > y ifTrue: [max := x] ifFalse: [max := y]';
  const fly = S.ease('open', 40, 20), crack = S.ease('open', 24, 70);
  const ED = 880, EY = 700; // the true object
  return (
    <>
      <H color={ST}>Returns, blocks and conditionals</H>
      <Listing x={100} y={270} w={640} s={30} lang="st" code={'isEmpty\n    ^ contents size = 0'} render={(ln, i) => i === 1 ? (
        <span>    <span style={{color: ST}}>^</span> <span style={{color: C.gold, opacity: br}}>(</span>contents size<span style={{color: C.gold, opacity: br}}>)</span> = 0</span>
      ) : <span>{ln}</span>} />
      <In at="ret" d={80} x={780} y={290} w={1040}>
        <T s={28} w={600} c={C.dim}><span style={{color: ST, fontFamily: MONO}}>^</span> returns a value · without one, a method returns the receiver itself</T>
      </In>
      {S.on('blocks') ? (
        <>
          <div style={{position: 'absolute', left: 100, top: 470, fontFamily: MONO, fontSize: 34, fontWeight: 700, whiteSpace: 'pre', opacity: fade(S, S.at('blocks'))}}>{code}</div>
          <Illus x={100} y={530} t="for example · x > y" />
          {/* two cookies, one per block */}
          <Cookie x={lerp(240, ED + 260, fly)} y={lerp(610, EY - 10, fly)} slip="max := x" crack={crack} o={S.sp('blocks', 30)} />
          <Cookie x={lerp(560, ED + 640, fly)} y={lerp(610, EY - 10, fly)} slip="max := y" o={S.sp('blocks', 40)} />
          {!S.on('open') ? (
            <>
              <div style={{position: 'absolute', left: 270, top: 770, fontFamily: FONT, fontSize: 24, color: C.dim, opacity: fade(S, S.at('blocks', 40))}}>[max := x]</div>
              <div style={{position: 'absolute', left: 590, top: 770, fontFamily: FONT, fontSize: 24, color: C.dim, opacity: fade(S, S.at('blocks', 50))}}>[max := y]</div>
              <div style={{position: 'absolute', left: 100, top: 830, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text, opacity: fade(S, S.at('blocks', 60))}}>blocks are objects</div>
            </>
          ) : null}
        </>
      ) : null}
      {S.on('open') ? (
        <>
          <div style={{position: 'absolute', left: ED - 220, top: EY + 20, opacity: S.sp('open')}}>
            <Obj x={0} y={0} w={180} h={100} c={C.green}>true</Obj>
          </div>
          {fly < 1 ? <Envelope x={lerp(400, ED - 130, fly)} y={lerp(900, EY + 70, fly)} label="ifTrue:ifFalse:" s={0.8} o={1 - interpolate(fly, [0.85, 1], [0, 1], CL)} /> : null}
          {/* Boolean, True, False */}
          <div style={{position: 'absolute', left: 1400, top: 860, opacity: fade(S, S.at('open', 110))}}>
            <div style={{position: 'absolute', left: 110, top: 0, width: 180, height: 48, borderRadius: 10, border: `2.5px solid ${CLS}`, background: rgba(CLS, 0.15), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700}}>Boolean</div>
            {['True', 'False'].map((t, k) => (
              <div key={t} style={{position: 'absolute', left: k * 230, top: 96, width: 170, height: 48, borderRadius: 10, border: `2.5px solid ${CLS}`, background: rgba(CLS, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700}}>{t}</div>
            ))}
            <svg width={420} height={100} style={{position: 'absolute', left: 0, top: 46}}>
              <line x1={200} y1={4} x2={85} y2={50} stroke={CLS} strokeWidth={3} /><line x1={200} y1={4} x2={315} y2={50} stroke={CLS} strokeWidth={3} />
            </svg>
          </div>
        </>
      ) : null}
    </>
  );
};
