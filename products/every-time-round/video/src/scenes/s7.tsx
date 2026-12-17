// Scenes for section 7: A for loop (S7-1 … S7-4)
import React from 'react';
import {whiteBalance} from '@remotion/effects/white-balance';
import {C, FONT, MONO, rgba, useS, In, H, Svg} from '../kit';
import {Term} from '../creusot';
import {Fx, Illus} from '../fx';
import {Panel, ColBox, cg, txt, lerp, clamp01, Cap, SignalBox, REQ_EXACT, ENS, INV1, INV2, WHILE} from '../motifs';

const INV_PROD = '#[invariant(sum@ == produced.len() * (produced.len() + 1) / 2)]';
const INV_DIV2 = '#[invariant(sum@ * 2 == produced.len() * (produced.len() + 1))]';
const FOR5 = ['let mut sum = 0;', 'for i in 1..=n {', '    sum += i;', '}', 'sum'];
const BRASS = '#d7b46a';

/** The tablet instrument (illustration): a slate cabinet with a slot on top and a window of numbered tablets. */
const Instrument: React.FC<{x: number; y: number; tabs: string[]; slot?: React.ReactNode; slotC?: string; plate?: React.ReactNode; plateGlow?: number; o?: number}> = ({x, y, tabs, slot, slotC = C.dim, plate, plateGlow = 0, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 300, height: 380, opacity: o}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 20, background: 'linear-gradient(180deg, #4a5160, #353b47)', border: `3px solid ${C.slate}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}} />
    <div style={{position: 'absolute', left: 40, top: 26, width: 220, height: 50, borderRadius: 10, background: '#0b0c10', border: `2px solid ${rgba(C.slate, 0.8)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(28, 700, slotC, true)}}>{slot}</div>
    <div style={{position: 'absolute', left: 60, top: 96, width: 180, height: plate ? 150 : 250, borderRadius: 12, background: '#1a1d23', border: `2px solid ${rgba(C.slate, 0.6)}`, overflow: 'hidden'}}>
      {tabs.map((t, i) => (
        <div key={t + i} style={{position: 'absolute', left: 30, top: 14 + i * 44, width: 120, height: 36, borderRadius: 18, background: BRASS, border: '2px solid #8a6d2e', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(24, 800, '#2a2110', true)}}>{t}</div>
      ))}
    </div>
    {plate ? (
      <div style={{position: 'absolute', left: 16, top: 262, width: 268, borderRadius: 10, background: rgba('#efe9dc', 0.9 + 0.1 * plateGlow), border: `3px solid ${plateGlow > 0 ? C.gold : '#8a6d2e'}`, padding: '8px 12px', boxSizing: 'border-box', boxShadow: plateGlow > 0 ? `0 0 ${30 * plateGlow}px ${rgba(C.gold, 0.8)}` : undefined, ...txt(22, 700, '#2a2d35'), whiteSpace: 'normal', textAlign: 'center'}}>{plate}</div>
    ) : null}
  </div>
);
const Tablet: React.FC<{x: number; y: number; t: string; o?: number}> = ({x, y, t, o = 1}) => (
  <div style={{position: 'absolute', left: x - 60, top: y - 18, width: 120, height: 36, borderRadius: 18, background: BRASS, border: '2px solid #8a6d2e', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: o, ...txt(24, 800, '#2a2110', true)}}>{t}</div>
);

