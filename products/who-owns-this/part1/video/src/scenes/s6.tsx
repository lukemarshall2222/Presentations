// Scenes for section 6: Functions
import React from 'react';
import {C, FONT, MONO, Svg, useS, rgba, interpolate, CL} from '../kit';
import {R, monoStack} from '../palette';
import {rustGeom} from '../rustkit';
import {Lab, useFade, Illus, Code, Tick, Mo} from '../motifs';

/** Move along a polyline by fraction p (by length). */
const along = (pts: [number, number][], p: number): [number, number] => {
  const seg = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]));
  const tot = seg.reduce((a, b) => a + b, 0);
  let d = Math.max(0, Math.min(1, p)) * tot;
  for (let i = 0; i < seg.length; i++) {
    if (d <= seg[i] || i === seg.length - 1) { const t = seg[i] ? Math.min(1, d / seg[i]) : 1; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t]; }
    d -= seg[i];
  }
  return pts[pts.length - 1];
};
const Tok: React.FC<{x: number; y: number; t: React.ReactNode; c?: string; o?: number; hollow?: boolean}> = ({x, y, t, c = C.gold, o = 1, hollow}) => (
  o <= 0 ? null :
  <div style={{position: 'absolute', left: x, top: y - 24, height: 48, opacity: o, display: 'flex', alignItems: 'center', padding: '0 16px', borderRadius: 12, boxSizing: 'border-box',
    background: hollow ? 'transparent' : rgba(c, 0.2), border: `3px ${hollow ? 'dashed' : 'solid'} ${c}`, fontFamily: monoStack(MONO), fontSize: 30, fontWeight: 700, color: hollow ? rgba(c, 0.8) : C.text, whiteSpace: 'nowrap'}}>{t}</div>
);

