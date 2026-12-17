// Video 1, chapters 5 to 7: adding a subclass; derived classes in C++; virtual functions.
import React, {useContext} from 'react';
import {wave} from '@remotion/effects/wave';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow, Ring, SceneCtx, interpolate, CL} from '../kit';
import {Foot} from '../lib';
import timingJson from '../timing.json';
import {Envelope, ClassBox, ShapeEl, Listing, lineY, Illus, Fx, lerp, clamp01, MSG, CLS, OBJ, CPP, PRIV, PROT} from '../motifs';

// ---------------------------------------------------------------- helpers
const TJ = timingJson as Record<string, {words: {w: string; s: number}[]}>;
/** Frame at which the first word matching re is spoken, at or after frame `after`. Falls back to `after`. */
const useWord = () => {
  const ctx = useContext(SceneCtx);
  return (re: RegExp, after = 0) => {
    const ws = TJ[ctx.id]?.words || [];
    for (const w of ws) {
      const f = Math.max(0, Math.round((w.s + 0.2) * 30) - 2);
      if (f >= after - 1 && re.test(w.w)) return f;
    }
    return after;
  };
};
const CW = 0.6; // JetBrains Mono advance, in em
/** x of column col (0-based) in a Listing at x with size s. */
const colX = (x: number, s: number, col: number) => x + 2 + s * 0.9 + col * s * CW;

