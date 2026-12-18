// "A program, rewritten", first half: the arguments.
import React from 'react';
import {C, FONT, H, Svg, useS, rgba} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, paintRust, rustGeom, termGeom} from '../rustkit';
import {Lab, Illus, Val, Badge} from '../motifs';
import {Code, Folder, Hand, Piece, Slip, Tx, seg, lerp, mix, mono, smooth, cl, INK, BRASS, BRASS2, WOOD, WOOD2, PAPER, PAPER2, GILT, BOARD, EDGE} from '../world';
import {RUN_OUT, OLD_BODY, OLD_HEAD, CLONES, E0508, OLD_ARGS, OLD_CALL, NEW_CALL, NEW_HEAD, NEW_BODY, NEW_BUILD, OLD_MSG, NEW_MSG} from '../code';

const WORDS = ['minigrep', 'nobody', 'poem.txt'];
/** A word written out by hand: its letters arrive one after another, behind a pen. */
const Written: React.FC<{x: number; y: number; w: number; t: string; p: number; s?: number}> = ({x, y, w, t, p, s = 38}) => {
  const n = t.length * cl(p), k = Math.floor(n), cw = s * 0.6, x0 = x + (w - t.length * cw) / 2;
  return (<>
    <Slip x={x} y={y} w={w} h={74} s={s} t="" />
    {t.split('').slice(0, Math.ceil(n)).map((ch, i) => <div key={i} style={{position: 'absolute', left: x0 + i * cw, top: y + 8, fontFamily: mono, fontSize: s, fontWeight: 700, lineHeight: '58px', color: '#1d4f9c', clipPath: i === k ? `inset(0 ${100 - (n - k) * 100}% 0 0)` : undefined}}>{ch}</div>)}
    {p > 0 && p < 1 ? <Svg><g transform={`translate(${x0 + n * cw},${y + 46 - 8 * Math.abs(Math.sin(n * 5))}) rotate(34)`}><path d="M0,0 L-8,-26 H8 Z" fill="#d9dee8" /><rect x={-11} y={-150} width={22} height={126} rx={6} fill="#20242e" /><rect x={-11} y={-150} width={7} height={126} rx={3} fill="#5b6475" /><rect x={-11} y={-46} width={22} height={8} fill={GILT} /></g></Svg> : null}
  </>);
};

