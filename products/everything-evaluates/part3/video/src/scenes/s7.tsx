// Scenes for section 7: Outro (S7-1, S7-2)
import React from 'react';
import {C, MONO, FONT, rgba, H, Svg} from '../kit';
import {paintLean} from '../lean';
import {Illus} from '../fx';
import {lerp, clamp01, txt, mix, Cap, Cont, useP, Beads, Sack, Plac} from '../motifs';

/** The reefer setpoint panel (S2-2), placed at its top-left corner. */
const SetPanel: React.FC<{x: number; y: number; w: number; h: number; o?: number; v?: React.ReactNode; glow?: number}> = ({x, y, w, h, o = 1, v = 'α', glow = 0}) => (
  o > 0 ? (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, borderRadius: 10, background: '#0b0f0e', border: `3px solid ${C.teal}`, boxShadow: glow > 0 ? `0 0 ${22 * glow}px ${C.teal}` : undefined, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box'}}>
      <div style={{...txt(h * 0.22, 700, C.dim), letterSpacing: 2}}>SET</div>
      <div style={txt(h * 0.42, 700, C.teal, true)}>{v}</div>
    </div>
  ) : null
);

// ---------------------------------------------------------------- S7-1
export const F31: React.FC = () => {
  const {S, e} = useP();
  const deck = e('0.72s', 16);
  const SW = 400, SH = 360, SY = 330, DECK = SY + SH + 10;
  const sx = (i: number) => 130 + i * 425;
  const drop = (k: string) => e(k, 18);
  const d1 = drop('1.20s'), d2 = drop('11.60s'), d3 = drop('18.96s'), d4 = drop('26.96s');
  const flash = S.on('9.12s') ? Math.sin(Math.PI * clamp01((S.f - S.at('9.12s')) / 18)) : 0;
  const moor = e('15.36s', 18);
  const qm = e('23.80s', 12), qTeal = e('25.84s', 12);
  const kit = [['28.72s', 0], ['30.40s', 1], ['32.00s', 2], ['33.84s', 3], ['35.76s', 4]] as const;
  const kitO = kit.map(([k]) => e(k, 12));
  // slot 2 geometry (local to the container)
  const BX = 64, BY = 210, BG = 74;
  const rope = (x1: number, y1: number, x2: number, y2: number, p: number) => (
    p > 0 ? <path d={`M${x1},${y1} Q${(x1 + x2) / 2 + 26},${(y1 + y2) / 2} ${x2},${y2}`} fill="none" stroke="#d9c79f" strokeWidth={4} pathLength={1} strokeDasharray={`${p} 1`} /> : null
  );
  const kitCell = (i: number): [number, number] => [i < 3 ? 70 + i * 130 : 70 + (i - 3) * 130 + 65, i < 3 ? 120 : 260];
  return (
    <>
      <H color={C.green} at="0.00s">In short</H>
      {/* the ship's deck and four empty slots */}
      {deck > 0 ? (
        <Svg>
          <g opacity={deck}>
            <path d={`M90,${DECK} L1830,${DECK} L1770,${DECK + 80} L140,${DECK + 80} Z`} fill="#262b35" stroke="#8e97a8" strokeWidth={4} strokeLinejoin="round" />
            <line x1={100} y1={DECK + 20} x2={1816} y2={DECK + 20} stroke={rgba('#8e97a8', 0.5)} strokeWidth={2} />
            {[0, 1, 2, 3].map(i => <rect key={i} x={sx(i)} y={SY} width={SW} height={SH} rx={10} fill="none" stroke={rgba(C.dim, 0.5)} strokeWidth={3} strokeDasharray="12 10" />)}
          </g>
        </Svg>
      ) : null}
      <Illus x={1620} y={140} at="0.72s" />
      {/* slot 1: PPoint α with its setpoint panel */}
      <Cont x={sx(0)} y={SY - (1 - d1) * 120} w={SW} h={SH} o={d1} edge={C.teal} doorW={130} stencil="PPoint α" stencilS={22} stencilY={SH - 52} slotS={44}
        slots={[{label: 'x', mark: 'α', glow: flash > 0.2 ? C.teal : undefined}, {label: 'y', mark: 'α', glow: flash > 0.2 ? C.teal : undefined}]} />
      <SetPanel x={sx(0) + SW - 130 + 14} y={SY - (1 - d1) * 120 + 26} w={102} h={84} o={d1} glow={flash} />
      {/* slot 2: a number with luggage, moored by its two arms */}
      {d2 > 0 ? (
        <>
          <Cont x={sx(1)} y={SY - (1 - d2) * 120} w={SW} h={SH} o={d2} edge={C.violet} noDoor slots={[]} />
          <svg width={SW} height={SH} style={{position: 'absolute', left: sx(1), top: SY - (1 - d2) * 120, opacity: d2, overflow: 'visible'}}>
            <Beads x={BX} y={BY} r={24} gap={BG} beads={[{}, {}, {}]} cap={{label: 'nil'}} s={22} />
            {['2', '3', '5'].map((t, i) => <Sack key={i} x={BX + i * BG} y={BY + 24} t={t} line={14} w={52} s={24} />)}
            {rope(BX, 84, BX, BY - 26, moor)}
            {rope(BX + 3 * BG + 29, 84, BX + 3 * BG + 29, BY - 36, moor)}
          </svg>
          {moor > 0 ? (
            <>
              <div style={{position: 'absolute', left: sx(1) + BX - 40, top: SY + 34, width: 80, textAlign: 'center', opacity: moor, ...txt(28, 700, C.violet, true)}}>::</div>
              <div style={{position: 'absolute', left: sx(1) + BX + 3 * BG + 29 - 40, top: SY + 34, width: 80, textAlign: 'center', opacity: moor, ...txt(28, 700, C.violet, true)}}>[]</div>
            </>
          ) : null}
        </>
      ) : null}
      {/* slot 3: braces, and the unknown that asks for a type */}
      <Cont x={sx(2)} y={SY - (1 - d3) * 120} w={SW} h={SH} o={d3} edge={C.blue} noDoor slots={[]} />
      {d3 > 0 ? (
        <div style={{position: 'absolute', left: sx(2), top: SY - (1 - d3) * 120 + 90, width: SW, textAlign: 'center', opacity: d3, ...txt(40, 700, C.text, true)}}>{paintLean('{α : Type}', 'b')}</div>
      ) : null}
      {qm > 0 ? (
        <div style={{position: 'absolute', left: sx(2), top: SY + 220, width: SW, textAlign: 'center', opacity: qm}}>
          <span style={{...txt(36, 700, mix(C.slate, C.teal, qTeal), true), padding: '4px 22px', borderRadius: 999, border: `3px solid ${mix(C.slate, C.teal, qTeal)}`, background: rgba(qTeal > 0.5 ? C.teal : C.slate, 0.16)}}>?m</span>
        </div>
      ) : null}
      {/* slot 4: the toolkit, item by item */}
      <Cont x={sx(3)} y={SY - (1 - d4) * 120} w={SW} h={SH} o={d4} edge={C.gold} noDoor slots={[]} />
      {kitO.map((o, i) => {
        if (o <= 0) return null;
        const [cx, cy] = kitCell(i);
        const left = sx(3) + cx - 60, top = SY + cy - 50;
        const box = (child: React.ReactNode) => <div key={i} style={{position: 'absolute', left, top, width: 120, height: 100, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4, opacity: o, transform: `scale(${0.7 + 0.3 * o})`}}>{child}</div>;
        if (i === 0) return box(<><span style={txt(26, 700, C.violet, true)}>some</span><span style={txt(26, 700, C.violet, true)}>none</span></>);
        if (i === 1) return box(<span style={txt(60, 700, C.teal, true)}>×</span>);
        if (i === 2) return box(<span style={txt(60, 700, C.teal, true)}>⊕</span>);
        if (i === 3) return box(<span style={txt(50, 700, C.gold, true)}>()</span>);
        return box(<div style={{width: 84, height: 70, borderRadius: 8, border: `3px dashed ${C.dim}`, boxSizing: 'border-box'}} />);
      })}
      {/* captions under the deck */}
      <Cap at="1.20s" x={sx(0)} w={SW} y={DECK + 110} s={32}>types are arguments</Cap>
      <Cap at="12.64s" x={sx(1)} w={SW} y={DECK + 110} s={32}>functions follow the data</Cap>
      <Cap at="19.96s" x={sx(2)} w={SW} y={DECK + 110} s={32}>braces: Lean finds the type</Cap>
      <Cap at="25.84s" x={sx(2)} w={SW} y={DECK + 154} s={32}><span style={{fontFamily: MONO, fontStyle: 'normal', color: C.teal}}>?m</span>: add one</Cap>
      <Cap at="27.76s" x={sx(3)} w={SW} y={DECK + 110} s={32}>the toolkit</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S7-2
export const F32: React.FC = () => {
  const {S, e} = useP();
  const X = 560, Y = 600, W = 800, Hh = 260, DW = 230;
  const bright = e('1.84s', 14);
  const title = e('2.72s', 12);
  const PX = X + W - DW + 40, PY = Y + 30, PW = DW - 80, PH = 100;
  const pcx = PX + PW / 2, pcy = PY + PH / 2;
  const out = S.on('2.96s') ? clamp01((S.f - S.at('2.96s')) / Math.max(1, (S.at('3.44s') - S.at('2.96s')) / 2)) : 0;
  const back = S.on('2.96s') ? clamp01((S.f - S.at('2.96s')) / Math.max(1, (S.at('3.44s') - S.at('2.96s'))) * 2 - 1) : 0;
  const spread = Math.sin((Math.PI / 2) * out) * (1 - back);
  const ghosts: [string, number, number][] = [['Nat', 250, -110], ['String', 290, 30], ['Bool', 250, 170]];
  return (
    <>
      <Cont x={X} y={Y} w={W} h={Hh} doorW={DW} o={lerp(0.4, 1, bright)} edge={mix('#3a404c', C.teal, bright)} stencil="PPoint α" stencilS={30} stencilY={Hh - 64} slotS={44}
        slots={[{label: 'x', mark: 'α'}, {label: 'y', mark: 'α'}]} />
      <SetPanel x={PX} y={PY} w={PW} h={PH} o={lerp(0.4, 1, bright)} />
      {spread > 0.01 ? ghosts.map(([t, dx, dy], i) => (
        <div key={i} style={{position: 'absolute', left: pcx + dx * spread - 70, top: pcy + dy * spread - 24, width: 140, textAlign: 'center', opacity: 0.6 * Math.min(1, spread * 1.5)}}>
          <Plac s={32}>{t}</Plac>
        </div>
      )) : null}
      {title > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 290, width: 1920, textAlign: 'center', opacity: title, transform: `scale(${0.96 + 0.04 * title})`, fontFamily: FONT, fontSize: 120, fontWeight: 800, color: C.text, lineHeight: 1.1}}>Any Type Will Do</div>
      ) : null}
    </>
  );
};
