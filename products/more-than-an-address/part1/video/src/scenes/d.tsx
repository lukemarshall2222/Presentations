// "Deref coercion" and "Close".
import React from 'react';
import {C, FONT, H, In, Svg, useS, rgba, interpolate, CL, Ring} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom} from '../rustkit';
import {Lab, Illus, Question, Tick, useGapDim, useAfterGap} from '../motifs';
import {Line, REF} from '../memory';
import {Room, Lamp, Duck, DUCK, TailPiece, duckFront, duckBack, Hand, WRing, Cord, WBox, Tin, TIN_HOLE, TIN_HOLE2, Key, WoodBlock, Plaque, TickG, Tx, ded, lerp, smooth, cl, wob, mono, dk, lt, OAK, OAK_D, OAK_L, CREAM, INK, PAPER, BRASS, BRASS_D} from '../world';
import {HELLO_FN, HELLO_MAIN, OUT_HELLO, HELLO_LONG, HELLO_CALL, THREE_CALLS, OUT_THREE, LEN, OUT_LEN, E0308_DEREF, SHOUT, LENGTH, OUT_MUT, E0596, E0308_MUT, THREE_CALLS_MUT} from '../code';

const key = (f: number, ks: [number, number][]) => {
  const X = ks.map(k => k[0]); X.forEach((x, i) => { if (i && x <= X[i - 1]) X[i] = X[i - 1] + 0.5; });
  return interpolate(f, X, ks.map(k => k[1]), CL);
};

