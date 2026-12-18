// "A program, rewritten", second half: the search.
import React from 'react';
import {evolve} from '@remotion/effects/evolve';
import {C, FONT, H, Svg, useS, rgba, Arrow, Ring} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, paintRust, rustGeom, termGeom, msgGeom} from '../rustkit';
import {Fx, Lab, Illus, Val, Badge, Question, useAfterGap} from '../motifs';
import {Code, Piece, Tx, seg, lerp, mix, mono, smooth, cl, INK, BRASS, BRASS2, WOOD, WOOD2, PAPER, PAPER2, GILT, OX} from '../world';
import {SEARCH_OLD, SEARCH_NEW, LAZY_BAD, LAZY_OK, E0373, EAGER, LAZY, EAGER_OUT, LAZY_OUT, E0308, BRANCHES, OLD_LOOP, NEW_CHAIN} from '../code';

const PH = 'line.contains(query)';
// ------------------------------------------------------------------ S0505 The search itself
export const S0505: React.FC = () => {
  const S = useS();
  const s = 31, X = 130, Y = 246, W = 1660, HH = 44 + 11 * s * 1.5 + 6, cw = s * 0.6, lh = s * 1.5;
  // the loop is set further in, so that the phrase both versions share sits at one spot
  const oldX = 13 * cw, g = rustGeom(X, Y, s), ev = smooth(S.lin('new', 46)), on = S.on('new') && ev < 1;
  const gx = g.colX(11) + oldX, gy = g.lineTop(4);
  const Panel: React.FC<{children: React.ReactNode}> = ({children}) => <div style={{position: 'absolute', inset: 0, background: '#1b1e25', borderRadius: 18, border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`, boxSizing: 'border-box'}}>{children}</div>;
  const hlO = (c: string, n: string, o = 1) => S.on(c) ? S.ease(c, 12) * (S.on(n) ? 1 - S.lin(n, 10) : 1) * o : 0;
  const dark = (c: string) => c;
  const oldV = <Panel><Code bare code={SEARCH_OLD} x={oldX} y={0} s={s} lo={i => i === 0 ? 0.999 : 1} dx={i => 0} hl={[[1, 4, 33, hlO('empty', 'loops')], [3, 4, 32, hlO('loops', 'tests'), C.violet], [5, 12, 31, hlO('pushes', 'new'), C.blue]]} /></Panel>;
  const newV = <Panel><Code bare code={SEARCH_NEW} x={cw} y={lh} s={s} hl={[[2, 8, 16, hlO('take', 'keep'), C.violet], [4, 8, 18, hlO('coll', 'no'), C.blue]]} /></Panel>;
  const lit = Math.max(0.35 * S.ease('search', 14, 10), S.ease('tests', 12) * (S.on('pushes') ? 1 - 0.5 * S.lin('pushes', 12) : 1), S.ease('new', 12), S.ease('keep', 12));
  const mq = S.on('no') ? S.lin('no', 70) : 0;
  void dark;
  return (<>
    <H at="search" color={C.violet}>The search</H>
    <div style={{position: 'absolute', left: X, top: Y, width: W, height: HH, opacity: S.ease('search', 12)}}>{ev < 1 ? oldV : newV}</div>
    {on ? <Fx x={X} y={Y} w={W} h={Math.round(HH)} effects={[evolve({progress: ev, direction: 'left', feather: 0.12})]}>{newV}</Fx> : null}
    {/* the phrase that stays where it is */}
    <div style={{position: 'absolute', left: gx - 8, top: gy + 2, width: PH.length * cw + 16, height: lh - 4, borderRadius: 7, background: rgba(C.gold, 0.3 * lit), boxShadow: `0 0 ${24 * lit}px ${rgba(C.gold, 0.35 * lit)}`}} />
    <Piece t={PH} x={gx} y={gy} s={s} c={C.gold} o={lit} style={{fontWeight: 400}} />
    <Lab x={X} y={Y + HH + 22} s={32} c={C.dim} o={S.ease('empty', 12) * (1 - S.lin('new', 8))}>the old version: make a vector, then fill it</Lab>
    <Lab x={X} y={Y + HH + 22} s={32} c={C.text} o={S.ease('take', 12)}>take the lines<span style={{opacity: S.ease('keep', 12)}}>, keep the ones that match</span><span style={{opacity: S.ease('coll', 12)}}>, collect them</span></Lab>
    {mq > 0 && mq < 1 ? <div style={{position: 'absolute', left: lerp(1500, 1620, mq), top: Y + 46 + 24 * mq, opacity: Math.min(1, mq * 8) * (1 - cl((mq - 0.45) / 0.55)), transform: `rotate(${14 * mq}deg)`, fontFamily: mono, fontSize: 46, fontWeight: 700, color: C.gold}}>mut</div> : null}
    <Lab x={1330} y={Y + HH + 22} s={32} c={C.green} o={S.ease('sure', 14)}>nothing changes on the way</Lab>
  </>);
};

// ------------------------------------------------------------------ S0506 Don't even collect
export const S0506: React.FC = () => {
  const S = useS();
  const s = 30, X = 100, Y = 226, g = rustGeom(X, Y, s), lh = g.lh, cw = g.cw;
  const un = smooth(S.lin('drop', 30, 4)), split = smooth(S.lin('type', 26)), DOWN = 3 * lh; // the signature opens into four lines
  const halt = S.at('stops'), slideA = 0, jerk = S.f >= halt && S.f < halt + 34 ? Math.sin((S.f - halt) / 2.4) * 9 * (1 - (S.f - halt) / 34) : 0;
  const pull = smooth(S.lin('move', 34)), out = smooth(S.lin('move', 50, 34)), ok = S.ease('ok', 16);
  const L0 = SEARCH_NEW.split('\n'), B = LAZY_BAD.split('\n'), M = LAZY_OK.split('\n');
  const chainY = (i: number) => lerp(g.lineTop(i + 1), g.lineTop(i + 4), split) + slideA + jerk + lerp(0, 268, out);
  const mv = S.ease('move', 14);
  const cut = B[6].indexOf('|line|'); // where "move " goes in
  const qx = g.colX(B[6].indexOf('query')) + 5 * cw * mv + 2.5 * cw;
  const px = g.colX(15) + 8, py = g.lineY(1), PX0 = g.colX(4) + 2.5 * cw;
  const ex = g.colX(B[6].length) + 5 * cw * mv + 10, ey = chainY(2) + lh / 2;
  const th = S.lin('stops', 12) * (1 - pull);
  const cardH = 44 + lh * lerp(6, 8, split);
  return (<>
    <H at="go" color={C.violet}>Don't even collect</H>
    <div style={{position: 'absolute', left: X, top: Y, width: 1330, height: cardH, boxSizing: 'border-box', borderRadius: 18, background: '#1b1e25', border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', opacity: Math.min(1, S.sp('go') * 1.5)}} />
    <div style={{opacity: Math.min(1, S.sp('go') * 1.5)}}>
      <Piece t={L0[0]} x={g.colX(0)} y={g.lineTop(0)} s={s} o={1 - cl(split * 2)} />
      {split > 0.4 ? [0, 1, 2, 3].map(i => <Piece key={i} t={B[i]} x={g.colX(0) + (1 - cl(split * 2 - 1)) * (i ? 60 : 0)} y={lerp(g.lineTop(0), g.lineTop(i), cl(split * 2 - 1))} s={s} o={cl(split * 2.5 - 1)} />) : null}
      {S.on('type') ? <div style={{position: 'absolute', left: g.colX(5) - 6, top: g.lineTop(3) + 3, width: (B[3].length - 7) * cw + 12, height: lh - 6, borderRadius: 6, background: rgba(C.teal, 0.2 * S.ease('type', 12, 20) * (1 - 0.6 * S.lin('stops', 12)))}} /> : null}
      <Piece t="}" x={g.colX(0)} y={lerp(g.lineTop(5), g.lineTop(7), split)} s={s} />
      {/* collect, unhooked */}
      <Piece t={L0[4].trim()} x={g.colX(8) + 340 * un} y={g.lineTop(4) + 120 * un * un} s={s} rot={26 * un} o={1 - cl(un * 1.5 - 0.5)} />
    </div>
    {/* the error across the way out */}
    {S.on('stops') && ok < 1 ? <div style={{opacity: 1 - smooth(S.lin('move', 16, 24)), transform: `translateX(${smooth(S.lin('move', 24, 24)) * 300}px)`}}>
      <CompilerMessage text={E0373} x={100} y={720} s={23} at="stops" w={1730} /><Illus x={100} y={812} t="output trimmed" o={S.ease('stops', 12, 8)} /></div> : null}
    {/* the chain */}
    <div style={{opacity: Math.min(1, S.sp('go') * 1.5)}}>
      {out > 0 ? <div style={{position: 'absolute', left: g.colX(0) - 4, top: chainY(0) - 12, width: 1040, height: 3 * lh + 24, borderRadius: 16, background: '#1b1e25', border: `3px solid ${rgba(C.teal, 0.75)}`, boxSizing: 'border-box', opacity: out}} /> : null}
      <Piece t={B[4]} x={g.colX(0)} y={chainY(0)} s={s} /><Piece t={B[5]} x={g.colX(0)} y={chainY(1)} s={s} />
      {S.on('only') || S.on('move') ? <div style={{position: 'absolute', left: g.colX(cut) - 4, top: chainY(2) + 3, width: (PH.length + 7) * cw + 8 + 5 * cw * mv, height: lh - 6, borderRadius: 6, background: rgba(C.violet, 0.2 * S.ease('only', 12))}} /> : null}
      <Piece t={B[6].slice(0, cut)} x={g.colX(0)} y={chainY(2)} s={s} /><Piece t="move" x={g.colX(cut)} y={chainY(2) - (1 - mv) * 36} s={s} o={mv} /><Piece t={M[6].slice(cut + 5)} x={g.colX(cut) + 5 * cw * mv} y={chainY(2)} s={s} />
    </div>
    <Svg>
      {th > 0 ? <g><path d={`M${lerp(px, ex, pull)},${lerp(py, ey, pull)} C${lerp(1340, ex + 40, pull)},${lerp(py, ey, pull)} 1340,${ey} ${ex},${ey}`} stroke={C.gold} strokeWidth={5} fill="none" strokeDasharray={1400} strokeDashoffset={1400 * (1 - S.lin('stops', 16))} /><circle cx={lerp(px, ex, pull)} cy={lerp(py, ey, pull)} r={8} fill={C.gold} /><circle cx={ex} cy={ey} r={8} fill={C.gold} /></g> : null}
      {pull > 0 ? <rect x={lerp(PX0, qx, pull) - 2.5 * cw - 8} y={lerp(g.lineTop(1), chainY(2), pull) + 4} width={5 * cw + 16} height={lh - 8} rx={8} fill={rgba(C.gold, 0.22)} stroke={C.gold} strokeWidth={3} /> : null}
    </Svg>
    <Lab x={1460} y={g.lineTop(4)} w={400} s={30} c={C.gold} o={S.ease('only', 14) * (1 - S.lin('move', 10))}>the closure only borrows query</Lab>
    {S.on('move') ? <Lab x={X + 1090} y={chainY(1) - 4} s={34} c={C.green} o={ok}>✓ it compiles</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0507 What comes after the first look? (pause)
export const S0507: React.FC = () => {
  const S = useS();
  const after = useAfterGap();
  const E = EAGER_OUT.split('\n'), Z = LAZY_OUT.split('\n'), T1 = 100, T2 = 1000, TY = 470, s = 30, tb = termGeom(T2, TY, s);
  const ec = ['l1', 'l2', 'l3', 'res', 'res'], up = smooth(S.lin('q', 22)), TYY = lerp(TY, 296, 1);
  const g2 = termGeom(T2, TYY, s), g1 = termGeom(T1, TYY, s);
  const ready = S.ease('print', 14), codeO = 1 - S.lin('l1', 14, -10);
  const show = (i: number) => i === 0 ? S.at('q', 10) : i === 1 ? S.at('first') : i === 2 ? S.at('then') : i === 3 ? S.at('then', 26) : S.at('then', 40);
  const hg = S.ease('huge', 18), RY = [760, 880], RX = 420, RW = 1380, fnd = seg(S, 'huge', 'huge', 14, 150);
  const hits = [0.08, 0.19, 0.31, 0.38, 0.52, 0.66, 0.74, 0.9];
  void tb; void up;
  return (<>
    <H at="what" color={C.blue}>When do the results appear?</H>
    {S.on('print') && codeO > 0 ? <div style={{opacity: codeO}}>
      <Code code={LAZY} x={100} y={296} s={30} o={ready} hl={[[3, 8, 58, S.ease('print', 16, 10), C.blue]]} /><Illus x={100} y={650} t="for example" o={ready} />
      {['to be', 'or not', 'to see'].map((t, i) => S.on('three') ? <div key={t} style={{position: 'absolute', left: 100 + i * 300, top: 760, opacity: S.ease('three', 12, i * 6)}}><Val t={t} s={42} color={i === 1 ? C.slate : C.gold} /></div> : null)}
      <Lab x={1020} y={770} s={36} c={C.text} o={S.ease('three', 14, 24)}>looking for <span style={{fontFamily: mono, color: C.gold}}>to</span></Lab>
    </div> : null}
    {S.on('l1', -6) ? <>
      <Lab x={T1} y={246} s={32} c={C.dim} o={S.ease('l1', 12, -6)}>returns a <span style={{fontFamily: mono, color: C.teal}}>Vec</span></Lab>
      <TerminalCard x={T1} y={TYY} w={780} s={s} cmd="" at="l1" d={-6} rows={5} lines={E.map((t, i) => ({t, at: ec[i], d: i === 4 ? 12 : 0, c: i > 2 ? C.green : undefined}))} />
      <Lab x={T2} y={246} s={32} c={C.dim} o={S.ease('q', 12)}>returns an <span style={{fontFamily: mono, color: C.teal}}>iterator</span></Lab>
      <TerminalCard x={T2} y={TYY} w={780} s={s} cmd="" at="q" rows={5} lines={Z.map((t, i) => ({t, at: show(i), c: i === 1 || i === 4 ? C.green : undefined}))} />
    </> : null}
    <Question at="q" x={100} y={700} w={1180}>The iterator version has looked once. What does it print next?</Question>
    <Ring x={1560} y={760} r={84} />
    {after > 0 ? <Svg>
      {[[0, 'prints', 10], [3, 'then', 52]].map(([r, c, d]) => { const q = S.ease(c as string, 14, d as number), y0 = g2.lineY(r as number), y1 = g2.lineY((r as number) + 1); return <path key={r} d={`M${T2 + 412},${y0} h30 v${y1 - y0} h-30`} fill="none" stroke={C.green} strokeWidth={5} strokeDasharray={600} strokeDashoffset={600 * (1 - q)} strokeLinejoin="round" />; })}
    </Svg> : null}
    {/* a big file: the same results, spread or bunched */}
    {hg > 0 ? <div style={{opacity: hg}}>
      {['Vec', 'iterator'].map((n, k) => <Lab key={n} x={100} y={RY[k] - 24} w={280} style={{textAlign: 'right'}} s={34} mono c={C.teal}>{n}</Lab>)}
      <Svg>
        {RY.map((y, k) => <g key={k}><rect x={RX} y={y - 26} width={RW} height={52} rx={10} fill="#1f232b" stroke="#3a404d" strokeWidth={2} /><rect x={RX} y={y - 26} width={RW * fnd} height={52} rx={10} fill={rgba(C.blue, 0.16)} />
          {hits.map((h, i) => { const t = k ? h : 1, x = k ? RX + RW * h : RX + RW - 16 - (hits.length - 1 - i) * 15; return fnd >= t - 0.001 ? <rect key={i} x={x - 5} y={y - 19} width={10} height={38} rx={4} fill={C.green} /> : null; })}</g>)}
        <path d={`M${RX + RW * fnd},${RY[0] - 44} V${RY[1] + 44}`} stroke={C.blue} strokeWidth={4} opacity={fnd < 1 ? 1 : 0} />
      </Svg>
      <Lab x={RX} y={930} s={28} c={C.dim}>start of the search</Lab><Lab x={RX + RW - 300} y={930} w={300} style={{textAlign: 'right'}} s={28} c={C.dim}>end</Lab><Illus x={820} y={932} t="illustration" /><Lab x={1010} y={930} s={28} c={C.green} o={S.ease('found', 14)}>each mark: a result on the screen</Lab>
    </div> : null}
  </>);
};

// ------------------------------------------------------------------ S0508 One loop each, and which style
const Spool: React.FC<{x: number; y: number; peel: number; sq?: boolean; c: string; name: string; o?: number; turn?: number}> = ({x, y, peel, sq, c, name, o = 1, turn = 0}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    <ellipse cx={0} cy={124} rx={130} ry={12} fill="#000" opacity={0.4} />
    {/* the thread and flanges under the wrapper */}
    <circle r={118} fill="#6b4a2f" /><circle r={118} fill="none" stroke="#8d6039" strokeWidth={8} /><circle r={88} fill={c} />{[80, 70, 60, 50].map(r => <circle key={r} r={r} fill="none" stroke="#000" strokeOpacity={0.22} strokeWidth={4} />)}
    <g transform={`rotate(${turn})`}><circle r={44} fill="#8d6039" />{sq ? <rect x={-21} y={-21} width={42} height={42} fill="#101216" /> : <circle r={23} fill="#101216" />}</g>
    {/* the identical wrapper, peeled back from the top */}
    {peel < 1 ? <g><clipPath id={`w${name}${sq ? 's' : 'r'}`}><rect x={-140} y={lerp(-140, 66, peel)} width={280} height={300} /></clipPath>
      <g clipPath={`url(#w${name}${sq ? 's' : 'r'})`}><circle r={124} fill="#d6cdb8" /><circle r={124} fill="none" stroke="#a89a78" strokeWidth={4} /><path d="M-124,0 H124" stroke="#b9ad90" strokeWidth={3} /></g>
      {peel > 0 ? <path d={`M${-Math.sqrt(Math.max(0, 124 * 124 - lerp(-124, 66, peel) ** 2))},${lerp(-124, 66, peel)} q${124},${34 + 26 * peel} ${2 * Math.sqrt(Math.max(0, 124 * 124 - lerp(-124, 66, peel) ** 2))},0 l-14,-26 q-110,20 -${2 * Math.sqrt(Math.max(0, 124 * 124 - lerp(-124, 66, peel) ** 2)) - 28},0 Z`} fill="#f2ead6" stroke="#a89a78" strokeWidth={2} /> : null}</g> : null}
  </g>
);
export const S0508: React.FC = () => {
  const S = useS();
  const last = S.lin('style', 12), SY = 560, two = S.sp('two'), peel = smooth(S.lin('types', 30, -6));
  const br = smooth(S.lin('branch', 26)), bringA = smooth(S.lin('choose', 26)), nope = S.on('no') ? Math.sin((S.f - S.at('no')) / 2.6) * 8 * Math.max(0, 1 - S.lin('no', 26)) : 0;
  const ax = lerp(lerp(250, 360, bringA), 250, br), bx = lerp(lerp(750, 620, bringA), 750, br);
  const fade = S.ease('left', 20), so = 29;
  const gO = rustGeom(90, 300, so), gN = rustGeom(1010, 300, so);
  const Bright: React.FC<{g: typeof gO; l: number; c: number}> = ({g, l, c}) => (<>
    <div style={{position: 'absolute', left: g.colX(c) - 7, top: g.lineTop(l) + 2, width: PH.length * g.cw + 14, height: g.lh - 4, borderRadius: 7, background: rgba(C.gold, 0.26 * fade)}} /><Piece t={PH} x={g.colX(c)} y={g.lineTop(l)} s={so} c={C.gold} o={fade} /></>);
  return (<>
    {last < 1 ? <div style={{position: 'absolute', inset: 0, opacity: 1 - last}}>
      <H at="catch" color={C.red}>One catch</H>
      {S.on('two') ? <>
        <Svg>
          {/* spindles on a bench */}
          <rect x={60} y={SY + 148} width={880} height={26} rx={6} fill={WOOD} /><rect x={60} y={SY + 148} width={880} height={8} rx={4} fill="#a77747" />
          {br < 0.5 ? <g opacity={S.ease('choose', 12) * (1 - br * 2)}><rect x={478} y={SY + 40} width={24} height={110} rx={6} fill="#8891a3" /><rect x={483} y={SY + 44} width={6} height={102} rx={3} fill="#e9edf4" /></g> : <g opacity={br * 2 - 1}>{[250, 750].map(x => <rect key={x} x={x - 12} y={SY + 100} width={24} height={50} rx={6} fill="#8891a3" />)}</g>}
          <g transform={`translate(0,${SY - 8}) scale(0.9) translate(0,${-(SY - 8)})`}><Spool x={ax / 0.9 + nope} y={SY - 8 - (1 - two) * 200} peel={peel} c={C.blue} name="a" o={Math.min(1, two * 1.4)} /><Spool x={bx / 0.9 - nope} y={SY - 8 - (1 - two) * 200} peel={peel} sq c={C.orange} name="b" o={Math.min(1, two * 1.4)} /></g>
        </Svg>
        {[[ax, 'search'], [bx, 'search_case_insensitive']].map(([x, t], i) => <React.Fragment key={t as string}><Lab x={(x as number) - 210} y={SY - 190} w={420} center s={i ? 25 : 28} mono c={C.blue} o={Math.min(1, two)}>{t}</Lab></React.Fragment>)}
        <Lab x={60} y={SY + 194} w={880} center s={28} mono c={C.teal} o={S.ease('two', 14, 14)}>impl Iterator&lt;Item = &amp;'a str&gt;</Lab>
        <Lab x={60} y={SY + 236} w={880} center s={28} c={C.dim} o={S.ease('types', 14, 16) * (1 - br)}>the same wrapper, two different types inside</Lab>
        <Lab x={60} y={SY + 236} w={880} center s={28} c={C.green} o={br}>one each</Lab>
      </> : null}
      <Code code={'if config.ignore_case {'} x={1000} y={300} s={30} o={S.ease('choose', 14) * (1 - S.lin('no', 8))} bare />
      {S.on('no') ? <div style={{opacity: 1 - S.lin('branch', 10)}}><CompilerMessage text={E0308} x={1000} y={420} s={23} at="no" w={860} /><Illus x={1000} y={516} t="output trimmed" o={S.ease('no', 12, 8)} /></div> : null}
      {S.on('branch') ? <Code code={BRANCHES} x={925} y={420} s={22} w={935} o={S.ease('branch', 14)} hl={[[1, 4, 66, S.ease('branch', 14, 10), C.orange], [5, 4, 48, S.ease('branch', 14, 16), C.blue]]} /> : null}
    </div> : null}
    {last > 0 ? <div style={{opacity: last}}>
      <H at="style" color={C.gold}>Two shapes, one idea</H>
      <Code code={OLD_LOOP} x={90} y={300} s={so} w={860} border={C.slate} lo={() => 1 - 0.78 * fade} /><Code code={NEW_CHAIN} x={1010} y={300} s={so} w={830} border={S.on('most') ? C.green : C.slate} lo={() => 1 - 0.78 * fade} />
      <Bright g={gO} l={3} c={OLD_LOOP.split('\n')[3].indexOf(PH)} /><Bright g={gN} l={2} c={NEW_CHAIN.split('\n')[2].indexOf(PH)} />
      <Lab x={1010} y={560} s={34} c={C.green} o={S.ease('most', 14)}>what most Rust programmers reach for</Lab>
      <Lab x={90} y={760} w={1750} center s={42} c={C.gold} o={S.ease('left', 16, 10)}>the part that's particular to your problem</Lab>
    </div> : null}
  </>);
};
