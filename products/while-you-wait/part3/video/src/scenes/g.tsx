// Streams: the hatch (pageTurn), the missing next (trestle and workbench), two traits in one, three answers (pause), write one get the rest.
import React from 'react';
import {pageTurn} from '@remotion/effects/page-turn';
import {C, FONT, Svg, useS, rgba, Ring} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, msgGeom, rustGeom} from '../rustkit';
import {Lab, Illus, Fx, useGapDim, Question} from '../motifs';
import {Backstage, Panel, Tx, mono, lerp, smooth, clamp01, settle, mix, dk, PAPER, INK, WOOD, WOOD2, WOODD, BRASS} from '../world';
import {STREAM, STREAM_USE, STREAM_R, E0599_A, E0599_HELP, E0599_USE, FILTER_LINE, FILTER_R, UPTO, UPTO_MAIN, UPTO_R, SIG_ITER, SIG_FUT, SIG_STREAM, text} from '../code';

// ---------------------------------------------------------------------------------- the hatch
/** A serving hatch in the wall between the stage and the author's room. (x, y) = centre of the opening.
    open 0..1 raises the shutter; lamp 0..1 the author's lamp; author 0..1 the author at the desk; chair = an empty chair;
    sheet 0..1 a sheet on the sill; frameLit / innerLit gold outlines (S0404). */
export const Hatch: React.FC<{x: number; y: number; w?: number; h?: number; open?: number; lamp?: number; author?: number; chair?: boolean; sheet?: number; frameLit?: number; innerLit?: number; write?: number}> = ({x, y, w = 240, h = 170, open = 0, lamp = 1, author = 0, chair, sheet = 0, frameLit = 0, innerLit = 0, write = 0}) => {
  const L = x - w / 2, T = y - h / 2;
  const room = mix('#1a1512', '#6a4a2a', lamp);
  return (
    <g>
      <rect x={L - 16} y={T - 16} width={w + 32} height={h + 32} fill={WOODD} /><rect x={L - 12} y={T - 12} width={w + 24} height={h + 24} fill={WOOD} />
      <rect x={L} y={T} width={w} height={h} fill={room} />
      {/* the author's room: a desk, a lamp, and the author or an empty chair */}
      <rect x={L} y={T + h * 0.72} width={w} height={h * 0.28} fill={dk(room, 0.35)} />
      {lamp > 0 ? <ellipse cx={x + w * 0.24} cy={T + h * 0.56} rx={w * 0.4} ry={h * 0.4} fill="#ffd58a" opacity={0.25 * lamp} /> : null}
      <path d={`M${x + w * 0.3},${T + h * 0.72} l-8,-30 l-18,-6 l10,-6 l26,6 Z`} fill={mix('#3a3a3a', '#ffe1a0', lamp * 0.6)} />
      {author > 0 ? <g opacity={author}>
        <circle cx={x - w * 0.12} cy={T + h * 0.38} r={20} fill="#2a1d14" />
        <path d={`M${x - w * 0.12 - 40},${T + h * 0.74} Q${x - w * 0.12 - 38},${T + h * 0.5} ${x - w * 0.12},${T + h * 0.5} Q${x - w * 0.12 + 38},${T + h * 0.5} ${x - w * 0.12 + 40},${T + h * 0.74} Z`} fill="#2a1d14" />
        <path d={`M${x - w * 0.12 + 26},${T + h * 0.6} L${x + w * 0.06 + Math.sin(write) * 6},${T + h * 0.7}`} stroke="#2a1d14" strokeWidth={9} strokeLinecap="round" />
      </g> : null}
      {chair ? <g fill="none" stroke="#7a6650" strokeWidth={6}>
        <path d={`M${x - w * 0.2},${T + h * 0.3} V${T + h}`} /><path d={`M${x - w * 0.2},${T + h * 0.62} H${x - w * 0.02} V${T + h}`} /><path d={`M${x - w * 0.2},${T + h * 0.3} H${x - w * 0.24}`} />
      </g> : null}
      {innerLit > 0 ? <rect x={L + 6} y={T + 6} width={w - 12} height={h - 12} fill="none" stroke={C.blue} strokeWidth={4} opacity={innerLit} /> : null}
      {/* the shutter */}
      {open < 1 ? <g>
        <rect x={L} y={T} width={w} height={h * (1 - open)} fill={WOOD2} />
        {Array.from({length: Math.ceil(h * (1 - open) / 22)}, (_, i) => <path key={i} d={`M${L},${T + h * (1 - open) - i * 22} H${L + w}`} stroke={WOODD} strokeWidth={3} />)}
        <rect x={x - 20} y={T + h * (1 - open) - 16} width={40} height={10} rx={4} fill={BRASS} />
      </g> : null}
      {/* the sill */}
      <rect x={L - 30} y={T + h + 10} width={w + 60} height={16} rx={3} fill={WOOD2} stroke={WOODD} strokeWidth={3} />
      {sheet > 0 ? <path d={`M${x - 46},${T + h + 10} L${x + 46},${T + h + 10} L${x + 40},${T + h + 2} L${x - 40},${T + h + 2} Z`} fill={PAPER} stroke={INK} strokeWidth={1.5} opacity={sheet} /> : null}
      {frameLit > 0 ? <rect x={L - 20} y={T - 20} width={w + 40} height={h + 40} fill="none" stroke={C.violet} strokeWidth={5} opacity={frameLit} /> : null}
    </g>
  );
};
/** A sheet of the script, upright on the lectern: face shows a value; back is blank paper with faint lines. */
const SheetFace: React.FC<{x: number; y: number; w: number; h: number; v?: string; back?: boolean}> = ({x, y, w, h, v, back}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill={back ? '#e8dfc8' : PAPER} stroke={INK} strokeWidth={2} />
    {back ? Array.from({length: 9}, (_, i) => <path key={i} d={`M${x + 18},${y + 30 + i * 24} H${x + w - 18}`} stroke="#c9bd9c" strokeWidth={2} />) : <>
      <text x={x + w / 2} y={y + 44} textAnchor="middle" fontFamily={FONT} fontStyle="italic" fontWeight={700} fontSize={20} fill={INK} opacity={0.7}>the value was</text>
      <text x={x + w / 2} y={y + h * 0.7} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={92} fill={INK}>{v}</text>
    </>}
  </g>
);

