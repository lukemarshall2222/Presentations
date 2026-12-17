// Scenes for section 5: Outro (S5-1 The rules of references, S5-2 Checked before it runs)
import React from 'react';
import {C, FONT, Svg, useS, rgba} from '../kit';
import {Illus} from '../fx';
import {Lab, Heap, MS, lerp, Bike, Fob, Dock, Mo} from '../motifs';

// ---------------------------------------------------------------- S5-1 The rules of references
const ENAMEL = '#1c2740', CREAM = '#efe8d6';
export const F16: React.FC = () => {
  const S = useS();
  const PX = 300, PY = 200, PW = 1320, PH = 760;
  const plate = S.ease('1.28s', 18);
  const r1 = S.ease('3.44s', 14), p1 = S.ease('5.04s', 14), p2 = S.ease('7.84s', 14), bar = S.ease('10.24s', 12);
  const r2 = S.ease('12.52s', 14), p3 = S.ease('15.12s', 22);
  const tagAt = (k: number) => S.ease('7.84s', 12, k * 4);
  return (
    <>
      {plate > 0 ? (
        <div style={{opacity: plate, transform: `translateY(${(1 - plate) * 30}px)`}}>
          {/* the post */}
          <div style={{position: 'absolute', left: 940, top: PY + PH - 10, width: 40, height: 1000 - (PY + PH - 10), background: `linear-gradient(90deg, ${C.panel2}, #3a404d, ${C.panel2})`, borderRadius: 6, border: `2px solid ${C.slate}`}} />
          <div style={{position: 'absolute', left: PX, top: PY, width: PW, height: PH, boxSizing: 'border-box', borderRadius: 34, background: ENAMEL, border: `8px solid ${CREAM}`, boxShadow: `inset 0 0 0 6px ${ENAMEL}, inset 0 0 0 9px ${rgba(CREAM, 0.5)}, 0 24px 60px rgba(0,0,0,0.6)`}}>
            {[[28, 28], [PW - 44, 28], [28, PH - 44], [PW - 44, PH - 44]].map(([x, y], k) => <div key={k} style={{position: 'absolute', left: x, top: y, width: 14, height: 14, borderRadius: 7, background: rgba(CREAM, 0.7)}} />)}
            <div style={{position: 'absolute', left: 0, right: 0, top: 40, textAlign: 'center', fontFamily: FONT, fontSize: 56, fontWeight: 800, color: CREAM, letterSpacing: 1}}>the rules of references</div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 128, height: 3, background: rgba(CREAM, 0.35)}} />
            {r1 > 0 ? <div style={{position: 'absolute', left: 80, right: 80, top: 160, opacity: r1, fontFamily: FONT, fontSize: 40, fontWeight: 700, color: CREAM, lineHeight: 1.25}}>
              <span style={{color: C.gold, fontFamily: MS}}>1 </span>At any time: one mutable reference, or any number of immutable ones.</div> : null}
            {r2 > 0 ? <div style={{position: 'absolute', left: 80, right: 80, top: 478, opacity: r2, fontFamily: FONT, fontSize: 40, fontWeight: 700, color: CREAM, lineHeight: 1.25}}>
              <span style={{color: C.gold, fontFamily: MS}}>2 </span>A reference must always be valid.</div> : null}
          </div>
          <Illus x={PX + PW + 20} y={PY + 10} />
        </div>
      ) : null}
      <Svg>
        {/* rule 1, left: one &mut fob on a bike */}
        {p1 > 0 ? <g opacity={p1}>
          <Bike x={620} y={PY + 410} k={1.5} c={CREAM} />
          <Fob x={760} y={PY + 330 - (1 - p1) * 30} t="&mut" />
        </g> : null}
        {/* rule 1, right: three & tags round one bike */}
        {p2 > 0 ? <g>
          <Bike x={1280} y={PY + 410} k={1.5} c={CREAM} />
          {[[-150, -70], [0, -120], [150, -70]].map(([dx, dy], k) => (
            <g key={k} opacity={tagAt(k)}>
              <rect x={1280 + dx - 32} y={PY + 410 + dy - 24 - (1 - tagAt(k)) * 20} width={64} height={46} rx={18} fill={rgba(C.violet, 0.2)} stroke={C.violet} strokeWidth={3} />
              <text x={1280 + dx} y={PY + 410 + dy + 8 - (1 - tagAt(k)) * 20} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={700} fontSize={28} fill={C.violet}>&amp;</text>
            </g>
          ))}
        </g> : null}
        {bar > 0 ? <rect x={954} y={PY + 280 + (1 - bar) * 80} width={12} height={180 * bar} rx={6} fill={C.red} /> : null}
        {/* rule 2: a & line that ends at the dock */}
        {p3 > 0 ? <g>
          <rect x={560 - 34} y={PY + 620 - 24} width={68} height={48} rx={18} fill={rgba(C.violet, 0.2)} stroke={C.violet} strokeWidth={3} />
          <text x={560} y={PY + 620 + 9} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={700} fontSize={30} fill={C.violet}>&amp;</text>
          <line x1={600} y1={PY + 620} x2={lerp(600, 1150, p3)} y2={PY + 620} stroke={C.violet} strokeWidth={6} strokeLinecap="round" />
          <Dock x={1180} y={PY + 690} k={0.8} lamp={p3 >= 1 ? C.green : null} />
          <Bike x={1240} y={PY + 664} k={0.9} c={CREAM} />
          {p3 >= 1 ? <line x1={1150} y1={PY + 592} x2={1150} y2={PY + 648} stroke={C.violet} strokeWidth={6} strokeLinecap="round" /> : null}
        </g> : null}
      </Svg>
    </>
  );
};