// ------------------------------------------------------------------ S0501 It just works
export const S0501: React.FC = () => {
  const S = useS();
  // the run: three shelves, two gates, the opening at the bottom
  const S1 = [[930, 352], [1730, 392]], S2 = [[1750, 562], [990, 602]], S3 = [[970, 772], [1760, 812]];
  const yAt = (s: number[][], x: number) => lerp(s[0][1], s[1][1], (x - s[0][0]) / (s[1][0] - s[0][0]));
  const a = S.at, f = S.f, R = 26;
  const gaugeUp = smooth(S.lin('saw', 16, 8));
  // marble x along the run, as one parameter u: 0..1 shelf 1, 1..2 drop, 2..3 shelf 2, 3..4 drop, 4..5 shelf 3
  const u = key(f, [[a('have', 6), 0], [a('arent', 4), 0], [a('arent', 34), 0.36], [a('arent', 40), 0.33], [a('arent', 52), 0.355], [a('arent', 62), 0.33], [a('saw', 24), 0.33], [a('one', -14), 1], [a('one', 4), 2], [a('two', -14), 3], [a('two', 4), 4], [a('two', 64), 5.06]]);
  let mx = 0, my = 0;
  if (u <= 1) { mx = lerp(970, 1714, u); my = yAt(S1, mx) - R - 22; }
  else if (u <= 2) { mx = 1714 + (u - 1) * 8; my = lerp(yAt(S1, 1714) - R - 22, yAt(S2, 1722) - R - 22, (u - 1) ** 2); }
  else if (u <= 3) { mx = lerp(1722, 1010, u - 2); my = yAt(S2, mx) - R - 22; }
  else if (u <= 4) { mx = 1010 - (u - 3) * 8; my = lerp(yAt(S2, 1010) - R - 22, yAt(S3, 1002) - R - 22, (u - 3) ** 2); }
  else { mx = lerp(1002, 1800, u - 4); my = yAt(S3, Math.min(mx, 1760)) - R - 22; }
  const rot = (u <= 1 ? (mx - 970) : u <= 3 ? 744 + (1722 - mx) : 1500 + (mx - 1002)) / R * 57.3;
  const c1 = u < 1.25, c2 = u < 3.25, type = !c2 ? '&str' : !c1 ? '&String' : '&MyBox<String>';
  const off1 = cl((u - 1.15) * 3), off2 = cl((u - 3.15) * 3);
  const shelf = (s: number[][], k: number) => <g key={k}><path d={`M${s[0][0]},${s[0][1]} L${s[1][0]},${s[1][1]} L${s[1][0]},${s[1][1] + 26} L${s[0][0]},${s[0][1] + 26} Z`} fill={OAK} /><path d={`M${s[0][0]},${s[0][1]} L${s[1][0]},${s[1][1]}`} stroke={OAK_L} strokeWidth={6} /><path d={`M${s[0][0]},${s[0][1] - 22} L${s[1][0]},${s[1][1] - 22}`} stroke={OAK_D} strokeWidth={6} opacity={0.0} /></g>;
  const Gate: React.FC<{x: number; y: number}> = ({x, y}) => <g><rect x={x - 46} y={y - 6} width={92} height={36} rx={6} fill="#5a6270" /><rect x={x - 32} y={y} width={64} height={24} rx={4} fill="#1b1f27" /><rect x={x - 70} y={y + 34} width={140} height={34} rx={6} fill={BRASS} /><Tx x={x} y={y + 60} s={24} c="#3a2708" m w={800}>deref</Tx></g>;
  const Collar: React.FC<{r: number; c: string; off: number; dx: number}> = ({r, c, off, dx}) => off >= 1 ? null : <g transform={`translate(${dx * off * 60},${off * 120}) rotate(${off * 60 * dx})`} opacity={1 - off}><circle r={r} fill="none" stroke={c} strokeWidth={12} /><circle r={r + 6} fill="none" stroke={dk(c, 0.3)} strokeWidth={2} /></g>;
  return (<>
    <Room bench={1300} lx={1300} ly={300} />
    <H>It just works</H>
    <RustCard x={100} y={226} s={26} at="slice" d={-20} code={HELLO_FN} hl={[{line: 0, at: 'slice', from: 9, to: 19, color: C.teal}]} />
    <RustCard x={100} y={400} s={26} at="have" code={ded(HELLO_MAIN)} hl={[{line: 1, at: 'pass', from: 6, to: 8, color: C.blue}]} />
    <Svg>
      <g opacity={S.ease('pays', 16)}>
        {[S1, S2, S3].map(shelf)}
        {[[S1[0][0] + 10, S1[0][1]], [S2[1][0] - 20, S2[1][1]], [S3[0][0] + 10, S3[0][1]]].map(([x, y], i) => <rect key={i} x={x} y={y + 26} width={16} height={60} fill={OAK_D} />)}
        <Gate x={1722} y={yAt(S2, 1722) - 84} /><Gate x={1010} y={yAt(S3, 1010) - 84} />
        {/* the opening, cut to one shape, and the gauge that matches it */}
        <path d={`M1770,${S3[1][1] - 160} h70 v186 h-70 Z M1784,${S3[1][1] - 66} h42 v44 h-42 Z`} fill="#4b3322" fillRule="evenodd" />
        <rect x={1784} y={S3[1][1] - 66} width={42} height={44} fill="#100c0a" />
        <Plaque x={1805} y={S3[1][1] - 188} t="&str" m w={110} />
        <g transform={`rotate(${-gaugeUp * 80},1270,${yAt(S1, 1270) - 150})`}><path d={`M1250,${yAt(S1, 1250) - 150} h40 v130 h-40 Z`} fill={BRASS} /><rect x={1250} y={yAt(S1, 1250) - 150} width={10} height={130} fill="#f6dc9a" /><path d={`M1246,${yAt(S1, 1250) - 72} h48`} stroke="#100c0a" strokeWidth={0} /><circle cx={1270} cy={yAt(S1, 1270) - 150} r={8} fill={BRASS_D} /><rect x={1256} y={yAt(S1, 1270) - 68} width={28} height={44} fill="#100c0a" /></g>
      </g>
      {/* discarded collars */}
      {off1 >= 1 ? <g transform={`translate(1640,960)`}><ellipse rx={48} ry={11} fill="none" stroke={C.teal} strokeWidth={10} /></g> : null}
      {off2 >= 1 ? <g transform={`translate(1460,962)`}><ellipse rx={40} ry={10} fill="none" stroke={C.blue} strokeWidth={10} /></g> : null}
      {S.on('have', 6) && u < 5.05 ? <g transform={`translate(${mx},${my})`}>
        <g transform={`rotate(${rot})`}><circle r={R} fill="#e4b04c" /><path d={`M${-R},0 A${R},${R} 0 0 1 ${R},0`} fill="#f6d98a" /><circle cx={-8} cy={-9} r={7} fill="#fff" opacity={0.7} /></g>
        <Collar r={R + 8} c={C.blue} off={off2} dx={-1} /><Collar r={R + 20} c={C.teal} off={off1} dx={1} />
      </g> : null}
    </Svg>
    {S.on('have', 6) && u < 5 ? <div style={{position: 'absolute', left: mx - 200, top: my - 112, width: 400, textAlign: 'center', fontFamily: mono, fontSize: 30, fontWeight: 700, color: !c2 ? C.gold : !c1 ? C.blue : C.teal, textShadow: '0 3px 8px #000'}}>{type}</div> : null}
    <div style={{position: 'absolute', left: 100, top: 560, fontFamily: mono, fontSize: 32, fontWeight: 700, whiteSpace: 'pre', opacity: S.ease('one', 12)}}>
      <span style={{color: C.teal}}>&amp;MyBox&lt;String&gt;</span>{S.on('one') ? <span style={{color: C.dim}}> ⇒ </span> : null}<span style={{color: C.blue, opacity: S.ease('one', 12, 8)}}>&amp;String</span><span style={{opacity: S.ease('two', 12)}}><span style={{color: C.dim}}> ⇒ </span><span style={{color: C.gold}}>&amp;str</span></span></div>
    {S.on('saw') ? <Lab x={100} y={620} s={30} c={C.dim} o={S.ease('saw', 12)}>types differ: look for <span style={{fontFamily: mono, color: C.text}}>Deref</span></Lab> : null}
    <TerminalCard x={100} y={700} s={28} w={420} at="two" d={30} lines={[{t: OUT_HELLO, at: 'two', d: 66, c: C.text}]} cmdAt={S.at('two', 34)} />
  </>);
};

