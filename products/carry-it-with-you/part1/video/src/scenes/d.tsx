// "Take it along".
import React from 'react';
import {C, H, Svg, useS, rgba} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom} from '../rustkit';
import {Lab, Fx} from '../motifs';
import {W, Sea, Surface, Boat, ListTray, Diver, Hose, Clip, Bubbles, Kelp, Rock, Tx, lerp, smooth, mono, Tag, HL, diverPt, onBoat, BACK, TANK, DECK, STAND, clamp01} from '../world';
import {MoveCard} from '../props';
import {TH_NO, E0373, TH_MOVE, TH_OUT, TH_AFTER, E0382, CLONED, CLONED_OUT} from '../code';
import {turbulentDisplace} from '@remotion/effects/turbulent-displace';

// The same water for all three: the boat (main) on the left with `list` on deck, the diver (the thread) on the right.
const WL = 450, BED = 1000, BX = 540, BS = 0.7, TRAY_X = 250, CLIP: [number, number] = [338, DECK - 64];
const DS = 0.78, STAND_Y = BED - 171 * DS;
const rockOf = (f: number) => 0.5 * Math.sin(f / 26);
const BODY = `M-452,-150 C-400,-112 -300,-97 -180,-96 L430,-96 L422,-8 Q408,44 340,48 L-236,48 C-330,40 -410,-40 -452,-150 Z`;

/** The boat and its tray as a dotted outline: where they were. */
const GhostBoat: React.FC<{x: number; y: number; s: number; o: number}> = ({x, y, s, o}) => o <= 0 ? null : (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o} fill="none" stroke="#d8eef5" strokeWidth={4 / s} strokeDasharray={`${9 / s} ${13 / s}`} strokeLinecap="round" strokeLinejoin="round">
    <path d={BODY} />
    <path d="M-304,-100 L-286,-262 L-78,-262 L-70,-96" /><path d="M-316,-262 L-296,-284 L-62,-284 L-54,-262 Z" /><path d="M-224,-284 L-224,-372" />
    <path d={`M${TRAY_X - 107},${DECK} L${TRAY_X - 107},${DECK - 62} L${TRAY_X + 107},${DECK - 62} L${TRAY_X + 107},${DECK}`} stroke={C.gold} />
  </g>
);
/** The pale patch on deck where the tray stood (boat coordinates). */
const Patch: React.FC<{o: number; glow?: number}> = ({o, glow = 0}) => o <= 0 ? null : (
  <g opacity={o}>
    <rect x={TRAY_X - 112} y={DECK - 9} width={224} height={13} rx={4} fill="#efe3c4" opacity={0.75} />
    <path d={`M${TRAY_X - 107},${DECK - 4} L${TRAY_X - 107},${DECK - 62} L${TRAY_X + 107},${DECK - 62} L${TRAY_X + 107},${DECK - 4}`} fill="none" stroke="#efe3c4" strokeWidth={4} strokeDasharray="10 12" opacity={0.6 + 0.4 * glow} />
    {glow > 0 ? <rect x={TRAY_X - 124} y={DECK - 76} width={248} height={86} rx={12} fill="none" stroke={C.blue} strokeWidth={6} opacity={glow} /> : null}
  </g>
);
/** The hose coiled on deck (boat coordinates). */
const Coil: React.FC<{x: number; p: number}> = ({x, p}) => p <= 0 ? null : (
  <g transform={`translate(${x},${DECK - 8}) scale(${p})`} fill="none" stroke={C.blue} strokeWidth={9}>
    {[30, 21, 12].map((r, i) => <ellipse key={i} cx={0} cy={-i * 6} rx={r * 1.3} ry={r * 0.42} stroke={i % 2 ? '#3d78c8' : C.blue} />)}
    <path d="M-39,0 C-50,-30 -30,-50 -10,-46" stroke="#3d78c8" />
  </g>
);
/** Small rustc-style labels set under or beside the code (mark + text in one colour). */
const Marks: React.FC<{x: number; y: number; rows: [string, string, string][]; o?: number; s?: number}> = ({x, y, rows, o = 1, s = 21}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, background: 'rgba(14,18,25,.9)', border: `1.5px solid ${rgba(C.dim, 0.4)}`, borderRadius: 12, padding: '10px 18px'}}>
    {rows.map(([m, t, c], i) => <div key={i} style={{fontFamily: mono, fontSize: s, lineHeight: 1.5, color: c, fontWeight: 700, whiteSpace: 'pre'}}>{m} {t}</div>)}
  </div>
);
const Underline: React.FC<{g: ReturnType<typeof rustGeom>; line: number; a: number; b: number; c: string; p: number}> = ({g, line, a, b, c, p}) => p <= 0 ? null : (
  <div style={{position: 'absolute', left: g.colX(a), top: g.lineTop(line) + g.lh - 5, width: (b - a) * g.cw * p, height: 4, borderRadius: 2, background: c}} />
);