// ---------------------------------------------------------------- S5-2 Checked before it runs
const LOG: {code: string; t: React.ReactNode}[] = [
  {code: 'E0596', t: <>change through <Mo c={C.violet}>&amp;</Mo></>},
  {code: 'E0499', t: <>two <Mo c={C.violet}>&amp;mut</Mo> at once</>},
  {code: 'E0502', t: <><Mo c={C.violet}>&amp;</Mo> and <Mo c={C.violet}>&amp;mut</Mo> together</>},
  {code: 'E0106', t: <>reference to a dropped value</>},
];
export const F17: React.FC = () => {
  const S = useS();
  const end = S.ease('22.36s', 10);
  const LX = 380, LY = 300, LW = 1160, ROW = 72;
  const unroll = S.ease('0.96s', 22);
  const head = S.ease('3.12s', 14);
  const more = S.ease('8.72s', 14);
  const whole = S.ease('12.88s', 16);
  const title = S.ease('22.36s', 18, 6);
  return (
    <>
      <div style={{opacity: 1 - end}}>
        {head > 0 ? (
          <div style={{position: 'absolute', left: LX, top: 170, opacity: head, fontFamily: FONT, fontSize: 52, fontWeight: 800, color: C.text}}>
            All refused when compiling<span style={{opacity: more, color: C.green}}>, by the borrow checker</span>
          </div>
        ) : null}
        {unroll > 0 ? (
          <div style={{position: 'absolute', left: LX, top: LY, width: LW, height: 40 + 4 * ROW * unroll, overflow: 'hidden', borderRadius: 8, background: '#22262e',
            borderLeft: `6px dotted ${rgba(C.slate, 0.5)}`, borderRight: `6px dotted ${rgba(C.slate, 0.5)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}}>
            {LOG.map((l, i) => {
              const p = S.ease('0.96s', 10, 8 + i * 10);
              return (
                <div key={i} style={{position: 'absolute', left: 40, right: 40, top: 20 + i * ROW, height: ROW, display: 'flex', alignItems: 'center', borderBottom: `1px solid ${rgba(C.slate, 0.25)}`, opacity: p}}>
                  <span style={{fontFamily: MS, fontSize: 32, fontWeight: 700, color: C.gold, width: 170}}>{l.code}</span>
                  <span style={{fontFamily: FONT, fontSize: 34, fontWeight: 600, color: C.text, flex: 1}}>{l.t}</span>
                  <span style={{fontFamily: MS, fontSize: 30, fontWeight: 700, color: C.red}}>refused</span>
                </div>
              );
            })}
          </div>
        ) : null}
        {unroll > 0 ? <Illus x={LX + LW + 20} y={LY + 10} t="illustration" /> : null}
        {S.on('5.36s') ? <Lab x={LX} y={LY + 40 + 4 * ROW + 16} s={32} c={C.dim} o={S.ease('5.36s', 12)}>not at run time</Lab> : null}
        {whole > 0 ? (
          <div style={{opacity: whole}}>
            <Heap x={960 - 175} y={760} cw={70} h={70} s={36} idx={false} />
            <Svg><path d={`M ${785 + 4} 848 v 14 H ${785 + 346} v -14`} fill="none" stroke={C.violet} strokeWidth={4} /></Svg>
            <Lab x={460} y={880} w={1000} center s={34} wt={700} c={C.violet}>every reference so far: a whole value</Lab>
          </div>
        ) : null}
      </div>
      {title > 0 ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 410, textAlign: 'center', opacity: title, transform: `scale(${0.9 + 0.1 * title})`, fontFamily: FONT, fontSize: 140, fontWeight: 800, color: C.green}}>Borrow, Don't Take</div>
      ) : null}
    </>
  );
};
