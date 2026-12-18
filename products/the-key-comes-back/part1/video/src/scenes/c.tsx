// "What a thread may use".
import React from 'react';
import {C, FONT, H, In, Svg, Ring, useS, rgba, interpolate, CL, rnd} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, msgGeom, paintRust} from '../rustkit';
import {Lab, Illus, Fx, Question, useGapDim, useAfterGap, Val} from '../motifs';
import {R} from '../palette';
import {RunMark, TH, Step} from '../marks';
import {Tx, mono, mix, lerp, seg, smooth, cl01, dk, lt, IRON, IROND, PLANK, PLANKD} from '../world';
import {BORROW, BORROW_DROP, E0373, E0373_HELP, MOVE, MOVE_OUT, MOVE_DROP, E0382_V} from '../code';
import {pixelDissolve} from '@remotion/effects/pixel-dissolve';

const Badge: React.FC<{x: number; y: number; t: string; c?: string; o?: number}> = ({x, y, t, c = C.red, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: c, border: `3px solid ${c}`, borderRadius: 12, padding: '4px 16px', background: rgba(c, 0.1), whiteSpace: 'nowrap', transform: `rotate(-3deg) scale(${0.8 + 0.2 * o})`}}>{t}</div>
);
/** A heap block holding a vector: three gold cells. */
const Cell: React.FC<{x: number; y: number; t: string; w?: number}> = ({x, y, t, w = 120}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 110, boxSizing: 'border-box', background: 'linear-gradient(180deg, #3a3224, #2b2519)', border: `4px solid ${C.gold}`, borderRadius: 10, fontFamily: mono, fontSize: 56, fontWeight: 700, color: C.gold, textAlign: 'center', lineHeight: '102px'}}>{t}</div>
);