// ---------------------------------------------------------------- S7-1
export const F20: React.FC = () => {
  const S = useS();
  const PX = 100, PY = 260, PS = 32;
  const g = cg(PX, PY, PS);
  const lift = S.on('11.24s') ? S.ease('11.24s', 24) : 0;
  const IX = 820, IY = 330;
  const after = S.on('19.76s');
  const noI = S.on('21.92s') ? S.lin('21.92s', 12) : 0;
  const PL = 1290, PLY = 380;
  return (
    <>
      <H color={C.blue} at="0.20s">A for loop</H>
      <Panel x={PX} y={PY} w={560} s={PS} lines={FOR5.map(t => ({t, m: 'c', typed: S.on('2.08s') ? S.lin('2.08s', 26) : 0}))} />
      {S.on('5.08s') ? <ColBox g={g} line={2} a={10} b={13} c={C.gold} kind="under" o={S.lin('5.08s', 8)} /> : null}
      {/* 1..=n lifts out into the tablet instrument */}
      {lift > 0 && lift < 1 ? <div style={{position: 'absolute', left: lerp(g.col(9), IX + 90, lift), top: lerp(g.line(2), IY + 30, lift), ...txt(PS, 700, C.gold, true), lineHeight: `${g.lh}px`}}>1..=n</div> : null}
      {S.on('11.24s') ? (
        <div style={{opacity: S.lin('11.24s', 12, 14)}}>
          <Instrument x={IX} y={IY} tabs={after ? [] : ['1', '2', '3', '…', 'n']} slot={after ? 'None' : '1..=n'} slotC={after ? C.red : C.gold} />
          <Illus x={IX} y={IY + 400} />
        </div>
      ) : null}
      <In at="13.36s" x={IX - 120} y={IY - 104} w={540} from="down">
        <div style={{textAlign: 'center'}}>
          <div style={{...txt(30, 700, C.text, true)}}>(1..=n).next()</div>
          <div style={{...txt(26, 600, C.dim), fontStyle: 'italic'}}>hands out the next value, or None</div>
        </div>
      </In>
      {/* the invariant's plate, with a slot for i */}
      <In at="15.96s" x={PL} y={PLY} w={480} from="left">
        <div style={{borderRadius: 14, border: `3px solid ${C.teal}`, background: '#123a36', padding: '18px 22px', display: 'flex', alignItems: 'center', gap: 18}}>
          <span style={{...txt(30, 700, '#bdeee7')}}>invariant about</span>
          <span style={{width: 90, height: 56, borderRadius: 10, border: `3px dashed ${noI > 0 ? C.red : C.teal}`, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', ...txt(30, 700, C.dim, true)}}>i ?</span>
        </div>
      </In>
      <In at="18.12s" out="19.76s" x={PL} y={PLY + 120} w={480} from="up"><div style={{...txt(30, 700, C.text)}}>before the first pass: <span style={{color: C.dim}}>no tablet drawn yet</span></div></In>
      <In at="19.76s" x={PL} y={PLY + 120} w={480} from="up"><div style={{...txt(30, 700, C.text), whiteSpace: 'normal'}}>after the last pass: <span style={{color: C.red, fontFamily: MONO}}>None</span></div></In>
      {noI > 0 ? (
        <Svg>
          <rect x={IX + 32} y={IY + 18} width={236} height={66} rx={14} fill="none" stroke={C.red} strokeWidth={3} strokeDasharray="8 6" opacity={noI} />
          <path d={`M${IX + 270},${IY + 52} C${IX + 380},${IY + 60} ${PL + 200},${PLY + 140} ${PL + 350},${PLY + 90}`} fill="none" stroke={rgba(C.red, 0.6)} strokeWidth={3} strokeDasharray="8 6" opacity={noI} />
        </Svg>
      ) : null}
      <Cap at="21.92s" y={860} x={1150} w={700} s={40} c={C.red}>no i</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S7-2
export const F21: React.FC = () => {
  const S = useS();
  const IX = 120, IY = 300;
  const draws = ['10.60s', '11.40s', '12.20s'];
  const landed = draws.filter(k => S.on(k, 18)).length;
  const HX = 860, HY = 430, HR = 200; // the hoop
  const slots = [{x: HX - 130, y: HY + 120}, {x: HX, y: HY + 160}, {x: HX + 130, y: HY + 120}];
  const seq = landed === 0 ? '[]' : `[${['1', '2', '3'].slice(0, landed).join(', ')}]`;
  const PX = 100, PY = 720, PS = 26;
  const g = cg(PX, PY, PS);
  const inv1h = S.on('24.72s') ? S.ease('24.72s', 14) : 0;
  const glow = S.on('37.60s') ? Math.sin(Math.PI * clamp01(S.lin('37.60s', 20))) : 0;
  const pl = g.line(2) - g.lh * (1 - inv1h); // the produced line moves down as INV1 opens above it
  const cnt = {x: 1200, y: 420};
  return (
    <>
      <H color={C.teal} at="0.20s">produced</H>
      <Instrument x={IX} y={IY} tabs={['1', '2', '3', '…', 'n'].slice(landed)} slot={landed ? String(landed) : '1..=n'} slotC={C.gold}
        plate={S.on('34.44s') ? <span>range <span style={{fontFamily: MONO}}>1..=n</span>: hands out only <span style={{fontFamily: MONO}}>1 … n</span></span> : undefined} plateGlow={glow} />
      <Illus x={IX} y={IY - 50} />
      {/* the hoop */}
      {S.on('4.16s') ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('4.16s', 12)}}>
          <Svg>
            <ellipse cx={HX} cy={HY} rx={HR} ry={HR * 0.85} fill="none" stroke={C.teal} strokeWidth={10} />
          </Svg>
          <div style={{position: 'absolute', left: HX - 100, top: HY - HR * 0.85 - 60, width: 200, textAlign: 'center', ...txt(34, 800, C.teal, true)}}>produced</div>
          {S.on('9.68s') ? <div style={{position: 'absolute', left: HX - 160, top: HY - 40, width: 320, textAlign: 'center', ...txt(40, 700, C.text, true)}}>{seq}</div> : null}
        </div>
      ) : null}
      {draws.map((k, i) => {
        if (!S.on(k)) return null;
        const p = S.ease(k, 18);
        const x = lerp(IX + 150, slots[i].x, p), y = lerp(IY + 50, slots[i].y, p) - 120 * Math.sin(Math.PI * p);
        return <Tablet key={k} x={x} y={y} t={String(i + 1)} />;
      })}
      {S.on('16.88s') ? (
        <div style={{position: 'absolute', left: slots[2].x + 70, top: slots[2].y - 10, ...txt(30, 700, C.gold), fontStyle: 'italic', opacity: S.lin('16.88s', 10)}}>= the last <span style={{fontFamily: MONO}}>i</span></div>
      ) : null}
      <In at="13.20s" x={cnt.x} y={cnt.y - 30} w={600} from="left"><div style={{...txt(36, 700, C.teal, true)}}>produced.len() = 3</div><div style={{...txt(28, 600, C.dim), fontStyle: 'italic', marginTop: 6}}>the number of passes so far</div></In>
      {/* the invariant, in the for loop */}
      {S.on('s1') ? (
        <div style={{opacity: S.lin('s1', 10)}}>
          <Panel x={PX} y={PY} w={1100} s={PS} lines={[
            {t: INV1, m: 'h', h: inv1h, o: 0.5},
            {t: INV_PROD, m: 'h', typed: S.on('19.36s') ? S.lin('19.36s', 30) : 0},
            {t: 'for i in 1..=n {', m: 'c'}, {t: '    sum += i;', m: 'c'}, {t: '}', m: 'c'},
          ]} />
        </div>
      ) : null}
      {S.on('27.20s') ? <div style={{position: 'absolute', left: g.col(0) - 4, top: g.line(1) + g.lh / 2 - 2, width: (INV1.length * g.cw + 8) * S.ease('27.20s', 12), height: 4, background: C.red}} /> : null}
      {S.on('22.80s') ? (
        <Svg>
          {/* from the top of produced.len(), right along the gap above its line, out of the panel's top edge at x 1160,
              then up the clear area right of the hoop to the counter's underside (below the caption) */}
          <path d={(() => { const x0 = g.col(27), ry = pl - g.lh * 0.5 * inv1h - 4; return `M${x0},${pl + 4} Q${x0},${ry} ${x0 + 14},${ry} H1130 Q1160,${ry} 1160,${ry - 30} C1160,620 1400,600 1400,492`; })()} fill="none" stroke={C.teal} strokeWidth={3} pathLength={1} strokeDasharray={`${S.ease('22.80s', 16)} 1`} />
        </Svg>
      ) : null}
      {S.on('29.44s') ? (
        <>
          <Svg>
            <path d={`M${PX + 1120},${g.line(3) + 6} h16 V${g.line(5) + g.lh - 6} h-16`} fill="none" stroke={C.blue} strokeWidth={4} opacity={S.lin('29.44s', 10)} />
          </Svg>
          <div style={{position: 'absolute', left: PX + 1150, top: g.line(4) - 4, ...txt(30, 700, C.blue), opacity: S.lin('29.44s', 10)}}>scope of <span style={{fontFamily: MONO}}>i</span></div>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S7-3 (white-balance)
export const F22: React.FC = () => {
  const S = useS();
  const s = 34, X = 100, Y = 400, cw = s * 0.6, lh = s * 1.45;
  const x0 = X + 2 + s * 1.1, y0 = Y + 2 + s * 0.5;
  const mv = S.on('7.20s') ? S.ease('7.20s', S.at('12.80s') - S.at('7.20s') - 6) : 0;
  const Ls = '#[invariant(sum@', Ms = ' == produced.len() * (produced.len() + 1)', Es = ')]';
  const tokCol = lerp(57, 16, mv), mCol = lerp(16, 20, mv);
  const tok = mv > 0.5 ? ' * 2' : ' / 2';
  const span = (t: string, col: number, dy = 0, c = C.teal) => <div style={{position: 'absolute', left: x0 + col * cw, top: y0 + dy, ...txt(s, 700, c, true), lineHeight: `${lh}px`, whiteSpace: 'pre'}}>{t}</div>;
  const wbOn = S.on('14.00s') && !S.on('16.48s');
  const wb = S.on('14.00s') ? S.lin('14.00s', 60) : 0;
  const lamp = S.on('17.60s') ? 'green' : S.on('3.84s') ? 'red' : 'off';
  return (
    <>
      <H color={C.teal} at="0.20s">One more wrinkle</H>
      <SignalBox x={1460} y={560} s={0.9} lamps={[lamp]} at="0.16s" />
      <div style={{position: 'absolute', left: X, top: Y, width: 1400, height: lh + s + 4, borderRadius: 16, background: '#111318', border: `2px solid ${C.line}`, boxSizing: 'border-box'}}>
        <div style={{position: 'absolute', left: s * 0.35, top: s * 0.5 + lh * 0.12, width: s * 0.22, height: lh * 0.76, borderRadius: 3, background: C.teal}} />
      </div>
      <div>
        {span(Ls, 0)}
        {span(Ms, mCol)}
        {span(tok, tokCol, -80 * Math.sin(Math.PI * mv), mv > 0 && mv < 1 ? C.gold : C.teal)}
        {span(Es, 61)}
      </div>
      {S.on('5.76s') && !S.on('7.20s') ? <div style={{position: 'absolute', left: x0 + 58 * cw, top: y0 + lh * 0.88, width: 3 * cw * S.ease('5.76s', 8), height: 4, background: C.red}} /> : null}
      {/* the old line laid over the new one, its cool cast lifted */}
      {wbOn ? (
        <Fx x={X} y={Y - 100} w={1400} h={200} effects={[whiteBalance({temperature: Math.max(-1, Math.min(1, -0.95 * (1 - wb))), tint: 0})]}>
          <div style={{position: 'absolute', left: x0 - X, top: y0 - Y + 10 + 70 * wb, ...txt(s, 700, C.teal, true), lineHeight: `${lh}px`, whiteSpace: 'pre', opacity: 1 - wb, background: rgba('#c8d3dc', 0.16), borderRadius: 6}}>{INV_PROD}</div>
        </Fx>
      ) : null}
      <In at="14.00s" x={X} y={Y + 120} w={1200} from="fade"><div style={{...txt(30, 600, C.dim), fontStyle: 'italic'}}>the same fact, with no division in it</div></In>
      <Cap at="19.12s" y={720} x={100} w={1300} left s={36}>a normal part of working with automatic provers</Cap>
      <Cap at="26.64s" y={800} x={100} w={1300} left s={36} c={C.gold}>true but won't prove? say it another way</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S7-4
export const F23: React.FC = () => {
  const S = useS();
  const swap = S.on('3.84s') ? S.ease('3.84s', 14) : 0;
  const roll = S.on('6.00s') ? S.ease('6.00s', 22) : 0;
  const close = S.on('6.00s', 22) ? S.ease('6.00s', 12, 22) : 0;
  const lit = S.on('2.48s') ? rgba(C.violet, 0.2 * S.lin('2.48s', 10)) : undefined;
  const wagonBg = S.on('6.00s') ? rgba(C.blue, 0.18) : undefined;
  const lines = [
    {t: REQ_EXACT, m: 'k', bg: lit}, {t: ENS, m: 'k', bg: lit},
    {t: WHILE[0], m: 'c'}, {t: WHILE[1], m: 'c'},
    {t: WHILE[2], m: 'c', dx: -1500 * roll * roll, bg: wagonBg, h: 1 - close},
    swap > 0.5 ? {t: '    ' + INV_DIV2, m: 'h', o: (swap - 0.5) * 2} : {t: '    ' + INV1, m: 'h', o: 1 - swap * 2},
    {t: '    ' + INV2, m: 'h', h: 1 - swap, o: 1 - swap},
    swap > 0.5 ? {t: '    for i in 1..=n {', m: 'c', o: (swap - 0.5) * 2} : {t: WHILE[3], m: 'c', o: 1 - swap * 2},
    {t: WHILE[4], m: 'c', dx: -1500 * roll * roll, bg: wagonBg, h: 1 - close},
    {t: WHILE[5], m: 'c'}, {t: WHILE[6], m: 'c'}, {t: WHILE[7], m: 'c'}, {t: WHILE[8], m: 'c'},
  ];
  return (
    <>
      <H color={C.green} at="0.20s">The for loop, proved</H>
      <In at="1.52s" x={100} y={240} w={1120}>
        <Panel x={0} y={0} w={1120} s={26} lines={lines} />
      </In>
      <Term x={1300} y={240} w={520} s={28} at="s1" title="terminal · sketch" rows={[{t: 'cargo creusot', cmd: true, at: 's1'}]} />
      <SignalBox x={1420} y={400} s={1} lamps={[S.on('8.72s') ? 'green' : S.on('s1') ? 'off' : 'off']} at="s1" />
    </>
  );
};
