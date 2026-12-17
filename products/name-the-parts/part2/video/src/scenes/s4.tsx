// Scenes for section 4: Associated functions (S4-1, S4-2, S4-3)
import React from 'react';
import {C, FONT, H, rgba, Svg} from '../kit';
import {R} from '../palette';
import {RustCard, TerminalCard, rustGeom, paintRust} from '../rustkit';
import {Illus} from '../fx';
import {useP, lerp, clamp01, Lab, Cap, Mark, MS, U, Row, Gap, shiftG, ADV} from '../motifs';

// ---------------------------------------------------------------- S4-1 Associated functions
const SQ = `impl Rectangle {

        Self {
            width: size,
            height: size,
        }
    }
}

let sq = Rectangle::square(3);
println!("{sq:?}");`;
const Tagl: React.FC<{x: number; y: number; o: number}> = ({x, y, o}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: MS, fontSize: 22, fontWeight: 700, color: C.teal, border: `2px solid ${rgba(C.teal, 0.7)}`, background: rgba(C.teal, 0.12), borderRadius: 8, padding: '2px 10px', whiteSpace: 'nowrap'}}>= Rectangle</div>
);
export const F19: React.FC = () => {
  const {S, e, l, pulse} = useP();
  const X = 100, Y = 230, s = 30;
  const g = rustGeom(X, Y, s);
  const slot = 5 * e('7.52s', 12) * (1 - e('s1', 12));
  const gs = shiftG(g, 0, slot);
  const tags = e('17.44s', 12);
  const sqP = e('26.08s', 18);
  const flush = pulse('39.92s', 22);
  const newC = `rgb(${Math.round(lerp(243, 179, flush))},${Math.round(lerp(239, 157, flush))},${Math.round(lerp(230, 255, flush))})`;
  return (
    <>
      <H at="2.48s" color={C.blue}>Associated functions</H>
      <RustCard x={X} y={Y} s={s} at="2.48s" code={SQ} w={960} hl={[{line: 3, at: '18.80s', from: 12, to: 23}, {line: 4, at: '18.80s', from: 12, to: 24}]}>
        <Row s={s} i={1}>{paintRust('    fn square(')}<Gap n={slot} s={s}>
          {slot > 0.3 ? <span style={{position: 'absolute', left: 4, top: 6, right: 4, bottom: 6, border: `2px dashed ${C.dim}`, borderRadius: 6}} /> : null}
        </Gap>{paintRust('size: u32) -> Self {')}</Row>
      </RustCard>
      <Mark g={gs} line={1} from={13} to={24} at="7.52s" out="s1" c={C.gold} />
      <Mark g={g} line={1} from={14} to={18} at="14.64s" c={C.gold} />
      <Mark g={g} line={1} from={28} to={32} at="15.92s" c={C.teal} />
      <Mark g={g} line={2} from={8} to={12} at="15.92s" c={C.teal} />
      {S.on('17.44s') ? <><Tagl x={g.colX(35) + 10} y={g.lineTop(1) + 6} o={tags} /><Tagl x={g.colX(15) + 10} y={g.lineTop(2) + 6} o={tags} /></> : null}
      <Mark g={g} line={9} from={9} to={29} at="21.68s" c={C.green} />
      <Cap at="11.68s" x={1120} y={236} s={36} c={C.gold} wt={700}>no self: not a method</Cap>
      {/* a square from a size alone */}
      {S.on('26.08s') ? <Svg><rect x={1120} y={330} width={3 * U * sqP} height={3 * U * sqP} fill={rgba(C.gold, 0.4)} stroke={C.gold} strokeWidth={3} /></Svg> : null}
      <Cap at="26.08s" x={1160} y={318} s={28} c={C.gold}><span style={{fontFamily: MS}}>3 × 3</span> <span style={{color: C.dim}}>· drawn to scale</span></Cap>
      <TerminalCard x={1120} y={400} s={28} at="27.76s" lines={['Rectangle { width: 3, height: 3 }']} />
      <RustCard x={X} y={810} s={30} at="30.80s" code={'String::from("hello")'} />
      <Cap at="30.80s" x={600} y={830} s={32} c={C.dim}>an associated function too</Cap>
      {S.on('36.64s') ? <div style={{position: 'absolute', left: 1300, top: 640, fontFamily: MS, fontSize: 110, fontWeight: 700, color: newC, opacity: e('36.64s', 12), textShadow: flush > 0 ? `0 0 ${30 * flush}px ${rgba(C.violet, 0.8)}` : undefined}}>new</div> : null}
      <Cap at="39.92s" x={1120} y={830} s={32} c={C.text}><span style={{fontFamily: MS}}>new</span>: a common name, not a keyword</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S4-2 :: versus .
/** A road direction plate: an arrow-shaped sign on a post. */
const Plate: React.FC<{x: number; y: number; w: number; h?: number; o: number; c?: string; children?: React.ReactNode}> = ({x, y, w, h = 92, o, c = C.gold, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h + 70, opacity: o}}>
    <svg width={w} height={h + 70} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={w / 2 - 6} y={h} width={12} height={70} fill={rgba(C.slate, 0.7)} />
      <polygon points={`2,2 ${w - h / 2},2 ${w - 2},${h / 2} ${w - h / 2},${h - 2} 2,${h - 2}`} fill="#2b2a24" stroke={c} strokeWidth={4} strokeLinejoin="round" />
    </svg>
    <div style={{position: 'absolute', left: 0, top: 0, width: w - h / 3, height: h, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MS, fontSize: 48, fontWeight: 700, color: C.text}}>{children}</div>
  </div>
);
export const F20: React.FC = () => {
  const {S, e} = useP();
  const TY = 290;
  return (
    <>
      <H at="0.00s" color={C.gold}>:: versus .</H>
      {/* a type, ::, an associated function */}
      {S.on('3.52s') ? <div style={{position: 'absolute', left: 100, top: TY, width: 300, height: 92, borderRadius: 16, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.08), opacity: e('3.52s', 12), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MS, fontSize: 48, fontWeight: 700, color: C.teal}}>Rectangle</div> : null}
      {S.on('4.48s') ? <Plate x={420} y={TY} w={200} o={e('4.48s', 12)}><span style={{color: C.text}}>::</span></Plate> : null}
      {S.on('6.24s') ? <div style={{position: 'absolute', left: 640, top: TY, height: 92, display: 'flex', alignItems: 'center', fontFamily: MS, fontSize: 48, whiteSpace: 'pre', opacity: e('6.24s', 12), color: R.ident}}>{paintRust('square(3)')}</div> : null}
      <Cap at="6.24s" x={100} y={TY + 180} s={32} c={C.gold}>a type, then ::, then an associated function</Cap>
      {/* a value, a dot, a method */}
      {S.on('10.24s') ? <div style={{position: 'absolute', left: 1080, top: TY, width: 230, height: 92, borderRadius: 16, border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.08), opacity: e('10.24s', 12), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MS, fontSize: 48, fontWeight: 700, color: C.text}}>rect1</div> : null}
      {S.on('11.12s') ? <Lab x={1336} y={TY + 14} s={56} mono c={C.text} wt={700} o={e('11.12s', 10)}>.</Lab> : null}
      {S.on('11.92s') ? <div style={{position: 'absolute', left: 1390, top: TY, height: 92, display: 'flex', alignItems: 'center', fontFamily: MS, fontSize: 48, whiteSpace: 'pre', opacity: e('11.92s', 12), color: R.ident}}>{paintRust('area()')}</div> : null}
      <Cap at="11.92s" x={1080} y={TY + 180} s={32} c={C.violet}>a value, then a dot, then a method</Cap>
      {/* :: into a module */}
      {S.on('18.72s') ? <Plate x={100} y={640} w={300} o={e('18.72s', 12)}><span style={{color: C.text}}>std ::</span></Plate> : null}
      {S.on('20.52s') ? <div style={{position: 'absolute', left: 470, top: 600, width: 420, height: 180, borderRadius: 18, border: `3px dashed ${rgba(C.slate, 0.8)}`, background: rgba(C.slate, 0.06), opacity: e('20.52s', 12)}}>
        <div style={{position: 'absolute', left: 20, top: 12, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim}}>module</div>
      </div> : null}
      {S.on('20.52s') ? <Svg><line x1={404} y1={686} x2={404 + 90 * e('20.52s', 14)} y2={686} stroke={C.gold} strokeWidth={5} /></Svg> : null}
      {S.on('23.04s') ? <Lab x={600} y={660} s={56} mono c={C.text} wt={700} o={e('23.04s', 12)}>fmt</Lab> : null}
      {S.on('23.04s') ? <div style={{position: 'absolute', left: 960, top: 660, fontFamily: MS, fontSize: 48, fontWeight: 700, whiteSpace: 'pre', color: R.ident, opacity: e('23.04s', 14, 8)}}>{paintRust('std::fmt')}</div> : null}
      <Cap at="23.04s" x={100} y={900} s={34} c={C.dim}>:: also reaches into modules, as in std::fmt</Cap>
      {S.on('4.48s') ? <Illus x={640} y={TY + 120} /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S4-3 Several impl blocks
const TWO = `impl Rectangle {
    fn area(&self) -> u32 {
        self.width * self.height
    }
}

impl Rectangle {
    fn can_hold(&self, other: &Rectangle) -> bool {
        self.width > other.width && self.height > other.height
    }
}`;
export const F21: React.FC = () => {
  const {S, e} = useP();
  const X = 100, Y = 230, s = 32;
  const g = rustGeom(X, Y, s);
  const W = Math.round(62 * s * ADV + 2 * 32 + 8);
  const fuse = e('11.48s', 22) * (1 - e('14.88s', 22));
  const aO = e('5.36s', 12), bO = e('7.20s', 12);
  const top0 = g.lineTop(0) - 6, botA = g.lineTop(5) + 2, topB = g.lineTop(6) - 4, bot1 = g.lineTop(11) + 6;
  const box = (y0: number, y1: number, o: number, c = C.violet) => <div style={{position: 'absolute', left: X - 14, top: y0, width: W + 28, height: y1 - y0, borderRadius: 22, border: `4px solid ${rgba(c, 0.9)}`, opacity: o, boxSizing: 'border-box'}} />;
  return (
    <>
      <H at="3.76s" color={C.violet}>Several impl blocks</H>
      <RustCard x={X} y={Y} s={s} at="3.76s" code={TWO} />
      <Mark g={g} line={0} from={0} to={14} at="3.76s" c={C.violet} />
      <Mark g={g} line={6} from={0} to={14} at="3.76s" c={C.violet} />
      {fuse > 0 ? <div style={{position: 'absolute', left: X, top: botA - 2, width: W, height: topB - botA + 4, background: rgba(C.violet, 0.14 * fuse)}} /> : null}
      {S.on('5.36s') ? box(top0, lerp(botA, bot1, fuse), aO) : null}
      {S.on('7.20s') ? box(lerp(topB, top0, fuse), bot1, bO * (1 - fuse)) : null}
      <Cap at="9.72s" x={X} y={850} s={40} c={C.green} wt={700}>{'legal'}{S.on('13.12s') ? <span style={{opacity: e('13.12s', 12)}}>, and the same as one block</span> : null}</Cap>
      <Cap at="15.36s" x={X} y={920} s={36} c={C.dim}>no reason to split here</Cap>
    </>
  );
};