// ------------------------------------------------------------------ S0401 The boat can leave
export const S0401: React.FC = () => {
  const S = useS();
  const leave = S.on('done') ? Math.pow(S.lin('done', 92), 1.8) : 0, ret = S.ease('back', 34);
  const bx = S.on('back') ? lerp(-640, BX, ret) : lerp(BX, -640, leave);
  const b = {x: bx, y: WL, s: BS, rock: rockOf(S.f)}, home = {x: BX, y: WL, s: BS};
  const clip = onBoat(b, CLIP[0], CLIP[1]), gclip = onBoat(home, CLIP[0], CLIP[1]);
  const desc = S.ease('thr', 54), d = {x: lerp(1500, 1560, desc), y: lerp(540, STAND_Y, desc), s: DS, rot: -90};
  const stood = desc >= 0.98, back = diverPt(d, BACK);
  const hand = S.ease('hand', 26), dim = S.ease('might', 16) * (1 - S.ease('back', 16));
  const ghost = S.ease('point', 14) * (1 - ret), churn = S.on('point') ? Math.sin(Math.PI * S.lin('point', 54, 8)) : 0;
  const slack = S.on('back') ? lerp(8, 150, ret) : lerp(150, 8, clamp01(leave * 5));
  const smoke = S.ease('might', 16) * (1 - ret);
  const FX = 160, FY = 176, FW = 760, FH = 400;
  const g = rustGeom(1010, 186, 22), l4 = TH_NO.split('\n')[4], li = l4.indexOf('list');
  const scene = (inFx: boolean) => <>
    <Sea y={WL} f={S.f} bed={BED} />
    {inFx ? null : <><Kelp x={1885} y={1000} f={S.f} h={230} /><Kelp x={110} y={1004} f={S.f} h={150} /><Rock x={1745} y={1004} s={0.55} />
      <Boat {...b} name="main" nameS={46} f={S.f} smoke={smoke}>{<ListTray x={TRAY_X} y={DECK} />}</Boat></>}
    <GhostBoat x={BX} y={WL} s={BS} o={ghost} />
    <Surface y={WL} f={S.f} />
    {hand > 0 ? <Hose a={[clip[0], clip[1] + 14]} b={back} p={hand} slack={slack} side={-1} o={1 - ghost} /> : null}
    {ghost > 0 ? <Hose a={[gclip[0], gclip[1] + 14]} b={back} dash o={ghost} slack={150} side={-1} c="#d8eef5" w={14} /> : null}
  </>;
  return (<>
    <Svg>
      {scene(false)}
      {hand > 0 ? <Clip x={clip[0]} y={clip[1]} s={0.8 * Math.min(1, hand * 2)} o={1 - ghost} /> : null}
      {S.on('thr') ? <g opacity={S.ease('thr', 12)}>
        <Diver {...d} kick={stood ? undefined : S.f / 6} legs={stood ? STAND : undefined} foot={stood ? -90 : 0} hr={[d.x + 96, d.y + 46]} hl={[d.x + 112, d.y + 24]} />
        <Bubbles x={d.x + 40} y={d.y - 150} f={S.f} n={6} top={WL + 8} s={0.8} />
      </g> : null}
    </Svg>
    {churn > 0.001 ? <Fx x={FX} y={FY} w={FW} h={FH} effects={[turbulentDisplace({amount: 44 * churn, size: 48, complexity: 2.5, evolution: S.f * 9, seed: 11, pinning: 'all'})]}>
      <svg width={FW} height={FH} style={{position: 'absolute', left: 0, top: 0}}><g transform={`translate(${-FX},${-FY})`}>{scene(true)}</g></svg>
    </Fx> : null}
    <H at="some" color={C.blue}>Borrowing isn't always safe</H>
    <RustCard x={1010} y={186} s={22} code={TH_NO} at="some" d={10} hl={[HL(TH_NO, 4, 'hand', C.gold)]} />
    <Underline g={g} line={4} a={18} b={20} c={C.red} p={S.ease('ref', 12, 6)} />
    <Underline g={g} line={4} a={li} b={li + 4} c={C.blue} p={S.ease('ref', 12, 12)} />
    <div style={{opacity: 1 - 0.65 * dim}}>
      <Marks x={1352} y={504} o={S.ease('ref', 14, 14)} rows={[['^^', 'may outlive borrowed value `list`', C.red], ['----', '`list` is borrowed here', C.blue]]} />
      <CompilerMessage text={E0373.split('\n')[0]} x={60} y={916} s={19} at="ref" />
      <Tag x={64} y={872} t="output trimmed" o={S.ease('ref', 12, 10)} />
    </div>
    {S.on('thr') ? <><Lab x={1654} y={636} s={36} wt={700} c={C.blue} o={S.ease('thr', 14, 20)}>thread</Lab><Lab x={1654} y={682} s={22} c={C.dim} o={S.ease('thr', 14, 28)}>a second line<br />of work</Lab></> : null}
    <Tag x={100} y={604} t="suppose it ran" o={dim} />
    <Lab x={470} y={598} s={28} c="#d8eef5" o={ghost}>the hose leads to nothing</Lab>
    <Lab x={1080} y={862} s={30} wt={700} c={C.gold} o={S.ease('back', 14, 6)}>so nothing sails</Lab>
  </>);
};