// ------------------------------------------------------------------ F21 Passing a value moves it
const F21CODE = `fn main() {
    let s = String::from("hello");
    takes_ownership(s);
    let x = 5;
    makes_copy(x);
}

fn takes_ownership(some_string: String) {
    println!("{some_string}");
}

fn makes_copy(some_integer: i32) {
    println!("{some_integer}");
}`;
export const F21: React.FC = () => {
  const S = useS();
  const F = useFade();
  const X = 100, Y = 160, s = 28, W = 1160;
  const g = rustGeom(X, Y, s);
  const houses: [number, number][] = [[0, 5], [7, 9], [11, 13]];
  const hx0 = X + 12, hx1 = X + W - 14, room = X + 830;
  const ht = (a: number) => g.lineTop(a) - 3, hb = (b: number) => g.lineTop(b) + g.lh + 3;
  const doors = [2, 4, 7, 11];
  const out = hx1 + 34;
  // s walks out
  const sP = S.ease('10.32s', Math.max(10, S.at('11.76s') - S.at('10.32s')));
  const sPath: [number, number][] = [[room, g.lineY(1)], [room + 120, g.lineY(2)], [out, g.lineY(2)], [out, g.lineY(7)], [room, g.lineY(7)]];
  const [sx, sy] = along(sPath, sP);
  const sArrived = S.on('11.76s');
  const sGone = S.on('33.6s') ? 1 - S.lin('33.6s', 12) : 1;
  // x's twin walks
  const xP = S.ease('24.52s', 30, -14);
  const xPath: [number, number][] = [[room, g.lineY(3)], [room + 120, g.lineY(4)], [out, g.lineY(4)], [out, g.lineY(11)], [room, g.lineY(11)]];
  const [xx, xy] = along(xPath, xP);
  const xFade = S.on('35.84s') ? 1 - S.lin('35.84s', 12) : 1;
  const hollowO = S.on('13.84s') ? S.ease('13.84s', 10) * (S.on('39.92s') ? 1 - S.lin('39.92s', 12) : 1) : 0;
  const NX = 1330;
  return (<>
    <Code x={X} y={Y} s={s} w={W} at="1.28s" code={F21CODE} hl={[
      {line: 2, at: '7.52s', from: 4, to: 23, color: C.violet},
      {line: 4, at: '20.24s', from: 4, to: 18, color: C.teal},
      {line: 9, at: '30.32s', from: 0, to: 1, color: C.green},
      {line: 5, at: '35.12s', from: 0, to: 1, color: C.gold},
    ]} />
    {/* the houses */}
    {S.on('1.28s') ? <Svg>
      <g opacity={F('1.28s', undefined, 20)}>
        {houses.map(([a, b], i) => <rect key={i} x={hx0} y={ht(a)} width={hx1 - hx0} height={hb(b) - ht(a)} rx={10} fill="none" stroke={rgba(C.slate, 0.55)} strokeWidth={2.5} strokeDasharray="10 6" />)}
        {doors.map(l => <g key={l}>
          <rect x={hx1 - 6} y={g.lineY(l) - 18} width={12} height={36} fill={R.code} />
          <line x1={hx1 - 10} y1={g.lineY(l) - 18} x2={hx1 + 10} y2={g.lineY(l) - 18} stroke={C.slate} strokeWidth={3} />
          <line x1={hx1 - 10} y1={g.lineY(l) + 18} x2={hx1 + 10} y2={g.lineY(l) + 18} stroke={C.slate} strokeWidth={3} />
        </g>)}
      </g>
    </Svg> : null}
    {S.on('1.28s') ? <Illus x={X + W - 190} y={Y + 14 * s * 1.5 + 2 * 22 + 12} at="1.28s" /> : null}
    {/* tokens */}
    <Tok x={sx} y={sy} t={sArrived ? 'some_string' : 's'} o={F('1.28s') * sGone} />
    <Tok x={room} y={g.lineY(1)} t="s" hollow c={C.slate} o={hollowO} />
    <Tok x={room} y={g.lineY(3)} t="x: 5" c={C.gold} o={F('1.28s') * xFade} />
    {S.on('24.52s', -14) ? <Tok x={xx} y={xy} t={S.on('24.52s', 18) ? 'some_integer: 5' : '5'} c={C.gold} o={S.lin('24.52s', 6, -14)} /> : null}
    {/* notes */}
    <Lab x={NX} y={g.lineY(1) - 20} s={30} c={C.red} wt={700} o={F('17.84s')}>use <Mo c={C.red}>s</Mo> here: won't compile</Lab>
    <Lab x={NX} y={g.lineY(3) - 20} s={30} c={C.teal} wt={700} o={F('25.6s')}><Mo c={C.teal}>x</Mo> is copied: <Mo c={C.teal}>i32</Mo> is <Mo c={C.teal}>Copy</Mo></Lab>
    <Lab x={NX} y={g.lineY(5) + 6} s={30} c={C.slate} wt={700} o={F('39.92s')}><Mo c={C.slate}>s</Mo> was moved: nothing happens</Lab>
    <Lab x={NX} y={g.lineY(8) - 20} w={490} s={30} c={C.green} wt={700} o={F('33.6s')}><Mo c={C.green}>some_string</Mo> dropped: memory freed</Lab>
  </>);
};