// ------------------------------------------------------------------ S0401 It only borrowed it
export const S0401: React.FC = () => {
  const S = useS(), f = S.f, s = 26, x = 60, y = 226, g = rustGeom(0, 0, s);
  const AX0 = 880, AX1 = 1850, BY = 330, gEnd = 1370, oy = BY + 140;
  const gold = S.ease('far', 26, 30), orn = S.ease('give', 26, 20);
  const grow = f < S.at('cant') ? lerp(1010, 1300, orn) : lerp(1300, 1850, seg(f, S.at('cant'), S.at('cant', 60)));
  const arr = S.ease('gone', 20);
  return (<>
    <H at="far">It only borrowed it</H>
    <RustCard x={x} y={y} s={s} code={BORROW} hl={[{line: 1, at: 'far', d: 20, from: 4, to: 21, color: C.gold}, {line: 4, at: 'bor', from: 35, to: 41, color: TH.one}, {line: 3, at: 'give', from: 31, to: 35, color: TH.one}]} />
    {S.on('not') ? <Badge x={x + 420} y={y + 244} t="doesn’t compile" o={S.ease('not', 10)} /> : null}
    <Svg>
      <line x1={AX0} x2={AX1} y1={BY - 60} y2={BY - 60} stroke={C.line} strokeWidth={3} /><Tx x={AX1} y={BY - 76} s={24} c={C.dim} a="end">the program’s time</Tx>
      <line x1={gEnd} x2={gEnd} y1={BY - 76} y2={oy + 60} stroke={C.slate} strokeWidth={3} strokeDasharray="6 8" opacity={gold} />
      <Tx x={gEnd} y={oy + 96} s={26} c={C.dim} o={gold}>main’s closing brace</Tx>
      {gold > 0 ? <g opacity={cl01(gold * 3)}><rect x={AX0} y={BY - 26} width={(gEnd - AX0) * gold} height={52} rx={10} fill={rgba(C.gold, 0.85)} /><Tx x={AX0 + 18} y={BY + 11} s={32} c={C.bg} a="start" m>v</Tx><Tx x={AX0 + 64} y={BY + 10} s={26} c={C.bg} a="start">lives this long</Tx></g> : null}
      {orn > 0 ? <g opacity={cl01(orn * 3)}>
        <path d={`M1010,${oy - 26} H${grow - 30} l14,9 l-12,9 l16,8 l-10,8 l14,8 l-22,10 H1010 Z`} fill={rgba(TH.one, 0.9)} />
        <Tx x={1030} y={oy + 10} s={26} c={C.bg} a="start">the new thread</Tx>
        {S.on('cant') ? <Tx x={Math.min(grow + 26, 1850)} y={oy + 14} s={54} c={TH.one} a="start" o={S.ease('cant', 10)}>{grow > 1800 ? '' : '?'}</Tx> : null}
      </g> : null}
      {S.on('cant', 50) ? <Tx x={1840} y={oy + 76} s={26} c={TH.one} a="end" o={S.ease('cant', 12, 50)}>how long? nobody can say</Tx> : null}
      {arr > 0 ? <g>
        <path d={`M1560,${oy - 28} C1560,${oy - 80} 1560,${BY + 60} 1560,${BY + 30}`} stroke={C.red} strokeWidth={5} fill="none" strokeDasharray={`${200 * arr} 200`} />
        {arr >= 1 ? <><path d={`M1560,${BY + 30} l-11,20 h22 Z`} fill={C.red} /><rect x={1500} y={BY - 26} width={120} height={52} rx={10} fill="none" stroke={C.red} strokeWidth={3} strokeDasharray="8 8" /><Tx x={1560} y={BY + 10} s={28} c={C.red}>gone</Tx></> : null}
      </g> : null}
    </Svg>
    {S.on('cant', 20) ? <>
      <CompilerMessage x={x} y={640} s={22} at="cant" d={20} text={E0373} />
      <Illus x={1490} y={600} t="output trimmed" o={S.ease('cant', 12, 26)} />
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0402 What it's protecting you from
export const S0402: React.FC = () => {
  const S = useS(), f = S.f, s = 26, x = 60, y = 226, g = rustGeom(0, 0, s), G = rustGeom(x, y, s);
  const BX = 1180, BY0 = 420, dr = S.at('drop', 8), wn = S.at('when', 4);
  const main: Step[] = [{at: 'made', d: 10, line: 1}, {at: 'made', d: 30, line: 3}, {at: dr - 10, line: 7}];
  const prog = (i: number) => seg(f, dr + (2 - i) * 18, dr + (2 - i) * 18 + 34);
  const ax0 = G.colX(37), ay0 = G.lineY(4), tip = [BX + 200, BY0 + 55];
  return (<>
    <H at="made" color={C.red}>What it’s protecting you from</H>
    <Illus x={1300} y={238} t="what would happen; Rust refuses this" />
    <RustCard x={x} y={y} s={s} code={BORROW_DROP} hl={[{line: 7, at: 'drop', from: 4, to: 11, color: C.red}, {line: 4, at: 'when', from: 8, to: 42, color: TH.one}]}>
      <RunMark geom={g} steps={main} />
      <RunMark geom={g} color={TH.one} steps={[{at: 'made', d: 30, line: 3.55}, {at: wn, line: 4, move: 10}]} o={f < wn ? 0.55 + 0.25 * Math.cos(f / 6) : 1} />
    </RustCard>
    <Lab x={BX} y={BY0 - 72} s={30} c={C.gold}>the vector <span style={{fontFamily: mono}}>v</span>, in memory</Lab>
    {['1', '2', '3'].map((t, i) => <Fx key={i} x={BX + i * 140} y={BY0} w={130} h={120} effects={prog(i) > 0 ? [pixelDissolve({progress: prog(i), columns: 9, rows: 8, seed: i + 3, feather: 0.12})] : []}><Cell x={4} y={4} t={t} /></Fx>)}
    <Svg>
      <rect x={BX - 14} y={BY0 - 12} width={440} height={144} rx={16} fill="none" stroke={C.gold} strokeOpacity={0.35 * (1 - prog(0))} strokeWidth={2} strokeDasharray="6 8" />
      <path d={`M${ax0},${ay0 - 22} C${ax0 + 120},${ay0 - 180} ${tip[0] - 260},${tip[1] - 90} ${tip[0] - 30},${tip[1] - 30}`} stroke={TH.one} strokeWidth={6} fill="none" />
      <path d={`M${tip[0] - 14},${tip[1] - 14} l-30,-4 l12,-26 Z`} fill={TH.one} />
      {f >= wn ? <g opacity={cl01((f - wn) / 10)}><circle cx={tip[0] - 12} cy={tip[1] - 12} r={30 + 4 * Math.sin((f - wn) / 5)} fill="none" stroke={C.red} strokeWidth={4} /></g> : null}
    </Svg>
    {S.on('drop') ? <Lab x={BX} y={BY0 + 160} s={30} c={C.red} o={S.ease('drop', 12, 60)}>main dropped it: the memory is freed</Lab> : null}
    {S.on('notyet') ? <Lab x={BX} y={BY0 + 220} s={30} c={TH.one} o={S.ease('notyet', 12)}>the new thread hasn’t started yet</Lab> : null}
    {S.on('freed') ? <Lab x={BX} y={BY0 + 280} s={30} c={C.text} o={S.ease('freed', 12)}>and then it prints… what?</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0403 move
export const S0403: React.FC = () => {
  const S = useS(), f = S.f, s = 26, x = 60, y = 432, g = rustGeom(0, 0, s), hs = 22, hx = 60, hy = 214;
  const HG = msgGeom(hx, hy, hs), w0 = S.at('word', 4), fall = seg(f, w0, w0 + 20), turned = f >= w0 + 20;
  const L0 = BORROW.split('\n'), L1 = MOVE.split('\n');
  const gap = S.ease('takes', 22), slide = seg(f, S.at('takes', 22), S.at('takes', 52)), slate = seg(f, S.at('takes', 40), S.at('takes', 52));
  const yOf = (i: number) => g.lineTop(0) + i * g.lh + (i >= 3 ? 44 * gap : 0);
  const W = 1000, Hh = 2 * 22 + 9 * g.lh + 44 * gap;
  const vx0 = x + g.colX(24), vy0 = y + yOf(1), vx1 = x + g.colX(44), vy1 = y + yOf(4);
  const vx = lerp(vx0, vx1, slide), vy = lerp(vy0, vy1, slide) - Math.sin(slide * Math.PI) * 30;
  return (<>
    <H at="msg" color={C.green}>move</H>
    <CompilerMessage x={hx} y={hy} s={hs} text={E0373_HELP} at="msg" />
    {/* the code, drawn line by line so it can open */}
    <div style={{position: 'absolute', left: x, top: y, width: W, height: Hh, borderRadius: 18, background: R.code, border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`, boxSizing: 'border-box', boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}} />
    {gap > 0 ? <div style={{position: 'absolute', left: x + 2, top: y + yOf(3) - 44 * gap - 2, width: W - 4, height: 44 * gap + 2, background: '#101216'}} /> : null}
    <div style={{position: 'absolute', left: x, top: y}}>
      {L1.map((l, i) => { const t = i === 3 && !turned ? L0[3] : l; return <div key={i} style={{position: 'absolute', left: g.colX(0), top: yOf(i), height: g.lh, lineHeight: `${g.lh}px`, fontFamily: mono, fontSize: s, whiteSpace: 'pre', color: R.ident}}>{i === 3 && turned ? <>{paintRust(t.slice(0, 31))}<span style={{background: rgba(C.green, 0.25 * (1 - seg(f, w0 + 20, w0 + 60))), borderRadius: 4}}>{paintRust('move')}</span>{paintRust(t.slice(35))}</> : paintRust(t)}</div>; })}
      {slate > 0 ? <div style={{position: 'absolute', left: g.colX(8) - 2, top: yOf(1), height: g.lh, lineHeight: `${g.lh}px`, fontFamily: mono, fontSize: s, color: C.slate, background: R.code, opacity: slate, padding: '0 2px'}}>v</div> : null}
      {gap > 0 ? <svg style={{position: 'absolute', left: 0, top: yOf(3) - 44 * gap, overflow: 'visible'}} width={W} height={44}>
        {[0, 1, 2, 3, 4].map(k => <path key={k} d={`M${120 + k * 130},${8} l24,14 l24,-14`} stroke={TH.one} strokeOpacity={gap * 0.8} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" transform={`translate(0,${6 * gap})`} />)}
      </svg> : null}
      {gap > 0 ? <div style={{position: 'absolute', left: -4, top: yOf(3) - 2, width: 6, height: 3 * g.lh + 4, background: TH.one, borderRadius: 3, opacity: gap}} /> : null}
    </div>
    {/* the four plus signs fall into place */}
    {!turned && f >= w0 ? <div style={{position: 'absolute', left: lerp(HG.colX(35), x + g.colX(31), fall), top: lerp(HG.lineTop(3), y + yOf(3), fall * fall), fontFamily: mono, fontSize: lerp(hs, s, fall), lineHeight: `${g.lh}px`, fontWeight: 700, color: C.green}}>++++</div> : null}
    {f >= w0 ? <div style={{position: 'absolute', left: HG.colX(35) - 2, top: HG.lineTop(3), width: 4 * HG.cw + 4, height: HG.lh, background: R.term}} /> : null}
    {S.on('takes', 22) ? <div style={{position: 'absolute', left: vx, top: vy + 2, transform: 'translateY(0)'}}><Val t="[1, 2, 3]" s={24} /></div> : null}
    {S.on('touch') ? <Lab x={x + W + 40} y={y + yOf(1) + 4} s={28} c={C.slate} o={S.ease('touch', 12)}>main: <span style={{fontFamily: mono}}>v</span> is gone</Lab> : null}
    {S.on('takes') ? <Lab x={x + W + 40} y={y + yOf(4) + 4} s={28} c={TH.one} o={S.ease('takes', 12, 40)}>the new thread owns <span style={{fontFamily: mono}}>v</span></Lab> : null}
    {S.on('nothing') ? <TerminalCard x={x + W + 40} y={y + yOf(6) + 10} s={26} at="nothing" lines={[{t: MOVE_OUT, at: 'nothing', d: 22, c: C.green}]} /> : null}
    {S.on('always') ? <Lab x={x + W + 40} y={y + yOf(6) + 200} s={32} c={C.text} o={S.ease('always', 12)}><span style={{fontFamily: mono, color: C.violet}}>move</span> goes with <span style={{fontFamily: mono, color: C.blue}}>spawn</span>, nearly always</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0404 Move, then drop (pause)
export const S0404: React.FC = () => {
  const S = useS(), f = S.f, s = 25, x = 60, y = 226, g = rustGeom(0, 0, s), G = rustGeom(x, y, s);
  const dim = useGapDim(0.13), aft = useAfterGap();
  const swap = seg(f, S.at('diff', -4), S.at('diff', 16));
  const HX = 1340, HY = 460, gone = seg(f, S.at('no', 4), S.at('no', 40)), reachP = seg(f, S.at('left', 0), S.at('left', 34)), grip = seg(f, S.at('left', 30), S.at('left', 40));
  const tx0 = G.colX(16) + 10, ty0 = G.lineY(7);
  const tipX = lerp(tx0 + 40, HX - 30, reachP), tipY = lerp(ty0, HY + 66, reachP);
  const ms = 22, mx = 120, my = 214, mg = msgGeom(mx, my, ms);
  const reveal = [S.ease('diff', 12, 28), S.ease('diff', 12, 58), S.ease('diff', 12, 88)];
  const lab = [[4, 10], [7, 31], [12, 10]] as const;
  return (<>
    <H at="other" color={C.red}>Move, then drop</H>
    {swap < 1 ? <div style={{opacity: 1 - swap}}>
      <RustCard x={x} y={y} s={s} code={MOVE_DROP} hl={[{line: 7, at: 'other', d: 20, from: 4, to: 11, color: C.red}, {line: 3, at: 'q', from: 31, to: 38, color: C.green}]} />
      <div style={{opacity: dim}}>
        <Svg>
          {/* the wall board, the hook named v */}
          <rect x={HX - 200} y={HY - 150} width={420} height={360} rx={12} fill="#4a3727" /><rect x={HX - 200} y={HY - 150} width={420} height={360} rx={12} fill="none" stroke="#2d2117" strokeWidth={6} />
          {[0, 1, 2, 3].map(i => <line key={i} x1={HX - 200} x2={HX + 220} y1={HY - 60 + i * 90} y2={HY - 60 + i * 90} stroke="#3a2b1f" strokeWidth={4} />)}
          <rect x={HX - 60} y={HY - 120} width={120} height={58} rx={8} fill={C.panel} stroke={C.gold} strokeWidth={3} /><Tx x={HX} y={HY - 78} s={38} c={C.gold} m>v</Tx>
          <circle cx={HX} cy={HY - 6} r={12} fill={IROND} /><path d={`M${HX},${HY - 6} v58 q0,36 -32,36 q-26,0 -28,-26`} stroke={IRON} strokeWidth={13} fill="none" strokeLinecap="round" />
          {/* what used to hang there */}
          <g opacity={1 - gone} transform={`translate(${gone * 260},${-gone * 40})`}><rect x={HX - 110} y={HY + 96} width={200} height={70} rx={10} fill={rgba(C.gold, 0.2)} stroke={C.gold} strokeWidth={4} /><Tx x={HX - 10} y={HY + 143} s={30} c={C.gold} m>[1, 2, 3]</Tx></g>
          {gone > 0 ? <g opacity={gone}><rect x={HX + 236} y={HY + 40} width={0} height={0} /></g> : null}
          {/* the reach from drop(v) */}
          {reachP > 0 ? <g>
            <path d={`M${tx0},${ty0} C${tx0 + 200},${ty0} ${tipX - 220},${tipY} ${tipX},${tipY}`} stroke={C.red} strokeWidth={6} fill="none" strokeDasharray="2 12" strokeLinecap="round" />
            <g transform={`translate(${tipX},${tipY})`}><path d={`M0,0 l40,${-26 + grip * 22} M0,0 l40,${26 - grip * 22}`} stroke={C.red} strokeWidth={9} strokeLinecap="round" /><circle r={11} fill={C.red} /></g>
          </g> : null}
        </Svg>
        {gone > 0 ? <Lab x={HX - 30} y={HY + 230} s={28} c={TH.one} o={gone}>it moved into the new thread</Lab> : null}
        {grip >= 1 ? <Lab x={HX - 200} y={HY + 270} s={28} c={C.red} o={seg(f, S.at('left', 40), S.at('left', 52))}>nothing left to drop</Lab> : null}
      </div>
    </div> : null}
    {swap > 0 ? <div style={{opacity: swap}}>
      <CompilerMessage x={mx} y={my} s={ms} text={E0382_V.split('\n').slice(0, 13).join('\n')} at="diff" d={-4} stagger={1} />
      {lab.map(([ln, col], k) => reveal[k] < 1 ? <div key={k} style={{position: 'absolute', left: mg.colX(col) - 4, top: mg.lineTop(ln), width: 1300 - mg.colX(col), height: mg.lh, background: R.term, opacity: 1 - reveal[k]}} /> : null)}
      <Svg>{lab.map(([ln], k) => reveal[k] > 0 ? <g key={k} opacity={reveal[k]}><circle cx={mx - 34} cy={mg.lineY(ln)} r={20} fill={C.red} /><Tx x={mx - 34} y={mg.lineY(ln) + 9} s={24} c={C.bg}>{k + 1}</Tx></g> : null)}</Svg>
      <Illus x={1640} y={my + 6} t="output trimmed" />
      {S.on('who') ? <Lab x={mx} y={my + 13 * mg.lh + 74} s={34} c={C.text} o={S.ease('who', 12)}><span style={{fontFamily: mono, color: C.violet}}>move</span> changes who owns <span style={{fontFamily: mono}}>v</span>.</Lab> : null}
      {S.on('break') ? <Lab x={mx} y={my + 13 * mg.lh + 124} s={34} c={C.gold} o={S.ease('break', 12)}>It doesn’t let you break the rules about owning it.</Lab> : null}
    </div> : null}
    <Question at="q" x={60} y={800} w={1060}>Does adding <span style={{fontFamily: mono, color: C.violet}}>move</span> fix this one as well?</Question>
    <Ring x={1360} y={840} r={58} />
    {aft > 0 && swap <= 0 && S.on('no') ? <Lab x={60} y={820} s={44} c={C.red} o={aft}>No.</Lab> : null}
  </>);
};
void interpolate; void In; void rnd; void smooth; void dk; void lt; void mix; void PLANK; void PLANKD;
