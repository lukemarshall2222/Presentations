// "The one method".
import React from 'react';
import {cylinder} from '@remotion/effects/cylinder';
import {C, FONT, H, Svg, useS, rgba, Arrow} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, paintRust, rustGeom, termGeom} from '../rustkit';
import {Fx, Lab, Illus, Val, Badge, Tick} from '../motifs';
import {Book, Code, Handle, KeyFrame, Piece, Slip, Tx, reading, seg, steps, lerp, mix, mono, smooth, cl, BOARD, BOARD2, EDGE, INK, GILT, BRASS, BRASS2, WOOD, WOOD2, PAPER, PAPER2, HOLE, OX} from '../world';
import {TRAIT, NEXT_TEST, NEXT_OK, LET_MUT, NEXT_PRINT, E0596, FOR_VAL, COUNTDOWN, COUNT_USE, COUNT_OUT, WORDS_OUT} from '../code';

// ------------------------------------------------------------------ S0201 The trait, as a fitting sheet
const FREE = ['sum', 'map', 'filter', 'count', 'last', 'zip', 'take', 'skip', 'max', 'min', 'fold', 'find', 'any', 'all', 'chain', 'enumerate', 'position', 'for_each', 'collect', 'nth'];
export const S0201: React.FC = () => {
  const S = useS();
  const X = 100, Y = 236, W = 860, open = smooth(S.lin('free', 26)), lit = S.ease('free', 30, 22);
  const fx = X + 610, fy = Y + 246; // the finger in the second blank
  const fill1 = S.ease('item', 16), fill2 = S.ease('one', 18, 14), TX = 1010;
  return (<>
    <H at="what" color={C.teal}>What makes it an iterator</H>
    <div style={{position: 'absolute', left: X, top: Y, width: W, height: 336, background: `linear-gradient(180deg, ${PAPER}, #e6dbc1)`, borderRadius: '8px 8px 0 0', boxShadow: '0 20px 44px rgba(0,0,0,.5)', transform: `translateY(${(1 - S.sp('what')) * 50}px)`, opacity: Math.min(1, S.sp('what') * 1.5)}}>
      <div style={{position: 'absolute', left: 36, top: 18, fontFamily: FONT, fontWeight: 800, fontSize: 40, color: INK}}>Iterator</div>
      <div style={{position: 'absolute', left: 36, right: 36, top: 74, height: 4, background: INK}} />
      {[['Item', 'what type you give out', 'say'], ['next', 'how to get the next one', 'one']].map(([n, d, cue], i) => (
        <div key={n} style={{position: 'absolute', left: 36, right: 36, top: 100 + i * 112, height: 96}}>
          <div style={{fontFamily: mono, fontSize: 38, fontWeight: 700, color: INK}}>{n}</div><div style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: '#6d6350'}}>{d}</div>
          <div style={{position: 'absolute', left: 380, top: 2, width: 390, height: 80, boxSizing: 'border-box', border: `4px ${(i ? fill2 : fill1) > 0.5 ? 'solid' : 'dashed'} ${S.on(cue) ? (i ? BRASS2 : '#2b8a7b') : '#a89a78'}`, borderRadius: 10, background: S.on(cue) ? 'rgba(255,255,255,.55)' : 'transparent'}} />
        </div>))}
      <div style={{position: 'absolute', left: 416, top: 102, width: 390, height: 80, textAlign: 'center', fontFamily: mono, fontSize: 46, fontWeight: 700, lineHeight: '80px', color: '#23796c', opacity: fill1, transform: `scale(${lerp(1.5, 1, fill1)})`}}>&i32</div>
      {fill1 > 0 ? <Illus x={700} y={74 + 8} t="" o={0} /> : null}
    </div>
    {/* the fold */}
    <div style={{position: 'absolute', left: X, top: Y + 336, width: W, height: 368 * Math.max(0.09, open), overflow: 'hidden', opacity: Math.min(1, S.sp('what') * 1.5), background: `linear-gradient(180deg, #cdbf9d, ${PAPER2} ${open > 0.5 ? '10%' : '60%'}, #e2d7bd)`, borderRadius: '0 0 8px 8px', boxShadow: '0 20px 44px rgba(0,0,0,.5)'}}>
      {open > 0.1 ? FREE.map((n, i) => <div key={n} style={{position: 'absolute', left: 22 + (i % 4) * 206, top: 64 + Math.floor(i / 4) * 58, width: 198, height: 46, textAlign: 'center', fontFamily: mono, fontSize: 28, fontWeight: 700, lineHeight: '46px', borderRadius: 8, color: mix('#9c9079', '#1d4f9c', lit), background: rgba(C.blue, 0.2 * lit)}}>{n}</div>) : null}
    </div>
    <Svg>
      {open >= 1 ? FREE.map((n, i) => { const q = S.ease('free', 18, 18 + (i % 4) * 2 + Math.floor(i / 4) * 3), x1 = X + 22 + (i % 4) * 206 + 99, y1 = Y + 336 + 64 + Math.floor(i / 4) * 58; return i < 4 ? <path key={n} d={`M${x1},${y1} L${lerp(x1, fx - 6, q)},${lerp(y1, fy + 34, q)}`} stroke="#3b6fc4" strokeWidth={3} opacity={0.9} /> : <path key={n} d={`M${x1},${y1 + 2} V${y1 - 12 * q}`} stroke="#3b6fc4" strokeWidth={3} opacity={0.8} />; }) : null}
      {fill2 > 0 ? <g opacity={fill2} transform={`translate(${(1 - fill2) * -50},0)`}>
        <rect x={fx + 70} y={fy - 40} width={40} height={80} rx={6} fill={BRASS} stroke={BRASS2} strokeWidth={3} /><rect x={fx + 76} y={fy - 34} width={8} height={68} rx={4} fill="#f5dc9a" />
        <path d={`M${fx + 84},${fy - 17} L${fx - 60},${fy - 12} a12,12 0 0 0 0,24 L${fx + 84},${fy + 17} Z`} fill={mix('#b9bfca', C.gold, lit)} stroke="#5d6472" strokeWidth={3} />
      </g> : null}
    </Svg>
    {/* the trait itself */}
    <Code code={TRAIT} x={TX} y={262} s={26} o={S.ease('what', 14, 12)} hl={[[1, 4, 14, S.ease('item', 12)], [3, 4, 45, S.ease('one', 16)], [3, 26, 44, S.ease('opt', 14), C.teal]]} />
    <Illus x={TX} y={560} t="the standard library's trait, shortened" o={S.ease('what', 14, 20)} />
    {S.on('opt') ? <div style={{position: 'absolute', left: TX, top: 660, fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.dim, opacity: S.ease('opt', 12)}}>one call to <span style={{fontFamily: mono, color: C.blue}}>next</span> gives you</div> : null}
    {([['some', 'Some(item)', 'the next item'], ['none', 'None', 'no more items']] as const).map(([cue, t, d], i) => S.on(cue) ? <div key={cue} style={{position: 'absolute', left: TX, top: 724 + i * 104, display: 'flex', alignItems: 'center', gap: 26, opacity: Math.min(1, S.sp(cue) * 1.5), transform: `translateX(${(1 - S.sp(cue)) * -50}px)`}}><Badge t={t} s={38} /><div style={{fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.text}}>{d}</div></div> : null)}
  </>);
};

