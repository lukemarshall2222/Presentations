// Debug (the sketched box; assert-equals) and Equality (switches; mirrors and not-a-number).
import React from 'react';
import rough from 'roughjs';
import {noiseDisplacement} from '@remotion/effects/noise-displacement';
import {C, FONT, H, Svg, useS, rgba, interpolate, CL, Ring} from '../kit';
import {RustCard, CompilerMessage, TerminalCard, rustGeom, paintRust} from '../rustkit';
import {Fx, Illus, Lab, Question, useGapDim, useAfterGap} from '../motifs';
import {Strip, layStrip, catchCells, RING_CELLS, CELL_H, Tile, Switch, Bulb, Mirror, Tx, Ln, Out, TC, mono, lerp, cl01, smooth, path, mix, NEVER} from '../world';
import {DEBUG_MISSING_1, DEBUG_MISSING_HELP, PRINT_DEBUG, PRINT_PRETTY, DEBUG_RING_OUT, DEBUG_PRETTY, ASSERT_MAIN, ASSERT_PANIC, ASSERT_NO_DEBUG, DERIVE_DEBUG_PEQ,
  EQ_PRINTS, EQ_OUT, NAN_LET, NAN_PRINTS, NAN_OUT, EQ_F32_ERR} from '../code';

const gen = rough.generator();
/** Rough.js output as plain SVG paths. */
const RoughPaths: React.FC<{d: any; o?: number}> = ({d, o = 1}) => <g opacity={o}>{gen.toPaths(d).map((p, i) => <path key={i} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill={p.fill && p.fill !== 'none' ? p.fill : 'none'} strokeLinecap="round" strokeLinejoin="round" />)}</g>;

