// Cold open and recap: an action card moved round while the terminal stays empty; the control room's title board;
// the greeting program with evaluate and execute columns.
import React from 'react';
import {C, FONT, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {LeanCard, leanGeom, paintLean} from '../lean';
import {Term, termG} from '../term';
import {Illus, Lab} from '../motifs';
import {ActCard, actW, actH, Wall, Clock, SeqBoard, boardGeom, Window, Tx, mono, lerp, path, smooth} from '../world';
import {HELLONAME, HELLONAME_CMD_RAW, HELLONAME_ASK, DAVID, HELLONAME_HI, inDir} from '../code';

// ------------------------------------------------------------------ S0001 Hold it
const SHY = 'IO.println "shy"';
export const S0001: React.FC = () => {
  const S = useS();
  const s = 36, W = actW(SHY, s), Hc = actH(s);
  const P = S.at('pass'), L = S.at('list'), T = S.at('twice');
  const HOME = 560, Y = 500;
  // the frame of twice ( … ): the card slides into its gap
  const FX = 180, fs = 44, gapX = FX + 30 + 7 * fs * 0.6 + 16;
  const cx = path(S.f, [[P, HOME], [P + 20, gapX], [L, gapX], [L + 18, 170], [T, 170], [T + 22, HOME]]);
  const frame = S.ease('pass', 12) * (1 - S.ease('list', 10));
  const enter = S.sp('card', 0, {damping: 16});
  const lift = S.ease('hold', 16) * (1 - S.ease('twice', 22, 6));
  // five more cards fan out beside it: a list
  const fan = (i: number) => S.ease('list', 16, 10 + i * 3) * (1 - S.ease('twice', 14));
  const br = S.ease('list', 12, 20) * (1 - S.ease('twice', 10));
  const tg = termG({x: 1350, y: 380, w: 460, s: 30, lines: [{t: '', k: 'cmd'}], rows: 6});
  return (<>
    {/* the twice ( ) frame */}
    {frame > 0 ? <div style={{position: 'absolute', left: FX, top: Y - 34, width: gapX - FX + W + 70, height: Hc + 68, borderRadius: 22, border: `3px solid ${rgba(C.blue, 0.7)}`, background: rgba(C.blue, 0.06), opacity: frame}}>
      <div style={{position: 'absolute', left: 30, top: 34 + Hc / 2 - fs * 0.65, fontFamily: mono, fontSize: fs, color: C.text, whiteSpace: 'pre'}}><span style={{color: C.text}}>twice</span> (</div>
      <div style={{position: 'absolute', left: gapX - FX + W + 18, top: 34 + Hc / 2 - fs * 0.65, fontFamily: mono, fontSize: fs, color: C.text}}>)</div>
    </div> : null}
    {/* the list: brackets and five more cards */}
    {br > 0 ? <>
      <div style={{position: 'absolute', left: 120, top: Y - 40, fontFamily: mono, fontSize: 150, lineHeight: '150px', color: rgba(C.text, 0.75 * br), fontWeight: 300}}>[</div>
      <div style={{position: 'absolute', left: 170 + 5 * 126 + W + 18, top: Y - 40, fontFamily: mono, fontSize: 150, lineHeight: '150px', color: rgba(C.text, 0.75 * br), fontWeight: 300}}>]</div>
    </> : null}
    {[4, 3, 2, 1, 0].map(i => { const k = fan(i); if (k <= 0) return null; return (
      <ActCard key={i} x={170 + (i + 1) * 126 * k} y={Y + 6 * (i % 2)} t={SHY} s={s} w={W} o={Math.min(1, k * 2)} rot={(i - 2) * 1.6 * k} />
    ); })}
    {/* the one card */}
    <ActCard x={cx} y={Y - 26 * lift + (1 - enter) * 60} t={SHY} s={s} w={W} o={Math.min(1, enter * 1.5)} rot={-1.5 * lift}
      style={{boxShadow: `0 ${14 + 26 * lift}px ${30 + 30 * lift}px rgba(0,0,0,${0.45 + 0.15 * lift})`}} />
    {S.on('desc') ? <Lab x={HOME} y={Y + Hc + 30} s={30} c={C.teal} o={S.ease('desc', 12) * (1 - S.ease('pass', 8))}>a description of something to do</Lab> : null}
    {/* the terminal: empty throughout */}
    <Term x={1350} y={380} w={460} s={30} at="card" d={6} lines={[{t: '', k: 'cmd'}]} rows={6} caret={{at: 'card', line: 0, col: 2}} />
    {S.on('nothing') ? <Lab x={1350} y={tg.h + 380 + 24} w={460} center s={28} c={C.dim} o={S.ease('nothing', 12)}>nothing printed</Lab> : null}
    {S.on('loops') ? <Lab x={0} w={1920} center y={820} s={36} wt={600} c={C.text} o={S.ease('loops', 14)} style={{transform: `translateY(${(1 - S.ease('loops', 14)) * 14}px)`}}>
      ordinary functions doing the work of <span style={{color: C.violet}}>loops</span> and other control structures
    </Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0002 Title
const BD = {x: 760, y: 190, w: 1010, h: 780};
export const TitleRoom: React.FC<{title: number; sub: number; open0: number; open3: number}> = ({title, sub, open0, open3}) => {
  const g = boardGeom(BD.x, BD.y, BD.w, BD.h);
  const r0 = g.rail(0), r3 = g.rail(3);
  return (<>
    <Svg>
      <Wall />
      <Clock x={150} y={210} w={470} h={220} text="T−5" lit={0} />
      <Window x={168} y={530} w={434} h={380} />
      <SeqBoard {...BD} open={[open0, 0, 0, open3]} />
    </Svg>
    {title > 0 ? <div style={{position: 'absolute', left: r0.cardX, top: r0.cardY - (1 - title) * 260, width: r0.cardW, height: 2 * g.step - 20, opacity: Math.min(1, title * 2),
      background: 'linear-gradient(180deg, #f2ecdf, #e2d9c6)', borderRadius: 10, boxShadow: '0 16px 34px rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{fontFamily: FONT, fontSize: 124, fontWeight: 800, color: '#20242b', letterSpacing: -1}}>Run It Later</div>
    </div> : null}
    {sub > 0 ? <div style={{position: 'absolute', left: r3.cardX, top: r3.cardY - (1 - sub) * 200, width: r3.cardW, height: 2 * g.step - 20, opacity: Math.min(1, sub * 2), boxSizing: 'border-box', padding: '0 40px',
      background: 'linear-gradient(180deg, #ebe4d4, #dcd2bd)', borderRadius: 10, boxShadow: '0 14px 30px rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}>
      <div style={{fontFamily: FONT, fontSize: 46, fontWeight: 600, color: '#2c3038', lineHeight: 1.2}}>actions you can hold, and a program of your own</div>
    </div> : null}
    {/* the clips close over the cards' top edges */}
    <Svg>{title > 0 || sub > 0 ? null : null}</Svg>
  </>);
};
export const S0002: React.FC = () => {
  const S = useS();
  const t = S.ease('title', 16), s2 = S.ease('sub', 16);
  const open0 = S.on('title') ? interpolate(S.f, [S.at('title'), S.at('title', 4), S.at('title', 16), S.at('title', 22)], [0, 1, 1, 0], CL) : 0;
  const open3 = S.on('sub') ? interpolate(S.f, [S.at('sub'), S.at('sub', 4), S.at('sub', 16), S.at('sub', 22)], [0, 1, 1, 0], CL) : 0;
  return <TitleRoom title={t} sub={s2} open0={open0} open3={open3} />;
};

// ------------------------------------------------------------------ S0101 Evaluate, then execute
const HN = {x: 70, y: 226, s: 28, w: 990};
const EXEC_LINES = [2, 3, 5, 6, 9];
export const S0101: React.FC = () => {
  const S = useS();
  const g = leanGeom(HN.x, HN.y, HN.s, true);
  const L = HELLONAME.split('\n');
  const cardH = g.line(L.length + 1) - HN.y + HN.s * 0.5;
  const EV = HN.x + HN.w + 50, EX = EV + 150, colW = 120;
  const ev = S.ease('eval', 18), ex = S.ease('exec', 18);
  // when each executed statement gets its mark, top to bottom, as the session plays
  const E0 = S.at('exec', 34), O = S.at('order');
  const markAt: Record<number, number> = {2: E0 + 4, 3: E0 + 16, 5: O, 6: O + 14, 9: O + 46};
  const TX = 70, TY = 710;
  const tlines = [
    {t: inDir(HELLONAME_CMD_RAW), k: 'cmd' as const, at: 'exec', type: 30},
    {t: HELLONAME_ASK, at: O, d: 4},
    {t: DAVID, k: 'in' as const, at: O, d: 16, type: 14},
    {t: HELLONAME_HI, at: O, d: 48},
  ];
  const arrows = [2, 3, 6].map(n => ({at: 'arrow', line: n, a: L[n - 1].indexOf('←'), b: L[n - 1].indexOf('←') + 1, c: C.gold}));
  return (<>
    <H at="prog" color={C.teal}>Evaluate, then execute</H>
    <LeanCard x={HN.x} y={HN.y} w={HN.w} s={HN.s} title="HelloName.lean" at="prog" d={4} lines={L}
      marks={[
        {at: 'type', line: 1, a: 11, b: 18, c: C.teal, out: 'desc'},
        {at: 'main', line: 1, a: 4, b: 8, c: C.blue, out: 'exec'},
        ...arrows.map(m => ({...m, out: 'assign'})),
        {at: 'assign', line: 7, a: L[6].indexOf(':='), b: L[6].indexOf(':=') + 2, c: C.violet},
      ]} />
    {/* the cool even tone of evaluation over the whole card */}
    {ev > 0 ? <div style={{position: 'absolute', left: HN.x, top: HN.y, width: HN.w, height: cardH, borderRadius: 16, background: rgba(C.blue, 0.07 * ev), border: `2px solid ${rgba(C.blue, 0.35 * ev)}`, pointerEvents: 'none'}} /> : null}
    {/* evaluate column: the full height */}
    {ev > 0 ? <>
      <Lab x={EV} y={HN.y - 4} w={colW} center s={24} c={C.blue} o={ev}>evaluate</Lab>
      <div style={{position: 'absolute', left: EV + colW / 2 - 7, top: HN.y + 36, width: 14, height: (cardH - 40) * ev, borderRadius: 7, background: `linear-gradient(180deg, ${rgba(C.blue, 0.8)}, ${rgba(C.blue, 0.35)})`}} />
    </> : null}
    {S.on('assign') ? <div style={{position: 'absolute', left: EV + colW / 2 - 22, top: g.mid(7) - 22, width: 44, height: 44, borderRadius: 22, background: rgba(C.violet, 0.25), border: `3px solid ${C.violet}`, transform: `scale(${S.sp('assign')})`}} /> : null}
    {/* execute column: one mark per statement that runs an action */}
    {ex > 0 ? <>
      <Lab x={EX} y={HN.y - 4} w={colW} center s={24} c={C.gold} o={ex}>execute</Lab>
      <div style={{position: 'absolute', left: EX + colW / 2 - 2, top: HN.y + 36, width: 4, height: (cardH - 40) * ex, background: rgba(C.gold, 0.3)}} />
    </> : null}
    {EXEC_LINES.map(n => { if (S.f < markAt[n]) return null; const p = S.sp(markAt[n]); return (
      <div key={n} style={{position: 'absolute', left: EX + colW / 2 - 13, top: g.mid(n) - 13, width: 26, height: 26, borderRadius: 6, background: C.gold, transform: `scale(${p}) rotate(45deg)`, boxShadow: `0 0 18px ${rgba(C.gold, 0.5)}`}} />
    ); })}
    {S.on('desc') ? <Lab x={1420} y={HN.y + 40} w={430} s={30} wt={600} c={C.text} o={S.ease('desc', 12)} style={{lineHeight: 1.3}}>
      <span style={{color: C.teal}}>an I-O action</span>: a description of a program, run later
    </Lab> : null}
    <Term x={TX} y={TY} w={760} s={26} at="exec" d={-4} lines={tlines} rows={4} />
    {S.on('exec') ? <Illus x={TX} y={TY + termG({x: TX, y: TY, w: 760, s: 26, lines: tlines}).h + 14} t="illustration of an interactive run" o={S.ease('exec', 12)} /> : null}
  </>);
};