// ------------------------------------------------------------------ F22 Returning moves it out
const F22CODE = `fn main() {
    let s1 = gives_ownership();
    let s2 = String::from("hello");
    let s3 = takes_and_gives_back(s2);
}

fn gives_ownership() -> String {
    let some_string = String::from("yours");
    some_string
}

fn takes_and_gives_back(a_string: String) -> String {
    a_string
}`;
const Carton: React.FC<{x: number; y: number; text: string; labels: {t: string; grey?: number}[]; o?: number; closed?: number}> = ({x, y, text, labels, o = 1, closed = 0}) => {
  if (o <= 0) return null;
  const old = labels.slice(0, -1), top = labels[labels.length - 1];
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 300, height: 180, opacity: o}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 8, background: rgba(C.blue, 0.14), border: `3px solid ${C.blue}`}} />
      {closed > 0 ? <div style={{position: 'absolute', left: 0, top: -4, width: 300, height: 10, background: C.blue, borderRadius: 4, transform: `scaleX(${closed})`}} /> : null}
      {old.map((l, i) => <div key={i} style={{position: 'absolute', left: 20 + i * 6, top: 14 + i * 26, width: 230, height: 40, borderRadius: 6, background: '#c9c3b6', opacity: 1 - 0.5 * (l.grey ?? 0),
        fontFamily: monoStack(MONO), fontSize: 22, color: l.grey ? '#6a6a6a' : '#3a3428', paddingLeft: 10, lineHeight: '26px', boxSizing: 'border-box'}}>{l.t}</div>)}
      {top ? <div style={{position: 'absolute', left: 20 + old.length * 6, top: 14 + old.length * 26, width: 230, height: 50, borderRadius: 6, background: '#efe9dc', boxShadow: '0 4px 10px rgba(0,0,0,0.4)',
        fontFamily: monoStack(MONO), fontSize: 30, fontWeight: 700, color: '#2a241a', paddingLeft: 14, lineHeight: '50px', boxSizing: 'border-box'}}>{top.t}</div> : null}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 10, textAlign: 'center', fontFamily: monoStack(MONO), fontSize: 30, color: R.str}}>"{text}"</div>
    </div>
  );
};
export const F22: React.FC = () => {
  const S = useS();
  const F = useFade();
  const X = 100, Y = 160, s = 28;
  const g = rustGeom(X, Y, s);
  const BX1 = 1150, BX2 = 1500;
  const zoneY = (a: number) => g.lineTop(a) - 6;
  const b1Out = S.ease('6.08s', 26);
  const b1y = interpolate(b1Out, [0, 1], [zoneY(6), zoneY(0)]);
  const b2In = S.ease('13.76s', 24), b2Back = S.ease('15.6s', 24);
  const b2y = interpolate(b2In, [0, 1], [zoneY(0), zoneY(11)]) - interpolate(b2Back, [0, 1], [0, zoneY(11) - zoneY(0)]);
  const l1 = [{t: 'some_string'}, ...(S.on('9.52s') ? [{t: 's1'}] : [])];
  const grey = S.on('23.76s') ? S.ease('23.76s', 10) : 0;
  const l2 = [{t: 's2', grey}, ...(S.on('13.76s', 14) ? [{t: 'a_string'}] : []), ...(S.on('17.92s') ? [{t: 's3'}] : [])];
  const zones: [number, number, string][] = [[0, 4, 'main'], [6, 9, 'gives_ownership'], [11, 13, 'takes_and_gives_back']];
  const ruleY = Y + 14 * s * 1.5 + 44 + 30;
  return (<>
    <Code x={X} y={Y} s={s} at="0s" code={F22CODE} hl={[{line: 4, at: '19.52s', from: 0, to: 1, color: C.gold}]} />
    <Svg>
      {zones.map(([a, b], i) => <path key={i} d={`M 1112 ${g.lineTop(a) + 4} h -12 V ${g.lineTop(b) + g.lh - 4} h 12`} fill="none" stroke={rgba(C.slate, 0.6)} strokeWidth={3} opacity={F('0s')} />)}
    </Svg>
    <Carton x={BX1} y={b1y} text="yours" labels={l1} o={F('4.96s')} closed={S.on('21.44s') ? S.ease('21.44s', 10) : 0} />
    <Carton x={BX2} y={b2y} text="hello" labels={l2} o={F('12.64s')} closed={S.on('20.56s') ? S.ease('20.56s', 10) : 0} />
    <Illus x={BX1} y={g.lineTop(13) + 40} at="4.96s" />
    <Tick x={BX1 + 250} y={zoneY(0) - 30} at="22.24s" s={54} />
    <Tick x={BX2 + 250} y={zoneY(0) - 30} at="22.24s" d={4} s={54} />
    <Lab x={BX1} y={zoneY(0) + 196} s={30} c={C.green} wt={700} o={F('22.24s')}>dropped, freed</Lab>
    <Lab x={BX2} y={zoneY(0) + 250} s={30} c={C.slate} wt={700} o={F('23.76s')}><Mo c={C.slate}>s2</Mo>: moved, nothing</Lab>
    {/* the pattern */}
    <div style={{position: 'absolute', left: X, top: ruleY, display: 'flex', gap: 40, fontFamily: FONT, fontSize: 36, fontWeight: 700, color: C.text, opacity: F('27.36s')}}>
      <span style={{color: C.dim}}>the pattern:</span>
      <span style={{opacity: F('29.68s'), color: C.violet}}>assign ⇒ move</span>
      <span style={{opacity: F('33.12s'), color: C.green}}>out of scope ⇒ drop</span>
      <span style={{opacity: F('35.68s'), color: C.gold}}>unless moved first</span>
    </div>
  </>);
};

