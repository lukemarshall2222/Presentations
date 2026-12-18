// "Three ways to hold on".
import React from 'react';
import {C, FONT, H, In, Svg, Arrow, Ring, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, termGeom} from '../rustkit';
import {R} from '../palette';
import {Lab, Fx, Question, useGapDim} from '../motifs';
import {W, Sea, Surface, Tray, ListTray, Tile, Diver, Hose, Clip, Bubbles, Kelp, Tx, Ln, lerp, smooth, mono, mix, Tag, HL, diverPt, BACK, TANK, TankArt, dk, lt} from '../world';
import {MoveCard, BorrowBar, DeckTop, TopTray, Hand} from '../props';
import {BORROWS, BORROWS_OUT, BMUT, BMUT_OUT, BPRINT, E0502} from '../code';
import {radialProgressiveBlur} from '@remotion/effects/radial-progressive-blur';

// ------------------------------------------------------------------ S0301 As little as possible
const NAMES: [string, number, number][] = [['config', 170, 150], ['name', 450, 130], ['count', 760, 150], ['path', 1040, 140], ['user', 190, 450], ['list', 560, 430], ['total', 880, 470], ['log', 1090, 430]];
export const S0301: React.FC = () => {
  const S = useS();
  const DX = 60, DY = 200, DW = 1160, DH = 640, lamp = S.ease('deck', 30, 10), lx = 560, ly = 430;
  const rd = S.ease('read', 16), ch = S.ease('change', 16), ow = S.ease('own', 22), sc = S.ease('light', 26);
  const rows: [string, string, string, string][] = [['read', 'borrow to read', '&list', C.blue], ['change', 'borrow to change', '&mut list', C.gold], ['own', 'own it', 'list', C.orange]];
  const hosesO = 1 - ch;
  return (<>
    <H at="deck" color={C.blue}>As little as possible</H>
    <Fx x={DX} y={DY} w={DW} h={DH} effects={[radialProgressiveBlur({center: [lx / DW, ly / DH], width: 0.42, height: 0.62, start: 0.42, startBlur: 0, endBlur: 22 * lamp})]}>
      <svg width={DW} height={DH} style={{position: 'absolute', left: 0, top: 0}}>
        <DeckTop w={DW} h={DH} />
        <rect x={0} y={0} width={DW} height={DH} rx={24} fill="#0b0f15" opacity={0.42 * lamp} />
        {NAMES.map(([n, x, y], i) => <TopTray key={n} x={x} y={y} label={n} lift={n === 'list' ? ow : 0} o={n === 'list' ? 0 : 1} vals={n === 'count' ? ['3'] : n === 'total' ? ['0'] : undefined} />)}
        <circle cx={lx} cy={ly} r={240} fill="#fff3cf" opacity={0.12 * lamp} />
      </svg>
    </Fx>
    <Svg>
      <g transform={`translate(${DX},${DY})`}>
        <TopTray x={lx} y={ly} label="list" lift={ow} vals={['1', '2', '3']} />
        {rd > 0 ? <g opacity={hosesO}><path d={`M${lx - 60},${ly - 76} C${lx - 80},${ly - 160} ${lx - 300},${ly - 120} ${lx - 360},${ly - 260}`} fill="none" stroke={C.blue} strokeWidth={13} strokeLinecap="round" strokeDasharray={`${420 * rd} 999`} /><Clip x={lx - 60} y={ly - 70} s={rd} /></g> : null}
        {ch > 0 ? <g opacity={ch * (1 - ow)}><Hand x={lx + 20} y={ly + 64} s={0.8} rot={180} /></g> : null}
      </g>
    </Svg>
    {rows.map(([k, a, b, c], i) => S.on(k) ? <In key={k} at={k} x={1280} y={250 + i * 140} from="right">
      <div style={{width: 560, borderLeft: `6px solid ${c}`, paddingLeft: 22}}><T2 a={a} b={b} c={c} /></div>
    </In> : null)}
    {S.on('say') ? <Lab x={1286} y={690} w={560} s={30} c={C.text} o={S.ease('say', 12)}>The compiler reads the body and picks.</Lab> : null}
    {sc > 0 ? <Svg><g opacity={sc} transform={`translate(1290,${800 + (1 - sc) * 30})`}>
      <path d="M0,70 L540,70" stroke={C.line} strokeWidth={6} strokeLinecap="round" />
      {[0, 270, 540].map((x, i) => <g key={x}><circle cx={x} cy={70} r={13} fill={[C.blue, C.gold, C.orange][i]} /><Tx x={x} y={124} s={24} c={C.dim}>{['light', '', 'heavy'][i]}</Tx></g>)}
      <path d="M0,22 l-16,-26 l32,0 Z" fill={C.text} transform={`translate(${lerp(540, 0, smooth(S.lin('light', 30, 10)))},0)`} />
    </g></Svg> : null}
    <Tag x={68} y={858} t="illustration: a busy main" o={S.ease('deck', 12, 20)} />
  </>);
};
const T2: React.FC<{a: string; b: string; c: string}> = ({a, b, c}) => <div style={{fontFamily: FONT}}><div style={{fontSize: 36, fontWeight: 700, color: C.text}}>{a}</div><div style={{fontFamily: mono, fontSize: 36, fontWeight: 700, color: c, marginTop: 4}}>{b}</div></div>;