// ------------------------------------------------------------------ S0201 For programmers (the sketched box)
type V3 = [number, number, number];
const CUBE: V3[] = [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]];
const EDGES = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
// faces: corner indices, counter-clockwise seen from outside
const FACES: Record<string, number[]> = {front: [0, 1, 2, 3], back: [5, 4, 7, 6], left: [4, 0, 3, 7], right: [1, 5, 6, 2], top: [4, 5, 1, 0], bottom: [3, 2, 6, 7]};
const BOXC = {x: 520, y: 600};
const project = (p: V3, ry: number, rx: number, c: V3, A: number): [number, number, number] => {
  let [x, y, z] = [c[0] + p[0] * A, c[1] + p[1] * A, c[2] + p[2] * A];
  const cy = Math.cos(ry), sy = Math.sin(ry);
  [x, z] = [x * cy + z * sy, -x * sy + z * cy];
  const cx = Math.cos(rx), sx = Math.sin(rx);
  [y, z] = [y * cx - z * sx, y * sx + z * cx];
  const D = 1100, F = 1100 / (z + D);
  return [BOXC.x + x * F, BOXC.y + y * F, z];
};
const PRETTY = DEBUG_PRETTY.split('\n');
const PX = 150, PY = 396, PS = 30, PLH = 45;
const lineRect = (i: number) => { const l = PRETTY[i]; const ind = l.length - l.trimStart().length; return {x: PX + ind * PS * 0.6 - 10, y: PY + i * PLH, w: l.trim().length * PS * 0.6 + 20, h: PLH - 4}; };
// the faces that carry a field, where they open to (a flat net), and the pretty line they become
const OPEN: {box: 'catch' | 'ring'; face: string; label: string; net: [number, number]; line: number}[] = [
  {box: 'catch', face: 'top', label: 'Catch', net: [520, 470], line: 0},
  {box: 'catch', face: 'left', label: 'ring: Ring', net: [215, 590], line: 1},
  {box: 'catch', face: 'front', label: 'species: "robin"', net: [520, 590], line: 5},
  {box: 'catch', face: 'right', label: 'wing_mm: 72.5', net: [825, 590], line: 6},
  {box: 'ring', face: 'front', label: "series: 'K'", net: [367, 720], line: 2},
  {box: 'ring', face: 'right', label: 'number: 40211', net: [673, 720], line: 3},
];
const NW = 290, NH = 108;
export const S0201: React.FC = () => {
  const S = useS();
  const stopAt = S.at('every');
  // the box turns slowly, then eases to rest when the fields come out
  const turnF = Math.min(S.f, stopAt + 20);
  const RY = 0.78 + 0.34 * Math.sin(turnF / 70), rx = -0.34;
  const boxes = {catch: {c: [0, 0, 0] as V3, A: 200}, ring: {c: [-50, 60, 10] as V3, A: 80}};
  const P = (b: 'catch' | 'ring', i: number, r = RY) => project(CUBE[i], r, rx, boxes[b].c, boxes[b].A);
  const solid = S.on('without') ? S.ease('without', 10) * (1 - S.ease('suggest', 22)) : 0;
  const open = S.on('every', 8) ? smooth(S.lin('every', 30, 8)) : 0;
  const stack = S.on('spread') ? smooth(S.lin('spread', 26)) : 0;
  const sketchO = (1 - solid) * (1 - 0.75 * open) * (1 - stack);
  const pencil = '#c9cdd6';
  const ent = S.sp('debug', 0, {damping: 16});
  const prettyIn = S.on('spread', 18) ? S.ease('spread', 14, 18) : 0;
  return (<>
    <H at="debug" color={TC.Debug}>Debug: for programmers</H>
    <Svg style={{opacity: Math.min(1, ent * 1.5)}}>
      {/* the closed, filled cube: visible faces only, no edges */}
      {solid > 0 ? Object.entries(FACES).map(([k, f]) => {
        const pts = f.map(i => P('catch', i));
        const nz = (pts[1][0] - pts[0][0]) * (pts[2][1] - pts[0][1]) - (pts[1][1] - pts[0][1]) * (pts[2][0] - pts[0][0]);
        if (nz <= 0) return null;
        const shade = k === 'top' ? '#6b7385' : k === 'front' ? '#4b5263' : k === 'right' || k === 'left' ? '#3a404e' : '#2f3440';
        return <polygon key={k} points={pts.map(p => `${p[0]},${p[1]}`).join(' ')} fill={shade} opacity={solid} />;
      }) : null}
      {/* every edge of both boxes, sketched: the back edges as clearly as the front */}
      {sketchO > 0.01 ? (['catch', 'ring'] as const).map(b => EDGES.map(([i, j], k) => {
        const a = P(b, i), c = P(b, j);
        const d = gen.line(Math.round(a[0]), Math.round(a[1]), Math.round(c[0]), Math.round(c[1]), {seed: (b === 'catch' ? 10 : 40) + k, roughness: 1.4, bowing: 1.2, stroke: b === 'catch' ? pencil : C.gold, strokeWidth: b === 'catch' ? 4 : 3.5});
        return <RoughPaths key={b + k} d={d} o={sketchO} />;
      })) : null}
      {/* the faces, swung open flat with a field each, then stacked into the pretty print */}
      {open > 0 ? OPEN.map((o, k) => {
        const f = FACES[o.face], pts = f.map(i => P(o.box, i));
        const lr = lineRect(o.line);
        const tx = lerp(o.net[0] - NW / 2, lr.x, stack), ty = lerp(o.net[1] - NH / 2, lr.y, stack), tw = lerp(NW, lr.w, stack), th = lerp(NH, lr.h, stack);
        const T: [number, number][] = [[tx, ty], [tx + tw, ty], [tx + tw, ty + th], [tx, ty + th]];
        const Q = pts.map((p, i) => [lerp(p[0], T[i][0], open), lerp(p[1], T[i][1], open)] as [number, number]);
        const col = o.box === 'ring' ? C.gold : pencil;
        const d = gen.polygon(Q.map(q => [Math.round(q[0]), Math.round(q[1])] as [number, number]), {seed: 70 + k, roughness: lerp(1.3, 0.6, stack), stroke: col, strokeWidth: 3.5});
        const fade = 1 - prettyIn;
        return (
          <g key={k} opacity={fade}>
            <polygon points={Q.map(q => `${q[0]},${q[1]}`).join(' ')} fill="#242a34" opacity={0.92} />
            <RoughPaths d={d} />
            <Tx x={tx + tw / 2} y={ty + th / 2 + 10} s={lerp(27, PS, stack)} m c={o.box === 'ring' ? C.gold : C.text} o={smooth((open - 0.6) / 0.4) * (1 - smooth(stack * 2.5))}>{o.label}</Tx>
          </g>
        );
      }) : null}
    </Svg>
    {S.on('every') && open > 0 ? <Lab x={75} y={360} s={26} c={C.dim} o={smooth((open - 0.5) * 2) * (1 - stack)}>every field, with its value</Lab> : null}
    {prettyIn > 0 ? <Out x={PX} y={PY - (PLH - PS * 1.5) / 2 - 2} t={DEBUG_PRETTY} s={PS} o={prettyIn} style={{lineHeight: `${PLH}px`}} /> : null}
    {/* the right-hand column: how you ask, the refusal, the outputs */}
    {S.on('q') ? <Ln x={1040} y={250} t={PRINT_DEBUG} s={30} bg o={S.ease('q', 12) * (1 - 0.5 * S.lin('spread', 10))} /> : null}
    {S.on('without') ? <div style={{opacity: 1 - 0.65 * S.lin('with', 12)}}>
      <CompilerMessage text={S.on('suggest') ? DEBUG_MISSING_1 + '\n' + DEBUG_MISSING_HELP : DEBUG_MISSING_1} x={1040} y={350} s={22} at="without" />
      <Illus x={1040} y={S.on('suggest') ? 470 : 437} t="output trimmed" o={S.ease('without', 10, 8)} />
    </div> : null}
    <TerminalCard x={1040} y={520} s={28} at="with" cmd="cargo run -q" cmdAt={S.at('with', -40)} lines={[{t: DEBUG_RING_OUT, at: 'with', d: 6}]} title="with #[derive(Debug)]" />
    {S.on('spread') ? <Ln x={1040} y={760} t={PRINT_PRETTY} s={30} bg o={S.ease('spread', 12)} /> : null}
    {S.on('spread') ? <Lab x={1050} y={830} s={26} c={C.dim} o={S.ease('spread', 12, 8)}>a hash sign after the colon: spread over lines</Lab> : null}
    {S.on(0) ? <Illus x={760} y={900} t="illustration" o={(1 - prettyIn) * Math.min(1, ent)} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0202 What assert-equals needs
const AL = ASSERT_PANIC.split('\n');
const AS = 34, AX = 110, AY = 540, ALH = AS * 1.5, AW = 980;
export const S0202: React.FC = () => {
  const S = useS();
  const g = rustGeom(110, 250, 28);
  const fold = S.on('take') ? smooth(S.lin('take', 20)) : 0;
  const lines = S.on('prints') ? [0, 1, 2].map(i => S.ease('prints', 10, i * 8)) : [0, 0, 0];
  // columns dim from the left where the two lines agree (the labels before column 7 aren't compared)
  const L1 = AL[1], L2 = AL[2];
  const sweep = S.on('why') ? S.lin('why', 36) * L1.length : -1;
  const same = (c: number) => c >= 7 && L1[c] === L2[c];
  const ch = (l: string, row: number) => l.split('').map((c, i) => {
    const dimmed = row > 0 && same(i) && i < sweep;
    const lit = row > 0 && i >= 7 && !same(i) && sweep > i;
    const lab = row > 0 && i < 7 && S.on('lr');
    return <span key={i} style={{color: lit ? C.gold : lab ? C.blue : dimmed ? '#4f5561' : R_TERM, fontWeight: lit || lab ? 700 : 500}}>{c}</span>;
  });
  const digitX = AX + 30 + 41 * AS * 0.6;
  return (<>
    <H at="some" color={TC.Debug}>What assert-equals needs</H>
    <RustCard x={110} y={250} s={28} code={ASSERT_MAIN} at="some" d={6} hl={[{line: 2, at: 'assert', color: C.blue, from: 0, to: 10, out: 'take'}, {line: 2, at: 'take', d: 4, color: C.red, from: 0, to: 28}]} />
    <Illus x={110 + 912 - 130} y={250 + 170 + 12} t="for example" />
    {/* the struct's derive line, with Debug taken off on cue */}
    <div style={{position: 'absolute', left: 1180, top: 268, opacity: S.ease('some', 12, 10)}}>
      <div style={{fontFamily: mono, fontSize: 30, whiteSpace: 'pre', background: '#1b1e25', border: `2px solid ${C.line}`, borderRadius: 12, padding: '8px 18px', position: 'relative'}}>
        {paintRust(S.on('take', 10) ? DERIVE_DEBUG_PEQ.replace('Debug, ', '') : DERIVE_DEBUG_PEQ)}
        {S.on('take') && !S.on('take', 10) ? <div style={{position: 'absolute', left: 18 + 9 * 18, top: 26, width: 7 * 18 * S.lin('take', 8), height: 4, background: C.red}} /> : null}
      </div>
      <Lab x={4} y={70} s={24} c={C.dim}>on struct Ring</Lab>
    </div>
    {/* the panic's two lines, aligned character for character; they fold up into the call on cue */}
    {fold < 1 && S.on('prints') ? <div style={{position: 'absolute', left: AX, top: AY, width: AW, height: 3 * ALH + 50, transformOrigin: `0px ${g.lineY(2) - AY}px`, transform: `scaleY(${1 - fold})`, opacity: 1 - fold * 0.6}}>
      <div style={{position: 'absolute', inset: 0, background: '#101216', borderRadius: 16, border: `2px solid ${rgba(C.red, 0.4)}`}} />
      {AL.map((l, i) => <div key={i} style={{position: 'absolute', left: 30, top: 25 + i * ALH, fontFamily: mono, fontSize: AS, whiteSpace: 'pre', lineHeight: `${ALH}px`, opacity: lines[i]}}>{i === 0 ? <span style={{color: S.on('lr') ? C.text : R_TERM}}>{l}</span> : ch(l, i)}</div>)}
      {S.on('why', 30) ? <div style={{position: 'absolute', left: digitX - AX - 4, top: 25 + 3 * ALH + 2, fontFamily: mono, fontSize: 34, color: C.gold, fontWeight: 800, opacity: S.ease('why', 8, 30), transform: `translateY(${(1 - S.ease('why', 8, 30)) * -14}px)`}}>^</div> : null}
    </div> : null}
    {S.on('prints') && fold < 1 ? <Illus x={AX + AW - 160} y={AY + 3 * ALH + 64} t="output trimmed" o={1 - fold} /> : null}
    {S.on('a') && fold < 1 ? <Lab x={AX + AW + 30} y={AY + 25 + ALH + 6} s={28} c={C.gold} o={S.ease('a', 10) * (1 - fold)}>on the bird</Lab> : null}
    {S.on('b') && fold < 1 ? <Lab x={AX + AW + 30} y={AY + 25 + 2 * ALH + 6} s={28} c={C.gold} o={S.ease('b', 10) * (1 - fold)}>in the log</Lab> : null}
    {S.on('take', 14) ? <div style={{position: 'absolute', left: 110, top: AY, width: 1300, height: 5 * 22 * 1.5 + 50, overflow: 'hidden', clipPath: `inset(0 0 ${(1 - S.ease('take', 22, 14)) * 100}% 0)`}}>
      <CompilerMessage text={ASSERT_NO_DEBUG} x={0} y={0} s={22} at="take" d={14} stagger={0} />
    </div> : null}
    {S.on('take', 14) ? <Illus x={110} y={AY + 5 * 33 + 60} t="output trimmed" o={S.ease('take', 10, 24)} /> : null}
    {S.on('no') ? <Lab x={110} y={AY + 5 * 33 + 120} w={1100} s={30} c={C.text} wt={600} o={S.ease('no', 12)}>Without Debug, the failure would have nothing to print.</Lab> : null}
  </>);
};
const R_TERM = '#e6e2d8';

// ------------------------------------------------------------------ S0301 Every field equal
const SX = 120, SM = 280, SE = 570, SS = 1.15;
export const S0301: React.FC = () => {
  const S = useS();
  const cm = catchCells('72.5').map(c => c.heap ? {name: c.name, v: '"robin"', vc: '#e8d48a', w: c.w} : c);
  const ce = catchCells('73.0').map(c => c.heap ? {name: c.name, v: '"robin"', vc: '#e8d48a', w: c.w} : c);
  const L = layStrip(cm, SX, SS);
  const cx = (i: number) => L.xs[i] + cm[i].w * SS / 2;
  const WY = (SM + CELL_H * SS + SE) / 2;
  const sw = [S.on('same') ? S.ease('same', 10) : 0, S.on('sp') ? S.ease('sp', 10) : 0, 0];
  const yet = S.ease('yet', 10);
  const wire = S.on('every') ? S.ease('every', 30) : 0;
  const BX = SX + L.w + 70;
  // the two ring cells lift out on their own, with their own short wire
  const lift = S.on('rings') ? smooth(S.lin('rings', 26)) : 0;
  const RX = lerp(L.xs[0], 1290, lift);
  const rsw = [S.on('rings', 28) ? S.ease('rings', 10, 28) : 0, S.on('rings', 40) ? S.ease('rings', 10, 40) : 0];
  const subL = layStrip(RING_CELLS, 0, SS * 0.62);
  const subX = (k: number) => RX + (340 * SS - subL.w) / 2 + subL.xs[k] + RING_CELLS[k].w * SS * 0.62 / 2;
  const outs = [{at: 'yet', t: 'false'}, {at: 'rings', d: 52, t: 'true'}, {at: 'enum', t: 'true'}, {at: 'enum', d: 12, t: 'false'}];
  const cg = rustGeom(SX, 810, 24);
  const eqOut = EQ_OUT.split('\n');
  return (<>
    <H at="peq" color={TC.PartialEq}>Every field equal</H>
    {S.on('ops') ? <div style={{position: 'absolute', left: lerp(560, 1290, S.ease('every', 24)), top: lerp(420, 820, S.ease('every', 24)), transformOrigin: '0 0', transform: `scale(${lerp(2, 1, S.ease('every', 24))})`, display: 'flex', gap: 16, opacity: S.ease('ops', 12)}}>
      <Ln x={0} y={0} t="==" s={40} bg style={{position: 'relative'}} /><Ln x={0} y={0} t="!=" s={40} bg style={{position: 'relative'}} />
      {S.on('eqm') ? <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim, alignSelf: 'center', opacity: S.ease('eqm', 12)}}>a method called <span style={{fontFamily: mono, color: C.blue}}>eq</span></div> : null}
    </div> : null}
    <Svg>
      {/* the wire and its three switches, one between each pair of cells */}
      {wire > 0 ? <g opacity={wire}>
        <path d={`M${SX - 20},${WY} H${BX - 30}`} stroke={mix('#5b6170', C.gold, 0)} strokeWidth={5} strokeDasharray={`${(BX - SX) * wire} 4000`} />
        {[0, 1, 2].map(i => <Switch key={i} x={cx(i)} y={WY} closed={sw[i]} c={i === 2 ? mix(C.dim, C.red, yet) : sw[i] > 0.5 ? C.green : C.dim} />)}
        <Bulb x={BX} y={WY - 30} lit={0} />
      </g> : null}
      <Strip cells={cm} x={SX} y={SM} s={SS} label="the morning catch" o={S.ease('twice', 14)} st={[{lit: sw[0]}, {lit: sw[1]}, {red: yet}]} />
      <Strip cells={ce} x={SX} y={SE} s={SS} label="the evening catch" o={S.ease('eve', 14)} st={[{lit: sw[0]}, {lit: sw[1]}, {red: yet}]} />
      {yet > 0 ? <Tx x={BX + 60} y={WY + 12} s={34} c={C.red} m a="start" o={yet}>false</Tx> : null}
      {/* the rings alone */}
      {lift > 0 ? <g>
        <Strip cells={[cm[0]]} x={RX} y={SM} s={SS} st={[{lit: rsw[1]}]} />
        <Strip cells={[ce[0]]} x={RX} y={SE} s={SS} st={[{lit: rsw[1]}]} />
        <g opacity={smooth((lift - 0.6) / 0.4)}>
          <path d={`M${RX - 30},${WY} H${RX + 340 * SS + 50}`} stroke="#5b6170" strokeWidth={5} />
          {[0, 1].map(k => <Switch key={k} x={subX(k)} y={WY} closed={rsw[k]} c={rsw[k] > 0.5 ? C.green : C.dim} />)}
          <Bulb x={RX + 340 * SS + 80} y={WY - 30} lit={rsw[1]} />
          {rsw[1] > 0 ? <Tx x={RX + 340 * SS + 80} y={WY + 62} s={34} c={C.green} m o={rsw[1]}>true</Tx> : null}
        </g>
      </g> : null}
    </Svg>
    <RustCard x={SX} y={810} s={24} code={EQ_PRINTS} at="twice" d={10} lineAt={['twice', 'rings', 'enum', ['enum', 12] as any].map((k: any) => Array.isArray(k) ? S.at(k[0], k[1]) : k)} />
    {outs.map((o, i) => S.on(o.at, o.d ?? 0) ? <div key={i} style={{position: 'absolute', left: SX + 46 * 24 * 0.6 + 90, top: cg.lineTop(i), height: cg.lh, lineHeight: `${cg.lh}px`, fontFamily: mono, fontSize: 24, fontWeight: 700, color: eqOut[i] === 'true' ? C.green : C.red, opacity: S.ease(o.at, 8, o.d ?? 0)}}>{'⇒ ' + eqOut[i]}</div> : null)}
    <Illus x={SX + 46 * 24 * 0.6 + 220} y={820} t="for example" o={S.ease('twice', 10, 10)} />
  </>);
};

// ------------------------------------------------------------------ S0302 Equal to itself (pause)
const UNITS = [{v: "'K'", x: 150}, {v: '40211', x: 570}, {v: '72.5', x: 990}, {v: 'NaN', x: 1410}];
const MY = 250, SY2 = 340;
const ValChip: React.FC<{t: string; x: number; y: number; o?: number; flip?: boolean; c?: string}> = ({t, x, y, o = 1, flip, c = C.gold}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 170, height: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 14, background: rgba(c, 0.12), border: `3px solid ${rgba(c, 0.7)}`, fontFamily: mono, fontWeight: 700, fontSize: 40, color: c, opacity: o, transform: flip ? 'scaleX(-1)' : undefined, boxSizing: 'border-box'}}>{t}</div>
);
export const S0302: React.FC = () => {
  const S = useS();
  const dim = useGapDim(0.16);
  const after = useAfterGap();
  const itself = S.on('itself') ? S.ease('itself', 12) : 0;
  const nanIn = S.on('nan') ? S.sp('nan', 0, {damping: 14}) : 0;
  const notEq = S.ease('not', 10);
  const mirrorsO = 1 - smooth(S.lin('no', 14));
  // the shimmer: noise that keeps moving on its reflection (still during the countdown)
  const g = S.gaps[0];
  const gf0 = g ? Math.round((g.at + 0.2) * S.fps) : NEVER, gf1 = g ? gf0 + Math.round(g.d * S.fps) : NEVER;
  const tf = S.f < gf0 ? S.f : S.f < gf1 ? gf0 : S.f - (gf1 - gf0);
  const seed = Math.floor(tf / 3);
  // after the answer the same restless layer sits on the wing cell
  const cells = catchCells('72.5').map(c => c.heap ? {name: c.name, v: '"robin"', vc: '#e8d48a', w: c.w} : c);
  const L = layStrip(cells, 150, 1.15);
  const wingX = L.xs[2], wingW = cells[2].w * 1.15;
  const onStrip = S.on('no');
  const fxBox = onStrip ? {x: Math.round(wingX + 10), y: SY2 + 44, w: Math.round(wingW - 20), h: 92} : {x: UNITS[3].x + 230 - 10, y: MY + 50, w: 190, h: 120};
  const strip = S.on('no') ? S.ease('no', 16, 6) : 0;
  const tileTry = S.on('no', 20) ? S.f - S.at('no', 20) : -1;
  const tileY = tileTry < 0 ? -60 : tileTry < 26 ? lerp(236, 316, smooth(tileTry / 26)) : tileTry < 40 ? lerp(316, 266, smooth((tileTry - 26) / 14)) : 266 + 6 * Math.sin((tileTry - 40) / 5) * Math.exp(-(tileTry - 40) / 30);
  const ringOk = S.on('ring') ? smooth(S.lin('ring', 22)) : 0;
  return (<>
    <div style={{opacity: dim}}><H at="eq" color={TC.Eq}>Equal to itself</H></div>
    {/* values at their mirrors */}
    {mirrorsO > 0 ? <div style={{position: 'absolute', inset: 0, opacity: mirrorsO * dim}}>
      <Svg>{UNITS.map((u, i) => { const o = i < 3 ? S.ease('promise', 14, i * 4) : nanIn; return <Mirror key={i} x={u.x + 200} y={MY} h={240} o={Math.min(1, o * 1.5)} />; })}</Svg>
      {UNITS.map((u, i) => {
        if (i === 3 && nanIn <= 0) return null;
        const o = i < 3 ? S.ease('promise', 14, i * 4) : Math.min(1, nanIn * 1.5);
        const x = i === 3 ? u.x + (1 - nanIn) * 160 : u.x;
        const lit = i < 3 ? (S.on('itself') ? S.ease('itself', 10, i * 6) : 0) : 0;
        return (
          <React.Fragment key={i}>
            <ValChip t={u.v} x={x} y={MY + 60} o={o} c={i === 3 ? C.red : C.gold} />
            {i < 3 ? <ValChip t={u.v} x={u.x + 230} y={MY + 60} o={o * 0.55} flip c={C.gold} /> : null}
            <div style={{position: 'absolute', left: u.x + 130, top: MY - 30, width: 160, textAlign: 'center', fontFamily: mono, fontSize: 36, fontWeight: 800, color: i === 3 ? mix('#4b5262', C.red, notEq) : mix('#4b5262', C.green, lit), opacity: o}}>{i === 3 && notEq > 0.5 ? '!=' : '=='}</div>
          </React.Fragment>
        );
      })}
      {S.on('float') ? <Lab x={1410} y={MY + 262} w={400} center s={24} c={C.dim} o={S.ease('float', 12)}>floating point</Lab> : null}
    </div> : null}
    {/* the restless layer: NaN's reflection, and later the wing cell */}
    {(nanIn > 0 && mirrorsO > 0) || strip > 0 ? <Fx x={fxBox.x} y={fxBox.y} w={fxBox.w} h={fxBox.h} effects={[noiseDisplacement({center: [0.5, 0.5], radius: 0.95, strength: 16, seed, grainSize: 9, passes: 5, feather: 0.35})]}
        style={{opacity: onStrip ? strip : mirrorsO * dim}}>
      {onStrip ? <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontWeight: 700, fontSize: 36, color: C.gold, background: '#2a303b'}}>72.5</div>
        : <div style={{position: 'absolute', left: 10, top: 10, width: 170, height: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 14, background: rgba(C.red, 0.12), border: `3px solid ${rgba(C.red, 0.7)}`, fontFamily: mono, fontWeight: 700, fontSize: 40, color: C.red, opacity: 0.6, transform: 'scaleX(-1)', boxSizing: 'border-box'}}>NaN</div>}
    </Fx> : null}
    {/* zero divided by zero */}
    {S.on('nan') && mirrorsO > 0 ? <div style={{opacity: mirrorsO * dim}}>
      <RustCard x={150} y={560} s={26} code={[NAN_LET, ...NAN_PRINTS.split('\n')].join('\n')} at="nan" d={10} />
      {NAN_OUT.split('\n').map((t, i) => S.on('nan', 24 + i * 8) ? <div key={i} style={{position: 'absolute', left: 150 + 26 * 0.6 * 26 + 90, top: rustGeom(150, 560, 26).lineTop(i + 1), lineHeight: `${26 * 1.5}px`, fontFamily: mono, fontSize: 26, fontWeight: 700, color: t === 'true' ? C.green : C.red}}>{'⇒ ' + t}</div> : null)}
    </div> : null}
    {S.on('f32') && mirrorsO > 0 ? <div style={{position: 'absolute', left: 1080, top: 590, opacity: S.ease('f32', 12) * mirrorsO * dim, display: 'flex', gap: 16, alignItems: 'center'}}>
      <div style={{fontFamily: mono, fontSize: 34, fontWeight: 700, color: C.teal}}>f32</div>
      <svg width={500} height={130} style={{overflow: 'visible'}}><Tile x={10} y={16} w={210} h={84} name="PartialEq" ts={27} /><Tile x={260} y={16} w={210} h={84} name="Eq" ts={27} o={0.3} /><path d="M300,30 L430,92 M430,30 L300,92" stroke={C.red} strokeWidth={8} strokeLinecap="round" /></svg>
    </div> : null}
    <Question at="q" x={150} y={800} w={1100}>A catch has an <span style={{fontFamily: mono, color: C.teal}}>f32</span> wing. Can it derive <span style={{fontFamily: mono, color: C.teal}}>Eq</span>?</Question>
    <Ring x={1560} y={850} />
    {/* the answer: the strip, the tile that won't settle, the compiler */}
    {strip > 0 ? <Svg style={{opacity: strip}}>
      <Strip cells={cells} x={150} y={SY2} s={1.15} label="a catch" st={[{}, {}, {red: S.ease('msg', 10)}]} />
      {tileTry >= 0 ? <g transform={`translate(${wingX + wingW / 2 - 70},${tileY - 40})`}><Tile x={0} y={0} w={140} h={64} name="Eq" ts={26} /></g> : null}
    </Svg> : null}
    {S.on('msg') ? <><CompilerMessage text={EQ_F32_ERR} x={150} y={560} s={23} at="msg" /><Illus x={150} y={560 + 8 * 23 * 1.5 + 56} t="output trimmed" o={S.ease('msg', 10, 10)} /></> : null}
    {S.on('every') ? <Lab x={1240} y={470} w={600} s={28} c={C.text} wt={600} o={S.ease('every', 12)}>a derive asks every field</Lab> : null}
    {S.on('ring') ? <Svg style={{opacity: S.ease('ring', 12)}}>
      <Strip cells={RING_CELLS} x={1240} y={760} s={1.1} />
      {(() => { const up = S.on('both') ? smooth(S.lin('both', 18)) : 0, slide = S.on('both', 10) ? smooth(S.lin('both', 18, 10)) : 0; return (<>
        {slide > 0 ? <g transform={`translate(${lerp(1640, 1250, slide)},696)`} opacity={slide}><Tile x={0} y={0} w={200} h={56} name="PartialEq" ts={24} /></g> : null}
        <g transform={`translate(1280,${lerp(560, 696, ringOk) - 70 * up})`}><Tile x={0} y={0} w={130} h={56} name="Eq" ts={24} /></g>
      </>); })()}
    </Svg> : null}
    {S.on('both') ? <Lab x={1240} y={935} w={600} s={24} c={C.dim} o={S.ease('both', 12, 6)}>Eq only goes with PartialEq</Lab> : null}
  </>);
};
