// Copies: clone builds a second strip; Copy shrink-wraps the ring; the pause on moving a catch.
import React from 'react';
import {shrinkwrap} from '@remotion/effects/shrinkwrap';
import {C, FONT, H, Svg, useS, rgba, Ring} from '../kit';
import {RustCard, CompilerMessage, TerminalCard, rustGeom} from '../rustkit';
import {Fx, Illus, Lab, Question, useGapDim, useAfterGap} from '../motifs';
import {Strip, layStrip, catchCells, RING_CELLS, CELL_H, HEAD_H, type Cell, HeapText, Cord, Tile, RingBand, NameTag, Screwdriver, Tx, Ln, Out, TC, mono, lerp, cl01, smooth, mix, NEVER} from '../world';
import {CLONE_FIELD_ERR, TO_VEC, TO_VEC_OUT, TO_VEC_MISSING_1, COPY_RING, COPY_STRING_ERR, COPY_NO_CLONE_1, LET_PRINT, COPY_MOVE_OUT, MOVE_CATCH_1, MOVE_CATCH_LINES, CLONE_LINE, CLONE_CATCH_OUT} from '../code';

const G = C.green;
const inline = (cells: Cell[]): Cell[] => cells.map(c => c.heap ? {name: c.name, v: '"robin"', vc: '#e8d48a', w: c.w} : c);
/** The socket of a strip's String cell (cell index 1 of a catch). */
const socket = (x: number, y: number, s = 1) => { const L = layStrip(catchCells(), x, s); return {x: L.xs[1] + 100 * s, y: y + HEAD_H * s + (CELL_H - HEAD_H) * s / 2}; };

