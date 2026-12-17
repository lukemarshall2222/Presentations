// Scenes for section 0: Cold open (S0-1, S0-2)
import React from 'react';
import {C, FONT, rgba, In, Svg} from '../kit';
import {RustCard, TerminalCard} from '../rustkit';
import {Illus} from '../fx';
import {useP, lerp, clamp01, Lab, Cap, Tick, MS, U} from '../motifs';

// ---------------------------------------------------------------- S0-1 Two numbers that belong together
const AREA1 = `fn main() {
    let width1 = 30;
    let height1 = 50;

    println!(
        "The area of the rectangle is {} square pixels.",
        area(width1, height1)
    );
}

fn area(width: u32, height: u32) -> u32 {
    width * height
}`;

/** A gold bar lying on the floor: centre (cx, cy), length len, angle a (deg). */
const BarG: React.FC<{cx: number; cy: number; len: number; a: number; o: number; glow: number; label: string; side: 1 | -1}> = ({cx, cy, len, a, o, glow, label, side}) => {
  const r = (a * Math.PI) / 180;
  const lx = cx - side * 50 * Math.sin(r), ly = cy + side * 50 * Math.cos(r);
  return (
    <g opacity={o}>
      <g transform={`translate(${cx} ${cy}) rotate(${a})`}>
        {glow > 0 ? <rect x={-len / 2 - 8} y={-18} width={len + 16} height={36} rx={18} fill={rgba(C.gold, 0.25 * glow)} /> : null}
        <rect x={-len / 2} y={-10} width={len} height={20} rx={10} fill={C.gold} />
      </g>
      <text x={lx} y={ly + 11} textAnchor="middle" fill={C.gold} fontFamily={MS} fontSize={32} fontWeight={700}>{label}</text>
    </g>
  );
};