// ------------------------------------------------------------------ S0401 One after another, over time
export const S0401: React.FC = () => {
  const S = useS();
  const P = {x: 900, y: 190, w: 960, h: 560}, FL = 720;
  const HX = 1150, HY = 360, HW = 240, HH = 170;
  const LX = 1610, LY = 330, SW = 200, SH = 260; // the lectern's sheet
  const vals = text(STREAM_R).slice(0, 3).map(t => t.replace('The value was: ', ''));
  const arrive = [S.at('next', 10), S.at('next', 100), S.at('next', 190)];
  const turnAt = arrive.map(a => a + 26);
  const TD = 30;
  // which sheet is on its way, which turning, which done
  const done = turnAt.filter(t => S.f >= t + TD).length;
  const k = arrive.findIndex((a, i) => S.f >= a && S.f < turnAt[i] + TD);
  const slide = k >= 0 ? smooth(clamp01((S.f - arrive[k]) / 22)) : 0;
  const q = k >= 0 ? smooth(clamp01((S.f - turnAt[k]) / TD)) : 0;
  const shutter = k >= 0 ? clamp01((S.f - arrive[k] + 16) / 10) * (1 - clamp01((S.f - arrive[k] - 14) / 10)) : 0;
  const authorWrite = S.f * 0.6;
  // the single sheet of "a future: one value, later"
  const one = S.lin('one', 40, 20);
  const iterLeaf = S.f * 0.5;
  const g = rustGeom(100, 190, 24);
  const FXR = {x: LX - 30, y: LY - 30, w: SW + 60, h: SH + 60};
  return (<>
    <RustCard code={STREAM} x={100} y={190} s={24} at="stream" hl={[{line: 3, at: 'next', color: C.gold}, {line: 2, at: 'any', color: C.teal, from: 17, to: 45}]} />
    <Lab x={100} y={478} s={26} wt={600} c={C.dim} o={S.ease('many', 14)}>messages from a channel · {S.on('file') ? <span style={{opacity: S.ease('file', 10)}}>parts of a file · data from the network</span> : null}</Lab>
    {/* the iterator: the whole script bound, leafed through without a pause */}
    <Svg>
      <Panel x={100} y={530} w={734} h={320} o={S.ease('like', 14)}>
        <Backstage x0={100} x1={834} top={530} floor={800} />
        <rect x={300} y={700} width={330} height={20} fill={WOOD} stroke={WOODD} strokeWidth={3} />
        <rect x={330} y={720} width={14} height={80} fill={WOODD} /><rect x={586} y={720} width={14} height={80} fill={WOODD} />
        {/* the bound book */}
        <path d="M330,700 L465,690 L465,600 L330,610 Z" fill={PAPER} stroke={INK} strokeWidth={2} />
        <path d="M600,700 L465,690 L465,600 L600,610 Z" fill={PAPER} stroke={INK} strokeWidth={2} />
        {[0, 1].map(j => { const ph = ((iterLeaf + j * Math.PI) % (2 * Math.PI)) / (2 * Math.PI); const c = Math.cos(ph * Math.PI);
          return <path key={j} d={`M465,690 L${465 + 135 * c},${700 - 10 * Math.abs(c) - Math.sin(ph * Math.PI) * 30} L${465 + 135 * c},${610 - 10 * Math.abs(c) - Math.sin(ph * Math.PI) * 30} L465,600 Z`} fill="#f7f1e2" stroke={INK} strokeWidth={1.5} />; })}
        {Array.from({length: 4}, (_, i) => <path key={i} d={`M350,${628 + i * 16} L445,${622 + i * 16}`} stroke="#b5a988" strokeWidth={2} />)}
        <Tx x={466} y={580} s={26} m c={C.text}>iterator</Tx>
        <Tx x={640} y={640} s={22} c={C.dim} w={600} a="start">all there already</Tx>
      </Panel>
    </Svg>
    <Lab x={100} y={872} s={30} wt={800} c={C.text} o={S.ease('like', 14, 30)}>a stream: an iterator you may have to wait for</Lab>
    <Svg>
      <Panel {...P} o={S.ease('one', 14)}>
        <Backstage x0={P.x} x1={P.x + P.w} top={P.y} floor={FL} />
        <Hatch x={HX} y={HY} w={HW} h={HH} open={Math.max(shutter, one > 0 && one < 1 ? Math.sin(one * Math.PI) : 0)} author={1} write={authorWrite} />
        <Tx x={HX} y={HY - HH / 2 - 32} s={22} c={C.dim} w={600}>next door: the author, still writing</Tx>
        {/* the lectern */}
        <path d={`M${LX - 20},${LY + SH + 30} L${LX + SW + 20},${LY + SH + 30} L${LX + SW + 40},${LY - 20} L${LX - 40},${LY - 20} Z`} fill={WOOD} stroke={WOODD} strokeWidth={4} />
        <rect x={LX + SW / 2 - 12} y={LY + SH + 30} width={24} height={FL - LY - SH - 30} fill={WOODD} />
        <rect x={LX + SW / 2 - 70} y={FL - 12} width={140} height={12} fill={WOODD} />
        {/* the pile: edges below the top sheet */}
        {Array.from({length: done}, (_, i) => <rect key={i} x={LX + 4 + i * 3} y={LY + SH - 2 + (done - i) * 4} width={SW} height={4} fill="#d8cfb6" stroke={INK} strokeWidth={1} />)}
        {done > 0 ? <SheetFace x={LX} y={LY} w={SW} h={SH} v={vals[done - 1]} /> : <rect x={LX} y={LY} width={SW} height={SH} fill="#3a2a1d" opacity={0.5} />}
        {k >= 0 ? (S.f < turnAt[k] ? <g transform={`translate(${lerp(HX + HW / 2 - LX - 20, 0, slide)},${lerp(HY + HH / 2 - LY - 40, 0, slide)}) scale(1)`}>
          <g transform={`translate(${LX},${LY}) scale(${lerp(0.35, 1, slide)}) translate(${-LX},${-LY})`}><SheetFace x={LX} y={LY} w={SW} h={SH} back /></g>
        </g> : <SheetFace x={LX} y={LY} w={SW} h={SH} v={vals[k]} />) : null}
        {/* the single sheet of a future, once */}
        {one > 0 && one < 1 ? <g opacity={1 - clamp01((one - 0.8) * 5)}><rect x={lerp(HX - 30, HX + 220, smooth(one))} y={HY + HH / 2 - 10 - Math.sin(one * Math.PI) * 40} width={60} height={14} fill={PAPER} stroke={INK} strokeWidth={1.5} /></g> : null}
        {S.on('one', 20) && !S.on('many', 20) ? <Tx x={HX} y={HY + HH / 2 + 74} s={26} c={C.text} w={700} o={S.ease('one', 12, 20) * (1 - S.lin('many', 12, 8))}>a future: one value, later</Tx> : null}
        {S.on('stream') ? <Tx x={1350} y={HY + HH / 2 + 74} s={30} c={C.text} w={800} o={S.ease('stream', 12)}>a stream: many, over time</Tx> : null}
      </Panel>
    </Svg>
    {k >= 0 && S.f >= turnAt[k] && q < 1 ? <Fx {...FXR} effects={[pageTurn({foldPosition: [lerp(1.05, -0.25, q), 0.5], foldDirection: 270, foldRadius: 50, render: 'both', backPageOpacity: 0.1, paperColor: '#e8dfc8'})]}>
      <svg width={FXR.w} height={FXR.h} viewBox={`${FXR.x} ${FXR.y} ${FXR.w} ${FXR.h}`}><SheetFace x={LX} y={LY} w={SW} h={SH} back /></svg>
    </Fx> : null}
    {S.on('any') ? <Lab x={900} y={790} s={26} wt={600} c={C.dim} o={S.ease('any', 12)}>any iterator: <span style={{fontFamily: mono, color: C.teal}}>trpl::stream_from_iter(iter)</span></Lab> : null}
    {S.on('rx') ? <Lab x={900} y={836} s={26} wt={600} c={C.dim} o={S.ease('rx', 12)}>a channel's receiver: one already, more or less</Lab> : null}
    <Illus x={672} y={404} t="for example" o={S.ease("stream", 12)} />
    {void g}
  </>);
};

// ---------------------------------------------------------------------------------- trestle and workbench
/** A trestle (two A-frame legs) standing on the floor at y, centre x, with a plank on top (plank 0..1 = how far it's on).
    The plank's top is at y - TRESTLE_H. */
export const TRESTLE_H = 200;
export const Trestle: React.FC<{x: number; y: number; w?: number; plank?: number; label?: string; nails?: number; plankText?: string}> = ({x, y, w = 520, plank = 1, label, nails = 0, plankText}) => {
  const top = y - TRESTLE_H;
  const leg = (cx: number) => <g key={cx}>
    <path d={`M${cx - 40},${y} L${cx},${top + 24} L${cx + 40},${y}`} stroke={WOODD} strokeWidth={14} fill="none" strokeLinejoin="round" />
    <path d={`M${cx - 26},${y - 70} H${cx + 26}`} stroke={WOODD} strokeWidth={10} />
  </g>;
  return (
    <g>
      {leg(x - w * 0.36)}{leg(x + w * 0.36)}
      <rect x={x - w * 0.4} y={top + 22} width={w * 0.8} height={14} fill={WOODD} />
      {plank > 0 ? <g transform={`translate(${(1 - smooth(plank)) * -700},${-Math.sin(clamp01(plank) * Math.PI) * 30})`}>
        <rect x={x - w / 2} y={top} width={w} height={26} fill={WOOD2} stroke={WOODD} strokeWidth={3} />
        {plankText ? <text x={x} y={top + 20} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={20} fill={dk(WOODD, 0.3)}>{plankText}</text> : null}
        {[-0.44, 0.44].map(k => <circle key={k} cx={x + w * k} cy={top + 13} r={5} fill="#8b92a3" opacity={clamp01(nails * 2 - (k > 0 ? 1 : 0))} />)}
      </g> : null}
      {label ? <text x={x} y={y + 0} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={26} fill={C.text} transform={`translate(0,${-TRESTLE_H / 2 + 50})`}>{label}</text> : null}
    </g>
  );
};
type Tool = 'next' | 'filter' | 'map';
const ToolIcon: React.FC<{x: number; y: number; t: Tool; lit?: number}> = ({x, y, t, lit = 0}) => (
  <g transform={`translate(${x},${y})`}>
    <path d="M0,-34 V-20" stroke="#9aa3b5" strokeWidth={4} />
    {t === 'filter' ? <path d="M-30,-20 H30 L8,18 V36 H-8 V18 Z" fill="#6d7484" stroke={lit ? C.gold : '#3a3e47'} strokeWidth={lit ? 4 : 3} />
      : t === 'next' ? <g><rect x={-8} y={-20} width={16} height={30} rx={3} fill={WOOD} /><path d="M0,10 V40 q0,10 12,10" stroke="#9aa3b5" strokeWidth={7} fill="none" strokeLinecap="round" /></g>
        : <g><rect x={-8} y={-20} width={16} height={34} rx={3} fill={WOOD} /><rect x={-24} y={14} width={48} height={22} rx={4} fill="#6d7484" stroke="#3a3e47" strokeWidth={3} /></g>}
    <rect x={-40} y={52} width={80} height={28} rx={5} fill={PAPER} stroke={INK} strokeWidth={1.5} />
    <text x={0} y={72} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={20} fill={INK}>{t}</text>
  </g>
);
/** StreamExt as a workbench: a top board with an apron (labelled) and a tool rail behind. (x, y) = the board's bottom centre.
    tools 0..1 how many hang; take = the filter's been taken down (its rail hook empty). */
export const Bench: React.FC<{x: number; y: number; w?: number; tools?: number; take?: number; o?: number}> = ({x, y, w = 560, tools = 1, take = 0, o = 1}) => {
  const T: Tool[] = ['next', 'filter', 'map'];
  return (
    <g opacity={o}>
      <rect x={x - w * 0.46} y={y - 330} width={14} height={290} fill={WOODD} /><rect x={x + w * 0.46 - 14} y={y - 330} width={14} height={290} fill={WOODD} />
      <rect x={x - w * 0.46} y={y - 336} width={w * 0.92} height={14} rx={4} fill={WOOD} stroke={WOODD} strokeWidth={2} />
      {T.map((t, i) => (i === 1 && take > 0) || tools <= i / 3 ? null : <g key={t} opacity={clamp01((tools - i / 3) * 3)}><ToolIcon x={x - 150 + i * 150} y={y - 296} t={t} /></g>)}
      <rect x={x - w / 2} y={y - 44} width={w} height={20} fill={WOOD2} stroke={WOODD} strokeWidth={3} />
      <rect x={x - w / 2 + 20} y={y - 24} width={w - 40} height={24} fill={WOOD} stroke={WOODD} strokeWidth={2} />
      <text x={x} y={y - 5} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={21} fill={PAPER}>StreamExt</text>
    </g>
  );
};

// ------------------------------------------------------------------ S0402 The missing next
const E0599 = `${E0599_A}\n...\n${E0599_HELP}\n...\n${E0599_USE}`;
export const S0402: React.FC = () => {
  const S = useS();
  const CS = 22, CX = 100, CY = 190;
  const cg = rustGeom(CX, CY, CS);
  const code = `${STREAM_USE}\n${STREAM}`;
  const EX = 100, EY = 500, es = 20;
  const eg = msgGeom(EX, EY, es);
  const EL = E0599.split('\n');
  const useLine = EL.length - 1, useCol = EL[useLine].indexOf('use');
  const fly = smooth(S.lin('ext', 34, 10));
  const clear = S.ease('ext', 16, 48);
  const P = {x: 860, y: 190, w: 1000, h: 600}, FL = 760, BX = 1360;
  const benchDrop = smooth(S.lin('built', 30, 4));
  const benchY = lerp(P.y - 60, FL - TRESTLE_H, benchDrop);
  const tools = S.lin('comfy', 30);
  const take = smooth(S.lin('filter', 10));
  // ten numbers through the filter
  const nums = text(STREAM_R).map(t => t.replace('The value was: ', ''));
  const passed = text(FILTER_R).map(t => t.replace('The value was: ', ''));
  const NY = FL - TRESTLE_H - 50, FX = BX;
  const t0 = S.at('filter', 8);
  return (<>
    <RustCard code={code} x={CX} y={CY} s={CS} lineAt={[S.at('ext', 44), undefined, undefined, undefined, undefined, undefined, undefined]} hl={[{line: 4, at: 'cant', color: C.red, from: 31, to: 35, out: 'ext'}]} />
    {S.on('run') && clear < 1 ? <div style={{opacity: 1 - clear}}>
      <CompilerMessage text={E0599} x={EX} y={EY} s={es} at="run" d={10} stagger={3} />
      {S.on('cant') ? <div style={{position: 'absolute', left: eg.colX(EL[3].indexOf('next')) - 4, top: eg.lineTop(3) + 2, width: 4 * eg.cw + 8, height: eg.lh * 2 - 4, borderRadius: 5, border: `2.5px solid ${rgba(C.red, 0.9 * S.ease('cant', 10))}`}} /> : null}
      {S.on('ext', -6) ? <div style={{position: 'absolute', left: eg.colX(0) - 8, top: eg.lineTop(6), width: 1490, height: eg.lh, borderRadius: 5, background: rgba(C.green, 0.12 * S.ease('ext', 8, -6)), borderLeft: `5px solid ${C.green}`}} /> : null}
      <Illus x={EX + 1260} y={EY - 40} t="output trimmed" o={S.ease('run', 12, 20)} />
    </div> : null}
    {/* the help's use line lifts out and settles at the top of the code */}
    {S.on('ext', 10) && !S.on('ext', 44) ? <div style={{position: 'absolute', left: lerp(eg.colX(useCol), cg.colX(0), fly), top: lerp(eg.lineTop(useLine), cg.lineTop(0), fly) - Math.sin(fly * Math.PI) * 60, fontFamily: mono, fontSize: lerp(es, CS, fly), lineHeight: `${lerp(es, CS, fly) * 1.5}px`, color: C.green, fontWeight: 700, whiteSpace: 'pre'}}>{STREAM_USE}</div> : null}
    {S.on('ext') ? <div style={{position: 'absolute', left: 900, top: 840, opacity: S.ease('ext', 12)}}>
      <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.text}}><span style={{fontFamily: mono, color: C.teal}}>StreamExt</span>: an extension trait</div>
      <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim, marginTop: 8, opacity: S.ease('basic', 12)}}><span style={{fontFamily: mono, color: C.text}}>Stream</span> is the small basic one; <span style={{fontFamily: mono, color: C.text}}>StreamExt</span> is built on it</div>
    </div> : null}
    <Svg>
      <Panel {...P} o={S.ease('basic', 14)}>
        <Backstage x0={P.x} x1={P.x + P.w} top={P.y} floor={FL} />
        <Trestle x={BX} y={FL} w={520} plankText="Stream" />
        {S.on('built') ? <Bench x={BX} y={benchY} tools={tools} take={take} /> : null}
        {/* the filter, down on the bench, and ten numbers */}
        {take > 0 ? <g transform={`translate(${lerp(BX, FX, take)},${lerp(benchY - 296, NY - 30, take)})`}><path d="M-34,-24 H34 L10,18 V40 H-10 V18 Z" fill="#6d7484" stroke={C.gold} strokeWidth={4} /></g> : null}
        {take >= 1 ? nums.map((n, i) => {
          const t = (S.f - t0 - i * 6) / 26;
          if (t <= 0) return null;
          const pass = passed.includes(n);
          const xIn = lerp(P.x + 40, FX, clamp01(t));
          if (t < 1) return <Tx key={i} x={xIn} y={NY - 36} s={30} m c={C.text}>{n}</Tx>;
          if (!pass) { const d = clamp01((t - 1) * 2); return <Tx key={i} x={FX + 4} y={NY - 36 + d * 120} s={30} m c={C.dim} o={1 - d}>{n}</Tx>; }
          const j = passed.indexOf(n), xe = BX + 110 + j * 70;
          return <Tx key={i} x={lerp(FX, xe, smooth(clamp01((t - 1) * 1.6)))} y={NY - 36} s={32} m c={C.gold}>{n}</Tx>;
        }) : null}
      </Panel>
    </Svg>
    {S.on('filter') ? <RustCard code={FILTER_LINE} x={100} y={500} s={22} at="filter" d={-4} /> : null}
    {S.on('bring') ? <TerminalCard x={100} y={600} s={22} w={600} at="bring" lines={text(FILTER_R).map((t, i) => ({t, at: 'bring', d: 20 + i * 4}))} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0403 Two traits in one
type Seg = {t: string; c: string};
const SigCard: React.FC<{x: number; y: number; s: number; segs: Seg[]; o?: number; lit?: [number, number, string][]}> = ({x, y, s, segs, o = 1, lit = []}) => {
  const n = segs.reduce((a, g) => a + g.t.length, 0), cw = s * 0.6, W = n * cw + 80;
  let col = 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: W, height: s * 1.5 + 44, opacity: o}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: '#171b23', border: `2px solid ${rgba(C.slate, 0.4)}`}} />
      {lit.map(([a, b, c], i) => <div key={i} style={{position: 'absolute', left: 40 + a * cw - 5, top: 22, width: (b - a) * cw + 10, height: s * 1.5, borderRadius: 6, background: rgba(c, 0.18), border: `2px solid ${rgba(c, 0.8)}`}} />)}
      {segs.map((g, i) => { const l = col; col += g.t.length; return <div key={i} style={{position: 'absolute', left: 40 + l * cw, top: 22, fontFamily: mono, fontSize: s, lineHeight: `${s * 1.5}px`, fontWeight: 700, color: g.c, whiteSpace: 'pre'}}>{g.t}</div>; })}
    </div>
  );
};
export const S0403: React.FC = () => {
  const S = useS();
  const s = 36, cw = s * 0.6;
  const IC = C.blue, FC = C.violet;
  const L = {x: 120, y: 280}, Rr = {x: 1070, y: 280}, B = {x: 520, y: 620};
  const it: Seg[] = [{t: 'Iterator::', c: C.text}, {t: 'next', c: IC}, {t: ' -> ', c: C.dim}, {t: 'Option<Item>', c: IC}];
  const fu: Seg[] = [{t: 'Future::', c: C.text}, {t: 'poll', c: FC}, {t: ' -> ', c: C.dim}, {t: 'Poll<Output>', c: FC}];
  // target columns in SIG_STREAM
  const col = (sub: string) => SIG_STREAM.indexOf(sub);
  const at = (base: {x: number; y: number}, c: number) => ({x: base.x + 40 + c * cw, y: base.y + 22});
  const flyer = (from: {x: number; y: number}, to: {x: number; y: number}, p: number, t: string, c: string, key: string) => p > 0 ? (
    <div key={key} style={{position: 'absolute', left: lerp(from.x, to.x, p), top: lerp(from.y, to.y, p) - Math.sin(p * Math.PI) * 50, fontFamily: mono, fontSize: s, lineHeight: `${s * 1.5}px`, fontWeight: 700, color: c, whiteSpace: 'pre'}}>{t}</div>
  ) : null;
  const pN = smooth(S.lin('both', 30, 6)), pP = smooth(S.lin('both', 30, 0));
  const us = S.ease('name', 10);
  const pO = smooth(S.lin('ret', 28, 0)), pB = smooth(S.lin('ret', 28, 18));
  const card = S.ease('both', 14);
  const W3 = SIG_STREAM.length * cw + 80;
  const open = Math.sin(clamp01(S.lin('ret', 28, 18)) * Math.PI) * 30;
  return (<>
    <Lab x={120} y={190} s={30} wt={700} c={C.text} o={S.ease('what', 12)}>the small trait, <span style={{fontFamily: mono, color: C.teal}}>Stream</span>: what does it look like?</Lab>
    <SigCard x={L.x} y={L.y} s={s} segs={it} o={S.ease('iter', 14)} lit={S.on('iter', 30) ? [[10, 14, IC], [18, 30, IC]] : []} />
    <SigCard x={Rr.x} y={Rr.y} s={s} segs={fu} o={S.ease('fut', 14)} lit={S.on('fut', 30) ? [[8, 12, FC], [16, 28, FC]] : []} />
    <Lab x={L.x} y={L.y + 110} s={26} wt={600} c={C.dim} o={S.ease('iter', 14, 30)}>there's another, or there isn't</Lab>
    <Lab x={Rr.x} y={Rr.y + 110} s={26} wt={600} c={C.dim} o={S.ease('fut', 14, 30)}>it's ready, or it isn't</Lab>
    <Illus x={1700} y={200} t="in short" o={S.ease('iter', 12)} />
    {/* the third card, built from the two */}
    <div style={{position: 'absolute', left: B.x, top: B.y, width: W3, height: s * 1.5 + 44, opacity: card}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: '#171b23', border: `2px solid ${rgba(C.teal, 0.6)}`, borderTop: `5px solid ${C.teal}`}} />
      <div style={{position: 'absolute', left: 40, top: 22, fontFamily: mono, fontSize: s, lineHeight: `${s * 1.5}px`, fontWeight: 700, color: C.text, whiteSpace: 'pre'}}>Stream::</div>
      <div style={{position: 'absolute', left: 40 + col(' -> ') * cw, top: 22, fontFamily: mono, fontSize: s, lineHeight: `${s * 1.5}px`, fontWeight: 700, color: C.dim, whiteSpace: 'pre', opacity: S.ease('ret', 10)}}>{' -> '}</div>
      <div style={{position: 'absolute', left: 40 + col('_') * cw, top: 22 - (1 - us) * 30, fontFamily: mono, fontSize: s, lineHeight: `${s * 1.5}px`, fontWeight: 700, color: C.teal, opacity: us}}>_</div>
    </div>
    {flyer(at(Rr, 8), at(B, col('poll')), pP, 'poll', FC, 'p')}
    {flyer(at(L, 10), at(B, col('next')), pN, 'next', IC, 'n')}
    {flyer(at(L, 18), at(B, col('Option')), pO, 'Option<Item>', IC, 'o')}
    {flyer(at(Rr, 16), {x: at(B, col('Poll<')).x - open, y: at(B, 0).y}, pB, 'Poll<', FC, 'b1')}
    {flyer(at(Rr, 27), {x: at(B, SIG_STREAM.length - 1).x + open, y: at(B, 0).y}, pB, '>', FC, 'b2')}
    {S.on('std') ? <Lab x={B.x} y={B.y + 110} s={26} wt={600} c={C.dim} o={S.ease('std', 12)}>not in the standard library yet: the <span style={{fontFamily: mono, color: C.text}}>futures</span> crate's definition</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0404 Three answers (pause)
export const S0404: React.FC = () => {
  const S = useS();
  const dimG = useGapDim();
  const after = S.ease('pending', 16);
  const ts = lerp(72, 44, after), ty = lerp(380, 196, after);
  const outer = S.ease('outer', 12), inner = S.ease('inner', 12);
  const XS = [400, 960, 1520], HY = 520;
  const st = [S.ease('pending', 14), S.ease('some', 14), S.ease('none', 14)];
  const W = 18 * ts * 0.6;
  const lab = [['Pending', 'not yet: ask again later'], ['Ready(Some(item))', "here's one, and there may be more"], ['Ready(None)', 'that was all']];
  return (<>
    <div style={{position: 'absolute', left: 960 - W / 2, top: ty, fontFamily: mono, fontSize: ts, fontWeight: 800, whiteSpace: 'pre', opacity: S.ease('type', 14)}}>
      <span style={{color: C.violet, background: rgba(C.violet, 0.2 * outer), borderRadius: 8}}>Poll&lt;</span>
      <span style={{color: C.blue, background: rgba(C.blue, 0.2 * inner), borderRadius: 8}}>Option&lt;Item&gt;</span>
      <span style={{color: C.violet, background: rgba(C.violet, 0.2 * outer), borderRadius: 8}}>&gt;</span>
    </div>
    <Svg>
      <g opacity={dimG}>
        {XS.map((x, i) => st[i] > 0 ? <g key={i} opacity={st[i]}>
          <rect x={x - 230} y={HY - 190} width={460} height={380} rx={18} fill="#2f2c27" />
          {Array.from({length: 10}, (_, k) => <rect key={k} x={x - 230 + k * 46} y={HY - 190} width={22} height={380} fill="#38352f" />)}
          <Hatch x={x} y={HY - 20} w={240} h={170} open={i === 0 ? 0 : 1} lamp={i === 2 ? 0 : 1} author={i === 1 ? 1 : 0} chair={i === 2} sheet={i === 1 ? 1 : 0} frameLit={outer} innerLit={i > 0 ? inner : 0} write={S.f * 0.6} />
        </g> : null)}
      </g>
    </Svg>
    {XS.map((x, i) => st[i] > 0 ? <div key={i} style={{position: 'absolute', left: x - 230, top: 730, width: 460, textAlign: 'center', opacity: st[i]}}>
      <div style={{fontFamily: mono, fontSize: 30, fontWeight: 800, color: i === 0 ? C.violet : C.text}}>{lab[i][0]}</div>
      <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim, marginTop: 8}}>{lab[i][1]}</div>
    </div> : null)}
    {S.on('outer') ? <Lab x={140} y={870} s={26} wt={700} c={C.violet} o={outer}>outer: is there an answer yet?</Lab> : null}
    {S.on('inner') ? <Lab x={1000} y={870} s={26} wt={700} c={C.blue} o={inner}>inner: is there another item?</Lab> : null}
    <Question at="q" y={600} w={1100}>Three things a stream can say when it's asked: what are they?</Question>
    <Ring x={1700} y={860} r={64} />
  </>);
};