// ------------------------------------------------------------------ S0501 Clone, when you ask
const AX = 120, AY = 262, BY = 590, SC = 1.1, HA = 446, HB = 774;
export const S0501: React.FC = () => {
  const S = useS();
  const p1 = 1 - (S.on('tovec') ? S.ease('tovec', 14) : 0);
  const cells = catchCells();
  const LA = layStrip(cells, AX, SC);
  const sa = socket(AX, AY, SC), sb = socket(AX, BY, SC);
  // the copy, cell by cell; rebuilt on {ringisnt} with a plain Ring: the first cell refuses
  const build = (k: number) => S.on('each') ? smooth(S.lin('each', 12, 10 + k * 16)) : 0;
  const rebuilt = S.on('ringisnt');
  const rb = rebuilt ? S.f - S.at('ringisnt') : -1;
  const copyO = rebuilt ? (rb < 10 ? 1 - rb / 10 : 1) : 1;
  const refuse = rb >= 10 ? smooth((rb - 10) / 10) : 0;
  const heapB = rebuilt ? 0 : build(1);
  // phase 2: to_vec
  const p2 = S.on('tovec') ? S.ease('tovec', 14, 8) : 0;
  const sm = 0.7, SLX = [140, 700], SLY = 446, VBY = 700;
  const small = inline(catchCells());
  const fly = (k: number) => S.on('own') ? smooth(S.lin('own', 24, 6 + k * 14)) : 0;
  return (<>
    <H at="clone" color={TC.Clone}>Clone, when you ask</H>
    {p1 > 0 ? <div style={{position: 'absolute', inset: 0, opacity: p1}}>
      <Svg>
        <Strip cells={cells} x={AX} y={AY} s={SC} label="a catch" o={S.ease('clone', 12)} st={[{}, {lit: S.on('heap') ? S.ease('heap', 10) : 0}, {}]} />
        <Cord x1={sa.x} y1={sa.y} x2={sa.x} y2={HA} p={S.ease('clone', 16, 10)} />
        <HeapText x={sa.x} y={HA} t='"robin"' o={S.ease('clone', 12, 18)} />
        {S.on('heap') ? <Tx x={sa.x + 120} y={HA + 36} s={24} c={C.dim} a="start" w={600} o={S.ease('heap', 10)}>on the heap</Tx> : null}
        {/* the copy, built underneath */}
        {S.on('each') ? <g opacity={copyO}>
          {!rebuilt ? cells.map((c, k) => build(k) > 0 ? <g key={k} opacity={build(k)} transform={`translate(0,${(1 - build(k)) * -30})`}><Strip cells={[c]} x={LA.xs[k]} y={BY} s={SC} /></g> : null) : null}
          {!rebuilt && heapB > 0 ? <><Cord x1={sb.x} y1={sb.y} x2={sb.x} y2={HB} p={smooth(S.lin('each', 14, 30))} /><HeapText x={sb.x} y={HB} t='"robin"' o={smooth(S.lin('each', 10, 40))} /></> : null}
        </g> : null}
        {rebuilt && rb >= 10 ? <g>
          <Strip cells={[{name: 'ring', w: 340}]} x={AX} y={BY} s={SC} st={[{dash: true, red: refuse, o: refuse}]} />
          <Tx x={AX + 187} y={BY + 90} s={24} c={C.red} o={refuse} w={700}>Ring: no Clone</Tx>
        </g> : null}
        {S.on('each') && !rebuilt ? <Tx x={AX} y={BY - 16} s={24} c={G} a="start" w={700} o={S.ease('each', 10)}>its clone, field by field</Tx> : null}
      </Svg>
      {S.on('clone') ? <Ln x={1000} y={262} t={CLONE_LINE} s={30} bg o={S.ease('clone', 12, 12)} /> : null}
      {S.on('work') ? <Lab x={1000} y={340} s={26} c={C.text} o={S.ease('work', 10)}>can take real work: code runs</Lab> : null}
      {S.on('heap') ? <Lab x={1000} y={382} s={26} c={C.text} o={S.ease('heap', 10, 6)}>and heap data is copied too</Lab> : null}
      {S.on('ringisnt', 14) ? <><CompilerMessage text={CLONE_FIELD_ERR} x={940} y={480} s={20} at="ringisnt" d={14} /><Illus x={940} y={480 + 8 * 30 + 56} t="output trimmed" o={S.ease('ringisnt', 10, 24)} /></> : null}
    </div> : null}
    {/* to_vec: the borrowed slice, the owning vector */}
    {p2 > 0 ? <div style={{position: 'absolute', inset: 0, opacity: p2}}>
      <RustCard x={110} y={250} s={30} code={TO_VEC} at="tovec" d={8} />
      <Illus x={760} y={274} t="for example" />
      <Svg>
        <rect x={110} y={410} width={1150} height={156} rx={16} fill="none" stroke={C.dim} strokeWidth={3} strokeDasharray="14 10" opacity={S.on('slice') ? 1 : 0.6} />
        <Tx x={110} y={396} s={24} c={C.dim} a="start" w={700}>today[..]: a slice, only borrowed</Tx>
        {SLX.map((x, k) => <Strip key={k} cells={small} x={x} y={SLY} s={sm} />)}
        <rect x={110} y={VBY - 40} width={1150} height={164} rx={16} fill={rgba(G, 0.06 + 0.04 * (S.on('own') ? 1 : 0))} stroke={G} strokeWidth={3.5} opacity={S.on('own') ? S.ease('own', 10) : 0.25} />
        {S.on('own') ? <Tx x={110} y={VBY - 54} s={24} c={G} a="start" w={700} o={S.ease('own', 10)}>the new vector: owns its own</Tx> : null}
        {SLX.map((x, k) => fly(k) > 0 ? <g key={k} transform={`translate(0,${(VBY - SLY - 10) * fly(k)})`}><Strip cells={small} x={x} y={SLY} s={sm} st={small.map(() => ({lit: 1 - fly(k)}))} /></g> : null)}
      </Svg>
      {S.on('own') ? <TerminalCard x={1300} y={410} s={24} cmd="cargo run -q" cmdAt="own" lines={[{t: TO_VEC_OUT, at: 'own', d: 50}]} /> : null}
      {S.on('own', 60) ? <><Lab x={110} y={870} s={24} c={C.dim} o={S.ease('own', 10, 60)}>and if Catch had no Clone:</Lab><CompilerMessage text={TO_VEC_MISSING_1} x={110} y={906} s={22} at="own" d={64} /></> : null}
    </div> : null}
  </>);
};

