// Scenes for section 7: Outro
import React from 'react';
import {C, FONT, rgba, useS, H, Svg} from '../kit';
import {Illus} from '../fx';
import {Legend, STag, Grid, Coin, GoldLine, RoverTop, Cond, txt, lerp, clamp01, smooth, stip, flipDeg} from '../motifs';
import type {GCol, GRow} from '../motifs';

// ---------------------------------------------------------------- F29 · Recap
const PW = 1000, PH = 600;
const Plate: React.FC<{n: number; cx: number; cy: number; sc: number; o: number; children?: React.ReactNode}> = ({n, cx, cy, sc, o, children}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: cx - PW / 2, top: cy - PH / 2, width: PW, height: PH, opacity: o, transform: `scale(${sc})`, transformOrigin: '50% 50%'}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: C.panel2, border: `2px solid ${C.line}`, boxShadow: '0 18px 44px rgba(0,0,0,0.4)'}} />
    <div style={{position: 'absolute', inset: 12, border: `1.5px solid ${rgba(C.dim, 0.35)}`, borderRadius: 4}} />
    <div style={{position: 'absolute', left: 30, top: 22, ...txt(28, 800, C.gold), letterSpacing: 2}}>PLATE {n}</div>
    {children}
  </div>
);
export const F29: React.FC = () => {
  const S = useS();
  const cover = S.on('0.88s') ? S.lin('0.88s', 12) : 0;
  const open = S.on('s1') ? smooth(S.lin('s1', 20)) : 0;
  const lay = S.on('s4') ? smooth(S.lin('s4', 24)) : 0;
  // plate i: solo in the open atlas, then to its slot on the one map sheet
  const solo = {x: 960, y: 580};
  const slot = (i: number) => ({x: 130 + 240 + i * 500, y: 450});
  const ins = ['s1', 's2', 's3'];
  const plate = (i: number) => {
    const inA = S.on(ins[i]) ? S.lin(ins[i], 12) : 0;
    const outA = i < 2 && S.on(ins[i + 1]) ? S.lin(ins[i + 1], 10) : 0;
    const shown = i === 2 ? inA : inA * (1 - outA);
    const o = Math.max(shown * (1 - lay), lay * (S.on(ins[i]) ? 1 : 0));
    const dx = (1 - inA) * 80 - outA * 80;
    const s = slot(i);
    const fromX = i === 2 ? solo.x : s.x, fromY = i === 2 ? solo.y : s.y;
    const cx = lay > 0 ? lerp(fromX, s.x, i === 2 ? lay : 1) : solo.x + dx;
    const cy = lay > 0 ? lerp(fromY, s.y, i === 2 ? lay : 1) : solo.y;
    const sc = lay > 0 ? (i === 2 ? lerp(1, 0.48, lay) : 0.48) : 1;
    return {cx, cy, sc, o: lay > 0 && i < 2 ? lay : o};
  };
  const p1 = plate(0), p2 = plate(1), p3 = plate(2);
  const lit = (i: number) => S.on('12.88s', i * 6) ? Math.sin(Math.PI * clamp01(S.lin('12.88s', 14, i * 6))) : 0;
  const hatchP = S.on('16.68s') ? S.lin('16.68s', 10) : 0, stipP = S.on('19.60s') ? S.lin('19.60s', 10) : 0;
  const cols: GCol[] = [{w: 200, t: 'outputs', c: C.text}, {w: 170, t: 'Cond', sub: true}, {w: 170, t: 'Beh', sub: true}, {w: 200, t: 'Old State'}, {w: 200, t: 'New State'}];
  const rows: GRow[] = [
    {cells: ['B1', 'T', 'B', 'Start', 'B1']},
    {cells: ['B5', 'T', 'B', 'B1', 'B5']},
    {cells: ['B1', 'T', 'B', 'B5', 'B1']},
    ...(S.on('30.24s') ? [{cells: ['', <Cond k="T" s={24} c={C.red}>B5 fails</Cond>, '', 'B5', <span style={{color: C.red}}>?</span>], dash: S.lin('30.24s', 10), c: C.red, at: '30.24s'} as GRow] : []),
  ];
  const LX = 1660;
  return (
    <>
      <H color={C.gold} at={0}>Recap</H>
      {/* the open atlas behind the plates, until they lie on one map sheet */}
      {open > 0 && lay < 1 ? (
        <div style={{position: 'absolute', left: 380, top: 250, width: 1160, height: 660, opacity: open * (1 - lay), borderRadius: 14, background: '#1a2140', border: `2px solid ${C.line}`}}>
          <div style={{position: 'absolute', left: 579, top: 10, bottom: 10, width: 2, background: rgba(C.dim, 0.4)}} />
        </div>
      ) : null}
      {/* the closed atlas, opening */}
      {cover > 0 && open < 1 ? (
        <div style={{position: 'absolute', left: 960, top: 250, width: 580, height: 660, perspective: 1600, opacity: cover}}>
          <div style={{position: 'absolute', left: -290, top: 0, width: 580, height: 660, boxSizing: 'border-box', transformOrigin: '0% 50%', transform: `rotateY(${-170 * open}deg)`, backfaceVisibility: 'hidden', borderRadius: 14, background: '#2a2246', border: `3px solid ${C.gold}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}}>
            <div style={{position: 'absolute', inset: 22, border: `2px solid ${rgba(C.gold, 0.6)}`, borderRadius: 8}} />
            <div style={{position: 'absolute', inset: 32, border: `1px solid ${rgba(C.gold, 0.4)}`, borderRadius: 6}} />
            <svg width={580} height={660} style={{position: 'absolute', left: 0, top: 0}}>
              <g transform="translate(290,330)" stroke={C.gold} strokeWidth={3} fill="none">
                <circle r={90} /><circle r={60} opacity={0.6} />
                <path d="M0,-130 L16,-16 L0,0 L-16,-16 Z M0,130 L16,16 L0,0 L-16,16 Z M-130,0 L-16,-16 L0,0 L-16,16 Z M130,0 L16,-16 L0,0 L16,16 Z" fill={rgba(C.gold, 0.25)} />
              </g>
            </svg>
          </div>
        </div>
      ) : null}
      <Illus x={1300} y={200} at="0.88s" />
      {/* the one map sheet */}
      {lay > 0 ? (
        <div style={{position: 'absolute', left: 100, top: 230, width: 1720, height: 770, opacity: lay, borderRadius: 12, background: '#1a2140', border: `2px solid ${C.line}`}}>
          <div style={{position: 'absolute', inset: 12, border: `1.5px solid ${rgba(C.dim, 0.3)}`, borderRadius: 6}} />
        </div>
      ) : null}
      {S.on('35.52s') ? <div style={{position: 'absolute', left: LX + 12, top: 244, width: 1820 - 14 - LX - 12, height: 742, borderRadius: 6, opacity: S.lin('35.52s', 14), ...stip(1)}} /> : null}
      <Plate n={1} {...p1}>
        <Coin x={500} y={290} r={170} name="capability" rot={S.on('7.28s') ? flipDeg(S, '7.28s', 20) : 0} />
        {S.on('10.08s') ? <div style={{position: 'absolute', left: 0, width: PW, top: 500, textAlign: 'center', opacity: S.lin('10.08s', 10), ...txt(36, 600, C.text), fontStyle: 'italic'}}>one capability, two sides</div> : null}
      </Plate>
      <Plate n={2} {...p2}>
        <Legend x={170} y={80} w={660} s={30} gap={12} pad={20} rows={[
          {f: 'T', lit: lit(0), lines: [{t: "what's wanted"}], side: S.on('22.56s') ? <div style={{marginTop: 6, opacity: S.lin('22.56s', 10)}}><STag v="how it'll be judged" s={24} lit={1 - S.lin('22.56s', 20, 10)} /></div> : null},
          {f: 'A', lit: lit(1), lines: [{t: '(:) the robot decides', fill: 'stip', fillP: stipP}]},
          {f: 'P', lit: lit(2)},
          {f: 'E', lit: lit(3), lines: [{t: 'every option must work', fill: 'hatch', fillP: hatchP}]},
        ]} />
      </Plate>
      <Plate n={3} {...p3}>
        <Grid x={30} y={90} cols={cols} rows={rows} groups={[{a: 1, n: 2, t: 'inputs', c: C.slate, at: '27.04s'}, {a: 3, n: 2, t: 'states', c: C.gold, at: '29.28s'}]} colAt={['28.04s', '28.48s', '28.48s', '29.28s', '29.28s']} headH={56} rowH={62} groupH={50} s={28} />
      </Plate>
      {lay > 0 ? ['two sides of one capability', 'four facets', 'where the gaps show'].map((t, i) => <div key={i} style={{position: 'absolute', left: slot(i).x - 240, width: 480, top: 612, textAlign: 'center', opacity: S.lin('s4', 12, 12), ...txt(30, 700, C.text)}}>{t}</div>) : null}
      {lay > 0 ? <Svg><GoldLine x={LX} y1={250} y2={980} p={lay} w={6} /></Svg> : null}
      {S.on('32.32s') ? (
        <div style={{position: 'absolute', left: 160, top: 700, width: 1440, padding: '18px 0', borderRadius: 12, background: rgba(C.green, 0.14), border: `3px solid ${C.green}`, textAlign: 'center', opacity: S.lin('32.32s', 10)}}>
          <div style={{...txt(42, 800, C.green)}}>Say what it must achieve,</div>
          <div style={{...txt(42, 800, C.green), opacity: S.on('33.28s') ? S.lin('33.28s', 10) : 0}}>and stop where the robot decides</div>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- F30 · Title card
export const F30: React.FC = () => {
  const S = useS();
  const LX = 1300;
  const card = S.on('0.56s') ? S.lin('0.56s', 12) : 0;
  const line = S.on('s1') ? S.ease('s1', 16) : 0;
  return (
    <>
      {card > 0 ? (
        <div style={{position: 'absolute', left: 260, top: 390, width: 940, height: 300, opacity: card, transform: `translateY(${(1 - card) * 14}px)`, borderRadius: 6, background: C.panel2, border: `3px solid ${C.gold}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}}>
          <div style={{position: 'absolute', inset: 14, border: `1.5px solid ${rgba(C.gold, 0.7)}`, borderRadius: 3}} />
          <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(80, 800, C.text), letterSpacing: 1}}>Where the Spec Ends</div>
        </div>
      ) : null}
      <Illus x={260} y={340} at="0.56s" />
      {line > 0 ? <div style={{position: 'absolute', left: LX + 14, top: 150, width: 1920 - LX - 14, height: 860, opacity: line, ...stip(0.8)}} /> : null}
      <Svg>
        <GoldLine x={LX} y1={150} y2={1010} p={line} w={6} />
        {S.on('3.52s') ? <RoverTop x={LX + 80} y={540} s={1.3} c={C.blue} o={S.lin('3.52s', 8)} /> : null}
      </Svg>
    </>
  );
};