export const F01: React.FC = () => {
  const {S, e, l, pulse} = useP();
  const X = 90, Y = 100, s = 30;
  // the bars: dropped loose, swung into a corner on "together," and slid apart on "nothing"
  const drop1 = S.on('3.92s') ? S.sp('3.92s', 0, {damping: 11, stiffness: 140}) : 0;
  const drop2 = S.on('5.36s') ? S.sp('5.36s', 0, {damping: 11, stiffness: 140}) : 0;
  const j = e('15.52s', 26) * (1 - e('18.40s', 26));
  const glow = pulse('13.12s', 26);
  const FLOOR = 690;
  const b1 = {cx: lerp(1360, 1430, j), cy: FLOOR, a: 0};
  const b2 = {cx: lerp(1660, 1340, j), cy: lerp(FLOOR - 6, FLOOR - 150, j), a: lerp(-7, -90, j)};
  const ghost = clamp01((e('15.52s', 26) - 0.7) / 0.3) * (1 - l('18.40s', 12));
  return (
    <>
      <RustCard x={X} y={Y} s={s} at="0.80s" code={AREA1} hl={[
        {line: 1, at: '3.92s', from: 4, to: 20},
        {line: 2, at: '5.36s', from: 4, to: 21},
        {line: 10, at: '13.12s', from: 8, to: 18},
        {line: 10, at: '13.12s', d: 4, from: 20, to: 31},
      ]} />
      <Svg>
        {S.on('3.92s') ? <line x1={1240} y1={FLOOR + 12} x2={1850} y2={FLOOR + 12} stroke={rgba(C.slate, 0.45)} strokeWidth={3} /> : null}
        {ghost > 0 ? <rect x={1340} y={FLOOR - 300 - 2} width={30 * U} height={50 * U} fill={rgba(C.gold, 0.05)} stroke={C.gold} strokeWidth={3} strokeDasharray="12 10" opacity={ghost} /> : null}
        {drop1 > 0 ? <BarG {...b1} cy={b1.cy - (1 - drop1) * 420} len={30 * U} o={Math.min(1, drop1 * 2)} glow={glow} label="30" side={1} /> : null}
        {drop2 > 0 ? <BarG {...b2} cy={b2.cy - (1 - drop2) * 420} len={50 * U} o={Math.min(1, drop2 * 2)} glow={glow} label="50" side={-1} /> : null}
      </Svg>
      <Illus x={1620} y={FLOOR + 32} at="3.92s" />
      <TerminalCard x={X} y={770} s={28} at="6.72s" lines={[{t: 'The area of the rectangle is 1500 square pixels.', at: '7.92s'}]} />
      <Tick x={990} y={872} at="10.16s" s={52} />
      <Cap at="15.52s" x={1110} y={800} c={C.gold} s={36} wt={700}>two numbers that belong together</Cap>
      <Cap at="18.40s" x={1110} y={858} c={C.dim} s={34}>and nothing in the code says so</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S0-2 Title
const LESSONS: {t: string; c: string; at: string}[] = [
  {t: 'a struct', c: C.teal, at: '3.84s'},
  {t: 'printing it', c: C.green, at: '5.80s'},
  {t: 'methods', c: C.violet, at: '8.40s'},
  {t: 'associated functions', c: C.blue, at: '11.28s'},
];
export const F02: React.FC = () => {
  const {S, e} = useP();
  const CX = 330, CW = 1260, CY = 80, CH = 870;
  const solid = e('13.12s', 12);
  return (
    <>
      <In at={0} x={CX} y={CY} w={CW} h={CH} from="up">
        <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 22, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `3px solid ${rgba(C.slate, 0.7)}`, boxShadow: '0 24px 60px rgba(0,0,0,0.5)', boxSizing: 'border-box'}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 64, borderBottom: `2px solid ${rgba(C.slate, 0.5)}`, display: 'flex', alignItems: 'center', paddingLeft: 48, gap: 20}}>
            <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 6, color: C.slate}}>LESSON CARD</div>
            <div style={{flex: 1}} />
            <div style={{marginRight: 48, width: 120, height: 10, borderRadius: 5, background: rgba(C.slate, 0.35)}} />
          </div>
          <div style={{position: 'absolute', left: 64, top: 108, fontFamily: FONT, fontSize: 92, fontWeight: 800, color: C.text, lineHeight: 1.05}}>Print It, Then Teach It</div>
          <div style={{position: 'absolute', left: 66, top: 232, width: CW - 140, fontFamily: FONT, fontSize: 36, fontWeight: 500, color: C.dim, lineHeight: 1.25}}>Structs in Rust: from two loose numbers to a rectangle with methods</div>
          {LESSONS.map((r, i) => {
            const o = S.on(r.at) ? S.ease(r.at, 16) : 0;
            const top = 350 + i * 118;
            const fill = i === 0 ? solid : 0;
            return (
              <div key={i} style={{position: 'absolute', left: 64, right: 64, top, height: 118, borderTop: `2px solid ${rgba(C.slate, 0.35)}`, display: 'flex', alignItems: 'center', gap: 30}}>
                <div style={{width: 50, height: 50, borderRadius: 8, border: `4px solid ${o > 0 ? r.c : rgba(C.slate, 0.6)}`, background: rgba(r.c, 0.12 * o + 0.88 * fill), boxSizing: 'border-box', flexShrink: 0}} />
                <div style={{width: 64, height: 64, borderRadius: 32, background: rgba(r.c, 0.18 * o), border: `3px solid ${o > 0 ? r.c : rgba(C.slate, 0.4)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MS, fontSize: 34, fontWeight: 700, color: o > 0 ? r.c : rgba(C.slate, 0.6), flexShrink: 0, transform: `scale(${0.8 + 0.2 * o})`}}>{i + 1}</div>
                <div style={{fontFamily: FONT, fontSize: 48, fontWeight: 700, color: C.text, opacity: o, clipPath: `inset(0 ${(1 - o) * 100}% 0 0)`}}>{r.t}</div>
              </div>
            );
          })}
        </div>
      </In>
      <Illus x={CX + CW - 200} y={CY + CH + 14} at={0} />
      {/* row 4's bottom rule */}
      {S.on(0) ? <div style={{position: 'absolute', left: CX + 64, width: CW - 128, top: CY + 350 + 4 * 118, height: 2, background: rgba(C.slate, 0.35)}} /> : null}
    </>
  );
};