// ------------------------------------------------------------------ S0501 Two copies
export const S0501: React.FC = () => {
  const S = useS();
  const CX = 845, CY = 226, g = rustGeom(CX, CY, 25), caseIn = S.ease('reading', 18, 14), GX = 110, GY = 644, GW = 760, GH = 236;
  const reach = seg(S, 'take', 'copies', 0, -10), poke = smooth(cl(reach * 2.6)) , bump = reach > 0.385 && reach < 0.6 ? Math.sin((reach - 0.385) * 40) * 7 : 0, back = smooth(S.lin('copies', 16));
  const wr = seg(S, 'copies', 'config', 4, -2), file = S.ease('config', 20);
  const sx = GX + GW + 76, sy = [GY + 4, GY + 122];
  const wx = [GX + 20, GX + 266, GX + 512];
  return (<>
    <H at="real" color={C.blue}>A small search tool</H>
    <TerminalCard x={80} y={236} w={726} s={30} cmd="cargo run -q -- nobody poem.txt" at="real" d={10} cmdAt={S.at('word')} rows={3} lines={RUN_OUT.split('\n').map((t, i) => ({t, at: S.at('every', i * 10 - 4)}))} />
    {S.on('every') ? [0, 1].map(i => { const tg = termGeom(80, 236, 30), c = RUN_OUT.split('\n')[i].indexOf('nobody'); return <div key={i} style={{position: 'absolute', left: tg.colX(c) - 4, top: tg.lineTop(i + 1) + 3, width: (6 * tg.cw + 8) * S.ease('every', 14, 20 + i * 10), height: tg.lh - 6, borderRadius: 6, background: rgba(C.gold, 0.28)}} />; }) : null}
    <Code code={OLD_BODY} x={CX} y={CY} s={25} o={S.ease('reading', 14)} hl={[[0, 9, 24, S.ease('lent', 14), C.teal], [5, 23, 31, S.ease('two', 12)], [6, 27, 35, S.ease('two', 12, 8)]]} />
    {/* the list of arguments, behind glass */}
    {caseIn > 0 ? <div style={{opacity: caseIn}}>
      <Svg>
        <ellipse cx={GX + GW / 2} cy={GY + GH + 16} rx={GW / 2 + 30} ry={14} fill="#000" opacity={0.4} /><rect x={GX - 16} y={GY - 16} width={GW + 32} height={GH + 32} rx={10} fill={WOOD2} /><rect x={GX - 16} y={GY - 16} width={GW + 32} height={9} rx={5} fill={WOOD} /><rect x={GX} y={GY} width={GW} height={GH} rx={4} fill="#1d2b2a" />
        {wx.map((x, i) => <g key={i}><rect x={x + 92} y={GY + 34} width={44} height={10} rx={4} fill={BRASS} /><Tx x={x + 114} y={GY + GH - 26} s={26} c="#9fb5b0" m>{`args[${i}]`}</Tx></g>)}
      </Svg>
      {WORDS.map((t, i) => <Slip key={t} x={wx[i]} y={GY + 66} w={228} h={74} s={38} t={t} />)}
      <div style={{position: 'absolute', left: GX, top: GY, width: GW, height: GH, borderRadius: 4, background: 'linear-gradient(112deg, rgba(200,230,255,.16) 0 16%, rgba(200,230,255,.03) 17% 34%, rgba(200,230,255,.12) 35% 41%, rgba(200,230,255,.03) 42%)', border: '3px solid rgba(190,220,240,.45)', boxSizing: 'border-box'}} />
      <Lab x={GX} y={GY + GH + 24} s={26} c={C.teal} o={S.ease('lent', 14)}>the list, only lent to build</Lab>
    </div> : null}
    {/* the hand stops at the pane */}
    {S.on('take') && back < 1 ? <Svg><Hand x={lerp(1500, wx[1] + 180, poke) + bump + back * 900} y={GY + 104} s={0.92} sleeve="#34507e" label="build" o={1 - back * 0.6} /></Svg> : null}
    {reach > 0.4 && back < 1 ? <><CompilerMessage text={E0508} x={880} y={908} s={22} at="take" d={36} w={970} style={{opacity: 1 - back}} /><Illus x={1190} y={866} t="for example: with the clones removed" o={cl((reach - 0.4) * 8) * (1 - back)} /></> : null}
    {/* copied out by hand, then filed */}
    {S.on('copies') ? <>
      <Folder x={lerp(1960, 1330, smooth(S.lin('copies', 24)))} y={GY + 20} w={480} h={260} t="Config">{['query', 'file_path'].map((n, i) => <div key={n} style={{position: 'absolute', left: 26, top: 34 + i * 112, width: 190, textAlign: 'right', fontFamily: mono, fontSize: 28, fontWeight: 700, lineHeight: '74px', color: INK}}>{n}</div>)}</Folder>
      {[1, 2].map((w, i) => { const x = lerp(sx + 20, 1566, file), y = lerp(sy[i], GY + 54 + i * 112, file); return <Written key={w} x={x} y={y} w={222} t={WORDS[w]} p={cl(wr * 2 - i)} s={37} />; })}
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0502 It was an iterator all along
export const S0502: React.FC = () => {
  const S = useS();
  const X = 100, Y = 232, s = 29, g = rustGeom(X, Y, s);
  const pay = seg(S, 'env', 'vec', 0, -6), wind = smooth(seg(S, 'vec', 'lend', -4, -8)), lend = smooth(S.lin('lend', 24)), un = smooth(S.lin('dont', 26)), give = smooth(S.lin('pass', 30)), sig = S.ease('now', 12), any = smooth(S.lin('any', 16));
  const SLX = 120, SLY = 452, STY = SLY + 92, EX = SLX + 250; // where the strip leaves the slot
  const CXX = lerp(830, 1060, lend), cardOn = S.ease('vec', 14), fall = un;
  const L = 3 * 236 + 30; // strip length
  const free = lerp(L * pay, 70, wind), len = lerp(free, lerp(L, 1380 - EX, give), un);
  const code2 = smooth(S.lin('pass', 18));
  const Strip: React.FC<{x: number; w: number; off?: number}> = ({x, w, off = 0}) => w <= 4 ? null : (
    <div style={{position: 'absolute', left: x, top: STY - 38, width: w, height: 76, overflow: 'hidden', background: `linear-gradient(180deg, ${PAPER}, #e2d6ba)`, boxShadow: '0 10px 20px rgba(0,0,0,.4)'}}>
      {WORDS.map((t, i) => <div key={t} style={{position: 'absolute', left: w - (i + 1) * 236 - 8 + off, width: 236, textAlign: 'center', fontFamily: mono, fontSize: 38, fontWeight: 700, lineHeight: '76px', color: INK, borderLeft: '3px dashed #a89a78', boxSizing: 'border-box'}}>{t}</div>)}
    </div>);
  return (<>
    <H at="look" color={C.gold}>It was an iterator all along</H>
    {/* the two lines that become one */}
    <div style={{position: 'absolute', left: X, top: Y, width: 1220, height: 44 + g.lh * lerp(2, 1, code2), boxSizing: 'border-box', borderRadius: 18, background: '#1b1e25', border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', opacity: Math.min(1, S.sp('look') * 1.5)}} />
    <div style={{opacity: Math.min(1, S.sp('look') * 1.5)}}>
      <div style={{position: 'absolute', left: g.colX(24) - 6, top: g.lineTop(0) + 3, width: (11 * g.cw + 12) * S.ease('env', 14), height: g.lh - 6, borderRadius: 6, background: rgba(C.gold, 0.2 * (1 - code2))}} />
      <div style={{position: 'absolute', left: g.colX(35) - 2, top: g.lineTop(0) + 3, width: (10 * g.cw + 4) * S.ease('vec', 14), height: g.lh - 6, borderRadius: 6, background: rgba(C.teal, 0.22 * (1 - code2))}} />
      <Piece t={OLD_ARGS} x={g.colX(0)} y={g.lineTop(0)} s={s} o={(1 - code2) * (1 - 0.55 * un)} />
      {un > 0 && code2 < 1 ? <div style={{position: 'absolute', left: g.colX(0), top: g.lineY(0) - 2, width: 46 * g.cw * un, height: 5, background: C.red, opacity: 1 - code2}} /> : null}
      <Piece t={OLD_CALL} x={g.colX(0)} y={lerp(g.lineTop(1), g.lineTop(0), code2)} s={s} o={1 - code2} />
      <Piece t={NEW_CALL} x={g.colX(0)} y={lerp(g.lineTop(1), g.lineTop(0), code2)} s={s} o={code2} />
      <div style={{position: 'absolute', left: g.colX(27) - 5, top: g.lineTop(0) + 3, width: 11 * g.cw + 10, height: g.lh - 6, borderRadius: 6, background: rgba(C.gold, 0.22 * code2)}} />
    </div>
    {/* build's hand */}
    {S.on('lend') ? <Svg><Hand x={lerp(1960, 1420, lend) - 30 * give} y={STY + 4} s={0.95} grip={give} label="build" /></Svg> : null}
    {/* strip and slot */}
    <Strip x={EX - 6} w={len} />
    <Svg>
      <rect x={SLX} y={SLY} width={256} height={190} rx={18} fill="#39404e" /><rect x={SLX} y={SLY} width={256} height={16} rx={8} fill="#59637a" /><rect x={SLX + 214} y={STY - 52} width={42} height={104} rx={8} fill="#14161b" stroke="#8891a3" strokeWidth={4} />
      {[0, 1, 2].map(i => <circle key={i} cx={SLX + 34 + i * 28} cy={SLY + 156} r={8} fill={i === 0 ? C.green : '#59637a'} />)}
    </Svg>
    <Lab x={SLX + 8} y={SLY + 62} w={204} center s={30} mono c={C.blue}>env::args()</Lab>
    {/* the flat card it is wound on */}
    {cardOn > 0 && fall < 1 ? <div style={{position: 'absolute', left: CXX, top: STY - 110 + fall * fall * 520, width: 250, height: 220, opacity: cardOn * (1 - fall * 0.8), transform: `rotate(${fall * 26}deg)`}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 12, background: `linear-gradient(180deg, #c79f62, #9c7440)`, boxShadow: '0 16px 34px rgba(0,0,0,.5)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 2, textAlign: 'center', fontFamily: mono, fontSize: 30, fontWeight: 700, color: INK}}>Vec</div>
      {WORDS.map((t, i) => { const q = cl(wind * 3.2 - i) * (1 - cl(un * 2.4 - (2 - i) * 0.5)); return q > 0 ? <div key={t} style={{position: 'absolute', left: -6, width: 262 * q, top: 44 + i * 56, height: 50, overflow: 'hidden', background: `linear-gradient(180deg, ${PAPER}, #d8ccae)`, borderRadius: 4, boxShadow: '0 4px 8px rgba(0,0,0,.35)', fontFamily: mono, fontSize: 32, fontWeight: 700, lineHeight: '50px', textAlign: 'center', color: INK}}>{t}</div> : null; })}
    </div> : null}
    {cardOn > 0 && un <= 0 && CXX > EX + 70 ? <div style={{position: 'absolute', left: EX, top: STY - 4, width: CXX - EX, height: 8, background: PAPER2, opacity: wind}} /> : null}
    {/* the signature */}
    {S.on('now') ? <div style={{opacity: sig}}>
      <Code code={any < 0.5 ? OLD_HEAD : NEW_HEAD} x={100} y={734} s={32} w={1300} h={44 + 48 * lerp(1, 3, any)} o={any < 0.5 ? 1 - any * 1.6 : (any - 0.5) * 2} hl={any < 0.5 ? [[0, 15, 24, S.ease('now', 14, 20), C.red]] : [[1, 14, 41, S.ease('any', 14, 12), C.teal], [1, 4, 7, S.ease('any', 12, 24)]]} />
      {any < 0.5 && S.on('now', 24) ? <div style={{position: 'absolute', left: rustGeom(100, 734, 32).colX(15), top: rustGeom(100, 734, 32).lineY(0) - 2, width: 9 * 32 * 0.6 * S.ease('now', 12, 24), height: 5, background: C.red}} /> : null}
      <Lab x={1430} y={790} s={32} c={C.teal} o={S.ease('any', 14, 14)}>anything that<br />hands over Strings</Lab>
    </div> : null}
  </>);
};

// ------------------------------------------------------------------ S0503 Ask for each in turn
export const S0503: React.FC = () => {
  const S = useS();
  const CX = 960, CY = 226, g = rustGeom(CX, CY, 27), W = 240, TX = 700, SY = 300; // the tear bar
  const a1 = smooth(S.lin('own', 24)), t1 = smooth(S.lin('ignore', 26)), a2 = smooth(S.lin('word', 20)), t2 = smooth(S.lin('word', 24, 20)), a3 = smooth(S.lin('file', 20)), t3 = smooth(S.lin('file', 24, 20));
  const adv = a1 + a2 + a3, FX = 130, FY = 640;
  const px = (i: number) => TX + 10 + W * (adv - 1 - i); // left end of piece i once it is past the bar
  const torn = [t1, t2, t3];
  const dest: [number, number][] = [[TX - 10, 1120], [FX + 230, FY + 36], [FX + 230, FY + 148]];
  const none = S.ease('none', 18), err = S.ease('err', 14);
  return (<>
    <H at="ask" color={C.teal}>Just ask</H>
    <Code code={NEW_BODY} x={CX} y={CY} s={27} o={S.ease('ask', 14)} lo={i => none > 0 && i !== 9 && i !== 7 ? 1 - 0.55 * none : 1}
      hl={[[0, 0, 12, S.ease('own', 14) * (1 - S.lin('word', 10))], [2, 18, 29, S.ease('word', 14) * (1 - S.lin('file', 10))], [7, 22, 33, S.ease('file', 14) * (1 - 0.5 * none)], [9, 4, 47, none, C.red]]} />
    <Folder x={FX} y={FY} w={520} h={260} t="Config">{['query', 'file_path'].map((n, i) => <div key={n} style={{position: 'absolute', left: 18, top: 36 + i * 112, width: 190, textAlign: 'right', fontFamily: mono, fontSize: 29, fontWeight: 700, lineHeight: '76px', color: INK}}>{n}</div>)}
      {[0, 1].map(i => <div key={i} style={{position: 'absolute', left: 230, top: 36 + i * 112, width: W + 12, height: 76, border: '3px dashed rgba(51,41,27,.45)', borderRadius: 6, boxSizing: 'border-box'}} />)}</Folder>
    {/* the strip, coming in from the left, and the bar it is torn on */}
    <div style={{position: 'absolute', left: -60, top: SY, width: TX + 60 , height: 76, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: -2000, top: 0, width: 2060 + TX + 4 - 0, height: 76, background: `linear-gradient(180deg, ${PAPER}, #e2d6ba)`, clipPath: adv >= 3 ? 'inset(0 0 0 100%)' : `inset(0 ${a3 > 0 && t3 > 0 ? 100 : 0}% 0 0)`}} />
      {WORDS.map((t, i) => torn[i] <= 0 ? <div key={t} style={{position: 'absolute', left: 60 + px(i), width: W, textAlign: 'center', fontFamily: mono, fontSize: 38, fontWeight: 700, lineHeight: '76px', color: INK, borderLeft: '3px dashed #a89a78', boxSizing: 'border-box'}}>{t}</div> : null)}
    </div>
    {WORDS.map((t, i) => {
      const q = torn[i], on = [a1, a2, a3][i] > 0; if (!on || (i === 0 && q >= 1)) return null;
      const x0 = px(i), from = q > 0 ? TX + 10 : x0;
      const x = lerp(from, dest[i][0], q), y = lerp(SY, dest[i][1], i === 0 ? q * q : q) - (i ? Math.sin(q * Math.PI) * -20 : 0);
      return q > 0 ? <Slip key={t} x={x} y={y} w={W} h={76} s={38} t={t} rot={i === 0 ? q * 38 : Math.sin(q * Math.PI) * -9} /> :
        <div key={t} style={{position: 'absolute', left: TX, top: SY, width: Math.max(0, x0 + W - TX), height: 76, overflow: 'hidden', background: `linear-gradient(180deg, ${PAPER}, #e2d6ba)`}}><div style={{position: 'absolute', left: x0 - TX, width: W, textAlign: 'center', fontFamily: mono, fontSize: 38, fontWeight: 700, lineHeight: '76px', color: INK}}>{t}</div></div>;
    })}
    <Svg>
      <rect x={TX - 16} y={SY - 40} width={26} height={156} rx={6} fill={BRASS} stroke={BRASS2} strokeWidth={3} /><rect x={TX - 11} y={SY - 34} width={6} height={144} rx={3} fill="#f5dc9a" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${TX + 10},${SY - 4 + i * 9.6} l9,4.8 l-9,4.8 Z`} fill="#c9ced8" />)}
    </Svg>
    <Lab x={TX - 120} y={SY - 86} w={240} center s={32} mono c={C.blue} o={S.ease('own', 14)}>.next()</Lab>
    {/* one argument too few */}
    {none > 0 ? <div style={{opacity: none}}>
      <Illus x={CX} y={CY + 552} t="for example: one argument too few" />
      {[0, 1].map(i => <Slip key={i} x={CX + i * 206} y={CY + 608} w={200} h={64} s={32} t={WORDS[i]} style={{opacity: 0.75}} />)}
      <Slip x={lerp(CX + 360, CX + 452, none)} y={CY + 608} w={150} h={64} s={32} t="None" c="#b2423c" glow={C.red} />
      <Lab x={CX + 636} y={CY + 616} s={34} c={C.red} o={err}>⇒ return an error</Lab>
    </div> : null}
  </>);
};

// ------------------------------------------------------------------ S0504 What that bought
export const S0504: React.FC = () => {
  const S = useS();
  const OX2 = 60, NX = 1000, Y = 226, g = rustGeom(OX2, Y, 22);
  const L = OLD_BODY.split('\n'), gone: [number, string, string, number][] = [[5, '.clone()', 'clones', 0], [6, '.clone()', 'clones', 8], [1, 'args.len() < 3', 'length', 0], [5, '[1]', 'index', 0], [6, '[2]', 'index', 8]];
  const w = S.ease('better', 16), moved = S.ease('moved', 14);
  return (<>
    <H at="clones" color={C.green}>What that bought</H>
    <Code code={OLD_BODY} x={OX2} y={Y} s={22} o={Math.min(1, S.sp('clones') * 1.5)} border={C.slate} cut={gone.map(([l, t, c, d]) => [l, L[l].indexOf(t), L[l].indexOf(t) + t.length, S.lin(c, 4, d)] as [number, number, number, number])} />
    <Code code={NEW_BUILD} x={NX} y={Y} s={22} o={S.ease('clones', 16, 8)} border={C.teal} hl={[[6, 8, 24, moved, C.green], [11, 8, 24, moved, C.green]]} />
    {gone.map(([l, t, c, d], i) => { const q = S.lin(c, 34, d); if (q <= 0 || q >= 1) return null; const c0 = L[l].indexOf(t); return <Piece key={i} t={t} x={g.colX(c0) + (i % 2 ? 190 : -110) * q} y={g.lineTop(l) - 46 * Math.sin(Math.min(1, q * 2.4) * Math.PI / 2) + Math.max(0, q - 0.35) ** 2 * 1500} s={22} k={1 + 0.4 * Math.min(1, q * 3)} rot={q * (i % 2 ? 24 : -18)} o={q > 0.8 ? (1 - q) * 5 : 1} style={{textShadow: '0 4px 12px #000'}} />; })}
    {([['clones', 'no clones'], ['moved', 'strings moved'], ['length', 'no length check'], ['index', 'no index numbers']] as const).map(([c, t], i) => S.on(c) ? <Lab key={c} x={OX2 + 20 + (i % 2) * 330} y={564 + Math.floor(i / 2) * 50} s={30} c={C.text} o={S.ease(c, 12, 14)}><span style={{color: C.green}}>✓</span> {t}</Lab> : null)}
    {/* both programs, one argument short */}
    {w > 0 ? <>
      <TerminalCard x={60} y={772} w={860} s={27} at="better" cmd="cargo run -q -- frog" cmdAt={S.at('better', 4)} title="the old program" lines={[{t: OLD_MSG, at: 'old', c: C.red}]} />
      <TerminalCard x={1000} y={772} w={860} s={27} at="better" d={4} cmd="cargo run -q -- frog" cmdAt={S.at('better', 4)} title="the new program" lines={[{t: NEW_MSG, at: 'old', c: C.red}]}>
        {S.on('which') ? <div style={{position: 'absolute', left: 32 + 27 * 0.6 * 27 - 4, top: 46 + 22 + 40.5 + 2, width: (22 * 16.2 + 8) * S.ease('which', 16), height: 36, borderRadius: 6, background: rgba(C.green, 0.25), borderBottom: `3px solid ${C.green}`}} /> : null}
      </TerminalCard>
    </> : null}
  </>);
};