// ------------------------------------------------------------------ S0402 move
export const S0402: React.FC = () => {
  const S = useS();
  const away = S.ease('goes', 70), b = {x: lerp(BX, 300, away), y: WL, s: BS, rock: rockOf(S.f)};
  const clip = onBoat(b, CLIP[0], CLIP[1]);
  const swim = S.ease('goes', 54), lift = S.ease('own', 36);
  const d = {x: lerp(lerp(1560, 1600, lift), 1660, swim), y: lerp(lerp(STAND_Y, 770, lift), 650, swim) + 4 * Math.sin(S.f / 14) * lift, s: DS, rot: lerp(-90, -8, lift)};
  const bub = diverPt(d, [160, -30]);
  const retract = S.lin('own', 20), fl = S.ease('own', 42, 16), tankS = S.ease('own', 14, 52);
  const from = onBoat(b, TRAY_X, DECK), to = diverPt(d, TANK);
  const fx = lerp(from[0], to[0], fl), fy = lerp(from[1], to[1], fl) - 190 * Math.sin(Math.PI * fl);
  const typeP = S.ease('move', 18, 4), now = S.ease('now', 14);
  const L = TH_NO.split('\n');
  const lines = L.map((t, i) => i === 4 ? {t, at: i, ins: [{col: 18, t: 'move ', p: typeP, c: C.gold}], hl: now > 0 ? C.gold : undefined, hp: now} : {t, at: i});
  return (<>
    <Svg>
      <Sea y={WL} f={S.f} bed={BED} /><Kelp x={1885} y={1000} f={S.f} h={230} /><Kelp x={110} y={1004} f={S.f} h={150} /><Rock x={1745} y={1004} s={0.55} />
      <Boat {...b} name="main" nameS={46} f={S.f} smoke={away > 0 && away < 1 ? 1 : 0}>
        {fl <= 0 ? <ListTray x={TRAY_X} y={DECK} /> : <Patch o={fl} />}
        <Coil x={388} p={smooth(retract)} />
      </Boat>
      <Surface y={WL} f={S.f} />
      {retract < 1 ? <><Hose a={[clip[0], clip[1] + 14]} b={diverPt(d, BACK)} p={1 - retract} slack={150} side={-1} /><Clip x={clip[0]} y={clip[1]} s={0.8} o={1 - retract} /></> : null}
      {fl > 0 && fl < 1 ? <g transform={`translate(${fx},${fy}) scale(${lerp(BS, 0.3, fl)})`} opacity={1 - smooth((fl - 0.75) / 0.25)}><ListTray x={0} y={0} /></g> : null}
      <Diver {...d} kick={lift > 0 ? S.f / (swim > 0 ? 5 : 9) : undefined} legs={lift < 0.3 ? STAND : undefined} foot={lerp(-90, 0, clamp01(lift * 3))} hr={lift > 0 ? undefined : [d.x + 96, d.y + 46]} hl={lift > 0 ? undefined : [d.x + 112, d.y + 24]} tank={tankS > 0 ? '1 2 3' : undefined} tankS={tankS} />
      {now > 0 ? <circle cx={to[0]} cy={to[1]} r={96 + 10 * Math.sin(S.f / 9)} fill="none" stroke={C.gold} strokeWidth={5} opacity={now * (1 - swim)} /> : null}
      <Bubbles x={bub[0]} y={bub[1]} f={S.f} n={6} top={WL + 8} s={0.8} />
    </Svg>
    <H at="fix" color={C.gold}>One word: <span style={{fontFamily: mono}}>move</span></H>
    <MoveCard x={60} y={650} w={880} rows={8} s={22} lines={lines} o={S.ease('fix', 14)} />
    <Lab x={1010} y={770} w={480} s={30} c={C.text} o={now * (1 - swim)}><span style={{color: C.gold}}>list</span> now belongs<br />to the closure</Lab>
    {S.on('goes') ? <Lab x={d.x - 120} y={d.y - 160} s={36} wt={700} c={C.blue} o={S.ease('goes', 14, 30)}>thread</Lab> : null}
    <TerminalCard x={1010} y={190} s={24} w={620} at="now" d={30} cmd="" lines={TH_OUT.split('\n')} stagger={14} />
  </>);
};