// ------------------------------------------------------------------ S0302 Just reading
export const S0302: React.FC = () => {
  const S = useS();
  const X = 110, Y = 222, s = 28, g = rustGeom(X, Y, s), TX = 1250, TY = 250, ts = 25, tg = termGeom(TX, TY, ts);
  const prints = [{line: 2, at: 'p1'}, {line: 6, at: 'p2'}, {line: 4, at: 'p3', d: 0}, {line: 8, at: 'p3', d: 16}];
  const OUT = BORROWS_OUT.split('\n'), align = S.ease('four', 24), col = 26;
  const bar = S.ease('bar', 30);
  const readers: [number, number, string][] = [[280, 890, 'main'], [960, 770, 'only_borrows'], [1640, 890, 'main, again']];
  return (<>
    <H at="just" color={C.blue}>Just reading</H>
    <RustCard x={X} y={Y} s={s} code={BORROWS} at="just" d={4} hl={[HL(BORROWS, 4, 'just', C.violet, 'bar', 6), ...prints.flatMap((p, i) => [{...HL(BORROWS, p.line, p.at, C.green, undefined, p.d ?? 0)}])]} />
    <BorrowBar x={X} y={Y} s={s} a={4} b={7} p={bar} />
    {bar > 0 ? <Lab x={X - 4} y={g.lineTop(10) + 12} s={26} c={C.blue} o={bar}>the blue bar: <span style={{fontFamily: mono}}>list</span> borrowed for reading</Lab> : null}
    <TerminalCard x={TX} y={TY} s={ts} w={600} at="p1" d={-12} cmd="" rows={4} lines={[]}>
      {OUT.map((l, i) => { const p = prints[i], f0 = S.at(p.at, (p.d ?? 0) + 4); if (S.f < f0) return null; const k = l.indexOf('['), sh = (col - k) * tg.cw * align;
        return <div key={i} style={{position: 'absolute', left: 32, top: tg.lineTop(i) - TY, lineHeight: `${tg.lh}px`, fontFamily: mono, fontSize: ts, whiteSpace: 'pre', color: R.termText, opacity: interpolate(S.f, [f0, f0 + 6], [0, 1], CL)}}>
          <span style={{opacity: 1 - 0.55 * align}}>{l.slice(0, k)}</span><span style={{position: 'absolute', left: k * tg.cw + sh, color: mix('#e6e2d8', C.gold, align), fontWeight: 700}}>{l.slice(k)}</span></div>; })}
    </TerminalCard>
    {align > 0 ? <div style={{position: 'absolute', left: tg.colX(col) - 8, top: tg.lineTop(0) - 4, width: 9 * tg.cw + 16, height: tg.lh * 4 + 8, border: `3px solid ${C.gold}`, borderRadius: 10, opacity: align}} /> : null}
    {align > 0 ? <Lab x={TX} y={tg.lineTop(4) + 30} w={600} center s={34} c={C.gold} o={align}>the same list, four times</Lab> : null}
    <Svg>
      {S.on('many') ? <g opacity={S.ease('many', 16)}>
        <ListTray x={960} y={1004} s={1.25} />
        {readers.map(([x, y, n], i) => { const p = S.ease('many', 22, 6 + i * 8); const a: [number, number] = [960 + (i - 1) * 64, 892]; return <g key={n}><path d={`M${a[0]},${a[1]} C${a[0]},${a[1] - 60} ${x},${y - 60} ${lerp(a[0], x, p)},${lerp(a[1], y - 20, p)}`} fill="none" stroke={C.blue} strokeWidth={11} strokeLinecap="round" /><Clip x={a[0]} y={a[1]} s={0.9} />{p > 0.9 ? <Tx x={x} y={y - 34} s={24} m c={C.blue}>{n}</Tx> : null}</g>; })}
      </g> : null}
    </Svg>
  </>);
};