// ------------------------------------------------------------------ F23 Handing it back is tedious
const F23CODE = `fn main() {
    let s1 = String::from("hello");
    let (s2, len) = calculate_length(s1);
    println!("The length of '{s2}' is {len}.");
}

fn calculate_length(s: String) -> (String, usize) {
    let length = s.len();
    (s, length)
}`;
const Van: React.FC<{x: number; y: number; sc?: number; o?: number; flip?: boolean; children?: React.ReactNode}> = ({x, y, sc = 1, o = 1, flip, children}) => (
  o <= 0 ? null :
  <div style={{position: 'absolute', left: x, top: y, width: 300, height: 150, opacity: o, transform: `scale(${sc})`, transformOrigin: 'left bottom'}}>
   <div style={{position: 'absolute', left: 0, top: 0, width: 300, height: 150, transform: `scaleX(${flip ? -1 : 1})`, transformOrigin: 'center'}}>
    <svg width={300} height={150} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={4} y={10} width={210} height={100} rx={8} fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={3.5} />
      <path d="M 214 40 h 46 l 30 34 v 36 h -76 z" fill={rgba(C.slate, 0.2)} stroke={C.slate} strokeWidth={3.5} />
      <path d="M 226 48 h 30 l 22 26 h -52 z" fill={rgba(C.blue, 0.25)} />
      <circle cx={56} cy={118} r={20} fill={C.bg} stroke={C.slate} strokeWidth={5} />
      <circle cx={244} cy={118} r={20} fill={C.bg} stroke={C.slate} strokeWidth={5} />
    </svg>
   </div>
    <div style={{position: 'absolute', left: flip ? 96 : 14, top: 20, width: 190, height: 80}}>{children}</div>
  </div>
);
export const F23: React.FC = () => {
  const S = useS();
  const F = useFade();
  const X = 100, Y = 160, s = 30;
  const MAINX = 1100, CALCX = 1520, ROAD = 470;
  const go = S.ease('7.16s', 34), back = S.ease('12.96s', 30);
  const vx = interpolate(go, [0, 1], [MAINX, CALCX]) - interpolate(back, [0, 1], [0, CALCX - MAINX]);
  const loaded = S.on('7.16s');
  const unloaded = S.on('14s');
  const tape = S.on('9.12s') ? S.ease('9.12s', 12) * (S.on('10.56s') ? 1 - S.lin('10.56s', 8) : 1) : 0;
  const stripO = S.on('18s') ? S.ease('18s', 10) * (S.on('23.6s') ? 1 - S.lin('23.6s', 12) : 1) : 0;
  const nVans = S.on('18s') ? Math.min(4, 1 + Math.floor((S.f - S.at('18s')) / Math.max(1, (S.at('19.92s') - S.at('18s')) / 3))) : 0;
  const box = (t: string) => <div style={{display: 'inline-block', padding: '6px 14px', borderRadius: 8, background: rgba(C.blue, 0.2), border: `2.5px solid ${C.blue}`, fontFamily: monoStack(MONO), fontSize: 26, fontWeight: 700, color: C.text}}>{t}</div>;
  return (<>
    <Code x={X} y={Y} s={s} at="0.8s" code={F23CODE} hl={[
      {line: 6, at: '10s', from: 34, to: 49, color: C.red},
      {line: 8, at: '11.52s', from: 4, to: 15, color: C.red},
      {line: 2, at: '14s', from: 8, to: 17, color: C.red},
    ]} />
    {/* the round trip */}
    {S.on('0.8s') ? <>
      <div style={{position: 'absolute', left: MAINX - 20, top: ROAD + 4, width: 760, height: 4, background: rgba(C.slate, 0.5), opacity: F('0.8s')}} />
      <Lab x={MAINX} y={ROAD + 24} s={28} mono c={C.blue} wt={700} o={F('0.8s')}>main</Lab>
      <Lab x={CALCX} y={ROAD + 24} s={28} mono c={C.blue} wt={700} o={F('0.8s')}>calculate_length</Lab>
      <Illus x={MAINX} y={ROAD + 80} at="0.8s" />
    </> : null}
    {!loaded ? <div style={{position: 'absolute', left: MAINX + 40, top: ROAD - 60, opacity: F('0.8s')}}>{box('s1')}</div> : null}
    <Van x={vx} y={ROAD - 150} o={F('0.8s')} flip={S.on('12.96s')}>
      {loaded && !unloaded ? <div style={{display: 'flex', gap: 10, alignItems: 'center', marginTop: 16, marginLeft: 10}}>
        {box(S.on('10.56s') ? 's' : 's1')}
        {S.on('10.56s') ? <div style={{padding: '4px 12px', borderRadius: 8, background: rgba(C.gold, 0.2), border: `2.5px solid ${C.gold}`, fontFamily: monoStack(MONO), fontSize: 26, fontWeight: 700, color: C.gold}}>5</div> : null}
      </div> : null}
    </Van>
    {tape > 0 ? <div style={{position: 'absolute', left: CALCX + 24, top: ROAD - 196, opacity: tape, display: 'flex', alignItems: 'center', gap: 10}}>
      <div style={{width: 90 * tape, height: 16, background: C.gold, borderRadius: 3, backgroundImage: `repeating-linear-gradient(90deg, ${C.bg} 0 2px, transparent 2px 12px)`}} />
      <span style={{fontFamily: monoStack(MONO), fontSize: 30, fontWeight: 700, color: C.gold}}>5</span>
    </div> : null}
    {unloaded ? <div style={{position: 'absolute', left: MAINX + 20, top: ROAD - 210, opacity: S.ease('14s', 10), display: 'flex', gap: 10, alignItems: 'center'}}>
      <span style={{fontFamily: monoStack(MONO), fontSize: 30, color: C.red, fontWeight: 700}}>(s2, len)</span>{box('s2')}
    </div> : null}
    <Tick x={MAINX + 330} y={ROAD - 220} at="16.08s" s={60} />
    {/* every function that only looks */}
    {stripO > 0 ? <>
      {Array.from({length: nVans}, (_, i) => {
        const t = (S.f - S.at('18s')) / 30 + i * 0.7;
        return <Van key={i} x={140 + i * 420 + Math.sin(t * 2) * 50} y={640} sc={0.7} o={stripO} flip={Math.cos(t * 2) < 0}>{null}</Van>;
      })}
      <Lab x={140} y={815} s={34} c={C.red} wt={700} o={stripO * F('18s')}>returned only to give it back</Lab>
    </> : null}
    {S.on('25.28s') ? <div style={{position: 'absolute', left: 140, top: 720, width: 1640, padding: '22px 36px', boxSizing: 'border-box', opacity: F('25.28s'), borderRadius: 18, background: rgba(C.green, 0.12), border: `2.5px solid ${C.green}`,
      fontFamily: FONT, fontSize: 48, fontWeight: 800, color: C.green}}>use a value without owning it?</div> : null}
    <Lab x={176} y={870} s={44} c={C.text} wt={800} o={F('28.08s')}>borrowing</Lab>
  </>);
};
void CL;