// ------------------------------------------------------------------ S0403 And it's gone from here
export const S0403: React.FC = () => {
  const S = useS();
  const b = {x: BX, y: WL, s: BS, rock: rockOf(S.f)};
  const d = {x: 1640, y: 650 + 4 * Math.sin(S.f / 14), s: DS, rot: -8};
  const X = 60, Y = 600, s = 21, g = rustGeom(X, Y, s);
  const ins = S.ease('clone', 20, 6), typeP = S.ease('clone', 30, 14), sw = S.ease('clone', 14, 34);
  const pop = S.ease('clone', 16, 10), mk = S.ease('clone', 30, 28), fl = S.ease('copy', 36), done = S.ease('copy', 14, 34);
  const errO = S.on('clone') ? 1 - S.lin('clone', 10) : 1;
  const A = TH_AFTER.split('\n'), B = CLONED.split('\n');
  const pos = (i: number) => i < 4 ? i : i + ins;
  const lines = [
    ...A.map((t, i) => i === 4 ? {t, at: pos(i), o: 1 - sw} : {t, at: pos(i), hl: i === 8 ? (done > 0 ? C.green : C.red) : i === 1 ? C.blue : undefined, hp: i === 8 ? (done > 0 ? done : S.ease('print', 12) * errO) : i === 1 ? S.ease('err', 12, 30) * errO : 0}),
    {t: '    ', at: 4, o: ins, ins: [{col: 4, t: B[4].trim(), p: typeP}], hl: C.gold, hp: ins * (1 - done)},
    {t: B[5], at: 5, o: sw},
  ];
  // the highlight's way back: from list on the last line, up the gutter, to list's definition, then up to the deck
  const yb8 = g.lineTop(9), yb1 = g.lineTop(2), xg = X + 14, x1 = g.colX(12) + g.cw / 2;
  const path = `M${g.colX(26)},${yb8} L${xg},${yb8} L${xg},${yb1} L${x1},${yb1} L${x1},${Y - 30} C${x1},${Y - 90} ${BX + 140},${Y - 50} ${BX + 175},${WL + 46}`;
  const trace = S.ease('err', 44, 6);
  const patch = onBoat(b, TRAY_X, DECK);
  const from = onBoat(b, 28, DECK), to = diverPt(d, TANK);
  const fx = lerp(from[0], to[0], fl), fy = lerp(from[1], to[1], fl) - 170 * Math.sin(Math.PI * fl);
  const glow = S.ease('cant', 14) * (1 - pop);
  return (<>
    <Svg>
      <Sea y={WL} f={S.f} bed={BED} /><Kelp x={1885} y={1000} f={S.f} h={230} /><Kelp x={1010} y={1004} f={S.f} h={140} /><Rock x={1760} y={1004} s={0.55} />
      <Boat {...b} name="main" nameS={46} f={S.f}>
        <Patch o={1 - pop} glow={glow} />
        {pop > 0 ? <g transform={`translate(${TRAY_X},${DECK}) scale(${pop})`}><ListTray x={0} y={0} /></g> : null}
        {mk > 0 && fl <= 0 ? <ListTray x={lerp(TRAY_X, 28, mk)} y={DECK} s={0.92} label="value" o={Math.min(1, mk * 3)} /> : null}
      </Boat>
      <Surface y={WL} f={S.f} />
      {fl > 0 && fl < 1 ? <g transform={`translate(${fx},${fy}) scale(${lerp(BS * 0.92, 0.3, fl)})`} opacity={1 - smooth((fl - 0.75) / 0.25)}><ListTray x={0} y={0} label="value" /></g> : null}
      <Diver {...d} kick={S.f / 5} tank="1 2 3" />
      <Bubbles x={d.x + 150} y={d.y - 40} f={S.f} n={6} top={WL + 8} s={0.8} />
      <g opacity={1 - S.ease('clone', 10)}><rect x={to[0] - 40} y={to[1] - 92} width={80} height={36} rx={7} fill="#f1e8d3" /><Tx x={to[0]} y={to[1] - 64} s={26} m c="#23272f">list</Tx></g>
      {fl >= 1 ? <g opacity={S.ease('copy', 10, 36)}><rect x={to[0] - 50} y={to[1] - 92} width={100} height={36} rx={7} fill="#f1e8d3" /><Tx x={to[0]} y={to[1] - 64} s={26} m c="#23272f">value</Tx></g> : null}
    </Svg>
    <H at="price" color={C.red}>And it's gone from here</H>
    <MoveCard x={X} y={Y} w={880} rows={11} s={s} lines={lines} o={S.ease('price', 14)} />
    {S.on('print') ? <Lab x={g.colX(33)} y={g.lineTop(8) + 3} s={21} mono wt={700} c={C.red} o={S.ease('print', 12) * errO}>← value borrowed here after move</Lab> : null}
    <Svg>
      {trace > 0 ? <path d={path} fill="none" stroke={C.blue} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${trace} 1`} opacity={errO} /> : null}
      {trace >= 1 ? <path d={`M${BX + 175},${WL + 40} l-14,16 l26,4 Z`} fill={C.blue} opacity={errO} /> : null}
    </Svg>
    {S.on('err') ? <>
      <div style={{position: 'absolute', left: patch[0] - 190, top: 296, opacity: S.ease('err', 12, 44) * errO, background: 'rgba(14,18,25,.9)', border: `1.5px solid ${rgba(C.blue, 0.6)}`, borderRadius: 10, padding: '4px 14px', fontFamily: mono, fontSize: 22, fontWeight: 700, color: C.blue, whiteSpace: 'nowrap'}}>value moved into closure here</div>
      <div style={{opacity: errO}}><CompilerMessage text={E0382.split('\n')[0]} x={960} y={872} s={21} at="err" /><Tag x={962} y={958} t="output trimmed" o={S.ease('err', 12, 10)} /></div>
    </> : null}
    {S.on('cant') ? <Lab x={patch[0] - 150} w={300} center y={288} s={26} c={C.text} o={glow * (1 - S.ease('err', 12, 36))}>nothing on deck</Lab> : null}
    <TerminalCard x={1010} y={190} s={24} w={560} at="copy" d={14} cmd="" lines={CLONED_OUT.split('\n')} stagger={10} />
    <Tag x={1012} y={360} t="output trimmed" o={S.ease('copy', 12, 20)} />
  </>);
};