// ------------------------------------------------------------------ S0502 The long way round
export const S0502: React.FC = () => {
  const S = useS();
  const LONG = 'hello(&(*m)[..]);', s = 64, TW = 60, y0 = 520;
  const A = [7, 8, 10], B = [11, 12, 13, 14], Cc = [6];
  const placed = (i: number) => A.includes(i) ? S.ease('star', 22) : B.includes(i) ? S.ease('square', 22) : Cc.includes(i) ? S.ease('amp', 22) : 1;
  const close = smooth(S.lin('harder', 30, 34)), lift = smooth(S.lin('harder', 22, 10));
  const gone = (i: number) => A.includes(i) || B.includes(i);
  const shortIdx = (i: number) => { let k = 0; for (let j = 0; j < i; j++) if (!gone(j)) k++; return k; };
  const X0 = 960 - (LONG.length * TW) / 2, XS = 960 - (10 * TW) / 2;
  const tray = (i: number): [number, number] => [1360 + ((A.concat(B).indexOf(i) % 4) * 70), 828 + Math.floor(A.concat(B).indexOf(i) / 4) * 72];
  const pos = (i: number): [number, number] => {
    const home: [number, number] = [X0 + i * TW, y0];
    if (gone(i)) { const p = placed(i), t = tray(i); const at: [number, number] = [lerp(t[0], home[0], p), lerp(t[1], home[1], p) - Math.sin(p * Math.PI) * 120]; return [lerp(at[0], t[0], lift), lerp(at[1], t[1], lift) - Math.sin(lift * Math.PI) * 140]; }
    if (Cc.includes(i)) { const p = placed(i); const t: [number, number] = [1640, 846]; return [lerp(lerp(t[0], home[0], p), XS + shortIdx(i) * TW, close), lerp(t[1], home[1], p) - Math.sin(p * Math.PI) * 120]; }
    return [lerp(home[0], XS + shortIdx(i) * TW, close), y0];
  };
  const brace = (a: number, b: number, at: string, t: string, c: string, dy: number) => S.on(at, 18) ? <div style={{position: 'absolute', left: X0 + a * TW, top: y0 + 96 + dy, width: (b - a + 1) * TW, opacity: S.ease(at, 10, 18) * (1 - S.lin('harder', 10)), textAlign: 'center'}}><div style={{height: 10, border: `3px solid ${c}`, borderTop: 'none', borderRadius: '0 0 8px 8px'}} /><div style={{fontFamily: mono, fontSize: 32, fontWeight: 700, color: c, marginTop: 4}}>{t}</div></div> : null;
  return (<>
    <Room bench={1300} lx={960} ly={420} />
    <H>The long way round</H>
    <Lab x={100} y={232} s={38} c={C.text} o={S.ease('called', 12)}>deref coercion: <span style={{color: C.dim}}>Rust adds these steps for you</span></Lab>
    <RustCard x={960 - 230} y={330} s={40} w={460} at="harder" code={ded(HELLO_CALL)} />
    <RustCard x={1380} y={232} s={24} at="called" d={10} code={ded(HELLO_LONG)} /><Illus x={1380} y={318} t="the long form, compiled" o={S.ease('called', 10, 14)} />
    <Svg>
      <g opacity={S.ease('called', 12)}><rect x={1330} y={810} width={420} height={180} rx={12} fill={OAK_D} /><rect x={1330} y={810} width={420} height={10} rx={5} fill={OAK_L} /><rect x={1346} y={830} width={388} height={146} rx={8} fill="#1a1512" /></g>
    </Svg>
    {LONG.split('').map((ch, i) => { const [x, y] = pos(i); const loose = gone(i) || Cc.includes(i); const p = loose ? placed(i) : 1; const shown = !loose || S.on('called'); return shown ? <div key={i} style={{position: 'absolute', left: x, top: y, width: TW - 6, height: 84, borderRadius: 9, background: `linear-gradient(180deg, ${OAK_L}, ${OAK})`, boxShadow: `0 ${loose && p > 0 && p < 1 ? 16 : 6}px ${loose && p > 0 && p < 1 ? 20 : 8}px rgba(0,0,0,.5), inset 0 -6px 0 ${OAK_D}`, textAlign: 'center', fontFamily: mono, fontSize: s, lineHeight: '78px', fontWeight: 700, color: /[*&]/.test(ch) ? '#6a2a10' : '#2b190c'}}>{ch}</div> : null; })}
    {brace(7, 10, 'star', 'String', C.teal, 0)}{brace(7, 14, 'square', 'str', C.teal, 64)}{brace(6, 14, 'amp', '&str', C.gold, 128)}
    <In at="works" x={100} y={900} w={1100}><div style={{fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.green}}>worked out when you compile: no slower</div></In>
  </>);
};