// ------------------------------------------------------------------ S0202 Four times
export const S0202: React.FC = () => {
  const S = useS();
  const CX = 860, CY = 240, g = rustGeom(CX, CY, 29), KX = 345, BY = 480, BH = 180;
  const cues = ['a1', 'a2', 'a3', 'a4'], txt = ['Some(&1)', 'Some(&2)', 'Some(&3)', 'None'], dl = [10, 0, 0, 34];
  const adv = cues.reduce((a, c, i) => a + smooth(S.lin(c, 18, dl[i] - 6)), 0) + 0.1 + (S.on('a4', 28) ? 0 : 0);
  const spin = adv - 0.1 + steps(seg(S, 'keeps', 'keeps', 0, 70), 4, 0.1) * (S.on('keeps') ? 1 : 0);
  return (<>
    <H at="call" color={C.blue}>Four calls, four answers</H>
    <Code code={NEXT_TEST} x={CX} y={CY} s={29} o={Math.min(1, S.sp('call') * 1.5)} hl={cues.map((c, i) => [6 + i, 4, [41, 41, 41, 37][i], S.ease(c, 12, dl[i] + 22), i < 3 ? C.green : C.slate] as [number, number, number, number, string])} />
    <Svg>
      <Book kx={KX} y={BY} h={BH} w={150} adv={adv} open={[1.5, 1.2]} squash={0.08} lead={4} tail={6} />
      <KeyFrame x={KX} y={BY} h={BH} w={44} on={reading(adv)} />
      <path d={`M${KX},${BY + BH + 46} V${820}`} stroke="#aeb6c4" strokeWidth={12} /><path d={`M${KX - 3},${BY + BH + 46} V${820}`} stroke="#e9edf4" strokeWidth={3} />
      <Handle x={KX} y={850} r={92} turn={spin} label={S.on('stop') ? 'for' : 'next'} lc={S.on('stop') ? C.violet : C.blue} ls={28} />
    </Svg>
    {cues.map((c, i) => {
      if (!S.on(c, dl[i])) return null;
      const p = smooth(S.lin(c, 22, dl[i])), tx = CX - 190, ty = g.lineY(6 + i) - 20;
      return <Slip key={c} x={lerp(KX + 30, tx, p)} y={lerp(BY + 70, ty, p) - Math.sin(p * Math.PI) * 30} w={164} h={40} s={25} t={txt[i]} rot={lerp(-8, 0, p)} c={i === 3 ? '#6d6350' : INK} o={Math.min(1, p * 5)} />;
    })}
    {cues.map((c, i) => <Tick key={c} x={CX + 806} y={g.lineTop(6 + i) + 2} s={38} at={c} d={dl[i] + 24} />)}
    <TerminalCard x={CX} y={802} s={29} at="a4" d={52} cmd="" title="the test's result" lines={[{t: NEXT_OK, at: 'a4', d: 58}]} />
    {S.on('stop') ? <Lab x={KX - 250} y={966} w={500} center s={28} c={C.violet} o={S.ease('stop', 12)}>next, next, next … until <span style={{fontFamily: mono, color: C.teal}}>None</span></Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0203 It keeps its place
const Rail: React.FC<{x: number; y: number; w: number; pos: number; pin?: number; s?: number; pinDrop?: number}> = ({x, y, w, pos, pin = 0, pinDrop = 0}) => {
  const st = w / 4, px = x + st * (0.5 + pos);
  return (
    <g>
      {[1, 2, 3].map(n => <g key={n}><rect x={x + st * (n - 0.5) - 62} y={y - 170} width={124} height={112} rx={14} fill="#2a2f3a" stroke={Math.round(pos) + 1 === n ? C.gold : '#4a5060'} strokeWidth={4} /><Tx x={x + st * (n - 0.5)} y={y - 92} s={64} c={C.gold} m>{n}</Tx></g>)}
      <rect x={x} y={y - 9} width={w} height={18} rx={9} fill="#565e6e" /><rect x={x} y={y - 7} width={w} height={5} rx={2} fill="#aeb6c4" />
      {[0, 1, 2, 3].map(n => <rect key={n} x={x + st * (n + 0.5) - 3} y={y + 12} width={6} height={18} fill="#8891a3" />)}
      <g transform={`translate(${px},${y})`}>
        <path d="M0,-52 L26,-22 V26 H-26 V-22 Z" fill="#000" opacity={0.3} transform="translate(5,7)" /><path d="M0,-52 L26,-22 V26 H-26 V-22 Z" fill={BRASS} stroke={BRASS2} strokeWidth={3} /><rect x={-19} y={-18} width={8} height={38} rx={4} fill="#f7e2a8" /><circle cx={4} cy={4} r={8} fill={BRASS2} />
        {pin > 0 ? <g transform={`translate(4,${lerp(-120, 4, pin) + pinDrop * 260}) rotate(${pinDrop * 70})`} opacity={1 - pinDrop}><rect x={-5} y={-64} width={10} height={72} rx={4} fill="#d9dee8" /><circle cy={-68} r={17} fill={C.red} /><circle cx={-5} cy={-73} r={5} fill="#ffb3b3" /></g> : null}
      </g>
    </g>
  );
};
export const S0203: React.FC = () => {
  const S = useS();
  const pos = steps(seg(S, 'far', 'leave', 0, -14), 2, 0.4), out = S.lin('leave', 12) * (1 - S.lin('for', 12)), pin = S.ease('leave', 14, 8) * (S.on('for') ? 1 - S.lin('for', 10) : 1);
  const push = S.on('err', -4) && !S.on('for') ? Math.max(0, Math.sin((S.f - S.at('err', -4)) / 4.5)) * 12 * (1 - S.lin('err', 56, 8)) : 0;
  const g = rustGeom(100, 246, 34), R2 = S.ease('for', 22), inn = smooth(S.lin('takes', 24)), pinB = 1, dropB = S.lin('takes', 20, 22), run = steps(seg(S, 'track', 'track', -6, 52), 3, 0.25) * (S.on('track', -6) ? 1 : 0);
  const gap = 4 * g.cw * out; // where "mut " was
  const MX = g.colX(4);
  return (<>
    <H at="mut" color={C.gold}>It keeps its place</H>
    <div style={{position: 'absolute', inset: 0, transform: `translateX(${lerp(530, 0, smooth(S.lin('for', 20, -4)))}px)`}}>
    <div style={{position: 'absolute', left: 100, top: 246, width: 660, height: 100, borderRadius: 18, background: '#1b1e25', border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`, boxSizing: 'border-box', boxShadow: '0 18px 44px rgba(0,0,0,0.45)', opacity: Math.min(1, S.sp('mut') * 1.5)}} />
    <div style={{opacity: Math.min(1, S.sp('mut') * 1.5)}}>
      <Piece t={LET_MUT.slice(0, 4)} x={g.colX(0)} y={g.lineTop(0)} s={34} /><Piece t={LET_MUT.slice(8)} x={g.colX(8) - gap} y={g.lineTop(0)} s={34} />
      <div style={{position: 'absolute', left: MX - 8, top: g.lineTop(0) + 2, width: 3 * g.cw + 16, height: g.lh - 4, borderRadius: 7, background: rgba(C.gold, 0.22 * S.ease('mut', 14, 12) * (1 - out))}} />
      <Piece t="mut" x={MX} y={g.lineTop(0) + out * 100} s={34} o={1 - out} rot={out * 14} />
    </div>
    <Svg>
      <Rail x={110} y={628} w={640} pos={pos + push / 160} pin={pin} />
      {push > 3 ? [0, 1, 2].map(i => <line key={i} x1={110 + 160 * 2.5 - 48 - i * 4} x2={110 + 160 * 2.5 - 72 - i * 4} y1={600 + i * 24} y2={594 + i * 30} stroke={C.red} strokeWidth={5} strokeLinecap="round" />) : null}
    </Svg>
    <Lab x={110} y={682} s={26} c={C.gold} o={S.ease('far', 14)}>how far it's got</Lab>
    </div>
    {S.on('err') ? <CompilerMessage text={E0596} x={220} y={852} s={25} at="err" w={1400} /> : null}
    {S.on('err') ? <Illus x={1644} y={872} t="output trimmed" o={S.ease('err', 12, 10)} /> : null}
    {/* inside the loop */}
    {R2 > 0 ? <div style={{opacity: R2, transform: `translateX(${(1 - R2) * 60}px)`}}>
      <Code code={FOR_VAL.split('\n')[0]} x={1010} y={246} s={34} w={790} />
      <div style={{position: 'absolute', left: 1190, top: 640, opacity: 0}} />
      <Svg>
        <path d="M1010,404 C970,404 990,470 990,510 C990,546 972,556 952,560 C972,564 990,574 990,610 C990,650 970,716 1010,716" fill="none" stroke={C.violet} strokeWidth={9} strokeLinecap="round" transform={`translate(${(1 - inn) * -24},0)`} opacity={0.35 + 0.65 * inn} />
        <path d="M1740,404 C1780,404 1760,470 1760,510 C1760,546 1778,556 1798,560 C1778,564 1760,574 1760,610 C1760,650 1780,716 1740,716" fill="none" stroke={C.violet} strokeWidth={9} strokeLinecap="round" transform={`translate(${(1 - inn) * 24},0)`} opacity={0.35 + 0.65 * inn} />
        <g transform={`translate(0,${(1 - inn) * 130}) scale(1)`} opacity={inn}><Rail x={1055} y={628} w={640} pos={run} pin={pinB} pinDrop={dropB} /></g>
      </Svg>
      <Lab x={1055} y={682} s={26} c={C.violet} o={S.ease('track', 12)}>the loop moves it</Lab>
    </div> : null}
  </>);
};

// ------------------------------------------------------------------ S0204 Make your own
const STRIP = ['3', '2', '1', ''], QW = 200;
const Figures: React.FC = () => (
  <div style={{position: 'absolute', inset: 0, background: `linear-gradient(180deg, ${BOARD}, ${BOARD2})`}}>
    {STRIP.map((t, i) => <div key={i} style={{position: 'absolute', left: i * QW, top: 0, width: QW, height: 250, boxSizing: 'border-box', borderLeft: `4px solid ${EDGE}`, textAlign: 'center', fontFamily: mono, fontSize: 170, fontWeight: 700, lineHeight: '250px', color: INK}}>{t}</div>)}
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 16, background: BRASS}} /><div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 16, background: BRASS}} />
  </div>
);
export const S0204: React.FC = () => {
  const S = useS();
  const cx = 985, R = 4 * QW / (2 * Math.PI); // 127 px: the strip goes once round
  const wrap = smooth(S.lin('holds', 20)), drop = smooth(S.lin('next', 26)), fx = S.on('holds', 8);
  // the three spoken figures come fast: one even turn runs from the first of them to just past the last
  const turn = steps(seg(S, 't3', 'sum', 4, 4), 3, 0.3);
  const DY = lerp(430, 560, drop), g = rustGeom(80, 236, 24), gu = rustGeom(1190, 236, 22);
  const zero = S.ease('zero', 12) * (1 - S.lin('all', 12));
  const n = (k: number) => turn >= k - 0.04 || (k === 0 && S.on('t3'));
  const tf = S.at('t3', 2), step = (S.at('sum', 4) - S.at('t3', 4)) / 3;
  return (<>
    <H at="write" color={C.orange}>Writing one ourselves</H>
    <Code code={COUNTDOWN} x={80} y={236} s={24} h={44 + 36 * lerp(3, 15, smooth(S.lin('next', 18, -4)))} lo={i => i < 3 ? 1 : S.ease('next', 12, i * 1)} o={S.ease('count', 14)}
      hl={[[11, 8, 23, Math.max(S.ease('off', 12) * (1 - S.lin('zero', 10)), ...[0, 1, 2].map(k => S.f >= tf + k * step && S.f < tf + k * step + step * 0.7 ? 1 : 0))], [9, 12, 24, zero, C.teal], [1, 4, 13, S.ease('holds', 12, 8) * (1 - S.lin('next', 10))]]} />
    <Illus x={80} y={872} t="for example" o={S.ease('next', 12, 16)} />
    {/* the frame that waits for it */}
    <Svg style={{opacity: S.ease('write', 16)}}>
      <rect x={cx - 190} y={722} width={380} height={30} rx={8} fill={WOOD} /><rect x={cx - 190} y={722} width={380} height={9} rx={4} fill="#a77747" />
      <path d={`M${cx - 150},752 V930 M${cx + 150},752 V930`} stroke={WOOD2} strokeWidth={20} /><rect x={cx - 190} y={926} width={380} height={16} rx={6} fill={WOOD2} />
      <rect x={cx - 8} y={752} width={16} height={80} fill="#aeb6c4" />
    </Svg>
    {S.on('count') && !fx ? <div style={{position: 'absolute', left: cx - 400 + lerp(230, 0, wrap), top: lerp(320, DY, wrap) - 125, width: 800, height: 250, transform: `scale(${lerp(0.72, 0.36, wrap)},${lerp(0.72, 1, wrap)})`, opacity: S.ease('count', 12), boxShadow: '0 16px 40px rgba(0,0,0,.5)'}}><Figures /></div> : null}
    {fx ? <>
      <Svg><ellipse cx={cx} cy={DY + 132} rx={R + 10} ry={14} fill="#000" opacity={0.45} /></Svg>
      <Fx x={cx - 400} y={Math.round(DY) - 125} w={800} h={250} effects={[cylinder({radius: R, rotation: -135 + turn * 90, shading: 0.6, render: 'front'})]}><Figures /></Fx>
      <Svg><ellipse cx={cx} cy={DY - 125} rx={R} ry={9} fill="#f0d692" /><ellipse cx={cx} cy={DY - 125} rx={R - 12} ry={5} fill={WOOD2} /></Svg>
    </> : null}
    <Svg style={{opacity: S.ease('write', 16)}}>
      <KeyFrame x={cx - R - 62} y={560 - 125} h={250} w={44} clamp={drop} on={[]} />
      <Handle x={cx} y={850} r={70} turn={turn} label={S.on('for') ? 'for' : undefined} ls={25} />
    </Svg>
    {zero > 0 ? <div style={{position: 'absolute', left: cx + 160, top: 470, opacity: zero}}><Badge t="None" s={30} /></div> : null}
    {/* using it */}
    {S.on('all') ? <Code code={COUNT_USE} x={1190} y={236} s={22} w={670} h={44 + 33 * lerp(3, 6, S.ease('sum', 14, -6))} o={S.ease('for', 12)} lo={i => i < 3 ? 1 : S.ease('sum', 12)} hl={[[4, 39, 42, S.ease('sum', 12, 8)]]} /> : null}
    {S.on('for') ? <TerminalCard x={1190} y={500} w={420} s={30} cmd="" at="for" rows={4} lines={COUNT_OUT.split('\n').map((t, i) => ({t, at: i < 3 ? (n(i) ? Math.round(tf + i * step) : 99999) : S.at('sum', 10), c: i === 3 ? C.green : undefined}))} /> : null}
    {S.on('never') ? <div style={{opacity: S.ease('never', 10)}}><Lab x={1190} y={800} s={34} c={C.text}><span style={{fontFamily: mono, color: C.dim}}>sum</span> isn't in our code:</Lab><Lab x={1190} y={850} s={34} c={C.text}>it came with <span style={{fontFamily: mono, color: C.blue}}>next</span></Lab></div> : null}
  </>);
};

// ------------------------------------------------------------------ S0205 Look, change, or take
const Page: React.FC<{x: number; y: number; t: string; bang?: number; rot?: number; w?: number; h?: number}> = ({x, y, t, bang = 0, rot = 0, w = 250, h = 270}) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`}>
    <rect x={-w / 2 + 6} y={8} width={w} height={h} fill="#000" opacity={0.3} /><rect x={-w / 2} y={0} width={w} height={h} rx={3} fill={PAPER} />
    {[0, 1].map(k => <g key={k} stroke="#a89a78" strokeWidth={2}>{[0, 1, 2, 3, 4].map(i => <line key={i} x1={-w / 2 + 20} x2={w / 2 - 20} y1={h * 0.1 + k * h * 0.64 + i * 9} y2={h * 0.1 + k * h * 0.64 + i * 9} />)}</g>)}
    {[[-60, 20], [-10, 11], [44, 29]].map(([dx, dy], i) => <g key={i}><ellipse cx={dx} cy={h * 0.1 + dy} rx={10} ry={7} transform={`rotate(-18,${dx},${h * 0.1 + dy})`} fill={INK} /><ellipse cx={-dx} cy={h * 0.74 + dy} rx={10} ry={7} transform={`rotate(-18,${-dx},${h * 0.74 + dy})`} fill={INK} /></g>)}
    <Tx x={bang > 0 ? -14 * bang : 0} y={h * 0.58} s={76} c={INK} m>{t}</Tx>
    {bang > 0 ? <g transform={`translate(${t === 'sol' ? 74 : 52},0)`} stroke="#b2423c" strokeLinecap="round"><path d={`M0,${h * 0.37} L-2,${h * 0.37 + 38 * Math.min(1, bang * 1.4)}`} strokeWidth={11} />{bang > 0.8 ? <circle cx={-3} cy={h * 0.57} r={4} fill="#b2423c" strokeWidth={5} /> : null}</g> : null}
  </g>
);
export const S0205: React.FC = () => {
  const S = useS();
  const PX = [818, 1102], PY = 250;
  const lay = smooth(S.lin('iter', 20)), tr = seg(S, 'iter', 'why', 20, -26), off = smooth(S.lin('why', 30, -18));
  const pen = seg(S, 'make', 'into', -4, -14), b1 = cl(pen / 0.42), b2 = cl((pen - 0.5) / 0.42);
  const take = [smooth(S.lin('into', 30, 16)), smooth(S.lin('into', 30, 46))];
  const COL = [140, 700, 1260], CW = 520, Y2 = 690;
  const heads = [['iter()', '&T', 'iter', 'look'], ['iter_mut()', '&mut T', 'mut', 'change'], ['into_iter()', 'T', 'into', 'take']];
  const px = pen < 0.46 ? PX[0] + 74 : PX[1] + 52, py = PY + 100 + 42 * (pen < 0.46 ? b1 : b2);
  const penOn = S.lin('mut', 12, 10) * (1 - S.lin('into', 10));
  return (<>
    <H at="more" color={C.violet}>Look, change, or take</H>
    <Svg>
      {/* the stand */}
      <path d="M960,570 V660 M960,652 L860,676 M960,652 L1060,676" stroke="#565e6e" strokeWidth={14} strokeLinecap="round" />
      <path d="M650,262 L1270,262 L1300,560 L620,560 Z" fill="#2b303c" stroke="#4a5060" strokeWidth={4} /><path d="M690,300 H1230 M680,360 H1240 M670,430 H1250" stroke="#3a4150" strokeWidth={10} /><rect x={606} y={548} width={708} height={26} rx={6} fill="#4a5060" /><rect x={606} y={548} width={708} height={7} rx={3} fill="#8891a3" />
      {PX.map((x, i) => take[i] < 1 && take[i] <= 0 ? <Page key={i} x={x} y={PY + 28} t={i ? 'fa' : 'sol'} bang={i ? b2 : b1} /> : null)}
      {PX.map((x, i) => take[i] < 1 ? <g key={i}><rect x={x - 14} y={PY + 10 - 46 * cl(take[i] * 5)} width={28} height={40} rx={5} fill="#aeb6c4" opacity={1 - take[i]} /><rect x={x - 9} y={PY + 14 - 46 * cl(take[i] * 5)} width={6} height={30} rx={3} fill="#eef1f6" opacity={1 - take[i]} /></g> : null)}
      {S.on('used') ? <g opacity={S.ease('used', 14)}><rect x={780} y={390} width={360} height={74} rx={12} fill="#16181d" stroke={C.red} strokeWidth={3} strokeDasharray="10 8" /><Tx x={960} y={438} s={34} c={C.red} m>words: moved</Tx></g> : null}
      {/* tracing paper: laid on, traced, lifted off to the left */}
      {lay > 0 && off < 1 ? <g transform={`translate(${lerp(0, -660, off)},${lerp((1 - lay) * -420, 440, off)}) scale(1)`} opacity={lay}>
        <g transform={`translate(960,${PY + 16}) scale(${lerp(1, 0.6, off)}) translate(-960,${-PY - 16})`}><rect x={672} y={PY + 16} width={576} height={296} rx={3} fill="#dfeef2" opacity={0.42} stroke="#fff" strokeWidth={2} /><polygon points={`1248,${PY + 270} 1248,${PY + 312} 1204,${PY + 312}`} fill="#fff" opacity={0.5} />
          {['sol', 'fa'].map((t, i) => <text key={t} x={PX[i]} y={PY + 28 + 270 * 0.58} fontFamily={mono} fontSize={76} fontWeight={700} textAnchor="middle" fill="none" stroke="#1f6fd0" strokeWidth={3.5} strokeDasharray={900} strokeDashoffset={900 * (1 - cl(tr * 2 - i))}>{t}</text>)}</g>
      </g> : null}
      {penOn > 0 ? <g transform={`translate(${px},${py}) rotate(32)`} opacity={penOn}><path d="M0,0 L-11,-30 H11 Z" fill="#e8d2a8" /><path d="M0,0 L-4,-11 H4 Z" fill="#b2423c" /><rect x={-11} y={-190} width={22} height={160} fill="#3b7dd8" /><rect x={-11} y={-190} width={7} height={160} fill="#7fb0f2" /><rect x={-11} y={-206} width={22} height={18} fill="#c9ced8" /><rect x={-10} y={-228} width={20} height={24} rx={6} fill="#e58bab" /></g> : null}
      {PX.map((x, i) => take[i] > 0 ? <g key={'t' + i} transform={`translate(${lerp(x, 1400 + i * 190, take[i])},${lerp(PY + 28, Y2 + 130, take[i]) - 90 * Math.sin(take[i] * Math.PI)}) scale(${lerp(1, 0.62, take[i])}) rotate(${lerp(0, i ? 3 : -3, take[i])})`}><Page x={0} y={0} t={i ? 'fa' : 'sol'} bang={1} /></g> : null)}
    </Svg>
    {heads.map(([m, ty, cue, what], i) => S.on(cue) ? (
      <div key={m} style={{opacity: S.ease(cue, 14)}}>
        <div style={{position: 'absolute', left: COL[i], top: Y2, width: CW, display: 'flex', alignItems: 'center', gap: 18}}>
          <span style={{fontFamily: mono, fontSize: 34, fontWeight: 700, color: C.blue}}>{m}</span><span style={{fontFamily: mono, fontSize: 34, color: C.dim}}>⇒</span><Badge t={ty} s={30} />
        </div>
        <Lab x={COL[i]} y={Y2 + 66} s={28} c={C.dim}>{['a reference to each, to look at', 'a reference you can change through', 'the items themselves'][i]}</Lab>
      </div>
    ) : null)}
    {off > 0 ? <Svg style={{opacity: S.ease('why', 14, 14)}}><g transform={`translate(140,${Y2 + 124})`}><rect width={346} height={150} rx={3} fill="#dfeef2" opacity={0.9} stroke="#fff" strokeWidth={2} />{['sol', 'fa'].map((t, i) => <text key={t} x={96 + i * 160} y={96} fontFamily={mono} fontSize={50} fontWeight={700} textAnchor="middle" fill="none" stroke="#1f6fd0" strokeWidth={3}>{t}</text>)}</g></Svg> : null}
    {b2 > 0.9 ? <div style={{opacity: S.ease('into', 12, -14)}}><div style={{position: 'absolute', left: COL[1], top: Y2 + 126, display: 'flex', gap: 18}}><Val t="sol!" s={40} /><Val t="fa!" s={40} /></div><Lab x={COL[1]} y={Y2 + 208} s={26} c={C.dim}>changed where they were</Lab></div> : null}
  </>);
};