const Tile: React.FC<{x: number; y: number; w?: number; c?: string; o?: number; children?: React.ReactNode}> = ({x, y, w, c = C.gold, o = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, boxSizing: 'border-box', padding: '10px 18px', borderRadius: 12, background: rgba(c, 0.14), border: `2.5px solid ${rgba(c, 0.85)}`, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{children}</div>
);

// ---------------------------------------------------------------- S0501 A shape that holds a diagram
export const S0501: React.FC = () => {
  const S = useS();
  const RY = 400, X0 = 360; // straight list: ellipse 360, line 480, box 610, line 740, ellipse 860
  const P = {e1: 360, l1: 480, b: 610, l2: 740, e2: 860};
  const tryP = S.ease('tree', 30, 40);               // "messages" slides into the line
  const clash = S.ease('tree', 14, 75);
  const fixP = S.ease('brace', 24);                   // the clash clears, the tab arrives
  const open = S.ease('brace', 36, 70);               // the window opens
  const fwd = S.at('fwd');
  const env = interpolate(S.f, [fwd + 4, fwd + 40], [0, 1], CL);
  const inner = interpolate(S.f, [fwd + 46, fwd + 120], [0, 1], CL);
  const ripple = interpolate(S.f, [fwd + 40, fwd + 70, fwd + 120, fwd + 150], [0, 1, 1, 0], CL);
  const WX = 470, WY = 560, WW = 280, WH = 210;
  return (
    <>
      <H color={CLS}>A shape that holds a diagram</H>
      {/* wanted: the treelike diagram, small, top right */}
      <In at="tree" x={1360} y={250} w={460} from="fade">
        <div style={{position: 'relative', height: 200, borderRadius: 16, border: `2px dashed ${rgba(C.slate, 0.5)}`}}>
          <ShapeEl x={95} y={70} sp={{k: 'ellipse', w: 120, h: 44}} /><ShapeEl x={95} y={70} sp={{k: 'text', t: 'source'}} s={0.75} />
          <ShapeEl x={180} y={70} sp={{k: 'line', w: 50}} />
          <ShapeEl x={250} y={70} sp={{k: 'box', w: 130, h: 46}} /><ShapeEl x={250} y={70} sp={{k: 'text', t: 'compiler'}} s={0.75} />
          <ShapeEl x={340} y={70} sp={{k: 'line', w: 50}} />
          <ShapeEl x={405} y={70} sp={{k: 'ellipse', w: 100, h: 44}} /><ShapeEl x={405} y={70} sp={{k: 'text', t: 'target'}} s={0.75} />
          <ShapeEl x={250} y={115} sp={{k: 'line', w: 44}} rot={90} />
          <ShapeEl x={250} y={160} sp={{k: 'ellipse', w: 130, h: 40}} /><ShapeEl x={250} y={160} sp={{k: 'text', t: 'messages'}} s={0.7} />
          <div style={{position: 'absolute', left: 12, top: 8, fontFamily: FONT, fontSize: 22, fontWeight: 800, letterSpacing: 2, color: C.dim}}>WANTED</div>
        </div>
      </In>
      {/* the straight list */}
      <In at="tree" x={0} y={0} from="fade">
        <div style={{position: 'absolute', inset: 0, width: 1920, height: 1080}}>
          <ShapeEl x={P.e1} y={RY} sp={{k: 'ellipse'}} /><ShapeEl x={P.e1} y={RY} sp={{k: 'text', t: 'source'}} />
          <ShapeEl x={P.l1} y={RY} sp={{k: 'line'}} />
          <ShapeEl x={P.b} y={RY} sp={{k: 'box'}} /><ShapeEl x={P.b} y={RY} sp={{k: 'text', t: 'compiler'}} />
          <ShapeEl x={P.l2} y={RY} sp={{k: 'line'}} />
          <ShapeEl x={P.e2} y={RY} sp={{k: 'ellipse'}} /><ShapeEl x={P.e2} y={RY} sp={{k: 'text', t: 'target'}} />
        </div>
      </In>
      {/* the misfit: "messages" forced into the line */}
      {S.on('tree', 40) && fixP < 1 ? (
        <div style={{position: 'absolute', inset: 0, opacity: 1 - fixP}}>
          <ShapeEl x={lerp(1100, P.b + 40, tryP)} y={lerp(RY + 160, RY + 10, tryP)} sp={{k: 'ellipse'}} color={clash > 0 ? C.red : C.text} />
          <ShapeEl x={lerp(1100, P.b + 40, tryP)} y={lerp(RY + 160, RY + 10, tryP)} sp={{k: 'text', t: 'messages'}} color={clash > 0 ? C.red : C.text} />
          <div style={{position: 'absolute', left: 520, top: 500, opacity: clash, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.red}}>no place for it in a straight list</div>
        </div>
      ) : null}
      {/* the brace tab and its window */}
      {S.on('brace') ? (
        <>
          <div style={{position: 'absolute', left: P.b - 60, top: RY + 38, width: 120, height: 40, opacity: fixP, borderRadius: '0 0 12px 12px', background: rgba(CLS, 0.3), border: `2.5px solid ${CLS}`, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.text, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>Brace</div>
          <div style={{position: 'absolute', left: WX, top: WY - 46, width: WW, height: (WH + 46) * open, overflow: 'hidden', borderRadius: 14, border: `2.5px solid ${CLS}`, background: '#0c1226', opacity: open > 0 ? 1 : 0, boxShadow: '0 16px 40px rgba(0,0,0,0.5)'}}>
            <div style={{height: 44, background: rgba(CLS, 0.25), display: 'flex', alignItems: 'center', padding: '0 14px', fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.text}}>adiagram</div>
          </div>
          <Svg><Arrow x1={P.b} y1={RY + 80} x2={P.b} y2={WY - 52} at="brace" d={70} color={CLS} w={4} head={false} dash /></Svg>
          {open > 0.6 ? (
            <Fx x={WX} y={WY} w={WW} h={WH} effects={S.on('fwd', 40) && ripple > 0 ? [wave({amplitude: 9 * ripple, wavelength: 90, phase: (S.f - fwd) / 5, direction: 'vertical'})] : []}>
              <div style={{position: 'absolute', inset: 0, opacity: interpolate(open, [0.6, 1], [0, 1], CL)}}>
                <ShapeEl x={WW / 2} y={60} sp={{k: 'line'}} rot={90} draw={S.on('fwd', 46) ? clamp01(inner * 3) : 1} color={S.on('fwd', 46) && inner < 1 ? MSG : C.text} />
                <ShapeEl x={WW / 2} y={60 + 35 + 29} sp={{k: 'ellipse'}} draw={S.on('fwd', 46) ? clamp01(inner * 3 - 1) : 1} color={S.on('fwd', 46) && inner < 1 ? MSG : C.text} />
                <ShapeEl x={WW / 2} y={60 + 35 + 29} sp={{k: 'text', t: 'messages'}} draw={S.on('fwd', 46) ? clamp01(inner * 3 - 2) : 1} />
              </div>
            </Fx>
          ) : null}
        </>
      ) : null}
      <In at="brace" d={40} x={1360} y={520}>
        <ClassBox x={0} y={0} w={420} name="Brace" sup="Shape" methods={['initialize', 'draw']} vars={['adiagram']} />
      </In>
      <In at="brace" d={90} x={1360} y={800} w={460}><T s={26} w={600} c={C.dim}>a shape in the list, holding a whole diagram</T></In>
      {/* forwarding */}
      {S.on('fwd') && env < 1 ? (
        <Envelope x={lerp(160, P.b, Math.min(1, env * 1.6))} y={lerp(RY, WY + 60, clamp01(env * 1.6 - 0.6))} label="draw(previous)" s={0.85} o={Math.min(1, env * 5) * (1 - clamp01((env - 0.92) * 12))} />
      ) : null}
      <In at="fwd" d={130} x={820} y={640} w={500}>
        <T s={30} w={800} c={MSG}>pass the buck</T>
        <T s={26} w={600} c={C.dim} style={{marginTop: 6}}>forward <span style={{fontFamily: MONO, color: C.text}}>draw(previous)</span>, then return <span style={{fontFamily: MONO, color: C.text}}>previous</span></T>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0502 One more change
const OLD_BODY = ['    previous := a new shape;', '    for each shape s on shapelist do', '        previous := the result of sending draw(previous) to s;'];
const NEW_ONE = ['    send draw(a new shape) to this diagram object;'];
const IDEAS = ['message → method', 'its own state', 'a class: methods and variables', 'a subclass extends a class', "a subclass's own method first"];
export const S0502: React.FC = () => {
  const S = useS();
  const shrink = S.ease('over', 30, 200);
  const top = ['class Diagram: method draw;', ...(shrink < 0.5 ? OLD_BODY : NEW_ONE)];
  const span = Math.max(150, S.dur - S.at('card') - 40);
  return (
    <>
      <H color={CLS}>One more change</H>
      <In at="over" x={170} y={270} w={1080}>
        <Listing x={0} y={0} w={1080} s={27} lang="pseudo" code={top.join('\n')} o={shrink > 0 && shrink < 1 ? 0.55 + 0.45 * Math.abs(shrink - 0.5) * 2 : 1} />
      </In>
      <In at="over" d={60} x={170} y={520} w={1080}>
        <Listing x={0} y={0} w={1080} s={27} lang="pseudo" code={['class Diagram: method draw(init);', '    previous := init;', '    for each shape s on shapelist do', '        previous := the result of sending draw(previous) to s;'].join('\n')} />
      </In>
      {/* the redirect arrow and the overloaded tag */}
      <Svg><Arrow x1={1000} y1={350} x2={1060} y2={548} at="over" d={250} bend={-70} color={MSG} w={5} /></Svg>
      <In at="over" d={300} x={60} y={330} w={100} from="left">
        <div style={{position: 'relative', height: 400}}>
          <div style={{position: 'absolute', left: 60, top: 0, width: 26, height: 360, borderLeft: `5px solid ${CLS}`, borderTop: `5px solid ${CLS}`, borderBottom: `5px solid ${CLS}`, borderRadius: '12px 0 0 12px'}} />
        </div>
      </In>
      <In at="over" d={300} x={-30} y={480} w={200} from="left">
        <div style={{transform: 'rotate(-90deg)', fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 2, color: CLS, textTransform: 'uppercase', whiteSpace: 'nowrap', textAlign: 'center'}}>overloaded</div>
      </In>
      {/* the index card */}
      <In at="card" x={1320} y={270} w={520} from="right">
        <div style={{boxSizing: 'border-box', width: 520, padding: '22px 26px', borderRadius: 8, background: '#f4ecd6', color: '#2a2418', boxShadow: '0 12px 30px rgba(0,0,0,0.5)', backgroundImage: 'repeating-linear-gradient(180deg, transparent 0 51px, rgba(90,120,200,0.25) 51px 53px)'}}>
          <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, color: '#9a3b2f', letterSpacing: 1, borderBottom: '2px solid rgba(200,60,60,0.5)', paddingBottom: 6, marginBottom: 6}}>So far</div>
          {IDEAS.map((t, i) => {
            const a = S.at('card', 20 + (i * span) / IDEAS.length);
            return <div key={i} style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, lineHeight: '53px', opacity: interpolate(S.f, [a, a + 10], [0, 1], CL), whiteSpace: 'nowrap'}}>{i + 1}. {t}</div>;
          })}
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0601 Classes, briefly
const CELL = `class Cell {
    Cell * next;
public:
    int    info;
           Cell(int);
           ~Cell();
    Cell * step() { return next; }
    Cell * add(int, Cell *);
};`;
export const S0601: React.FC = () => {
  const S = useS();
  const W = useWord();
  const LX = 120, LY = 280, LS = 32;
  const tips = [
    {line: 5, t: 'constructor: runs when the lifetime begins', at: W(/^constructor/i)},
    {line: 6, t: 'destructor: just before it ends', at: W(/^destructor/i)},
    {line: 7, t: 'body inside the class', at: W(/^Step/i)},
    {line: 8, t: 'body given separately', at: W(/^add/i, W(/^Step/i))},
  ];
  const bands = S.on('bands');
  let cur = -1; tips.forEach((tp, i) => { if (S.f >= tp.at) cur = i; });
  if (bands) cur = -1;
  const curX = (i: number) => colX(LX, LS, CELL.split('\n')[tips[i].line - 1].length);
  const tp = cur >= 0 ? tips[cur] : null;
  const pf = tp ? S.lin(tp.at, 10) : 0;
  const band = (a: number, b: number, c: string, d: number) => {
    const p = S.ease('bands', 16, d);
    return <div style={{position: 'absolute', left: LX + 4, top: lineY(LY, LS, a) - LS * 0.71, width: 760 * p, height: (b - a + 1) * LS * 1.42, background: rgba(c, 0.16), borderLeft: `8px solid ${c}`, borderRadius: 4}} />;
  };
  const tl = S.ease('time', 24);
  return (
    <>
      <H color={CPP} sub="C++: a path from C to objects">Classes, briefly</H>
      <In at="cell" x={LX} y={LY} w={780}>
        <Listing x={0} y={0} w={780} s={LS} lang="cpp" code={CELL} />
      </In>
      {bands ? <>{band(2, 2, PRIV, 0)}{band(4, 8, OBJ, 10)}</> : null}
      {/* hover cursor and tooltip */}
      {tp ? (
        <>
          <div style={{position: 'absolute', left: curX(cur) + 14, top: lineY(LY, LS, tp.line) - 22, fontSize: 36, color: '#fff', transform: 'rotate(-20deg)', textShadow: '0 2px 6px #000'}}>➤</div>
          <div style={{position: 'absolute', left: 960, top: lineY(LY, LS, tp.line) - 30, opacity: pf, transform: `translateX(${(1 - pf) * 20}px)`, padding: '12px 20px', borderRadius: 10, background: '#2a3152', border: `2px solid ${rgba(C.slate, 0.7)}`, boxShadow: '0 10px 24px rgba(0,0,0,0.5)', fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.text, whiteSpace: 'nowrap'}}>{tp.t}</div>
        </>
      ) : null}
      {/* the access legend */}
      {[{k: 'public', t: 'visible to outside code', c: OBJ}, {k: 'private', t: 'not visible outside', c: PRIV}, {k: 'protected', t: 'visible through inheritance only', c: PROT}].map((r, i) => (
        <In key={r.k} at="bands" d={i * 25} x={980} y={300 + i * 92} w={820} from="right">
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
            <div style={{width: 150, padding: '6px 0', textAlign: 'center', borderRadius: 8, background: rgba(r.c, 0.22), border: `2.5px solid ${r.c}`, fontFamily: MONO, fontSize: 26, fontWeight: 700}}>{r.k}</div>
            <T s={28} w={600}>{r.t}</T>
          </div>
        </In>
      ))}
      {/* compile time | run time */}
      {S.on('time') ? (
        <div style={{position: 'absolute', left: 980, top: 680, width: 820, opacity: tl}}>
          <div style={{position: 'relative', height: 150}}>
            <div style={{position: 'absolute', left: 0, top: 60, width: 820 * tl, height: 8, borderRadius: 4, background: rgba(C.slate, 0.5)}} />
            <div style={{position: 'absolute', left: 405, top: 40, width: 6, height: 48, background: C.slate}} />
            <div style={{position: 'absolute', left: 0, top: 0, width: 400, textAlign: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 2, color: C.dim}}>COMPILE TIME</div>
            <div style={{position: 'absolute', left: 420, top: 0, width: 400, textAlign: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 2, color: C.dim}}>RUN TIME</div>
            <div style={{position: 'absolute', left: 120, top: 84, opacity: S.ease('time', 12, 20), fontFamily: FONT, fontSize: 30, fontWeight: 800, color: CPP}}>✓ C++</div>
            <div style={{position: 'absolute', left: 520, top: 84, opacity: S.ease('time', 12, 70), fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.amber}}>✓ Smalltalk</div>
          </div>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0602 Base and derived
const BD = `class B {
public:
    int  x;
    char f();
         B();
};
class D : public B {
    int  x;
    int  g();
};`;
export const S0602: React.FC = () => {
  const S = useS();
  const named = S.on('names');
  const l1 = S.sp('cake', 30), l2 = S.sp('cake', 80);
  const CX = 1360, BY = 760;
  const layer = (y: number, w: number, c: string, label: string, items: [string, string][], p: number) => (
    <div style={{position: 'absolute', left: CX - w / 2, top: y - (1 - p) * 220, width: w, height: 120, opacity: Math.min(1, p * 1.5), borderRadius: 18, background: `linear-gradient(180deg, ${rgba(c, 0.5)}, ${rgba(c, 0.25)})`, border: `3px solid ${c}`, boxShadow: '0 10px 0 rgba(0,0,0,0.35)'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: -6, height: 18, borderRadius: '18px 18px 50% 50%', background: rgba('#ffffff', 0.18)}} />
      <div style={{position: 'absolute', left: 20, top: 12, fontFamily: FONT, fontSize: 22, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: C.text}}>{label}</div>
      <div style={{position: 'absolute', left: 20, right: 20, top: 52, display: 'flex', gap: 36, justifyContent: 'center', fontFamily: MONO, fontSize: 32, fontWeight: 700}}>
        {items.map(([a, b], i) => <span key={i} style={{color: C.text}}>{named && b ? b : a}</span>)}
      </div>
    </div>
  );
  return (
    <>
      <H color={CPP}>Base and derived</H>
      <In at="box" x={120} y={270} w={760}>
        <Listing x={0} y={0} w={760} s={30} lang="cpp" code={'class Box : public Shape {\n    ⟨added members⟩\n};'} />
      </In>
      <In at="box" d={40} x={120} y={450} w={760}><T s={28} w={600} c={C.dim}><span style={{fontFamily: MONO, color: C.text}}>Box</span> inherits every member of <span style={{fontFamily: MONO, color: C.text}}>Shape</span>, and adds its own</T></In>
      <In at="cake" x={120} y={560} w={760}>
        <Listing x={0} y={0} w={760} s={25} lang="cpp" code={BD} />
      </In>
      {S.on('cake', 30) ? (
        <>
          <div style={{position: 'absolute', left: CX - 330, top: BY + 128, width: 660, height: 22, borderRadius: 11, background: '#3a4266'}} />
          {layer(BY, 600, CPP, 'the B part', [['x', 'B::x'], ['f()', '']], l1)}
          {layer(BY - 132, 520, CLS, 'the D part', [['x', 'D::x'], ['g()', '']], l2)}
          <div style={{position: 'absolute', left: CX - 300, top: 330, width: 600, textAlign: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.text, opacity: S.ease('cake', 14, 100)}}>a <span style={{fontFamily: MONO}}>D</span> object</div>
        </>
      ) : null}
      <In at="names" d={20} x={CX - 300} y={390} w={600}><T s={34} w={800} c={MSG} center>4 members</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0603 Public base classes
const SHAPE_M = ['float width;', 'float height;', 'float align;', 'Point * offset(float);', 'Shape * draw(Shape *);'];
export const S0603: React.FC = () => {
  const S = useS();
  const W = useWord();
  const slide = S.ease('sheet', 40, 90);
  const tickAt = W(/^every/i, S.at('sheet', 60));
  const BX = 600, BY = 300, RH = 56;
  const rows = [...SHAPE_M, '⟨added member⟩', '⟨added member⟩'];
  return (
    <>
      <H color={CPP}>Public base classes</H>
      <In at="sheet" x={BX} y={BY - 54} w={700}><T s={24} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>a Box object’s members</T></In>
      {rows.map((r, i) => (
        <In key={i} at="sheet" d={i * 4} x={BX} y={BY + i * RH} w={560}>
          <div style={{height: RH - 8, display: 'flex', alignItems: 'center', padding: '0 18px', borderRadius: 8, background: '#101833', border: `2px solid ${rgba(C.slate, 0.4)}`, fontFamily: MONO, fontSize: 28, fontWeight: 600, color: i >= SHAPE_M.length ? C.dim : C.text, opacity: i >= SHAPE_M.length && S.f >= tickAt + 60 ? 0.45 : 1}}>{r}</div>
        </In>
      ))}
      {/* the transparent sheet with Shape's list */}
      {S.on('sheet', 90) ? (
        <div style={{position: 'absolute', left: lerp(1300, BX - 20, slide), top: BY - 16, width: 600, height: SHAPE_M.length * RH + 24, borderRadius: 10, background: rgba(C.teal, 0.08), border: `3px solid ${rgba(C.teal, 0.8)}`, boxShadow: '0 8px 24px rgba(0,0,0,0.3)'}}>
          <div style={{position: 'absolute', right: -170, top: -4, width: 160, fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.teal}}>Shape’s members</div>
          {SHAPE_M.map((r, i) => (
            <div key={i} style={{position: 'absolute', left: 40, top: 16 + i * RH + 8, fontFamily: MONO, fontSize: 28, fontWeight: 600, color: rgba(C.teal, 0.9), opacity: slide < 1 ? 1 : 0}}>{r}</div>
          ))}
        </div>
      ) : null}
      {SHAPE_M.map((_, i) => {
        const a = tickAt + i * 8;
        return S.f >= a ? <div key={i} style={{position: 'absolute', left: BX + 500, top: BY + i * RH + 2, fontSize: 38, fontWeight: 800, color: C.green, opacity: S.lin(a, 8)}}>✓</div> : null;
      })}
      {S.f >= tickAt + 60 ? <div style={{position: 'absolute', left: BX + 580, top: BY + SHAPE_M.length * RH + 12, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim, opacity: S.lin(tickAt + 60, 12)}}>extra: unmatched, unneeded</div> : null}
      <In at="rule" d={10} x={160} y={760} w={1600}>
        <div style={{padding: '22px 30px', borderRadius: 16, background: rgba(CPP, 0.1), border: `2.5px solid ${rgba(CPP, 0.7)}`, fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.text, textAlign: 'center'}}>
          {(() => { const tx = 'An object of a derived class can appear wherever an object of a public base class is expected.'; const n = Math.floor(interpolate(S.f, [S.at('rule', 40), S.at('rule', 40) + 150], [0, tx.length], CL)); return <>{tx.slice(0, n)}<span style={{opacity: 0}}>{tx.slice(n)}</span></>; })()}
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0701 Virtual or not (pause)
const B_SRC = `class B {
public:
    virtual char f()     { return 'B'; }
            char g()     { return 'B'; }
            char testF() { return f(); }
            char testG() { return g(); }
};`;
const D_SRC = `class D : public B {
public:
    char f() { return 'D'; }
    char g() { return 'D'; }
};`;
export const S0701: React.FC = () => {
  const S = useS();
  const W = useWord();
  const LX = 90, LY = 260, LS = 27, DX = 1100;
  const BL = B_SRC.split('\n'), DL = D_SRC.split('\n');
  const freezeAt = W(/^virtual/i, 30);
  const ice = S.ease(freezeAt, 24, 30);
  const gapStart = S.at('q') + 40;
  const ans = S.on('ans');
  // liquid wobbles only before the question; nothing moves during the countdown
  const wf = Math.min(S.f, S.at('q'));
  const wob = Math.sin(wf / 6) * 3;
  const fX = colX(LX, LS, BL[4].indexOf('f()')), fY = lineY(LY, LS, 5, true);   // f() in testF
  const gX = colX(LX, LS, BL[5].indexOf('g()')), gY = lineY(LY, LS, 6, true);   // g() in testG
  const capX = colX(LX, LS, BL[4].length + 1);
  const pour = S.ease('ans', 40, 10);
  const dfX = colX(DX, LS, DL[2].indexOf('f()')), dfY = lineY(LY, LS, 3, true);
  return (
    <>
      <H color={CPP}>Virtual or not</H>
      <In at="code" x={LX} y={LY} w={960}><Listing x={0} y={0} w={960} s={LS} lang="cpp" title="B" code={B_SRC} /></In>
      <In at="code" d={30} x={DX} y={LY} w={740}><Listing x={0} y={0} w={740} s={LS} lang="cpp" title="D" code={D_SRC} /></In>
      {/* g: frozen at compile time */}
      {ice > 0 ? (
        <div style={{position: 'absolute', left: gX - 14, top: gY - 22, width: 92, height: 44, opacity: ice, transform: `scale(${0.8 + 0.2 * ice})`, borderRadius: 8, background: 'linear-gradient(135deg, rgba(200,235,255,0.85), rgba(140,200,240,0.6))', border: '2px solid #dff4ff', boxShadow: '0 0 14px rgba(160,220,255,0.6)', fontFamily: MONO, fontSize: 24, fontWeight: 800, color: '#163550', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>B::g</div>
      ) : null}
      {ice > 0 ? <div style={{position: 'absolute', left: capX, top: gY - 14, opacity: ice, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: '#bfe6ff', whiteSpace: 'nowrap'}}>compile time</div> : null}
      {/* f: liquid, poured at run time */}
      {ice > 0 && !(ans && pour >= 1) ? (
        <div style={{position: 'absolute', left: lerp(fX - 14, dfX - 14, pour), top: lerp(fY - 22, dfY - 22, pour), width: 76, height: 44, opacity: ice, borderRadius: `${48 + wob}% ${52 - wob}% ${45 + wob}% ${55 - wob}%`, background: 'radial-gradient(circle at 35% 30%, rgba(120,190,255,0.95), rgba(40,110,220,0.85))', boxShadow: '0 0 12px rgba(90,160,255,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 22, fontWeight: 800, color: '#fff'}}>f ?</div>
      ) : null}
      {ice > 0 && !ans ? <div style={{position: 'absolute', left: capX, top: fY - 14, opacity: ice, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: '#9cc8ff', whiteSpace: 'nowrap'}}>run time</div> : null}
      {/* the question */}
      <In at="q" x={LX} y={640} w={1100}>
        <div style={{padding: '22px 28px', borderRadius: 16, background: rgba(C.amber, 0.08), border: `2.5px solid ${rgba(C.amber, 0.7)}`}}>
          <T s={24} w={800} c={C.amber} style={{letterSpacing: 2, textTransform: 'uppercase'}}>Try it</T>
          <T s={34} w={700} mono style={{marginTop: 8}}>D d;</T>
          <T s={34} w={700} mono>d.testF() = ?    d.testG() = ?</T>
        </div>
      </In>
      <Ring x={1500} y={720} />
      {/* the answer */}
      {ans ? (
        <>
          <div style={{position: 'absolute', left: dfX - 16, top: dfY - LS * 0.8, width: (DL[2].length - DL[2].indexOf('f()') + 1) * LS * CW + 12, height: LS * 1.6, borderRadius: 8, border: `3px solid ${C.blue}`, opacity: pour}} />
          <Tile x={LX} y={850} c={C.blue} o={S.ease('ans', 12, 50)}>d.testF() → 'D'</Tile>
          <Tile x={LX + 460} y={850} c="#bfe6ff" o={S.ease('ans', 12, 90)}>d.testG() → 'B'</Tile>
          <In at="ans" d={120} x={1000} y={858} w={820}><T s={26} w={600} c={C.dim}>f is virtual: <span style={{color: C.text}}>the object’s class</span> · g is not: <span style={{color: C.text}}>always B’s</span></T></In>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0702 Shapes in C++
export const S0702: React.FC = () => {
  const S = useS();
  const X = 150, W = 680;
  const Y = {Shape: 250, Ellipse: 485, Circle: 720};
  const struck = S.on('strike', 20);
  const phase = S.on('strike') ? 3 : S.on('circ') ? 2 : S.on('ell') ? 1 : 0;
  const isCircle = phase >= 2;
  // where the scanning bar is: starts at the object's class, climbs to the first draw
  const start = isCircle ? Y.Circle : Y.Ellipse;
  const target = phase === 3 && struck ? Y.Ellipse : start;
  const t0 = phase === 1 ? S.at('ell', 50) : phase === 2 ? S.at('circ', 40) : S.at('strike', 40);
  const climb = interpolate(S.f, [t0, t0 + 24], [0, 1], CL);
  const barY = lerp(start, target, climb) + 70;
  const show = phase >= 1 && S.f >= t0 - 20;
  const found = S.f >= t0 + 24;
  return (
    <>
      <H color={CPP}>Shapes in C++</H>
      <In at="boxes" x={0} y={0} from="fade"><div style={{position: 'absolute', inset: 0}}>
        <ClassBox x={X} y={Y.Shape} w={W} name="Shape" s={23} methods={['virtual Point * offset(float);', 'virtual Shape * draw(Shape *) { return this; }']} />
        <ClassBox x={X} y={Y.Ellipse} w={W} name="Ellipse" sup="Shape" s={23} methods={['virtual Point * offset(float);', 'virtual Shape * draw(Shape *);']} hl={phase === 1 && found || (phase === 3 && struck && found)} />
        <ClassBox x={X} y={Y.Circle} w={W} name="Circle" sup="Ellipse" s={23} methods={[{t: 'virtual Shape * draw(Shape *);', strike: struck, o: struck ? 0.45 : 1}]} hl={phase === 2 && found} />
        <ClassBox x={X + W + 30} y={Y.Ellipse} w={350} name="Text" sup="Shape" s={22} o={0.55} methods={['virtual draw(Shape *)']} />
      </div></In>
      {show ? <div style={{position: 'absolute', left: X - 62, top: barY - 22, width: 0, height: 0, borderTop: '22px solid transparent', borderBottom: '22px solid transparent', borderLeft: `36px solid ${MSG}`, filter: `drop-shadow(0 0 10px ${rgba(MSG, 0.9)})`}} /> : null}
      {show ? <div style={{position: 'absolute', left: X - 18, top: barY - 40, width: 6, height: 80, borderRadius: 3, background: MSG, boxShadow: `0 0 14px ${rgba(MSG, 0.8)}`}} /> : null}
      {/* code */}
      <In at="ell" x={1230} y={260} w={600}>
        <Listing x={0} y={0} w={600} s={28} lang="cpp" code={phase >= 2 ? 'Shape * s;\ns = new Circle;\ns->draw(p);' : 'Shape * s;\ns = new Ellipse;\ns->draw(p);'} hl={[{at: 'ell', a: 3, b: 3}]} />
      </In>
      {/* the pointer and the object */}
      <In at="ell" d={20} x={1230} y={520} w={600}>
        <div style={{position: 'relative', height: 260}}>
          <div style={{position: 'absolute', left: 0, top: 30, padding: '10px 18px', borderRadius: 10, border: `2.5px solid ${CPP}`, background: rgba(CPP, 0.15), fontFamily: MONO, fontSize: 28, fontWeight: 700}}>s : Shape *</div>
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={600} height={260}><line x1={210} y1={56} x2={330} y2={56} stroke={CPP} strokeWidth={5} /><polygon points="345,56 325,46 325,66" fill={CPP} /></svg>
          <div style={{position: 'absolute', left: 350, top: 0, width: 220, height: 112, borderRadius: 16, border: `2.5px solid ${OBJ}`, background: rgba(OBJ, 0.1), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
            <svg width={isCircle ? 60 : 90} height={56}><ellipse cx={isCircle ? 30 : 45} cy={28} rx={isCircle ? 26 : 42} ry={26} fill="none" stroke={C.text} strokeWidth={3} /></svg>
            <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: OBJ}}>really {isCircle ? 'a Circle' : 'an Ellipse'}</div>
          </div>
          {found && phase >= 1 ? <div style={{position: 'absolute', left: 0, top: 150, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: MSG}}>runs {phase === 2 ? 'Circle' : 'Ellipse'}::draw</div> : null}
          {phase === 3 && found ? <div style={{position: 'absolute', left: 0, top: 196, fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim}}>no draw in Circle: the closest one up</div> : null}
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0703 The program that drew a diagram
const MAIN = `int main() {
    Diagram * d = new Diagram;
    d->angle(-4);
    d->add(new Box(1.00, 0.25));
    d->add(new Text("C++ program"));
    …
    d->draw();
}`;
type PS = {k: 'box' | 'ellipse' | 'line'; t?: string; w: number; h: number};
const ROW: PS[] = [
  {k: 'box', t: 'C++ program', w: 210, h: 56}, {k: 'line', w: 50, h: 4}, {k: 'ellipse', t: 'Pic source', w: 190, h: 56},
  {k: 'line', w: 50, h: 4}, {k: 'box', t: 'translator', w: 170, h: 56}, {k: 'line', w: 50, h: 4}, {k: 'ellipse', t: 'PostScript target', w: 250, h: 56},
];
const rowPos = (x0: number, y0: number, sc: number) => {
  const r = (-4 * Math.PI) / 180; const dx = Math.cos(r), dy = -Math.sin(r);
  let cx = x0, cy = y0, prev = 0; return ROW.map((p, i) => { const half = (p.w * sc) / 2; if (i) { cx += dx * (prev + half); cy += dy * (prev + half); } prev = half; return {x: cx, y: cy}; });
};
const PSCMD = ['newpath', '20 40 moveto', '230 40 lineto', '230 96 lineto', '20 96 lineto', 'closepath stroke', '(C++ program) show', '255 70 moveto', '305 74 lineto stroke', '… ellipse …', '(Pic source) show', '…'];
const RowShape: React.FC<{p: PS; x: number; y: number; sc: number; draw?: number; color?: string}> = ({p, x, y, sc, draw = 1, color = C.text}) => (
  p.k === 'line' ? <ShapeEl x={x} y={y} sp={{k: 'line', w: p.w}} s={sc} draw={draw} rot={4} color={color} /> : (
    <>
      <ShapeEl x={x} y={y} sp={{k: p.k, w: p.w, h: p.h}} s={sc} draw={draw} color={color} />
      <ShapeEl x={x} y={y} sp={{k: 'text', t: p.t}} s={sc * 0.85} draw={clamp01(draw * 2 - 1)} color={color} />
    </>
  )
);
export const S0703: React.FC = () => {
  const S = useS();
  const W = useWord();
  const railPos = rowPos(960, 330, 0.95);
  const addAt = [W(/^add/i, S.at('rail', 60)), W(/^add/i, W(/^add/i, S.at('rail', 60)) + 6)];
  const restAt = W(/^so$/i, addAt[1]);
  const dropT = (i: number) => (i === 0 ? addAt[0] : i <= 1 ? addAt[1] : restAt + (i - 1) * 8);
  const pagePos = rowPos(1050, 640, 0.85);
  const drawStart = S.at('draw', 30);
  const per = 26;
  const scroll = interpolate(S.f, [drawStart, drawStart + per * ROW.length], [0, PSCMD.length - 6], CL);
  const hlLine = S.on('draw') ? 7 : S.f >= restAt ? 6 : S.f >= addAt[1] ? 5 : S.f >= addAt[0] ? 4 : S.on('rail', 40) ? 3 : 0;
  return (
    <>
      <H color={CPP}>The program that drew a diagram</H>
      <In at="rail" x={100} y={250} w={720}>
        <Listing x={0} y={0} w={720} s={25} lang="cpp" code={MAIN} hl={hlLine ? [{at: 0, a: hlLine, b: hlLine}] : []} />
      </In>
      {/* the tilted rail: the list being built */}
      <In at="rail" d={20} x={0} y={0} from="fade"><div style={{position: 'absolute', inset: 0}}>
        <div style={{position: 'absolute', left: 860, top: 380, width: 980, height: 6, borderRadius: 3, background: rgba(C.slate, 0.35), transform: 'rotate(4deg)', transformOrigin: '0 0'}} />
        <div style={{position: 'absolute', left: 860, top: 250, fontFamily: FONT, fontSize: 22, fontWeight: 800, letterSpacing: 2, color: C.dim, whiteSpace: 'nowrap'}}>THE LIST, AT −4°</div>
      </div></In>
      {ROW.map((p, i) => {
        const t = dropT(i); if (S.f < t) return null;
        const pr = S.sp(t, 0);
        return <div key={i} style={{position: 'absolute', inset: 0, transform: `translateY(${(1 - pr) * -60}px)`, opacity: Math.min(1, pr * 1.6)}}><RowShape p={p} x={railPos[i].x} y={railPos[i].y} sc={0.95} /></div>;
      })}
      {/* draw: command stream beside a page */}
      {S.on('draw') ? (
        <>
          <div style={{position: 'absolute', left: 100, top: 640, width: 720, height: 290, overflow: 'hidden', borderRadius: 14, background: '#070b16', border: `2px solid ${rgba(C.slate, 0.4)}`, opacity: S.lin('draw', 12)}}>
            <div style={{position: 'absolute', left: 24, top: 18 - scroll * 40, fontFamily: MONO, fontSize: 26, lineHeight: '40px', color: '#cfe8d6'}}>
              {PSCMD.map((c, i) => <div key={i}>{c}</div>)}
            </div>
          </div>
          <Illus x={620} y={600} />
          <div style={{position: 'absolute', left: 880, top: 520, width: 940, height: 300, borderRadius: 6, background: '#f3f1ea', boxShadow: '0 14px 34px rgba(0,0,0,0.5)', opacity: S.lin('draw', 12)}} />
          {ROW.map((p, i) => <RowShape key={i} p={p} x={pagePos[i].x - 60} y={pagePos[i].y - 10} sc={0.85} color="#1d2233" draw={interpolate(S.f, [drawStart + i * per, drawStart + (i + 1) * per], [0, 1], CL)} />)}
        </>
      ) : null}
      {S.on('ret') ? (
        <>
          <div style={{position: 'absolute', left: pagePos[0].x - 160, top: 840, opacity: S.ease('ret', 14, 10), padding: '6px 14px', borderRadius: 8, background: rgba(MSG, 0.2), border: `2px solid ${MSG}`, fontFamily: FONT, fontSize: 24, fontWeight: 700}}>text: returns <span style={{fontFamily: MONO}}>prev</span></div>
          <div style={{position: 'absolute', left: pagePos[0].x + 180, top: 840, opacity: S.ease('ret', 14, 50), padding: '6px 14px', borderRadius: 8, background: rgba(OBJ, 0.2), border: `2px solid ${OBJ}`, fontFamily: FONT, fontSize: 24, fontWeight: 700}}>box, ellipse, line: return <span style={{fontFamily: MONO}}>this</span></div>
        </>
      ) : null}
    </>
  );
};