// ------------------------------------------------------------------ S0503 Why it's worth having
export const S0503: React.FC = () => {
  const S = useS();
  const DX = 960, FL = 860, DW = 220, DH = 280;
  const go = (at: string) => smooth(S.lin(at, 40, 4));
  const pr = go('ref'), pb = go('box'), pm = go('own');
  const back = smooth(S.lin('away', 30, 22)), fall = smooth(S.lin('away', 26));
  const qx = [760, 520, 280], ex = [1700, 1460, 1240];
  const path = (p: number, i: number) => p < 0.5 ? lerp(qx[i], DX, p * 2) : lerp(DX, ex[i], (p - 0.5) * 2);
  const vis = (p: number) => p > 0.42 && p < 0.58 ? 0 : 1, doorOpen = Math.max(...[pr, pb, pm].map(p => p > 0.3 && p < 0.7 ? 1 : 0));
  const tinX = back > 0 ? lerp(ex[2], DX - 220, back) : path(pm, 2), O = OUT_THREE.split('\n');
  const strip = S.ease('len', 30, 6);
  return (<>
    <Room bench={FL} lx={960} ly={360} drawers={false} />
    <H>One door, three callers</H>
    <Svg>
      {/* the stage door */}
      <rect x={DX - DW / 2 - 30} y={FL - DH - 30} width={DW + 60} height={DH + 30} fill="#4b3322" /><rect x={DX - DW / 2} y={FL - DH} width={DW} height={DH} fill="#0f0b09" />
      <g transform={`translate(${DX - DW / 2},0) scale(${1 - 0.86 * doorOpen},1)`}><rect x={0} y={FL - DH} width={DW} height={DH} fill="#7c3a2d" /><rect x={18} y={FL - DH + 18} width={DW - 36} height={DH / 2 - 30} fill="none" stroke="#5c2a20" strokeWidth={6} /><rect x={18} y={FL - DH / 2 + 12} width={DW - 36} height={DH / 2 - 30} fill="none" stroke="#5c2a20" strokeWidth={6} /><circle cx={DW - 30} cy={FL - DH / 2} r={10} fill={BRASS} /></g>
      <rect x={DX - 210} y={FL - DH - 104} width={420} height={62} rx={8} fill={PAPER} /><Tx x={DX} y={FL - DH - 62} s={28} c={INK} m>hello(name: &amp;str)</Tx>
      {S.on('away') && back > 0.9 ? <rect x={DX - DW / 2 - 6} y={FL - 190} width={DW + 12} height={22} rx={5} fill={C.red} opacity={S.ease('err', 10)} /> : null}
      {/* the callers */}
      {vis(pr) ? <g transform={`translate(${path(pr, 0)},${FL - 70})`}><WRing x={0} y={0} r={52} w={20} /></g> : null}
      {vis(pb) ? <WBox x={path(pb, 1) - 90} y={FL - 4} s={0.42} fit={[1, 1]} /> : null}
      {vis(pm) || back > 0 ? <Tin x={tinX} y={FL + 2} s={0.42} plate={1 - (back > 0 ? fall : 0) * 0} hole={1} stamp={1} plateFall={fall} strip={strip * (1 - S.ease('away', 10))} /> : null}
    </Svg>
    {[['"Rust"', 0, pr], ['&Box<String>', 1, pb], ['&MyBox<String>', 2, pm]].map(([t, i, p]: any) => { const x = i === 2 ? tinX : path(p, i); return vis(p) || (i === 2 && back > 0) ? <Lab key={i} x={x - 140} y={FL + 14} w={280} center s={24} mono c={C.text}>{t}</Lab> : null; })}
    <Illus x={100} y={FL + 60} t="for example" />
    <RustCard x={1340} y={226} s={24} at="why" code={ded(THREE_CALLS)} out="away" />
    <TerminalCard x={1340} y={380} s={24} w={430} at="ref" cmd="" lines={[{t: O[0], at: 'ref', d: 24}, {t: O[1], at: 'box', d: 24}, {t: O[2], at: 'own', d: 24}]} out="away" />
    {S.on('method') ? <div style={{opacity: S.ease('method', 10) * (1 - S.lin('away', 8))}}><RustCard x={100} y={240} s={26} at="method" code={ded(LEN)} /><Lab x={560} y={260} s={30} c={C.gold} mono o={S.ease('len', 10, 30)}>⇒ {OUT_LEN}</Lab></div> : null}
    <CompilerMessage x={100} y={206} s={20} at="err" text={E0308_DEREF} />
    {S.on('only') ? <Lab x={100} y={400} s={30} c={C.dim} o={S.ease('only', 12) * (1 - S.lin('away', 8))}>only where the type has <span style={{fontFamily: mono, color: C.teal}}>Deref</span></Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0504 Mutable references
export const S0504: React.FC = () => {
  const S = useS();
  const k = 0.86, TX = 560, FL = 846, hx = TX + TIN_HOLE2[0] * k, hy = FL + TIN_HOLE2[1] * k;
  const go = smooth(S.lin('wants', 20)), cut = S.ease('wants', 14, 20), ln = S.ease('wants', 20, 28), br = S.lin('wants', 40, 48), bang = br >= 1;
  const rows: [string, string, string, string][] = [['&T', '&U', 'Deref', 'r1'], ['&mut T', '&mut U', 'DerefMut', 'r2'], ['&mut T', '&U', 'Deref', 'r3']];
  const BR: React.FC<{x: number; y: number; r?: number; o?: number}> = ({x, y, r = 0, o = 1}) => <g transform={`translate(${x},${y}) rotate(${r})`} opacity={o}><rect x={-5} y={-50} width={10} height={36} rx={5} fill={OAK_L} /><rect x={-8} y={-16} width={16} height={8} fill="#9aa5b5" /><path d="M-8,-8 h16 q2,12 -8,20 q-10,-8 -8,-20 Z" fill={C.gold} /></g>;
  return (<>
    <Room bench={840} lx={360} ly={240} drawers={false} />
    <H color={C.teal}>And for mutable references, <span style={{fontFamily: mono}}>DerefMut</span></H>
    <Svg>
      <Tin x={TX} y={FL} s={k} plate={1} hole={1} stamp={1} plate2={S.on('second') ? S.sp('second', 6) : 0} cut={cut} val={bang ? 'Rust!' : 'Rust'} valS={44} line2={ln} brush={br > 0 && !bang ? br : 0} />
      {S.on('wants', -4) ? <g transform={`translate(${hx},${hy}) scale(-1,1)`}><Key x={(1 - go) * 500} y={0} rot={4} s={0.9} turn={180 * smooth(S.lin('wants', 14, 18))} ins={go >= 1 ? 1 : 0} o={cl(go * 5)} /></g> : null}
    </Svg>
    <TerminalCard x={100} y={226} s={24} w={330} at="wants" d={60} cmd="" lines={[{t: OUT_MUT, at: 'wants', d: 64, c: C.text}]} /><Illus x={100} y={362} t="for example" o={S.ease('wants', 10, 64)} />
    <div style={{position: 'absolute', left: 860, top: 250, opacity: S.ease('three', 10)}}>
      {rows.map(([a, b, t, at], i) => S.on(at) ? <div key={i} style={{position: 'absolute', left: 0, top: i * 108, width: 960, height: 88, display: 'flex', alignItems: 'center', opacity: S.ease(at, 10), transform: `translateX(${(1 - S.sp(at)) * 40}px)`, borderRadius: 14, background: rgba(C.panel2, 0.85), border: `2px solid ${C.line}`, fontFamily: mono, fontSize: 40, fontWeight: 700}}>
        <span style={{width: 220, textAlign: 'right', color: a.includes('mut') ? C.violet : C.blue}}>{a}</span><span style={{width: 100, textAlign: 'center', color: C.dim}}>⇒</span><span style={{width: 230, color: b.includes('mut') ? C.violet : C.blue}}>{b}</span><span style={{width: 70}} /><span style={{color: C.teal, fontSize: 36}}>{t}</span>
      </div> : null)}
    </div>
    <Svg>
      {S.on('r2') ? <BR x={1388} y={438} r={30} o={S.ease('r2', 10, 6)} /> : null}
    </Svg>
    <CompilerMessage x={800} y={590} s={20} at="without" text={[E0596.split('\n')[0]].join('\n')} style={{top: 590, opacity: 1 - S.lin('three', 10)}} />
    {S.on('trait') ? <div style={{position: 'absolute', left: 800, top: 670, width: 1000, fontFamily: mono, fontSize: 22, lineHeight: 1.45, color: C.text, opacity: S.ease('trait', 12) * (1 - S.lin('three', 10))}}><span style={{color: R_NOTE, fontWeight: 700}}>= help:</span> trait <span style={{color: C.teal}}>`DerefMut`</span> is required to modify through a dereference, …<Illus x={0} y={90} t="output trimmed" /></div> : null}
  </>);
};
const R_NOTE = C.blue;

// ------------------------------------------------------------------ S0505 One of these is refused (pause)
export const S0505: React.FC = () => {
  const S = useS(), after = useAfterGap();
  const calls = THREE_CALLS_MUT.split('\n'), X = 100, Y0 = 430, s = 40;
  const slide = smooth(S.lin('used', 22, 6)), push = smooth(S.lin('other', 20, 4)), stop = push >= 1 ? wob(S.f - S.at('other', 24), 8, 6) : 0;
  const LX = 1320, LY = 560, tongue = lerp(-90, 60, slide) - push * 40 + stop * 6;
  return (<>
    <H color={C.gold}>One of these is refused</H>
    <div><RustCard x={X} y={226} s={24} at="length" code={LENGTH} /><RustCard x={X + 600} y={226} s={24} at="shout" code={SHOUT} /></div>
    {calls.map((c, i) => { const bad = i === 2 && S.on('last'); return S.on('three') ? <div key={i} style={{position: 'absolute', left: X, top: Y0 + i * 82, opacity: S.ease('three', 10, i * 5), fontFamily: mono, fontSize: s, fontWeight: 700, whiteSpace: 'pre', color: bad ? C.red : C.text, padding: '4px 18px', borderRadius: 12, background: bad ? rgba(C.red, 0.12) : 'transparent'}}>{c}</div> : null; })}
    <Illus x={X + 18} y={Y0 + 246} t="for example" o={S.ease('three', 10)} />
    {[0, 1].map(i => <Tick key={i} x={X + 440} y={Y0 + i * 82 + 8} at="last" d={10 + i * 6} s={44} />)}
    {S.on('last') ? <Lab x={X + 300} y={Y0 + 172} s={28} mono c={C.red} o={S.ease('last', 12, 4)}>^^ types differ in mutability</Lab> : null}
    <Question at="q" y={760} x={100} w={760}>Which one won't compile?</Question><Ring x={1300} y={780} r={80} />
    {after > 0 ? <Svg>
      <g opacity={after}>
        {/* the value, and the other readers behind the plate */}
        {[0, 1, 2].map(i => <g key={i} opacity={S.ease('no', 10, i * 6)}><circle cx={1820} cy={380 + i * 70} r={12} fill="#16181d" stroke={REF} strokeWidth={4} /><path d={`M1806,${380 + i * 70} Q1720,${380 + i * 70} 1690,${510}`} stroke={REF} strokeWidth={4} fill="none" /></g>)}
        <rect x={1610} y={480} width={140} height={74} rx={12} fill="#2b3240" stroke="#7b88a3" strokeWidth={3} /><Tx x={1680} y={528} s={34} c={C.gold} m>Rust</Tx>
        {/* the latch */}
        <rect x={LX - 10} y={LY - 150} width={40} height={300} rx={6} fill="#8a93a3" /><rect x={LX - 10} y={LY - 150} width={12} height={300} rx={6} fill="#c3cad6" /><rect x={LX - 2} y={LY - 30} width={24} height={60} fill="#1b1f27" />
        <g transform={`translate(${LX + tongue},${LY})`}><path d="M-260,-22 H-20 V-36 H8 L48,0 L8,36 H-20 V22 H-260 Z" fill={BRASS} /><path d="M-260,-22 H-20 V-14 H-260 Z" fill="#f6dc9a" /><rect x={-300} y={-40} width={50} height={80} rx={10} fill={BRASS_D} /></g>
        <Tx x={LX - 220} y={LY - 70} s={40} m c={C.violet}>&amp;mut</Tx>{S.on('only') ? <Tx x={LX - 220} y={LY - 112} s={26} c={C.dim} o={S.ease('only', 12)}>the only one</Tx> : null}<Tx x={LX + 150} y={LY - 70} s={40} m c={C.blue}>&amp;</Tx>
        <path d={`M${LX - 170},${LY + 110} H${LX + 170}`} stroke={C.green} strokeWidth={6} /><path d={`M${LX + 184},${LY + 110} l-22,-12 v24 Z`} fill={C.green} />
        {push > 0 ? <><path d={`M${LX + 170},${LY + 160} H${LX - 10}`} stroke={C.red} strokeWidth={6} opacity={push} /><TickG x={LX - 40} y={LY + 160} cross p={push} s={0.9} /></> : null}
      </g>
    </Svg> : null}
    {after > 0 ? <><Lab x={LX - 260} y={LY + 190} w={560} center s={28} c={C.dim} o={S.ease('never', 10)}>never from shared to mutable</Lab><Lab x={1540} y={300} w={360} center s={26} c={C.dim} o={S.ease('no', 10, 12)}>other readers</Lab></> : null}
  </>);
};

// ------------------------------------------------------------------ S0601 Points, owns, and can be used like a reference
export const S0601: React.FC = () => {
  const S = useS();
  const K = 0.72, FL = 880, base = [700, 480, 270, 120];
  const E = Math.min(S.at('hardly', 50), S.dur * S.fps - 30);
  const run = interpolate(S.f, [S.at('list'), S.at('list', 30), E], [0, 60, 1990 - base[3]], CL);
  const x = (i: number) => base[i] + (i === 0 ? run : Math.max(0, run - i * 22 * 0 - i * 4));
  const lift = S.ease('size', 14), hand = S.on('box', -6);
  const lines = ['It owns what it points to.', "It's always the same size.", 'It can be used like a reference.'];
  const front = (i: number) => duckFront(x(i), FL, K, true);
  return (<>
    <Room bench={1300} lx={760} ly={240} drawers={false} />
    <Svg>
      <rect x={-60} y={FL} width={2040} height={260} fill="#5b3a22" />{Array.from({length: 7}, (_, i) => <path key={i} d={`M-60,${FL + 20 + i * 34} H1980`} stroke="#3e2716" strokeWidth={3} />)}
      {/* the door, open on the evening */}
      <rect x={1540} y={300} width={320} height={FL - 300} fill="#e9b45f" /><rect x={1540} y={300} width={320} height={FL - 300} fill="#24314b" opacity={0.55} /><path d={`M1540,${FL} L1860,${FL} L2000,1120 L1400,1120 Z`} fill="#e9b45f" opacity={0.18} />
      <path d={`M1540,300 L1460,250 L1460,${FL + 40} L1540,${FL}`} fill="#4b3322" /><rect x={1520} y={282} width={360} height={20} fill="#3a2719" /><rect x={1860} y={282} width={20} height={FL - 282} fill="#3a2719" />
      <Lamp x={760} y={180} />
      <defs><clipPath id="s0601in"><rect x={-100} y={0} width={1960} height={1100} /></clipPath></defs>
      <g clipPath="url(#s0601in)">
      {[0, 1, 2].map(i => x(i) < 2100 ? <Duck key={i} x={x(i)} y={FL} s={K} n={i + 1} color={DUCK[i]} flip hook={i < 2 ? 0 : 0} roll={run} /> : null)}
      {x(3) < 2100 ? <TailPiece x={x(3)} y={FL} s={K} roll={run} /> : null}
      {[0, 1, 2].map(i => x(i + 1) < 2100 ? <Cord key={i} a={duckBack(x(i), FL, K, true)} b={i < 2 ? front(i + 1) : [x(3) + 50 * K, FL - 60 * K]} sag={run > 0 ? 0 : 12} /> : null)}
      {x(0) < 2100 ? <><Cord a={front(0)} b={[front(0)[0] + 100, front(0)[1] - 70 * lift]} sag={lift > 0.5 ? 0 : 10} /><WRing x={front(0)[0] + 112} y={front(0)[1] - 70 * lift} r={22} w={10} /></> : null}
      {hand && x(0) < 1640 ? <Hand x={front(0)[0] + 130} y={front(0)[1] - 70 * lift - 10 - (1 - S.ease('box', 16, -6)) * 300} rot={-40} s={0.75} /> : null}
      </g>
      <rect x={1860} y={282} width={60} height={FL - 282 + 4} fill="#3a2719" />
    </Svg>
    {lines.map((t, i) => { const pass = x(i) > 900; return <Lab key={i} x={140} y={360 + i * 92} s={50} c={C.text} wt={800} o={pass ? 1 : 0}>{t}</Lab>; })}
  </>);
};