// ------------------------------------------------------------------ S0303 Making a change
export const S0303: React.FC = () => {
  const S = useS();
  const X = 60, Y = 222, s = 26, g = rustGeom(X, Y, s), wl = 640;
  const grab = S.ease('hold', 20), call = S.f - S.at('call'), seven = interpolate(call, [0, 36], [0, 1], CL), let_ = S.ease('after', 16, 12);
  const d = {x: 1310, y: 880, s: 1.25, rot: -62};
  const rim: [number, number] = [1545 - 92, wl - 48];
  const gold = S.ease('hold', 16);
  return (<>
    <Svg><Sea y={wl} f={S.f} bed={1010} /><Kelp x={1840} y={1040} f={S.f} h={170} /></Svg>
    <H at="body" color={C.gold}>Making a change</H>
    <RustCard x={X} y={Y} s={s} code={BMUT} at="body" d={4} hl={[{line: 4, at: 'body', d: 8, from: 33, to: 46, color: C.gold, out: 'now'}, HL(BMUT, 6, 'call', C.green), HL(BMUT, 7, 'after', C.green, undefined, 6), {line: 4, at: 'mut', from: 8, to: 11, color: C.violet}]} />
    <BorrowBar x={X} y={Y} s={s} a={4} b={6} p={S.ease('now', 26)} c={mix('#6aa9ff', '#ffbf5e', gold)} w={10 + 6 * gold} />
    {S.on('mut') ? <Lab x={g.colX(4)} y={g.lineTop(10) + 16} w={860} s={28} c={C.violet} o={S.ease('mut', 12)}>the second <span style={{fontFamily: mono}}>mut</span>: calling it changes what it holds</Lab> : null}
    <TerminalCard x={X} y={700} s={26} w={720} at="call" cmd="" lines={BMUT_OUT.split('\n').map((t, i) => ({t, at: i ? 'after' : 'call', d: i ? 14 : 0}))} />
    <Svg>
      <ListTray x={1545} y={wl + 8} s={1.6} slots={4} vals={seven >= 1 ? ['1', '2', '3', '7'] : ['1', '2', '3']} rot={grab * (1 - let_) * -2} extra={seven > 0 && seven < 1 ? <Tile x={1.5 * 58} y={lerp(140, -44, smooth(seven))} t="7" /> : null} />
      <Surface y={wl} f={S.f} x0={1300} x1={1800} />
      <Diver {...d} kick={S.f / 9} hr={grab > 0 ? [lerp(1430, rim[0], grab * (1 - let_)), lerp(760, rim[1] + 14, grab * (1 - let_))] : undefined} hl={seven > 0 && seven < 1 ? [1545 + 87 * 1.6, wl + 8 + lerp(140, -44, smooth(seven)) * 1.6] : undefined} />
      <Bubbles x={1360} y={640} f={S.f} n={5} top={wl + 6} s={0.8} />
    </Svg>
    {S.on('hold') ? <Lab x={1260} y={250} w={600} s={32} c={C.gold} o={S.ease('hold', 14)} style={{textShadow: '0 2px 10px #000'}}>a hand on the rim: borrowed to change</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0304 One more print (pause)
export const S0304: React.FC = () => {
  const S = useS();
  const dim = useGapDim(0), X = 60, Y = 222, s = 26, g = rustGeom(X, Y, s);
  const L = BPRINT.split('\n'), open = S.ease('put', 20), ans = S.on('ans'), red = S.ease('ans', 14, 26);
  const fix = S.ease('before', 20), go = S.ease('after', 24);
  // lines of borrows_mutably_print; line 6 is the new print; after the fix it leaves and the rest close up
  const gap = open * (1 - go);
  const at = (i: number) => i < 6 ? i : i === 6 ? 6 : i - 1 + gap;
  const lines = L.map((t, i) => ({t, at: at(i), o: i === 6 ? open * (1 - go) : 1, hl: i === 6 && ans ? mix('#ff6b6b', '#ff6b6b', 1) : (i === 2 || i === 8) && fix > 0 ? C.green : undefined, hp: i === 6 ? red : i === 2 ? fix : go}));
  const bar = ans ? S.ease('ans', 30) : 0, barEnd = 7 - 1 + gap;
  const labs: [number, string, string][] = [[4, 'mutable borrow occurs here', 'ans'], [6, 'immutable borrow occurs here', 'ans'], [7, 'mutable borrow later used here', 'ans']];
  return (<>
    <div style={{opacity: dim}}><H at="none" color={C.red}>One more print</H></div>
    <MoveCard x={X} y={Y} w={960} rows={10} s={s} lines={lines.map((l, i) => i === 6 && !S.on('put') ? {...l, o: 0} : l)}>
      {S.on('put') && !ans ? <div style={{position: 'absolute', left: 26, right: 26, top: g.lineTop(6) - Y, height: g.lh, border: `2px dashed ${rgba(C.gold, 0.8)}`, borderRadius: 8, opacity: open}} /> : null}
    </MoveCard>
    <BorrowBar x={X} y={Y} s={s} a={4} b={barEnd} p={bar} c={C.gold} w={14} />
    {ans ? labs.map(([ln, t], k) => { const y = g.lineTop(at(ln)) + 3, o = S.ease('ans', 12, 30 + k * 10) * (k === 1 ? 1 - go : 1); return <div key={t} style={{position: 'absolute', left: 1048, top: y, opacity: o, display: 'flex', alignItems: 'center', gap: 12}}><div style={{width: 30, height: 4, background: k === 1 ? C.red : C.blue}} /><span style={{fontFamily: mono, fontSize: 24, color: k === 1 ? C.red : C.blue, fontWeight: 700, whiteSpace: 'nowrap'}}>{t}</span></div>; }) : null}
    {ans ? <><CompilerMessage text={E0502.split('\n').slice(0, 2).join('\n')} x={X} y={700} s={21} at="ans" d={8} /><Tag x={X} y={810} t="output trimmed: rustc's labels set beside the code" o={S.ease('ans', 12, 20)} /></> : null}
    {S.on('hold') ? <Lab x={X} y={870} w={1700} s={32} c={C.text} o={S.ease('hold', 12) * dim}>While anyone holds it for changing, nobody else may even look.</Lab> : null}
    {S.on('ends') ? <Lab x={X} y={920} w={1700} s={32} c={C.gold} o={S.ease('ends', 12)}>The hold ends after the closure's last call.</Lab> : null}
    {fix > 0 ? <Lab x={1048} y={g.lineTop(2) + 6} s={24} c={C.green} o={fix}>✓ before the closure</Lab> : null}
    {go > 0 ? <Lab x={1048} y={g.lineTop(7) + 6} s={24} c={C.green} o={go}>✓ after its last call</Lab> : null}
    <Question at="put" y={720} w={1000} x={80}>A print between the definition and the call.<br />What happens?</Question>
    <Ring x={1500} y={440} />
  </>);
};