// ------------------------------------------------------------------ S0405 Write one, get the rest
export const S0405: React.FC = () => {
  const S = useS();
  const CS = 20, CX = 100, CY = 190;
  const g = rustGeom(CX, CY, CS);
  const P = {x: 860, y: 180, w: 1000, h: 580}, FL = 730, BX = 1360;
  const plank = S.lin('own', 30, 10);
  const nails = S.lin('own', 16, 44);
  const drop = smooth(S.lin('come', 30, -40));
  const benchY = lerp(P.y - 40, FL - TRESTLE_H, drop);
  const settleB = drop >= 1 ? Math.max(0, 1 - settle(S.f - S.at('come', -10), 4)) * 4 : 0;
  const mg = rustGeom(CX, 720, CS);
  const m0 = UPTO_MAIN.split('\n')[0], m1 = UPTO_MAIN.split('\n')[1];
  const fc = m0.indexOf('filter'), nc = m1.indexOf('next');
  return (<>
    <RustCard code={UPTO} x={CX} y={CY} s={CS} at="own" hl={[{line: 3, at: 'own', d: 10, color: C.gold, from: 7, to: 16}]} />
    <Illus x={540} y={204} t="for example" o={S.ease('own', 12)} />
    {/* the pencil mark: ours */}
    {S.on('wrote') ? <div style={{position: 'absolute', left: g.colX(19), top: g.lineTop(3) - 14, fontFamily: '"Comic Sans MS", "Bradley Hand", cursive', fontSize: 26, fontWeight: 700, color: '#c9c1ad', transform: 'rotate(-6deg)', opacity: S.ease('wrote', 10)}}>
      <span style={{borderBottom: '2px solid #c9c1ad'}}>{'ours'.slice(0, Math.ceil(4 * S.lin('wrote', 14)))}</span></div> : null}
    <RustCard code={UPTO_MAIN} x={CX} y={720} s={CS} at="this" hl={[{line: 0, at: 'using', color: C.teal, from: fc, to: fc + 6}, {line: 1, at: 'using', d: 6, color: C.teal, from: nc, to: nc + 4}]} />
    {S.on('using') ? <Lab x={110} y={838} s={24} wt={700} c={C.teal} o={S.ease('using', 12, 10)}><span style={{fontFamily: mono}}>filter</span> and <span style={{fontFamily: mono}}>next</span>: from StreamExt, unwritten</Lab> : null}
    <TerminalCard x={1440} y={776} s={20} w={420} at="this" d={20} lines={text(UPTO_R).map((t, i) => ({t, at: 'this', d: 50 + i * 6, c: C.gold}))} />
    <Svg>
      <Panel {...P} o={S.ease('own', 14)}>
        <Backstage x0={P.x} x1={P.x + P.w} top={P.y} floor={FL} />
        <Trestle x={BX} y={FL} w={520} plank={plank} nails={nails} plankText="poll_next" />
        {S.on('come', -40) ? <Bench x={BX} y={benchY + settleB} tools={1} /> : null}
        <Tx x={BX - 360} y={FL - 60} s={26} m c={C.text} w={800} a="start" o={S.ease('own', 12, 20)}>UpTo</Tx>
        
      </Panel>
    </Svg>
    {S.on('free') ? <Lab x={860} y={782} s={26} wt={700} c={C.text} o={S.ease('free', 12)}>every <span style={{fontFamily: mono, color: C.teal}}>Stream</span> gets <span style={{fontFamily: mono, color: C.teal}}>StreamExt</span>, free</Lab> : null}
  </>);
};
void [WOOD, Ring, BRASS, INK, SIG_ITER, SIG_FUT];
