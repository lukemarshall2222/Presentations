// Scenes for section 7: Lean (S7-1 … S7-7)
import React from 'react';
import {duotone} from '@remotion/effects/duotone';
import {shine} from '@remotion/effects/shine';
import {C, FONT, MONO, rgba, useS, In, Svg, Arrow} from '../kit';
import {Fx, Illus} from '../fx';
import {Code, Plate, Trap, Machine, MPlate, Hand, Key, Pin, Tx, Lb, Draw, Mark, Tag, lerp, clamp01, mix, bump, txt, lineY, codeGeo, STEEL_F, STEEL_D, WALNUT_D} from '../motifs';
import {OpenLeaf, DoorPush} from './s3';

// ---------------------------------------------------------------- the bench pieces (door 3)
/** A bench vice: two walnut-and-steel jaws round cx, cy (jaw gap 40). */
export const Vice: React.FC<{cx: number; cy: number; w?: number; o?: number}> = ({cx, cy, w = 520, o = 1}) => (
  <g opacity={o}>
    <rect x={cx - w / 2} y={cy - 70} width={w} height={44} rx={6} fill={STEEL_D} stroke={C.steel} strokeWidth={3} />
    <rect x={cx - w / 2} y={cy + 26} width={w} height={44} rx={6} fill={STEEL_D} stroke={C.steel} strokeWidth={3} />
    <rect x={cx - w / 2 - 50} y={cy - 80} width={46} height={160} rx={8} fill={C.walnut} stroke={WALNUT_D} strokeWidth={3} />
    <line x1={cx - w / 2 - 120} y1={cy} x2={cx - w / 2 - 50} y2={cy} stroke={C.steel} strokeWidth={8} strokeLinecap="round" />
    <circle cx={cx - w / 2 - 124} cy={cy} r={12} fill={C.steel} />
  </g>
);
/** A key blank lying in the vice: x0..x1 along y. cut 0..1: how much of its edge has been filed (cuts appear left to right). */
export const Blank: React.FC<{x0: number; x1: number; y: number; cut?: number; c?: string; o?: number; cuts?: number[]}> = ({x0, x1, y, cut = 0, c = C.steel, o = 1, cuts = [0.6, 0.3, 0.8, 0.4, 0.7, 0.2]}) => {
  const n = cuts.length, L = x1 - x0, h = 30;
  let d = `M${x0},${y - h / 2} L${x1},${y - h / 2} L${x1 + 14},${y}`;
  const pts: string[] = [];
  for (let i = n - 1; i >= 0; i--) {
    const cx = x0 + ((i + 0.5) / n) * L;
    const dep = (i + 0.5) / n <= cut ? h / 2 - h * 0.5 * cuts[i] : h / 2;
    pts.push(`L${cx + 12},${y + h / 2} L${cx + 5},${y + dep} L${cx - 5},${y + dep} L${cx - 12},${y + h / 2}`);
  }
  d += ` L${x1},${y + h / 2} ` + pts.join(' ') + ` L${x0},${y + h / 2} Z`;
  return <path d={d} fill={rgba(c, 0.35)} stroke={c} strokeWidth={3.5} strokeLinejoin="round" opacity={o} />;
};
/** A hand file, its tip at x, y, lying along angle a (degrees). */
export const File: React.FC<{x: number; y: number; a?: number; o?: number}> = ({x, y, a = -12, o = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${a})`} opacity={o}>
    <rect x={0} y={-9} width={220} height={18} rx={3} fill={STEEL_F} stroke={C.steel} strokeWidth={2.5} />
    {Array.from({length: 18}, (_, i) => <line key={i} x1={8 + i * 12} y1={-7} x2={14 + i * 12} y2={7} stroke={C.steel} strokeWidth={1.3} />)}
    <rect x={220} y={-6} width={30} height={12} fill={C.steel} />
    <rect x={248} y={-14} width={110} height={28} rx={10} fill={C.walnut} stroke={WALNUT_D} strokeWidth={2.5} />
  </g>
);
/** The key gauge: a steel plate with a row of graded notches, labelled kernel. lit: how many notches are lit (fractional). */
export const Gauge: React.FC<{cx: number; cy: number; n?: number; lit?: number; w?: number; o?: number; label?: boolean; green?: number}> = ({cx, cy, n = 8, lit = 0, w = 340, o = 1, label = true, green}) => (
  <g opacity={o}>
    <rect x={cx - w / 2} y={cy - 60} width={w} height={120} rx={12} fill={STEEL_F} stroke={C.steel} strokeWidth={3} />
    {Array.from({length: n}, (_, i) => {
      const x = cx - w / 2 + 30 + i * ((w - 60) / (n - 1));
      const dep = 14 + (i % 4) * 8;
      const on = lit > i;
      return <rect key={i} x={x - 9} y={cy - 60} width={18} height={dep} rx={3} fill={on ? (green ? C.green : C.amber) : C.bg} stroke={C.steel} strokeWidth={1.5} />;
    })}
    <rect x={cx - w / 2 + 20} y={cy - 6} width={w - 40} height={16} rx={8} fill={C.bg} stroke={rgba(C.steel, 0.6)} strokeWidth={2} />
    {label ? <Tx x={cx} y={cy + 46} s={28} c={C.text} w={700}>kernel</Tx> : null}
  </g>
);

// S7-1: the solver switched off and slid aside; the hand takes up the file; the gauge
export const F32: React.FC = () => {
  const S = useS();
  const off = S.ease('22.9s', 30, 8);
  const eye = 1 - S.ease('22.9s', 8);
  const take = S.ease('25.2s', 20);
  const VX = 1180, VY = 720;
  const gaugeLit = S.on('29.0s') ? lerp(0, 8, S.lin('29.0s', S.at('29.9s') - S.at('29.0s'))) : 0;
  return (
    <>
      <DoorPush i={2} at="0.0s" open="0.2s" out="1.2s" />
      {S.on('1.1s') ? <>
        <OpenLeaf x={80} y={220} w={540} h={780} o={S.lin('1.1s', 10)} />
        <Plate x={110} y={250} w={480} at="1.2s" lines={[
          {at: '1.2s', t: 'Lean', s: 60},
          {at: '1.2s', t: 'proof assistant', badge: true, c: C.pa, s: 28},
          {at: '1.5s', t: 'a programming language', s: 30},
          {at: '3.4s', t: 'and a theorem prover', s: 30},
          {at: '5.2s', t: 'Leonardo de Moura', s: 30},
          {at: '8.2s', t: 'Microsoft Research, 2013', s: 30},
          {at: '10.7s', t: 'developed by the Lean FRO', s: 30},
          {at: '13.3s', t: 'Mathlib', s: 30},
          {at: '19.3s', t: "software: Amazon's Cedar", s: 30},
        ]} />
        <Svg>
          <line x1={700} y1={880} x2={1820} y2={880} stroke={C.walnut} strokeWidth={18} strokeLinecap="round" opacity={S.lin('1.1s', 10)} />
          <g opacity={S.lin('1.1s', 10)}>
            <Vice cx={VX} cy={VY} />
            <Blank x0={VX - 220} x1={VX + 180} y={VY} />
            <File x={lerp(800, VX - 60, take)} y={lerp(860, VY - 60, take)} a={lerp(0, -14, take)} />
          </g>
          {S.on('21.6s') ? <g transform={`translate(${off * 520},0)`} opacity={S.lin('21.6s', 8)}><Machine x={1600} y={480} s={0.8} c={C.green} eye={eye} label="solver" ls={28} /></g> : null}
          {S.on('25.2s') ? <Hand x={lerp(980, VX + 120, take)} y={lerp(980, VY - 90, take)} s={1.1} o={S.lin('25.2s', 8)} r={-10} /> : null}
          {S.on('27.3s') ? <Gauge cx={1500} cy={VY - 260} lit={gaugeLit} o={S.lin('27.3s', 10)} /> : null}
        </Svg>
        <Illus x={1640} y={920} at="1.1s" />
      </> : null}
    </>
  );
};

// S7-2: types as keyways, values as keys that fit them
const keywayPath = (x: number, y: number, w: number) => `M${x},${y - 18} L${x + w * 0.3},${y - 18} L${x + w * 0.35},${y - 6} L${x + w * 0.5},${y - 6} L${x + w * 0.55},${y - 22} L${x + w * 0.75},${y - 22} L${x + w * 0.8},${y - 10} L${x + w},${y - 10} L${x + w},${y + 18} L${x},${y + 18} Z`;
const KeywayPlate: React.FC<{x: number; y: number; w: number; h: number; c: string; o?: number}> = ({x, y, w, h, c, o = 1}) => (
  <g opacity={o}>
    <rect x={x} y={y} width={w} height={h} rx={16} fill={rgba(c, 0.1)} stroke={c} strokeWidth={4} />
    <path d={keywayPath(x + 120, y + h / 2, w - 200)} fill="#0b0c10" stroke={c} strokeWidth={3} />
  </g>
);
export const F33: React.FC = () => {
  const S = useS();
  const merge = S.ease('8.1s', 20);
  const k1 = S.ease('10.6s', S.at('13.0s') - S.at('10.6s'));
  const k2 = S.ease('20.2s', 16);
  const wall = bump(S.lin('22.6s', 24));
  const board = S.ease('23.8s', 14);
  const PY = 440, PH = 220;
  return (
    <>
      {/* A → B and A ⇒ B, the same kind of thing */}
      {S.on('3.8s') ? <div style={{position: 'absolute', left: lerp(560, 760, merge), top: 230, opacity: S.lin('3.8s', 8) * (1 - merge), ...txt(64, 700, C.blue, true)}}>A → B</div> : null}
      {S.on('5.8s') ? <div style={{position: 'absolute', left: lerp(1000, 800, merge), top: 230, opacity: S.lin('5.8s', 8) * (1 - merge), ...txt(64, 700, C.amber, true)}}>A ⇒ B</div> : null}
      <Svg>
        {merge > 0 ? <g opacity={merge}>
          <path d={keywayPath(760, 280, 400)} fill="none" stroke={C.text} strokeWidth={4} />
          <Tx x={730} y={296} s={44} c={C.text} mono a="end">A</Tx>
          <Tx x={1190} y={296} s={44} c={C.text} mono a="start">B</Tx>
        </g> : null}
        {/* the board both plates hang on */}
        {board > 0 ? <rect x={90} y={PY - 100} width={1740} height={PH + 160} rx={20} fill={rgba(C.walnut, 0.18 * board)} stroke={rgba(C.walnut, board)} strokeWidth={4} /> : null}
        {S.on('10.6s') ? <KeywayPlate x={120} y={PY} w={760} h={PH} c={C.steel} o={S.lin('10.6s', 10)} /> : null}
        {S.on('10.6s') ? <Key x={lerp(-260, 320, k1)} y={PY + PH / 2} len={420} cuts={[0.5, 0.2, 0.7, 0.3]} c={C.blue} s={0.9} o={S.lin('10.6s', 8)} /> : null}
        {S.on('14.9s') ? <KeywayPlate x={1040} y={PY} w={760} h={PH} c={C.amber} o={S.lin('14.9s', 10)} /> : null}
        {S.on('18.5s') ? <Key x={lerp(1080, 1240, k2)} y={lerp(PY + PH + 110, PY + PH / 2, k2)} len={420} cuts={[0.3, 0.8, 0.2, 0.6]} c={C.violet} s={0.9} o={S.lin('18.5s', 8)} /> : null}
        {wall > 0 ? <rect x={940} y={PY + PH + 60 - wall * (PH + 140)} width={30} height={wall * (PH + 140)} fill={rgba(C.dim, 0.35)} /> : null}
      </Svg>
      <Lb at="10.6s" x={120} y={PY - 60} s={36} c={C.text} mono>Nat → Nat</Lb>
      {S.on('13.0s') ? <Lb at="13.0s" x={120} y={PY + PH + 14} s={30} c={C.blue} mono>sumTo</Lb> : null}
      <Lb at="14.9s" x={1040} y={PY - 60} s={30} c={C.amber} mono>∀ n, 2 * sumTo n = n * (n + 1)</Lb>
      <Lb at="17.4s" x={1620} y={PY + PH + 14} s={32} c={C.amber} mono>: Prop</Lb>
      <Lb at="18.5s" x={1240} y={PY + PH + 150} s={30} c={C.violet} mono out="20.2s">sumTo_eq</Lb>
      {S.on('20.2s') ? <Lb at="20.2s" x={1040} y={PY + PH + 14} s={30} c={C.violet} mono>sumTo_eq</Lb> : null}
      <Lb at="25.4s" x={0} y={880} w={1920} center s={44} c={C.text}>the Curry–Howard correspondence</Lb>
      <Illus x={1660} y={960} at="10.6s" />
    </>
  );
};

// S7-3: a trap with no ceiling to catch on; the Aeneas strip bringing it back as an obligation
export const LEAN = ['def sumTo : Nat → Nat', '  | 0     => 0', '  | n + 1 => sumTo n + (n + 1)', '', 'theorem sumTo_eq (n : Nat) : 2 * sumTo n = n * (n + 1) := by', '  induction n with', '  | zero => rfl', '  | succ k ih => simp only [sumTo, Nat.mul_add, ih]; ring'];
export const F34: React.FC = () => {
  const S = useS();
  const CX = 100, CY = 220, CS = 26;
  const rise = S.lin('5.4s', S.at('13.6s') - S.at('5.4s'));
  const reach = S.ease('7.2s', 14);
  const trapGone = S.ease('12.0s', 16);
  const NX = 1480, NW = 200;
  const colTop = lerp(980, 140, rise);
  const ty = lineY(CY, CS, 2);
  const back = S.ease('24.6s', 12);
  return (
    <>
      <Code x={CX} y={CY} w={1000} s={CS} lines={LEAN} o={S.lin('1.1s', 8)}
        ln={i => ({show: i < 3 ? S.lin('2.3s', 10) : S.lin('3.8s', 10), c: i < 3 ? C.blue : i === 4 ? C.amber : C.violet})} />
      <Svg>
        {/* the Nat column: no top */}
        {S.on('5.4s') ? <g opacity={S.lin('5.4s', 10)}>
          <defs><linearGradient id="natfade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.bg} stopOpacity={1} /><stop offset="1" stopColor={C.bg} stopOpacity={0} /></linearGradient></defs>
          <rect x={NX} y={colTop} width={NW} height={1000 - colTop} fill={rgba(C.blue, 0.12)} stroke="none" />
          <line x1={NX} y1={1000} x2={NX} y2={colTop} stroke={C.steel} strokeWidth={6} />
          <line x1={NX + NW} y1={1000} x2={NX + NW} y2={colTop} stroke={C.steel} strokeWidth={6} />
          <Tx x={NX + NW / 2} y={960} s={48} c={C.blue} mono o={clamp01((960 - colTop) / 60)}>Nat</Tx>
          <rect x={NX - 10} y={colTop} width={NW + 20} height={120} fill="url(#natfade)" />
          <Tx x={NX + NW / 2} y={Math.max(colTop + 160, 330)} s={26} c={C.dim} w={600} o={S.lin('9.7s', 10)}>no ceiling</Tx>
        </g> : null}
        {/* the trap, reaching up for a ceiling that isn't there */}
        {trapGone < 1 ? <g opacity={S.lin('1.1s', 8) * (1 - trapGone)}>
          <Trap x={CX + 1060} y={ty + 6} s={1.4} quiver={reach} />
          {reach > 0 ? <line x1={CX + 1060} y1={ty - 40} x2={CX + 1060} y2={ty - 40 - 140 * reach} stroke={C.red} strokeWidth={3} strokeDasharray="8 8" /> : null}
        </g> : null}
        {/* Rust → Charon → Aeneas → Lean */}
        {S.on('18.2s') ? ['Rust', 'Charon', 'Aeneas', 'Lean'].map((t, i) => {
          const x = 100 + i * 290;
          const lit = t === 'Aeneas' ? S.ease('19.4s', 8) : 0;
          return <g key={t} opacity={S.lin('18.2s', 10, i * 3)}>
            <rect x={x} y={690} width={220} height={70} rx={12} fill={rgba(C.pa, 0.05 + 0.2 * lit)} stroke={mix(C.line, C.pa, 0.4 + 0.6 * lit)} strokeWidth={3} />
            <Tx x={x + 110} y={736} s={30} c={C.text}>{t}</Tx>
            {i < 3 ? <polygon points={`${x + 236},${712} ${x + 262},${725} ${x + 236},${738}`} fill={C.dim} /> : null}
          </g>;
        }) : null}
        {S.on('23.7s') ? <g opacity={S.lin('23.7s', 8)}>
          <path d="M640,830 C720,830 720,900 800,900" fill="none" stroke={C.red} strokeWidth={4} />
          <Tx x={816} y={911} s={30} c={C.red} mono a="start">fail</Tx>
        </g> : null}
        {back > 0 ? <Trap x={965} y={900} s={1.3} c={C.amber} outline o={back} /> : null}
      </Svg>
      <Lb at="15.8s" x={CX} y={560} s={36} c={C.text}>you prove things about the model you wrote</Lb>
      {S.on('23.0s') ? <Code x={100} y={800} w={540} s={30} lines={['x + y : Result U32']} o={S.lin('23.0s', 8)} tagRight={false} /> : null}
      <In at="26.6s" x={1050} y={866} from="left"><div style={{...txt(32, 700, C.amber), border: `2.5px solid ${C.amber}`, background: rgba(C.amber, 0.1), borderRadius: 12, padding: '8px 18px'}}>prove: no overflow</div></In>
    </>
  );
};

// S7-4: three trees in three colours pressed into one two-tone (duotone)
type TN = {t: string; x: number; y: number; p: number; k: string; t2?: string; k2?: string};
const BT: TN[] = [
  {t: 'λ n', x: 400, y: 440, p: -1, k: '6.8s'},
  {t: 'app', x: 400, y: 560, p: 0, k: '7.6s'},
  {t: 'match n', t2: 'Nat.rec', k2: '11.6s', x: 400, y: 680, p: 1, k: '7.6s'},
  {t: '0', x: 220, y: 800, p: 2, k: '9.0s'},
  {t: 'λ k ih', x: 560, y: 800, p: 2, k: '6.8s'},
  {t: 'HAdd.hAdd', x: 560, y: 910, p: 4, k: '9.0s'},
  {t: 'Nat', x: 620, y: 440, p: -1, k: '9.0s'},
];
const AT: TN[] = [
  {t: '∀ n', x: 1100, y: 440, p: -1, k: '14.1s'},
  {t: 'Eq', x: 1100, y: 580, p: 0, k: '14.1s'},
  {t: '2 * sumTo n', x: 960, y: 720, p: 1, k: '14.1s'},
  {t: 'n * (n + 1)', x: 1250, y: 720, p: 1, k: '14.1s'},
];
const VT: TN[] = [
  {t: 'sumTo_eq', x: 1640, y: 440, p: -1, k: '17.8s'},
  {t: '?', x: 1560, y: 580, p: 0, k: '17.8s'},
  {t: '?', x: 1720, y: 580, p: 0, k: '17.8s'},
];
const Tree: React.FC<{nodes: TN[]; c: string; pulse: number; ox?: number; oy?: number}> = ({nodes, c, pulse, ox = 0, oy = 0}) => {
  const S = useS();
  return (
    <g>
      {nodes.map((n, i) => {
        if (!S.on(n.k)) return null;
        const p = S.sp(n.k, i);
        const par = n.p >= 0 ? nodes[n.p] : null;
        const lbl = n.t2 && n.k2 && S.on(n.k2) ? n.t2 : n.t;
        const w = Math.max(70, lbl.length * 19 + 40);
        const re = n.k2 ? bump(S.lin(n.k2, 16)) : 0;
        return <g key={i} opacity={clamp01(p * 1.5)}>
          {par && S.on(par.k) ? <line x1={par.x - ox} y1={par.y + 26 - oy} x2={n.x - ox} y2={n.y - 26 - oy} stroke={rgba(c, 0.7)} strokeWidth={3} /> : null}
          <g transform={`translate(${n.x - ox},${n.y - oy}) scale(${1 + 0.15 * pulse + 0.15 * re})`}>
            <rect x={-w / 2} y={-26} width={w} height={52} rx={12} fill={rgba(c, 0.2)} stroke={c} strokeWidth={3} strokeDasharray={lbl === '?' ? '8 6' : undefined} />
            <Tx x={0} y={10} s={28} c={C.text} mono>{lbl}</Tx>
          </g>
        </g>;
      })}
    </g>
  );
};
export const F35: React.FC = () => {
  const S = useS();
  const pB = bump(S.lin('19.2s', 12)), pA = bump(S.lin('19.5s', 12)), pV = bump(S.lin('20.3s', 12));
  const fxA = S.at('21.5s'), fxB = S.at('22.8s');
  const fxOn = S.f >= fxA && S.f <= fxB;
  const mixP = S.f < S.at('21.8s') ? clamp01((S.f - fxA) / (S.at('21.8s') - fxA)) : S.f < S.at('22.2s') ? 1 : clamp01((fxB - S.f) / (fxB - S.at('22.2s')));
  const FX = 100, FY = 412, FW = 1720, FH = 578;
  const trees = (
    <svg width={FW} height={FH}>
      <Tree nodes={BT} c={C.blue} pulse={pB} ox={FX} oy={FY} />
      <Tree nodes={AT} c={C.amber} pulse={pA} ox={FX} oy={FY} />
      <Tree nodes={VT} c={C.violet} pulse={pV} ox={FX} oy={FY} />
    </svg>
  );
  return (
    <>
      <Code x={100} y={220} w={720} s={26} lines={LEAN.slice(0, 3)} o={S.lin('1.5s', 8)} ink={C.blue} />
      <Lb at="1.5s" x={840} y={240} s={26} c={C.dim} wt={600}>surface syntax</Lb>
      <Svg>{S.on('5.4s') ? <line x1={400} y1={380} x2={400} y2={410} stroke={C.blue} strokeWidth={3} opacity={S.lin('5.4s', 8)} /> : null}</Svg>
      <Lb at="5.4s" x={440} y={372} s={26} c={C.blue} wt={600}>Expr</Lb>
      <div style={{position: 'absolute', left: FX, top: FY, width: FW, height: FH}}>{trees}</div>
      {fxOn ? <>
        <Fx x={FX} y={FY} w={FW} h={FH} effects={[duotone({darkColor: '#16181d', lightColor: '#ebe7e0', threshold: 0.32})]}>
          <div style={{position: 'absolute', left: 0, top: 0, width: FW, height: FH, background: '#16181d'}}>{trees}</div>
        </Fx>
        {/* the fade in and out is an overlay of the plain trees, never wrapper opacity on the canvas */}
        <div style={{position: 'absolute', left: FX, top: FY, width: FW, height: FH, background: '#16181d', opacity: 1 - mixP}}>{trees}</div>
      </> : null}
      <Lb at="17.8s" x={1000} y={790} s={28} c={C.amber}>type: Prop</Lb>
      <Lb at="17.8s" d={6} x={1490} y={640} s={26} c={C.violet} wt={600}>proof term, still to build</Lb>
      <Lb at="22.2s" x={0} y={955} w={1920} center s={40} c={C.text}>all the same kind of object</Lb>
    </>
  );
};

// S7-5: each tactic a file stroke on the blank in the vice; the goal panel emptying (shine)
const THM = ['theorem sumTo_eq (n : Nat) : 2 * sumTo n = n * (n + 1) := by', '  induction n with', '  | zero => rfl', '  | succ k ih => simp only [sumTo, Nat.mul_add, ih]; ring'];
export const F36: React.FC = () => {
  const S = useS();
  const split = S.ease('8.0s', 16);
  const zeroDone = S.ease('17.6s', 10);
  const simp = S.ease('20.2s', 20);
  const ihIn = S.ease('22.5s', 12);
  const ringDone = S.ease('26.2s', 10);
  const joined = S.ease('26.2s', 16, 6);
  const fxA = S.at('27.3s'), fxB = S.at('28.5s');
  const fxOn = S.f >= fxA && S.f <= fxB;
  const sweep = clamp01((S.f - fxA) / (fxB - fxA));
  const hl = (i: number) => i === 1 ? S.ease('5.9s', 8) * (1 - S.ease('16.4s', 8)) : i === 2 ? S.ease('16.4s', 8) * (1 - S.ease('20.2s', 8)) : i === 3 ? S.ease('20.2s', 8) * (1 - S.ease('27.3s', 8)) : 0;
  const VX = 560, VY = 800;
  // the file's strokes: on "R-F-L" (zero blank), "unfold" (succ blank), "ring" (succ blank)
  const strokes = [{k: '17.6s', x: VX - 200}, {k: '20.2s', x: VX + 80}, {k: '25.7s', x: VX + 180}];
  let fx = VX + 120, fy = VY - 76;
  strokes.forEach(st => { if (S.on(st.k)) { const p = S.lin(st.k, 14); fx = lerp(st.x - 60, st.x + 60, p); fy = VY - 40; } });
  const PX = 1060, PY = 470, PW = 780;
  const goal = (t: React.ReactNode, y: number, o: number, done = 0, key?: string) => (
    <div key={key} style={{position: 'absolute', left: PX + 20, top: y, width: PW - 40, opacity: o, borderRadius: 12, border: `2.5px solid ${mix(C.line, C.green, done)}`, background: rgba(done > 0.5 ? C.green : C.amber, 0.06), padding: '10px 14px', boxSizing: 'border-box'}}>{t}</div>
  );
  const g = (s: string, c: string = C.text) => <div style={{...txt(23, 500, c, true), whiteSpace: 'pre'}}>{s}</div>;
  return (
    <>
      <Code x={100} y={220} w={1180} s={26} lines={THM} o={S.lin('0.8s', 8)}
        ln={i => ({c: i === 0 ? C.amber : mix(C.dim, C.violet, Math.max(hl(i), i === 1 && S.on('5.9s') ? 0.6 : 0, i === 2 && S.on('16.4s') ? 0.6 : 0, i === 3 && S.on('20.2s') ? 0.6 : 0)), hl: hl(i), hc: C.violet})} />
      {/* the goal panel */}
      {S.on('2.7s') ? <div style={{position: 'absolute', left: PX, top: PY, width: PW, height: 360, borderRadius: 16, border: `2.5px solid ${C.line}`, background: '#111419', opacity: S.lin('2.7s', 8)}}>
        <div style={{position: 'absolute', left: 20, top: 12, ...txt(26, 700, C.dim)}}>goals</div>
        <div style={{position: 'absolute', right: 0, top: -34}}><Tag x={0} y={0} rel /></div>
      </div> : null}
      {S.on('2.7s') && split < 1 ? goal(g('⊢ 2 * sumTo n = n * (n + 1)'), PY + 60, S.lin('2.7s', 8) * (1 - split)) : null}
      {split > 0 && zeroDone < 1 ? goal(<>{g('case zero', C.dim)}{S.on('9.4s') ? g('⊢ 2 * sumTo 0 = 0 * (0 + 1)') : null}</>, PY + 60, split * (1 - zeroDone), zeroDone) : null}
      {split > 0 && ringDone < 1 ? goal(<>
        {g('case succ', C.dim)}
        {S.on('13.7s') ? g(simp > 0 && ihIn < 1 ? 'ih : 2 * sumTo k = k * (k + 1)' : ihIn >= 1 ? '' : 'ih : 2 * sumTo k = k * (k + 1)', C.violet) : null}
        {S.on('10.6s') ? g(ihIn > 0.5 ? '⊢ k * (k + 1) + 2 * (k + 1) = (k + 1) * (k + 1 + 1)' : '⊢ 2 * sumTo (k + 1) = (k + 1) * (k + 1 + 1)', S.on('24.7s') ? C.amber : C.text) : null}
      </>, lerp(PY + 60, PY + 170, split * (1 - zeroDone)), split * (1 - ringDone), ringDone) : null}
      {S.on('27.3s') ? <div style={{position: 'absolute', left: PX + 20, top: PY + 70, ...txt(44, 800, C.green), opacity: S.lin('27.3s', 8)}}>no goals</div> : null}
      {/* the vice and its blank(s) */}
      <Svg>
        <Vice cx={VX} cy={VY} w={760} o={S.lin('0.8s', 10)} />
        {joined < 1 ? <g opacity={1 - joined}>
          {split < 0.5 ? <Blank x0={VX - 340} x1={VX + 300} y={VY} cuts={[0.6, 0.3, 0.8, 0.4, 0.7, 0.2, 0.5, 0.3]} />
            : <>
              <Blank x0={VX - 340 - 20 * split} x1={VX - 30 - 20 * split} y={VY} cut={zeroDone} cuts={[0.6, 0.3, 0.8, 0.4]} c={zeroDone > 0.5 ? C.green : C.steel} />
              <Blank x0={VX + 10 + 20 * split} x1={VX + 300 + 20 * split} y={VY} cut={S.on('25.7s') ? 1 : simp * 0.6} cuts={[0.7, 0.2, 0.5, 0.3]} c={ringDone > 0.5 ? C.green : C.steel} />
            </>}
        </g> : null}
        {S.on('2.7s') && !S.on('8.0s') ? <g opacity={S.lin('4.2s', 8)}><line x1={VX + 100} y1={VY + 20} x2={VX + 100} y2={VY + 140} stroke={C.amber} strokeWidth={2.5} /></g> : null}
        {zeroDone > 0.5 && joined < 1 ? <Mark x={VX - 190} y={VY - 110} ok s={1.2} o={1 - joined} /> : null}
        {joined < 1 && S.on('1.0s') ? <g transform={`translate(${fx},${fy}) scale(0.72) translate(${-fx},${-fy})`}><File x={fx} y={fy} a={-8} o={1 - joined} /></g> : null}
      </Svg>
      <Lb at="4.2s" x={VX + 60} y={VY + 140} s={28} c={C.amber} out="8.0s">what's left to prove</Lb>
      {/* the finished key, with its one glint */}
      {joined > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: joined}}>
          <Fx x={VX - 420} y={VY - 70} w={840} h={140} effects={fxOn ? [shine({progress: Math.min(1, Math.max(0, lerp(-0.1, 1.1, sweep))), angle: 20, haloSigma: 140, coreSigma: 50, haloIntensity: 0.45, coreIntensity: 0.5})] : []}>
            <svg width={840} height={140}><g transform="translate(-140,-730)">
              <Blank x0={VX - 340} x1={VX + 300} y={VY} cut={1} cuts={[0.6, 0.3, 0.8, 0.4, 0.7, 0.2, 0.5, 0.3]} c={C.violet} />
            </g></svg>
          </Fx>
        </div>
      ) : null}
      <Illus x={VX + 280} y={VY + 100} at="0.8s" />
      <Lb at="29.7s" x={PX} y={870} s={36} c={C.text}>each tactic is a move</Lb>
      <Lb at="32.5s" x={PX} y={924} s={36} c={C.amber}>you choose the move</Lb>
    </>
  );
};

// S7-6: the proof term drawn through the key gauge node by node; the trust stack losing three blocks
const RACK = [{t: 'simp', s: 'rewriting', k: '7.1s'}, {t: 'omega', s: 'linear arithmetic', k: '8.0s'}, {t: 'grind', s: 'congruence + algebra', k: '8.7s'}, {t: 'bv_decide', s: 'SAT + checked certificate', k: '10.1s'}];
const TRUST = ['tactics', 'automation', 'solver', 'kernel', 'your model'];
export const F37: React.FC = () => {
  const S = useS();
  const tree = S.ease('2.0s', S.at('3.6s') - S.at('2.0s'));
  const straight = S.ease('22.2s', 16);
  const slide = S.lin('23.9s', S.at('25.3s') - S.at('23.9s'));
  const GX = 760, GY = 800;
  const NODES = 7;
  const nodeX = (i: number) => lerp(160 + i * 70, GX + 260 + i * 70, slide) - 300 * (1 - straight);
  const sheet = S.ease('17.3s', 12), through = S.ease('18.6s', 18);
  const gone = (k: number) => k === 0 ? S.ease('27.1s', 14) : k === 1 ? S.ease('27.9s', 14) : k === 2 ? S.ease('29.1s', 14) : 0;
  const close = S.ease('30.5s', 14);
  return (
    <>
      {/* the proof term tree */}
      {straight < 1 ? <Svg><g opacity={tree * (1 - straight)}>
        <line x1={400} y1={330} x2={250} y2={440} stroke={C.violet} strokeWidth={3} />
        <line x1={400} y1={330} x2={560} y2={440} stroke={C.violet} strokeWidth={3} />
        <line x1={560} y1={470} x2={480} y2={560} stroke={C.violet} strokeWidth={3} opacity={tree} />
        <line x1={560} y1={470} x2={640} y2={560} stroke={C.violet} strokeWidth={3} opacity={tree} />
        {[[400, 310], [250, 450], [560, 450], [480, 570], [640, 570]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={22} fill={rgba(C.violet, 0.3)} stroke={C.violet} strokeWidth={3} opacity={clamp01(tree * 5 - i)} />)}
      </g></Svg> : null}
      <Lb at="2.0s" x={100} y={230} s={28} c={C.violet} mono out="22.2s">Nat.rec (…) (fun k ih =&gt; …)</Lb>
      {/* the tool rack */}
      {S.on('5.6s') ? <Svg><g opacity={S.lin('5.6s', 10)}>
        <rect x={1060} y={240} width={760} height={18} rx={6} fill={C.walnut} stroke={WALNUT_D} strokeWidth={2} />
        {RACK.map((r, i) => S.on(r.k) ? <g key={i} opacity={S.lin(r.k, 8)}>
          <line x1={1150 + i * 190} y1={258} x2={1150 + i * 190} y2={290} stroke={C.steel} strokeWidth={3} />
          <rect x={1080 + i * 190} y={290} width={140} height={56} rx={10} fill={rgba(C.violet, 0.15)} stroke={C.violet} strokeWidth={2.5} />
          <Tx x={1150 + i * 190} y={328} s={i === 3 ? 22 : 26} c={C.text} mono>{r.t}</Tx>
        </g> : null)}
      </g></Svg> : null}
      {RACK.map((r, i) => <Lb key={i} at={r.k} x={1080 + i * 190} y={356} w={150} wrap s={24} c={C.dim} wt={600}>{r.s}</Lb>)}
      <Illus x={1700} y={200} at="5.6s" />
      {/* bv_decide: pins into a SAT machine, its answer with a certificate */}
      <Svg>
        {S.on('11.5s') ? <g opacity={S.lin('11.5s', 8) * (1 - S.ease('22.2s', 12))}>
          {Array.from({length: 32}, (_, i) => <Pin key={i} x={1080 + i * 12} y={600} up={(i * 7 + 3) % 5 < 2 ? 1 : 0} w={6} h={34} o={1 - S.ease('12.5s', 20)} />)}
          <Machine x={1620} y={590} s={0.75} c={C.green} label="SAT" ls={28} />
        </g> : null}
        {sheet > 0 && through < 1 ? <g transform={`translate(${lerp(1560, GX - 30, through)},${lerp(680, GY - 40, through)})`} opacity={sheet}>
          <rect x={0} y={0} width={60} height={76} rx={4} fill="#d8d2c4" />
          {[0, 1, 2, 3].map(k => <line key={k} x1={10} y1={16 + k * 14} x2={50} y2={16 + k * 14} stroke="#555" strokeWidth={2} />)}
        </g> : null}
        {/* the gauge */}
        {S.on('15.0s') || S.on('17.3s') ? <Gauge cx={GX} cy={GY} lit={S.on('23.9s') ? slide * 8 : 0} green={1} o={S.lin('15.0s', 10)} /> : null}
        {through >= 1 && !S.on('22.2s') ? <Mark x={GX + 220} y={GY - 20} ok s={1.4} /> : null}
        {/* the term straightened into a row of nodes, drawn through the gauge */}
        {straight > 0 ? Array.from({length: NODES}, (_, i) => {
          const x = nodeX(i);
          const passed = x > GX;
          return <circle key={i} cx={x} cy={GY + 2} r={18} fill={passed ? rgba(C.green, 0.4) : rgba(C.violet, 0.35)} stroke={passed ? C.green : C.violet} strokeWidth={3} opacity={straight} />;
        }) : null}
      </Svg>
      <Lb at="13.9s" x={1080} y={640} s={26} c={C.mc} out="22.2s">as in CBMC</Lb>
      <Lb at="17.3s" x={1500} y={770} s={28} c={C.green} mono out="22.2s">unsat</Lb>
      <Lb at="25.3s" x={GX + 400} y={GY - 120} s={44} c={C.green}>Q.E.D.</Lb>
      {/* the trust stack */}
      {S.on('26.8s') ? TRUST.map((t, k) => {
        const g = gone(k);
        const y = k < 3 ? 520 + k * 84 - g * 120 : lerp(520 + k * 84, 520 + (k - 3) * 84 + 252, close);
        const lit = k === 3 ? close : k === 4 ? S.ease('31.5s', 8) : 0;
        return <div key={t} style={{position: 'absolute', left: 1500, top: y, width: 320, height: 72, opacity: S.lin('26.8s', 8, k * 2) * (1 - g), borderRadius: 10, border: `2.5px solid ${lit > 0 ? mix(C.line, k === 3 ? C.green : C.amber, lit) : C.line}`, background: rgba(lit > 0 ? (k === 3 ? C.green : C.amber) : C.slate, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(30, 700, C.text)}}>{k === 4 && lit > 0.5 ? 'the model you wrote' : t}</div>;
      }) : null}
    </>
  );
};

// S7-7: threads from invariant to lemma and loop to recursion; plate #3 as a lock cylinder
export const F38: React.FC = () => {
  const S = useS();
  const mp = S.ease('19.2s', 14);
  const dim = 1 - 0.65 * mp;
  const GO = ['def go : Nat → Nat → Nat', '  | 0,     s => s', '  | k + 1, s => go k (s + (k + 1))'];
  const gy = 240, gs = 28;
  const thY = gy + codeGeo(gs).pad * 2 + codeGeo(gs).lh * 3 + 24;
  const eqP = S.on('12.6s') ? 1 : S.on('10.7s') ? 0.55 : S.on('8.1s') ? 0.25 : 0;
  const LEMMA = 'go k s = s + sumTo k';
  return (
    <>
      <div style={{position: 'absolute', inset: 0, opacity: dim}}>
        <Code x={100} y={240} w={640} s={30} lines={['while i < n', 'invariant s == tri(i)', '{ i += 1; s += i; }']} o={S.lin('1.0s', 8)}
          ln={i => ({c: i === 1 ? mix(C.text, C.amber, S.ease('1.4s', 8)) : C.blue, hl: i === 1 ? S.ease('1.4s', 8) : 0})} />
        <Code x={1000} y={gy} w={820} s={gs} lines={GO} o={S.lin('3.9s', 8)} ln={i => ({c: C.blue, hl: i === 0 ? bump(S.lin('5.8s', 20)) : 0, hc: C.blue})} />
        {S.on('8.1s') ? <div style={{position: 'absolute', left: 1000, top: thY, opacity: S.lin('8.1s', 8)}}>
          <div style={{...txt(28, 700, C.amber, true)}}>theorem go_spec (k s : Nat) :</div>
          <div style={{...txt(30, 700, C.amber, true), marginTop: 8, marginLeft: 56, whiteSpace: 'pre'}}>{LEMMA.slice(0, Math.round(LEMMA.length * eqP))}</div>
        </div> : null}
        <Svg>
          {S.on('13.7s') ? <Draw d={`M740,${lineY(240, 30, 1)} C870,${lineY(240, 30, 1)} 870,${thY + 20} 990,${thY + 20}`} p={S.ease('13.7s', 18)} c={C.amber} w={4} dash={S.ease('13.7s', 18) >= 1 ? '10 8' : undefined} len={500} /> : null}
          {S.on('15.6s') ? <Draw d={`M420,236 C420,110 1560,110 1560,236`} p={S.ease('15.6s', S.at('16.6s') - S.at('15.6s'))} c={C.violet} w={4} len={1600} /> : null}
        </Svg>
        <Lb at="15.6s" x={1040} y={170} s={26} c={C.violet} wt={600}>the induction became a recursion</Lb>
      </div>
      <MPlate x={720} y={540} w={480} n="#3" kind="pa" k={[S.ease('20.2s', 10), S.ease('21.5s', 10), S.ease('23.7s', 10)]} o={mp}
        cap="code is already math" capP={S.lin('25.9s', 8)} cap2="proving is type-checking" cap2P={S.lin('27.9s', 8)} capS={32} />
      <Illus x={1220} y={560} at="19.2s" />
    </>
  );
};