// ------------------------------------------------------------------ S0502 Copy, just the bits (shrinkwrap)
const WX = 990, WY = 222, WW = 540, WH = 270, RS = 1.3;
export const S0502: React.FC = () => {
  const S = useS();
  const wrap = S.on('bits') ? smooth(S.lin('bits', 34)) : 0;
  const RL = layStrip(RING_CELLS, 0, RS);
  const rx = (WW - RL.w) / 2, ry = 70;
  const inset = lerp(44, 12, wrap);
  // the screwdriver looks for a screw head, then slides off the smooth wrap
  const sd = S.on('nothing') ? S.f - S.at('nothing') : -1;
  const tipX = WX + rx + RL.w + 12;
  const sdX = sd < 0 ? 2100 : sd < 18 ? lerp(2000, tipX, smooth(sd / 18)) : sd < 34 ? tipX + 4 * Math.sin(sd * 1.7) * (1 - (sd - 18) / 16) : lerp(tipX, tipX + 30, smooth((sd - 34) / 16)) + (sd > 50 ? (sd - 50) * 18 : 0);
  const sdY = sd < 34 ? WY + ry + 80 : WY + ry + 80 + 140 * smooth((sd - 34) / 16);
  const sdA = sd < 34 ? 0 : -24 * smooth((sd - 34) / 16);
  const sdO = sd < 0 ? 0 : 1 - cl01((sd - 56) / 10);
  // the catch: the film draws in, but the cord stays outside and it won't seal
  const cat = S.on('catch') ? S.ease('catch', 14) : 0;
  const CX = 1080, CY = 622, CS = 0.95;
  const cells = catchCells();
  const CL = layStrip(cells, CX, CS);
  const sk = socket(CX, CY, CS);
  const film = S.on('catch', 16) ? smooth(S.lin('catch', 30, 16)) : 0;
  const flap = S.on('catch', 46) ? 6 * Math.sin((S.f - S.at('catch', 46)) / 5) : 0;
  const fi = lerp(46, 14, film);
  const fx0 = CX - fi, fx1 = CX + CL.w + fi, fy0 = CY - fi, fy1 = CY + CELL_H * CS + fi;
  const gapL = sk.x - 40 - flap, gapR = sk.x + 40 + flap;
  const errAt = 'heap';
  const noClone = S.on('clone', 20) ? S.ease('clone', 10, 20) * (1 - (S.on('catch') ? S.ease('catch', 10) : 0)) : 0;
  return (<>
    <H at="copy" color={TC.Copy}>Copy, just the bits</H>
    <RustCard x={110} y={240} s={28} code={COPY_RING} at="copy" d={4} />
    <Illus x={110} y={510} t="for example" o={S.ease('copy', 10, 10)} />
    {/* the ring's strip, and the wrap that closes round it */}
    <div style={{opacity: S.ease('copy', 12, 6)}}>
      <Fx x={WX} y={WY} w={WW} h={WH} effects={wrap > 0 ? [shrinkwrap({amount: 0.8 * wrap, displacement: 4, highlightIntensity: 0.75, wrinkleDensity: 0.45, edgeTension: 0.55, seed: 7, phase: 0.4 * wrap})] : []}>
        <svg width={WW} height={WH} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <Strip cells={RING_CELLS} x={rx} y={ry} s={RS} label="a ring" st={[{lit: S.on('ring') ? S.ease('ring', 10) : 0}, {lit: S.on('ring') ? S.ease('ring', 10) : 0}]} />
          {wrap > 0 ? <rect x={rx - inset} y={ry - inset} width={RL.w + 2 * inset} height={CELL_H * RS + 2 * inset} rx={22} fill={rgba('#dfe8ff', 0.1 * wrap)} stroke={rgba('#ffffff', 0.55 * wrap)} strokeWidth={3} /> : null}
        </svg>
      </Fx>
    </div>
    {S.on('bits') ? <Lab x={WX + 40} y={WY + WH + 8} s={24} c={C.dim} o={S.ease('bits', 10, 20)}>sealed: only its bits, duplicated</Lab> : null}
    {sdO > 0 ? <Svg><g opacity={sdO}><Screwdriver x={sdX} y={sdY} a={sdA} /></g></Svg> : null}
    {S.on('nothing', 20) ? <Lab x={WX + 40} y={WY + WH + 44} s={24} c={C.dim} o={S.ease('nothing', 10, 20)}>no methods: nothing to override</Lab> : null}
    {/* Copy stands on Clone */}
    {S.on('every') ? <Lab x={720} y={250} s={24} c={C.text} o={S.ease('every', 10)}>every part is Copy</Lab> : null}
    {S.on('clone') ? <Svg>
      <Tile x={720} y={410} w={200} h={74} name="Clone" ts={28} o={S.ease('clone', 8)} />
      <Tile x={720} y={lerp(240, 326, S.on('clone', 8) ? S.sp('clone', 8, {damping: 13}) : 0)} w={200} h={74} name="Copy" ts={28} o={S.on('clone', 8) ? 1 : 0} />
    </Svg> : null}
    {noClone > 0 ? <div style={{opacity: noClone}}><Lab x={110} y={566} s={24} c={C.dim}>Copy without Clone:</Lab><CompilerMessage text={COPY_NO_CLONE_1} x={110} y={604} s={20} at="clone" d={22} /></div> : null}
    {/* a catch can't */}
    {cat > 0 ? <Svg style={{opacity: cat}}>
      <Strip cells={cells} x={CX} y={CY} s={CS} label="a catch" st={[{}, {red: S.on('heap') ? S.ease('heap', 10) : 0}, {}]} />
      <Cord x1={sk.x} y1={sk.y} x2={sk.x} y2={826} p={1} />
      <HeapText x={sk.x} y={826} t='"robin"' s={0.95} />
      {film > 0 ? <path d={`M${gapL},${fy1} L${fx0 + 20},${fy1} Q${fx0},${fy1} ${fx0},${fy1 - 20} L${fx0},${fy0 + 20} Q${fx0},${fy0} ${fx0 + 20},${fy0} L${fx1 - 20},${fy0} Q${fx1},${fy0} ${fx1},${fy0 + 20} L${fx1},${fy1 - 20} Q${fx1},${fy1} ${fx1 - 20},${fy1} L${gapR},${fy1}`}
        fill={rgba('#dfe8ff', 0.07 * film)} stroke={rgba('#ffffff', 0.5 * film)} strokeWidth={3} strokeLinecap="round" /> : null}
      {film > 0.9 ? <><path d={`M${gapL},${fy1} q-6,${14 + flap} -18,${22 + flap}`} stroke={rgba('#ffffff', 0.5)} strokeWidth={3} fill="none" /><path d={`M${gapR},${fy1} q6,${14 - flap} 18,${22 - flap}`} stroke={rgba('#ffffff', 0.5)} strokeWidth={3} fill="none" /></> : null}
      {S.on('heap') ? <Tx x={sk.x - 100} y={862} s={24} c={C.red} a="end" w={700} o={S.ease('heap', 10, 6)}>owns heap memory: won't seal</Tx> : null}
    </Svg> : null}
    {S.on(errAt) ? <><CompilerMessage text={COPY_STRING_ERR} x={110} y={600} s={20} at={errAt} /><Illus x={110} y={600 + 10 * 30 + 52} t="output trimmed" o={S.ease(errAt, 10, 10)} /></> : null}
  </>);
};

// ------------------------------------------------------------------ S0503 Still there? (pause)
const T1 = 960, T2 = 1410, TW = 230;
export const S0503: React.FC = () => {
  const S = useS();
  const dim = useGapDim(0.16);
  const after = useAfterGap();
  const ringDup = S.on('ring');
  const catchIn = S.on('catch') ? S.ease('catch', 12) : 0;
  const mv = S.on('moved') ? smooth(S.lin('moved', 22)) : 0;
  const arrowRed = S.on('moved', 20) ? S.ease('moved', 10, 20) : 0;
  const cl = S.on('clone') ? S.ease('clone', 12) : 0;
  const cs = 0.58;
  const cells = inline(catchCells());
  const CW = layStrip(cells, 0, cs).w;
  const rowB = 500, stripY = rowB + 100;
  const cloneBuild = (k: number) => S.on('clone') ? smooth(S.lin('clone', 10, 14 + k * 8)) : 0;
  return (<>
    <div style={{opacity: dim}}>
      <H at="so" color={TC.Copy}>Still there?</H>
      <div style={{position: 'absolute', left: 110, top: 226, display: 'flex', gap: 30, alignItems: 'center', opacity: S.ease('so', 12)}}>
        <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.text}}>a ring is <span style={{color: G, fontFamily: mono}}>Copy</span>, a catch only <span style={{color: G, fontFamily: mono}}>Clone</span></div>
      </div>
      <RustCard x={110} y={290} s={30} code={LET_PRINT} at="let" lineAt={['let', 'print']} />
      <Illus x={110} y={430} t="for example" o={S.ease('let', 10, 10)} />
    </div>
    {/* the ringer's table: two tags, a ring under the first */}
    <Svg style={{opacity: dim}}>
      <NameTag x={T1} y={240} t="on_bird" lit={ringDup ? 1 : 0} o={S.ease('let', 12)} w={TW} />
      <NameTag x={T2} y={240} t="in_log" lit={ringDup ? 1 : 0} o={S.ease('let', 12, 6)} w={TW} />
      <RingBand x={T1 + TW / 2} y={400} w={150} h={76} ts={22} o={S.ease('let', 12, 10)} />
      {ringDup ? <RingBand x={T2 + TW / 2} y={400} w={150} h={76} ts={22} /> : null}
      {S.on('print') ? <path d={`M${T1 + TW / 2},${470} V${452}`} stroke={G} strokeWidth={4} opacity={S.ease('print', 10)} /> : null}
    </Svg>
    {S.on('print') ? <div style={{position: 'absolute', left: T1 + TW / 2 - 70, top: 474, opacity: S.ease('print', 10) * dim * (1 - catchIn)}}><Ln x={0} y={0} t="println!" s={24} bg style={{position: 'relative'}} /></div> : null}
    <Question at="q" x={110} y={780} w={1000}>Does it compile for a <span style={{color: C.gold}}>ring</span>? For a <span style={{color: C.gold}}>catch</span>?</Question>
    <Ring x={1260} y={832} r={62} />
    {/* the three outcomes, in a column on the left */}
    {ringDup ? <><Lab x={110} y={490} s={26} c={G} o={S.ease('ring', 10)}>Ring: compiles, and both print</Lab>
      <Out x={110} y={530} t={COPY_MOVE_OUT} s={22} o={S.ease('ring', 10, 8)} /></> : null}
    {S.on('moved') ? <><CompilerMessage text={[MOVE_CATCH_1, ...MOVE_CATCH_LINES.split('\n')].join('\n')} x={110} y={620} s={20} at="moved" /><Illus x={110} y={818} t="output trimmed" o={S.ease('moved', 10, 10)} /></> : null}
    {S.on('clone') ? <><Ln x={110} y={860} t={CLONE_LINE} s={24} o={cl} />
      <Out x={110} y={904} t={CLONE_CATCH_OUT} s={20} o={S.ease('clone', 10, 30)} /></> : null}
    {/* a catch: it moves, leaving an outline the print can't reach */}
    {catchIn > 0 ? <Svg style={{opacity: catchIn}}>
      <NameTag x={T1} y={rowB} t="on_bird" w={TW} lit={cl} />
      <NameTag x={T2} y={rowB} t="in_log" w={TW} lit={S.on('moved') ? 1 : 0} />
      {S.on('moved') ? <rect x={T1} y={stripY} width={CW} height={CELL_H * cs} rx={8} fill="none" stroke={C.dim} strokeWidth={3} strokeDasharray="4 7" opacity={cl > 0 ? 1 - cl : 1} /> : null}
      <Strip cells={cells} x={lerp(T1, T2, mv)} y={stripY} s={cs} />
      {S.on('moved') ? <g opacity={1 - cl}>
        <path d={`M${T1 + CW / 2},${stripY + CELL_H * cs + 60} V${stripY + CELL_H * cs + 12}`} stroke={mix(G, C.red, arrowRed)} strokeWidth={4} />
        <path d={`M${T1 + CW / 2 - 10},${stripY + CELL_H * cs + 24} l10,-12 l10,12`} stroke={mix(G, C.red, arrowRed)} strokeWidth={4} fill="none" />
        <Tx x={T1 + CW / 2} y={stripY + CELL_H * cs + 92} s={24} c={mix(G, C.red, arrowRed)} m>println!</Tx>
      </g> : null}
      {/* with clone: a second strip is built in the outline */}
      {S.on('clone') ? cells.map((c, k) => cloneBuild(k) > 0 ? <g key={k} opacity={cloneBuild(k)}><Strip cells={[c]} x={layStrip(cells, T1, cs).xs[k]} y={stripY} s={cs} /></g> : null) : null}
      {S.on('clone') ? <Tx x={T1 + CW / 2} y={stripY + CELL_H * cs + 50} s={24} c={G} m o={S.ease('clone', 10, 40)}>.clone(): two of them</Tx> : null}
    </Svg> : null}
    {S.on('buys') ? <Lab x={T1} y={780} w={880} s={26} c={C.text} o={S.ease('buys', 10)}>Copy buys fewer clone calls, and sometimes speed.</Lab> : null}
    {S.on('can') ? <Lab x={T1} y={824} w={880} s={26} c={G} o={S.ease('can', 10)}>Anything Copy does, Clone can do too.</Lab> : null}
  </>);
};
