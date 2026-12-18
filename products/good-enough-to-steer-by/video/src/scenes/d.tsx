// S4 Shape the sum, first half: factoring (rods), Horner's scheme (gimbal), a sine from a series (batten and ducks),
// and how many terms you need (a sounding chart of the error).
import React, {useMemo} from 'react';
import * as d3 from 'd3';
import {outline} from '@remotion/effects/outline';
import {C, FONT, HAND, MONO, SERIF, H, In, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {V} from '../values';
import {Sheet, Shadow} from '../world';
import {Reckoning, Code, Fm, Lbl, Note, ez, li, since, span, lerp, clamp01, smooth, fmt, gen, R} from '../motifs';
import {Stage3D, THREE, drawTexture, useFontsReady, V3} from '../lib3d';

// ================================================================ S0401 Three rods, one stretch
const HO = V.horner;
const ABC = [HO.A, HO.B, HO.C] as number[];
const XV = HO.x as number;
const U = 32, SX0 = 200, SCY = 738;              // px per unit on the chart's scale; where rods lie on it
const RX = 1150, RY = [292, 352, 412];             // where the short rods wait
/** A brass rod lying on the table, len px long. */
const Rod: React.FC<{x: number; y: number; len: number; o?: number}> = ({x, y, len, o = 1}) => len <= 0 ? null : (
  <g opacity={o}>
    <rect x={x + 3} y={y - 8} width={len} height={22} rx={11} fill="#000" opacity={0.35} />
    <rect x={x} y={y - 11} width={len} height={22} rx={11} fill="url(#w-brass)" stroke="#6e5018" strokeWidth={2} />
    <rect x={x + 8} y={y - 7} width={Math.max(0, len - 16)} height={4} rx={2} fill="#fff" opacity={0.3} />
  </g>
);
export const S0401: React.FC = () => {
  const S = useS();
  const cum = [0, ABC[0] * XV, (ABC[0] + ABC[1]) * XV];          // 0, 10, 25
  const t0 = (k: number) => S.at('written', 16 + 30 * k);
  // phase one: each rod moves to the scale, then stretches five times longer
  const mv = (k: number) => smooth(clamp01((S.f - t0(k)) / 10));
  const st = (k: number) => smooth(clamp01((S.f - t0(k) - 10) / 16));
  // phase two: spring back, join, stretch once
  const back = S.on('first') ? S.sp('first', 0, {damping: 11, stiffness: 120}) : 0;
  const join = smooth(clamp01((S.f - S.at('first', 18)) / 18));
  const mv9 = smooth(clamp01((S.f - S.at('first', 44)) / 10));
  const st9 = smooth(clamp01((S.f - S.at('first', 54)) / 22));
  const total = ABC.reduce((a, b) => a + b, 0);                    // 9
  const rods: React.ReactNode[] = [];
  if (!S.on('first', 44)) ABC.forEach((v, k) => {
    // phase one position
    const x1 = lerp(RX, SX0 + cum[k] * U, mv(k)), y1 = lerp(RY[k], SCY, mv(k)), l1 = v * U * lerp(1, XV, st(k));
    // phase two: back to the waiting place, then joined end to end
    const jx = RX + ABC.slice(0, k).reduce((a, b) => a + b, 0) * U, jy = 560;
    const x2 = lerp(lerp(x1, RX, back), jx, join), y2 = lerp(lerp(y1, RY[k], back), jy, join), l2 = lerp(l1, v * U, Math.min(1, back));
    rods.push(<Rod key={k} x={S.on('first') ? x2 : x1} y={S.on('first') ? y2 : y1} len={S.on('first') ? l2 : l1} o={li(S, 'factor', 10)} />);
  });
  const mul1 = [0, 1, 2].filter(k => S.f >= t0(k) + 26).length;
  const add1 = [1, 2].filter(k => S.f >= t0(k) + 26).length;
  const tally = !S.on('first') ? {mul: mul1, add: add1} : {mul: S.f >= S.at('first', 76) ? 1 : 0, add: S.on('never', 10) ? 0 : S.f >= S.at('first', 36) ? 2 : 0};
  return <>
    <H>Factor it</H>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <Sheet x={160} y={690} w={1540} h={160} seed="scale1" border={false}>{null}</Sheet>
      <line x1={SX0} x2={SX0 + 45 * U} y1={SCY + 20} y2={SCY + 20} stroke={C.ink} strokeWidth={2.5} />
      {Array.from({length: 46}, (_, i) => <line key={i} x1={SX0 + i * U} x2={SX0 + i * U} y1={SCY + 20} y2={SCY + 20 + (i % 5 ? 12 : 24)} stroke={C.ink} strokeWidth={i % 5 ? 1.5 : 2.5} />)}
      {Array.from({length: 10}, (_, i) => <text key={i} x={SX0 + i * 5 * U} y={SCY + 76} textAnchor="middle" fontFamily={SERIF} fontWeight={600} fontSize={28} fill={C.ink}>{i * 5}</text>)}
      {S.on('factor') ? ABC.map((v, k) => <text key={k} x={RX - 24} y={RY[k] + 10} textAnchor="end" fontFamily={SERIF} fontSize={32} fill={C.text} opacity={li(S, 'factor', 10) * (S.on('first') ? Math.min(1, back) * (1 - join) : 1 - mv(k))}><tspan fontStyle="italic">{'ABC'[k]}</tspan> = {v}</text>) : null}
      {rods}
      {/* phase one: the products on the scale */}
      {!S.on('first') ? ABC.map((v, k) => S.f >= t0(k) + 26 ? <text key={k} x={SX0 + (cum[k] + v * XV / 2) * U} y={SCY - 26} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={28} fill={C.ink}>{v} × {XV} = {v * XV}</text> : null) : null}
      {/* phase two: one rod of nine, stretched once */}
      {S.on('first', 36) && !S.on('first', 44) ? <text x={RX + total * U / 2} y={560 - 30} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={28} fill={C.brassL}>{ABC.join(' + ')} = {total}</text> : null}
      {S.on('first', 44) ? <Rod x={lerp(RX, SX0, mv9)} y={lerp(560, SCY, mv9)} len={total * U * lerp(1, XV, st9)} /> : null}
      {S.on('first', 76) ? <text x={SX0 + total * XV * U / 2} y={SCY - 26} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={28} fill={C.ink}>{total} × {XV} = {total * XV}</text> : null}
    </svg>
    <In at="written" x={110} y={240}><Fm s={50}>y = A·x + B·x + C·x</Fm><Fm s={32} c={C.dim} plain>{'   (3 ×, 2 +)'}</Fm></In>
    <In at="first" x={110} y={316}><Fm s={50}>→ y = (A + B + C)·x</Fm><Fm s={32} c={C.dim} plain>{'   (1 ×, 2 +)'}</Fm></In>
    <In at="written" d={20} x={110} y={410}><Fm s={30} c={C.dim} plain>{`for example A, B, C = ${ABC.join(', ')} and x = ${XV}:`}</Fm></In>
    <In at="three" x={110} y={456}><Fm s={40} plain>{HO.factor.slice(0, 3).join(' + ')}</Fm></In>
    <In at="first" d={76} x={110} y={510}><Fm s={40} plain>{`= ${total} × ${XV} = `}</Fm><Fm s={40} c={C.brassL} w={700}>{String(HO.factor[4])}</Fm></In>
    <Note at="never" x={110} y={590} s={30}>constants never change? add them before the program runs</Note>
    <Illus x={160} y={878} t="rods: illustration" at="factor" />
    {S.on('written', 20) ? <Reckoning t={tally} o={li(S, 'written', 10, 20)} /> : null}
  </>;
};

// ================================================================ S0402 Gimbal rings (three.js)
const RINGS = HO.rings as number[];               // 13, 69, 345
const brassMat = (c: string) => <meshStandardMaterial color={c} metalness={0.85} roughness={0.3} />;
const Pin: React.FC<{a: V3; b: V3}> = ({a, b}) => {
  const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b), mid = va.clone().add(vb).multiplyScalar(0.5), len = va.distanceTo(vb);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), vb.clone().sub(va).normalize());
  return <mesh position={mid} quaternion={q} castShadow><cylinderGeometry args={[0.075, 0.075, len, 16]} />{brassMat('#d8b45e')}</mesh>;
};
const Card: React.FC<{top: string; val: string; fonts: boolean; turn: number}> = ({top, val, fonts, turn}) => {
  const tex = useMemo(() => drawTexture(512, 512, (g) => {
    g.fillStyle = C.paper; g.beginPath(); g.arc(256, 256, 252, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#8a6a24'; g.lineWidth = 8; g.stroke();
    g.fillStyle = C.ink; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = `italic 500 78px ${SERIF}`; g.fillText(top, 256, 190);
    g.font = `700 120px ${SERIF}`; g.fillText(val, 256, 330);
  }), [top, val, fonts]);
  return <mesh rotation={[0, 0, turn]}><circleGeometry args={[1.45, 64]} /><meshStandardMaterial map={tex} roughness={0.8} side={THREE.DoubleSide} /></mesh>;
};
const Gimbal: React.FC<{a1: number; a2: number; a3: number; top: string; val: string; fonts: boolean; turn: number}> = ({a1, a2, a3, top, val, fonts, turn}) => (
  <group>
    <mesh position={[0, -3.45, 0]} receiveShadow castShadow><boxGeometry args={[7.6, 0.4, 2.2]} /><meshStandardMaterial color="#5a2f1d" roughness={0.6} /></mesh>
    {[-1, 1].map(s => <group key={s}>
      <mesh position={[s * 3.45, -1.65, 0]} castShadow><boxGeometry args={[0.22, 3.6, 0.22]} />{brassMat('#b48c3a')}</mesh>
      <Pin a={[s * 3.0, 0, 0]} b={[s * 3.5, 0, 0]} />
    </group>)}
    <group rotation={[a3, 0, 0]}>
      <mesh castShadow><torusGeometry args={[3.0, 0.11, 20, 160]} />{brassMat('#a8823a')}</mesh>
      <Pin a={[0, 2.35, 0]} b={[0, 2.95, 0]} /><Pin a={[0, -2.35, 0]} b={[0, -2.95, 0]} />
      <group rotation={[0, a2, 0]}>
        <mesh castShadow><torusGeometry args={[2.35, 0.1, 20, 140]} />{brassMat('#c9a24a')}</mesh>
        <Pin a={[1.7, 0, 0]} b={[2.3, 0, 0]} /><Pin a={[-1.7, 0, 0]} b={[-2.3, 0, 0]} />
        <group rotation={[a1, 0, 0]}>
          <mesh castShadow><torusGeometry args={[1.7, 0.09, 20, 120]} />{brassMat('#e2c06a')}</mesh>
          <Card top={top} val={val} fonts={fonts} turn={turn} />
        </group>
      </group>
    </group>
  </group>
);
/** A small brass dial whose needle ticks once. */
const Dial: React.FC<{x: number; y: number; tick: number; label: string}> = ({x, y, tick, label}) => (
  <g transform={`translate(${x},${y})`}>
    <circle cx={3} cy={5} r={46} fill="#000" opacity={0.4} />
    <circle cx={0} cy={0} r={46} fill="url(#w-brassR)" stroke="#6e5018" strokeWidth={2} />
    <circle cx={0} cy={0} r={36} fill="#f3ead2" />
    {Array.from({length: 12}, (_, i) => { const a = i * Math.PI / 6; return <line key={i} x1={Math.sin(a) * 30} y1={-Math.cos(a) * 30} x2={Math.sin(a) * 35} y2={-Math.cos(a) * 35} stroke={C.ink} strokeWidth={2} />; })}
    <line x1={0} y1={0} x2={Math.sin(tick * Math.PI / 6) * 28} y2={-Math.cos(tick * Math.PI / 6) * 28} stroke={tick > 0.5 ? C.red : C.ink} strokeWidth={4} strokeLinecap="round" />
    <circle cx={0} cy={0} r={5} fill="#6e5018" />
    <text x={0} y={76} textAnchor="middle" fontFamily={SERIF} fontSize={26} fill={C.text}>{label}</text>
  </g>
);
export const S0402: React.FC = () => {
  const S = useS();
  const fonts = useFontsReady();
  const q = Math.PI / 2;
  const a1 = -q * smooth(clamp01((S.f - S.at('r1', 6)) / 20));
  const a2 = q * smooth(clamp01((S.f - S.at('r2', 6)) / 20));
  const a3 = q * smooth(clamp01((S.f - S.at('r3', 6)) / 20));
  const op = smooth(clamp01((S.f - S.at('r3', 12)) / 160)), orbit = (2 * Math.PI + Math.PI / 6) * op;
  // the camera rises as it orbits, so the outer ring, now level, passes below the card's 345 rather than across it
  const P: V3 = [11.5 * Math.sin(orbit), 1.7 + 2.6 * op, 11.5 * Math.cos(orbit)];
  const val = S.on('r3', 16) ? String(RINGS[2]) : S.on('r2', 16) ? String(RINGS[1]) : S.on('r1', 16) ? String(RINGS[0]) : '?';
  const top = S.on('r3', 16) ? '· x' : S.on('r2', 16) ? '· x + C' : 'A·x + B';
  const turn = -q * smooth(clamp01((S.f - S.at('r1', 28)) / 30));
  const ticks = [0, 1, 2, 3, 4, 5].map(k => smooth(clamp01((S.f - S.at('six', 4 + 8 * k)) / 5)));
  const written = ticks.filter(t => t >= 1).length;
  const horner = [S.on('r1', 16), S.on('r2', 16), S.on('r3', 16)].filter(Boolean).length;
  const tally = S.on('inside') ? {mul: horner, add: Math.min(2, horner)} : {mul: written, add: written ? 2 : 0};
  const DLB = ['A·x', '·x', '·x', 'B·x', '·x', 'C·x'];
  return <>
    <H>Inside out</H>
    {fonts ? <Stage3D p={P} look={[0, 0, 0]} fov={40} w={900} h={700} style={{left: 560, top: 330}}>
      <Gimbal a1={a1} a2={a2} a3={a3} top={top} val={val} fonts={fonts} turn={turn} />
    </Stage3D> : null}
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
      {S.on('six') ? <g opacity={li(S, 'six', 10)}>
        <text x={110} y={640} fontFamily={FONT} fontWeight={700} fontSize={28} fill={C.dim}>written out: six ×</text>
        {DLB.map((l, k) => <Dial key={k} x={170 + (k % 3) * 150} y={720 + Math.floor(k / 3) * 160} tick={ticks[k]} label={l} />)}
      </g> : null}
    </svg>
    <In at="poly" x={110} y={232}><Fm s={50}>A·x³ + B·x² + C·x</Fm><Fm s={32} c={C.dim} plain>{'   (6 ×, 2 +)'}</Fm></In>
    <In at="inside" x={110} y={304}><Fm s={50}>→ ((A·x + B)·x + C)·x</Fm><Fm s={32} c={C.dim} plain>{'   (3 ×, 2 +)'}</Fm></In>
    <In at="r1" x={110} y={404}><Fm s={34} c="#e2c06a">{`inner ring: A·x + B = ${HO.A} × ${XV} + ${HO.B} = ${RINGS[0]}`}</Fm></In>
    <In at="r2" x={110} y={458}><Fm s={34} c="#d9b45a">{`middle ring: × ${XV}, + ${HO.C} → ${RINGS[1]}`}</Fm></In>
    <In at="r3" x={110} y={512}><Fm s={34} c="#c19a3d">{`outer ring: × ${XV} → ${RINGS[2]}`}</Fm></In>
    <In at="both" x={1000} y={236}><Fm s={38} plain>{`${HO.terms.join(' + ')} = ${RINGS[2]}`}</Fm></In>
    <In at="both" d={10} x={1000} y={292}><Fm s={38} plain>{`((${HO.A * XV} + ${HO.B}) × ${XV} + ${HO.C}) × ${XV} = ${RINGS[2]}`}</Fm></In>
    <Lbl at="horner" x={1210} y={960} s={36} back={false}><span style={{fontFamily: SERIF, fontStyle: 'italic', color: C.brassL}}>Horner's scheme</span></Lbl>
    <Note at="halve" x={110} y={968} s={28}>arranging a formula can halve its cost</Note>
    {S.on('six') ? <Reckoning t={tally} o={li(S, 'six', 10)} foot={S.on('both') ? '6× → 3×' : undefined} /> : null}
  </>;
};

// ================================================================ S0403 Batten and ducks (D3)
const TC = V.taylorCurves;
const TXS = TC.x as number[], TSIN = TC.sin as number[], TT = TC.terms as number[][];
const BX0 = 170, BX1 = 1240, BY0 = 410, BY1 = 930;
const bx = d3.scaleLinear().domain([-Math.PI, Math.PI]).range([BX0, BX1]);
const by = d3.scaleLinear().domain([-1.8, 1.8]).range([BY1, BY0]);
const line = d3.line<[number, number]>().curve(d3.curveMonotoneX);
const DUCKX = [1.7, -2.3, 2.75];                  // where the duck for terms 2, 3 and 4 is placed
export const S0403: React.FC = () => {
  const S = useS();
  // the batten's shape: between consecutive term curves, as each term is added
  const stage = 1 + [1, 2, 3].reduce((a, k) => a + smooth(clamp01((S.f - S.at(['t2', 't3', 't4'][k - 1], 4)) / 22)), 0);
  const k0 = Math.min(3, Math.floor(stage) - 1), fr = stage - 1 - k0;
  const cur = TXS.map((x, i) => lerp(TT[k0][i], TT[Math.min(3, k0 + 1)][i], fr));
  const yAt = (x: number) => { const i = Math.round((x + Math.PI) / (2 * Math.PI) * (TXS.length - 1)); return cur[i]; };
  const shown = S.on('t1');
  const at1 = TC.at1 as number, sin1 = TC.sin1 as number;
  const term = (k: string) => S.on(k) ? li(S, k, 8) : 0.18;
  return <>
    <H>A sine from multiplies and adds</H>
    <In at="taylor" x={110} y={226}>
      <span style={{whiteSpace: 'nowrap'}}>
        <Fm s={52}>sin x ≈ </Fm>
        <Fm s={52} style={{opacity: term('t1')}}>x</Fm>
        <Fm s={52} style={{opacity: term('t2')}}> − x³/3!</Fm>
        <Fm s={52} style={{opacity: term('t3')}}> + x⁵/5!</Fm>
        <Fm s={52} style={{opacity: term('t4')}}> − x⁷/7!</Fm>
        <Fm s={30} c={C.dim} plain>{'    radians: π = 180°'}</Fm>
      </span>
    </In>
    <Code at="nest" x={110} y={300} s={28} text={'x·(1 − x²·(1/6 − x²·(1/120 − x²/5040)))'} />
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <defs><clipPath id="s43clip"><rect x={BX0} y={BY0} width={BX1 - BX0} height={BY1 - BY0} /></clipPath></defs>
      <Sheet x={110} y={386} w={1190} h={580} seed="batten" border={false}>{null}</Sheet>
      <line x1={BX0} x2={BX1} y1={by(0)} y2={by(0)} stroke={rgba(C.ink, 0.5)} strokeWidth={2} />
      <line x1={bx(0)} x2={bx(0)} y1={BY0} y2={BY1} stroke={rgba(C.ink, 0.35)} strokeWidth={1.5} />
      {[[-Math.PI, '−π'], [-Math.PI / 2, '−π/2'], [Math.PI / 2, 'π/2'], [Math.PI, 'π']].map(([v, l]) => <g key={l as string}>
        <line x1={bx(v as number)} x2={bx(v as number)} y1={by(0) - 8} y2={by(0) + 8} stroke={C.ink} strokeWidth={2} />
        <text x={bx(v as number) + (v === Math.PI ? -16 : v === -Math.PI ? 16 : 0)} y={by(0) + 40} textAnchor="middle" fontFamily={SERIF} fontSize={28} fill={C.ink}>{l}</text>
      </g>)}
      {[1, -1].map(v => <text key={v} x={bx(0) - 12} y={by(v) + 9} textAnchor="end" fontFamily={SERIF} fontSize={26} fill={rgba(C.ink, 0.7)}>{v > 0 ? '1' : '−1'}</text>)}
      {/* the faint printed sine */}
      <path d={line(TXS.map((x, i) => [bx(x), by(TSIN[i])]))!} fill="none" stroke={rgba(C.blue, 0.55)} strokeWidth={4} strokeDasharray="2 7" strokeLinecap="round" />
      {/* the batten */}
      {shown ? <g clipPath="url(#s43clip)" opacity={li(S, 't1', 8)}>
        <path d={line(TXS.map((x, i) => [bx(x) + 3, by(cur[i]) + 6]))!} fill="none" stroke="#000" strokeOpacity={0.25} strokeWidth={14} />
        <path d={line(TXS.map((x, i) => [bx(x), by(cur[i])]))!} fill="none" stroke="#5b3b1f" strokeWidth={13} strokeLinecap="round" />
        <path d={line(TXS.map((x, i) => [bx(x), by(cur[i])]))!} fill="none" stroke="#d2a86a" strokeWidth={7} strokeLinecap="round" />
      </g> : null}
      {/* the ducks: one more for each term */}
      {DUCKX.map((x, k) => {
        const cue = ['t2', 't3', 't4'][k]; if (!S.on(cue)) return null;
        const yb = by(yAt(x)), down = TT[k + 1][Math.round((x + Math.PI) / (2 * Math.PI) * (TXS.length - 1))] < TT[k][Math.round((x + Math.PI) / (2 * Math.PI) * (TXS.length - 1))];
        const side = down ? -1 : 1, drop = 1 - ez(S, cue, 10);
        const cx = bx(x), cy = Math.max(BY0 + 26, Math.min(BY1 - 26, yb + side * 44 - 40 * drop * (down ? 1 : -1)));
        return <g key={k} opacity={li(S, cue, 6)}>
          <line x1={cx} y1={cy} x2={cx} y2={yb + side * 8} stroke="url(#w-brass)" strokeWidth={5} />
          <ellipse cx={cx + 4} cy={cy + 6} rx={40} ry={20} fill="#000" opacity={0.3} />
          <ellipse cx={cx} cy={cy} rx={40} ry={20} fill="url(#w-lead)" stroke="#2b2e31" strokeWidth={2} />
          <ellipse cx={cx + 30} cy={cy - 10} rx={14} ry={10} fill="url(#w-lead)" stroke="#2b2e31" strokeWidth={2} />
          <text x={cx} y={cy + 8} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={20} fill="#f1ece0">{['x³', 'x⁵', 'x⁷'][k]}</text>
        </g>;
      })}
      {S.on('at1') ? <g opacity={li(S, 'at1', 8)}>
        <line x1={bx(1)} x2={bx(1)} y1={by(0)} y2={by(at1)} stroke={C.red} strokeWidth={2.5} strokeDasharray="6 5" />
        <circle cx={bx(1)} cy={by(at1)} r={9} fill={C.red} stroke={C.paper} strokeWidth={2} />
      </g> : null}
    </svg>
    <Lbl at="t1" x={1340} y={420} s={28} back={false} c={C.dim}>the batten: x alone</Lbl>
    <Lbl at="t2" d={10} x={1340} y={470} s={28} back={false} c={C.dim}>each term adds a duck</Lbl>
    <In at="at1" x={1340} y={600}><Fm s={40} plain>at x = 1:</Fm></In>
    <In at="at1" d={10} x={1340} y={660}><Fm s={34} c={C.dim} plain>four terms</Fm><Fm s={44} w={700} c={C.brassL} plain>{'  ' + at1.toFixed(6)}</Fm></In>
    <In at="true" x={1340} y={730}><Fm s={34} c={C.dim} plain>sine</Fm><Fm s={44} w={700} plain>{'  ' + sin1.toFixed(6)}</Fm></In>
    <Illus x={1340} y={968} t="batten and ducks: illustration" at="t1" />
  </>;
};

// ================================================================ S0404 A chart of safe water (outline: swapped in for liquidContours)
const TF = V.taylorField as number[][];          // log10 |error| for 1..5 terms, 65 points over [0, π]
const TY = V.taylor;
const TL = V.taylorLevels;
const NX = 129, SUB = 12, NY = 4 * SUB + 1;
const GRID = (() => {
  const out: number[] = [];
  for (let j = 0; j < NY; j++) {
    const kf = j / SUB, k0 = Math.min(3, Math.floor(kf)), fr = kf - k0;
    for (let i = 0; i < NX; i++) { const ii = Math.abs(i - 64), a = Math.max(-8, TF[k0][ii]), b = Math.max(-8, TF[k0 + 1][ii]); out.push(-(a + (b - a) * fr)); }
  }
  return out;
})();
// depth bands: −log10 of the error; deeper (smaller error) is paler, as on a sea chart
const BANDS: [number, string, string][] = [
  [-Infinity, '#c9ad74', '≥ 0.5'], [-Math.log10(0.5), '#e4cf98', '0.1 – 0.5'], [1, '#9fc0cf', '0.01 – 0.1'],
  [2, '#c6dce4', '0.001 – 0.01'], [3, '#e1ebec', '0.0001 – 0.001'], [4, '#f7f4ea', '< 0.0001'],
];
const FX0 = 270, FX1 = 1250, FY0 = 290, FY1 = 720;
const fx = (x: number) => FX0 + (x / (NX - 1)) * (FX1 - FX0);
const fy = (j: number) => FY1 - (j / (NY - 1)) * (FY1 - FY0);
const xr = d3.scaleLinear().domain([-Math.PI, Math.PI]).range([FX0, FX1]);
const rowY = (k: number) => fy((k - 1) * SUB);
const CONT = d3.contours().size([NX, NY]).thresholds(BANDS.slice(1).map(b => b[0]))(GRID);
const geo = d3.geoPath(d3.geoTransform({point(x, y) { (this as any).stream.point(fx(x - 0.5), fy(y - 0.5)); }}));
const sig2 = (v: number) => Number(v.toPrecision(2)).toString();
export const S0404: React.FC = () => {
  const S = useS();
  const safe = CONT[2];                              // threshold 2: error ≤ 1%
  const w0 = S.at('two', -10), w1 = S.at('quarter', 15);
  const inWin = S.f >= w0 && S.f <= w1;
  const fxO = clamp01((S.f - w0) / 12) * (1 - clamp01((S.f - w1 + 12) / 12));
  const b02 = 0.2 * Math.PI;
  const bracket = gen.linearPath([[xr(-b02), FY1 + 60], [xr(-b02), FY1 + 74], [xr(b02), FY1 + 74], [xr(b02), FY1 + 60]], {roughness: 1.1, strokeWidth: 3, stroke: C.pencil, seed: 3});
  return <>
    <H>How many terms?</H>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <defs><clipPath id="s44clip"><rect x={FX0} y={FY0} width={FX1 - FX0} height={FY1 - FY0} /></clipPath></defs>
      <Sheet x={110} y={240} w={1200} h={600} seed="sound" border>{null}</Sheet>
      <g clipPath="url(#s44clip)" opacity={li(S, 'range', 14)}>
        <rect x={FX0} y={FY0} width={FX1 - FX0} height={FY1 - FY0} fill={BANDS[0][1]} />
        {CONT.map((c, i) => <path key={i} d={geo(c as any) || ''} fill={BANDS[i + 1][1]} stroke={rgba(C.ink, i === 1 ? 0.8 : 0.35)} strokeWidth={i === 1 ? 2.5 : 1.2} />)}
        {S.on('error') && !inWin ? <path d={geo(safe as any) || ''} fill="none" stroke={C.green} strokeWidth={3} opacity={li(S, 'error', 10)} /> : null}
      </g>
      <rect x={FX0} y={FY0} width={FX1 - FX0} height={FY1 - FY0} fill="none" stroke={C.ink} strokeWidth={2} />
      {[1, 2, 3, 4, 5].map(k => <text key={k} x={FX0 - 14} y={rowY(k) + 9} textAnchor="end" fontFamily={SERIF} fontSize={26} fill={C.ink}>{k} term{k > 1 ? 's' : ''}</text>)}
      {[[-Math.PI, '−π'], [-Math.PI / 2, '−π/2'], [0, '0'], [Math.PI / 2, 'π/2'], [Math.PI, 'π']].map(([v, l]) => <g key={l as string}>
        <line x1={xr(v as number)} x2={xr(v as number)} y1={FY1} y2={FY1 + 10} stroke={C.ink} strokeWidth={2} />
        <text x={xr(v as number)} y={FY1 + 40} textAnchor="middle" fontFamily={SERIF} fontSize={28} fill={C.ink}>{l}</text>
      </g>)}
      <text x={(FX0 + FX1) / 2} y={278} textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontSize={28} fill={rgba(C.ink, 0.8)}>input x, across ± π</text>
      {/* the pencilled bracket, and the rows it picks out */}
      {S.on('fifth') ? <g>
        <R d={bracket} t={li(S, 'fifth', 14)} />
        <text x={xr(0)} y={FY1 + 104} textAnchor="middle" fontFamily={HAND} fontSize={30} fill={C.pencil} opacity={li(S, 'fifth', 10, 10)}>± 0.2π</text>
        <rect x={xr(-b02)} y={rowY(1) - 16} width={xr(b02) - xr(-b02)} height={20} fill="none" stroke={C.ink} strokeWidth={3} opacity={li(S, 'fifth', 10, 14)} />
      </g> : null}
      {S.on('two') ? <rect x={xr(-b02)} y={rowY(2) - 12} width={xr(b02) - xr(-b02)} height={24} fill="none" stroke="#2f5a2c" strokeWidth={4} opacity={li(S, 'two', 10)} /> : null}
      {S.on('quarter') ? [-1, 1].map(s => <line key={s} x1={xr(s * Math.PI / 2)} x2={xr(s * Math.PI / 2)} y1={FY0} y2={FY1} stroke={C.pencil} strokeWidth={3} strokeDasharray="8 6" opacity={li(S, 'quarter', 10)} />) : null}
      {S.on('quarter') ? <circle cx={xr(Math.PI / 2)} cy={rowY(4)} r={10} fill={C.ink} opacity={li(S, 'quarter', 10, 10)} /> : null}
      {S.on('half') ? [-1, 1].map(s => <g key={s} opacity={li(S, 'half', 10)}>
        <circle cx={xr(s * Math.PI) - s * 6} cy={rowY(4)} r={10} fill={C.red} />
        <text x={xr(s * Math.PI) - s * 24} y={rowY(4) - 18} textAnchor={s > 0 ? 'end' : 'start'} fontFamily={HAND} fontWeight={700} fontSize={30} fill={C.red}>{sig2(TY.full4)}</text>
      </g>) : null}
      {/* the sounding key */}
      <g opacity={li(S, 'range', 14)}>
        <text x={1350} y={270} fontFamily={FONT} fontWeight={800} fontSize={24} letterSpacing={2} fill={C.dim}>WORST ERROR</text>
        {BANDS.slice().reverse().map(([, c, l], i) => <g key={i}>
          <rect x={1350} y={292 + i * 56} width={70} height={40} rx={4} fill={c} stroke={rgba(C.ink, 0.5)} />
          <text x={1436} y={321 + i * 56} fontFamily={FONT} fontWeight={600} fontSize={26} fill={C.text}>{l}</text>
        </g>)}
        {S.on('error') ? <text x={1350} y={292 + 6 * 56 + 24} fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.greenL} opacity={li(S, 'error', 10)}>green edge: 1% (safe water)</text> : null}
      </g>
    </svg>
    {/* the edge of safe water: the outline effect rings the 1% region while the bracket rows are read */}
    {inWin ? <Fx x={FX0} y={FY0} w={FX1 - FX0} h={FY1 - FY0} effects={[outline({width: 7, color: C.green, opacity: fxO})]}>
      <svg width={FX1 - FX0} height={FY1 - FY0} style={{position: 'absolute', left: 0, top: 0}}>
        <g transform={`translate(${-FX0},${-FY0})`}>
          {CONT.slice(2).map((c, i) => <path key={i} d={geo(c as any) || ''} fill={BANDS[i + 3][1]} stroke={rgba(C.ink, 0.35)} strokeWidth={1.2} />)}
          <path d={geo(safe as any) || ''} fill={C.green} fillOpacity={0.22 * fxO} />
        </g>
      </svg>
    </Fx> : null}
    <In at="nearly" x={110} y={866}><Fm s={30} plain>{`within ± 0.2π:  x alone ≤ ${(TY.rel1 * 100).toFixed(1)}%`}</Fm></In>
    <In at="two" x={620} y={866}><Fm s={30} plain>{`·  2 terms ≤ ${sig2(TY.rel2 * 100)}%`}</Fm></In>
    <In at="quarter" x={110} y={916}><Fm s={30} plain>{`within ± π/2:  ${TY.half.map((v: number, i: number) => `${i + 1} term${i ? 's' : ''} ${sig2(v)}`).join('  ·  ')}`}</Fm></In>
    <In at="half" x={110} y={966}><Fm s={30} plain>{`within ± π:  4 terms ${sig2(TY.full4)}  ·  5 terms ${sig2(TY.full5)}`}</Fm></In>
  </>;
};
