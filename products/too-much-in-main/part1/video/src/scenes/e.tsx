// "The rest of the logic".
import React from 'react';
import {C, FONT, H, In, Svg, Ring, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom} from '../rustkit';
import {Lab, Illus, Val, Question, useGapDim} from '../motifs';
import {W, lerp, Strongman, Mime, Ringmaster, walk} from '../troupe';
import {Defs, Floor, Board, boardW, Tray, Txt} from '../world';
import {Trampoline, Crate, CrateBack, Megaphone} from '../animals';
import {mono, M, Shell, CodeLine} from '../bits';
import {MAIN_REST, BLOCK, RUN_V1, RUN_V2, RUN_CALL, USE_ERROR, CMD_MISSING, CMD_SRC, MISS_TWO, UNUSED, IF_LET, MISS_HANDLED, DIR_HANDLED, cmd} from '../code';

// ------------------------------------------------------------------ S0601 A function called run
export const S0601: React.FC = () => {
  const S = useS();
  const s = 22, LX = 60, LY = 225, g = rustGeom(LX, LY, s, 'x'), RX = 1018, RY = 290, r = rustGeom(RX, RY, s, 'x');
  const gy = 965, fs = 1.55, rest = MAIN_REST.split('\n'), blk = BLOCK.split('\n'), W1 = 58 * s * 0.6 + 72;
  const bend = S.on('lift') ? S.ease('lift', 18, -14) : 0, up = S.on('lift') ? S.ease('lift', 30, 24) : 0, go = S.on('lift') ? S.lin('lift', 74, 58) : 0, set = S.on('run') ? S.ease('run', 24, 14) : 0;
  const gone = S.on('run') ? S.ease('run', 40, 52) : 0, drop = S.on('run') ? S.ease('run', 14, 38) : 0;
  const goE = go < 0.5 ? 2 * go * go : 1 - 2 * (1 - go) ** 2;
  // the block's top left: in main's card, down into the hands, across, up under fn run
  const b0 = [g.colX(0), g.lineTop(3)], b1 = [r.colX(0), r.lineTop(1)];
  const carryY = lerp(b0[1], 430, up), bob = go > 0 && go < 1 ? Math.abs(Math.sin(goE * 20)) * 7 : 0;
  const bx = lerp(b0[0], b1[0], goE), by = lerp(carryY, b1[1], set) + bob;
  const ox = lerp(lerp(180, b0[0] + 330, S.ease('rest', 34)), b1[0] + 330, goE), x = lerp(ox, 480, gone);
  const walking = (S.f < 32 && S.f > 0) || (go > 0.01 && go < 0.99) || (gone > 0.02 && gone < 0.97);
  const handY = Math.max(-272, (by + blk.length * s * 1.5 + 24 - gy) / fs);
  const holding = bend > 0.5 && drop < 0.5, flex = gone > 0.9;
  const call = S.on('call') ? S.ease('call', 46) : 0;
  const sh = LY + 46 + 44 + 8 * 33;
  return (<>
    <H at="rest" color={C.blue}>A function called <M c={C.blue}>run</M></H>
    <Shell x={LX} y={LY} w={W1} h={lerp(46 + 44 + 8 * 33, 46 + 44 + 5 * 33, S.on('call') ? S.ease('call', 24) : 0)} title="src/main.rs · in main" o={S.ease('rest', 14)} />
    {[0, 1].map(i => <CodeLine key={i} x={g.colX(0)} y={g.lineTop(i)} s={s} t={rest[i]} o={S.ease('rest', 14)} />)}
    <CodeLine x={g.colX(0)} y={g.lineTop(lerp(7, 4, S.on('call') ? S.ease('call', 24) : 0))} s={s} t="}" o={S.ease('rest', 14)} />
    <Shell x={RX} y={RY} w={W1} h={46 + 44 + 6 * 33} title="src/main.rs" border={C.green} o={S.on('lift') ? S.ease('lift', 18, 50) : 0} />
    <CodeLine x={r.colX(0)} y={r.lineTop(0)} s={s} t={RUN_V1.split('\n')[0]} o={S.on('lift') ? S.ease('lift', 18, 50) : 0} />
    <CodeLine x={r.colX(0)} y={r.lineTop(5)} s={s} t="}" o={S.on('lift') ? S.ease('lift', 18, 50) : 0} />
    <Svg><Defs /><g opacity={S.ease('rest', 14)}><Floor y={gy} spot={[x, 260]} />
      <Strongman x={x} y={gy} s={fs} hip={[0, -104 + 16 * bend * (1 - up) + bob * 0.4]} feet={walking ? walk(gone > 0 ? -x / 34 : x / 34, 24, 12) : {L: [-26, 0], R: [26, 0]}} knee={walking ? {L: -1, R: -1} : undefined}
        hands={flex ? {L: {e: [-76, -186], h: [-58, -226]}, R: {e: [76, -186], h: [58, -226]}} : bend > 0 && drop < 1 ? {L: [lerp(-50, -66, bend * (1 - drop)), lerp(-96, handY, bend * (1 - drop))], R: [lerp(50, 66, bend * (1 - drop)), lerp(-96, handY, bend * (1 - drop))]} : undefined} elbow={{L: holding ? -1 : 1, R: holding ? 1 : -1}} /></g></Svg>
    {/* the block itself */}
    {S.on('rest') ? <div style={{position: 'absolute', left: bx, top: by, width: W1 - 64, height: blk.length * 33, opacity: S.ease('rest', 14)}}>
      <div style={{position: 'absolute', left: 30, right: -10, top: -8, bottom: -8, borderRadius: 12, background: '#2b3140', border: `3px solid ${C.gold}`, boxShadow: '0 16px 30px rgba(0,0,0,0.5)', opacity: bend * (1 - set), boxSizing: 'border-box'}} />
      {S.on('does') ? [[0, 8], [3, 40]].map(([l, d]) => <div key={l} style={{position: 'absolute', left: 0, width: (W1 - 70) * S.ease('does', 12, d), top: l * 33, height: l === 0 ? 66 : 33, background: rgba(l ? C.violet : C.teal, 0.16), borderRadius: 6}} />) : null}
      {blk.map((l, i) => <CodeLine key={i} x={0} y={i * 33} s={s} t={l} />)}
    </div> : null}
    {/* what's left behind, light as a feather */}
    {call > 0 ? <CodeLine x={g.colX(0) + 480 * (1 - call) + Math.sin(call * Math.PI * 2.5) * 30 * (1 - call)} y={lerp(g.lineTop(3) - 26, g.lineTop(3), call)} s={s} t={RUN_CALL} o={Math.min(1, call * 2.5)} chip={call < 0.97 ? rgba(C.gold, 1 - call) : undefined} style={{transform: `rotate(${Math.cos(call * Math.PI * 2.5) * 5 * (1 - call)}deg)`}} /> : null}
    <Illus x={1690} y={136} o={S.ease('rest', 12)} />{void sh}
  </>);
};

// ------------------------------------------------------------------ S0602 Three changes
export const S0602: React.FC = () => {
  const S = useS();
  const s = 25, X = 110, g0 = 965, h = 46 + 44 + 7 * 37.5, CW = 58 * s * 0.6 + 72, bed = g0 - 104;
  const ks = ['one', 'two', 'three'] as const;
  let yy = 0, dip = 14, stage = 0;
  ks.forEach((k, i) => {
    if (!S.on(k, -16)) return;
    const t = S.f - S.at(k, -16);
    if (S.f >= S.at(k, 6)) stage = i + 1;
    if (t < 8) { dip = 14 + 26 * Math.sin((t / 8) * Math.PI / 2); yy = dip - 14; }
    else if (t < 40) { const p = (t - 8) / 32; yy = -170 * 4 * p * (1 - p); dip = 14 * Math.max(0, 1 - Math.abs(yy) / 30) + (t < 12 ? 10 : 0); }
    else if (t < 50) { const p = (t - 40) / 10; yy = Math.sin(p * Math.PI) * 18; dip = 14 + yy; }
    else if (t < 68) { const p = (t - 50) / 18; yy = -22 * 4 * p * (1 - p); }
  });
  const Y = bed - h + 8 + 6 + yy, v1 = RUN_V1.split('\n'), v2 = RUN_V2.split('\n');
  const rows = [stage >= 1 ? v2[0] : v1[0], ...(stage >= 2 ? [v2[1]] : [v1[1], v1[2]]), '', v1[4], ...(stage >= 3 ? ['', v2[5]] : []), '}'];
  const tint: Record<number, [string, number, number, string]> = {};
  if (stage >= 1) tint[0] = ['one', 23, 52, C.teal];
  if (stage >= 2) tint[1] = ['two', 55, 56, C.gold];
  if (stage >= 3) tint[5] = ['three', 4, 10, C.green];
  const NX = 1170, n1 = S.on('two', -16) ? 1 - S.lin('two', 8, -16) : 1, n2 = S.on('three', -16) ? 1 - S.lin('three', 8, -16) : 1;
  const note = (k: string, y: number, o: number, t: React.ReactNode, sz = 30, c = C.text) => S.on(k) ? <div style={{position: 'absolute', left: NX, top: y, width: 680, fontFamily: FONT, fontSize: sz, fontWeight: 600, color: c, lineHeight: 1.35, opacity: S.ease(k, 12) * o, transform: `translateX(${(1 - S.ease(k, 16)) * 22}px)`}}>{t}</div> : null;
  const num = (k: string, n: number, o: number, t: React.ReactNode) => S.on(k) ? <div style={{position: 'absolute', left: NX, top: 232, display: 'flex', alignItems: 'center', gap: 20, opacity: S.ease(k, 10) * o}}><div style={{width: 62, height: 62, borderRadius: 31, background: C.gold, color: C.bg, fontFamily: mono, fontSize: 38, fontWeight: 700, textAlign: 'center', lineHeight: '62px'}}>{n}</div><div style={{fontFamily: FONT, fontSize: 40, fontWeight: 800}}>{t}</div></div> : null;
  const cx = 1500, errs = [['io::Error', 0, C.red], ['ParseIntError', 1, C.violet], ['fmt::Error', 2, C.orange]] as const, cw = 400, ch = 172;
  return (<>
    <H at="still" color={C.gold}>Three changes</H>
    <Svg><Defs /><g opacity={S.ease('still', 14)}><Floor y={g0} /><Trampoline x={X + CW / 2} y={g0} w={CW + 60} dip={dip} /></g></Svg>
    <div style={{opacity: S.ease('still', 14)}}>
      <Shell x={X} y={Y} w={CW} h={h} title="src/main.rs" />
      {Object.entries(tint).map(([i, [k, a, b, c]]) => <div key={i} style={{position: 'absolute', left: X + 32 + a * s * 0.6 - 5, top: Y + 68 + +i * 37.5 + 1, width: (b - a) * s * 0.6 + 10, height: 35, borderRadius: 7, background: rgba(c, 0.2), border: `2px solid ${rgba(c, 0.75)}`, boxSizing: 'border-box', opacity: S.ease(k, 10, 6)}} />)}
      {stage < 1 && S.on('still') ? <div style={{position: 'absolute', left: X + 32 + 8 * 15 - 4, top: Y + 68 + 75 + 1, width: 50 * 15 + 8, height: 35, borderRadius: 7, background: rgba(C.red, 0.18), opacity: S.ease('still', 14, 24)}} /> : null}
      {rows.map((l, i) => <CodeLine key={i} x={X + 32} y={Y + 68 + i * 37.5} s={s} t={l} />)}
    </div>
    {num('one', 1, n1, 'the return type')}
    {note('unit', 318, n1, <>success: <M c={C.teal}>()</M>, the unit type, nothing</>)}
    {note('box', 366, n1, <>failure: <M c={C.teal}>{'Box<dyn Error>'}</M>, any kind of error</>)}
    {note('dyn', 414, n1, <><M c={C.violet}>dyn</M> is short for dynamic</>, 30, C.dim)}
    {S.on('use') ? <div style={{opacity: n1}}><RustCard x={NX} y={478} s={26} at="use" code={USE_ERROR} /></div> : null}
    {num('two', 2, n2, 'expect becomes ?')}
    {note('hand', 318, n2, <>the error goes back to the caller:<br />no panic here</>)}
    {num('three', 3, 1, <><M>Ok(())</M> at the end</>)}
    {note('odd', 318, 1, <>it ran for what it does,<br />not for a value</>)}
    <Svg><Defs />{S.on('unit') ? <g opacity={S.on('box') ? S.ease('box', 12, -10) : 0}>
      <CrateBack x={cx} y={g0} w={cw} h={ch} />
      {errs.map(([t, i, c]) => { const p = S.on('box', 8 + i * 13) ? S.ease('box', 24, 8 + i * 13) : 0; if (p <= 0) return null; const x = cx + (i - 1) * 96, y = lerp(560, g0 - ch + 6 - (i === 1 ? 40 : 14), p * p), rot = lerp([-40, 26, 50][i], [-13, 4, 12][i], p);
        return <g key={t} transform={`translate(${x},${y}) rotate(${rot})`} opacity={Math.min(1, p * 4)}>{i === 0 ? <rect x={-92} y={-34} width={184} height={68} rx={10} fill="#2b2023" stroke={c} strokeWidth={4} /> : i === 1 ? <path d="M-118,0 L-92,-36 L92,-36 L118,0 L92,36 L-92,36 Z" fill="#262236" stroke={c} strokeWidth={4} /> : <ellipse rx={108} ry={40} fill="#33261e" stroke={c} strokeWidth={4} />}<Txt x={0} y={8} s={23} m c={c}>{t}</Txt></g>; })}
      <Crate x={cx} y={g0} w={cw} h={ch} t="Box" /></g> : null}</Svg>
    <Illus x={1690} y={136} o={S.ease('still', 12)} />
  </>);
};

// ------------------------------------------------------------------ S0603 Nobody's listening (pause)
export const S0603: React.FC = () => {
  const S = useS();
  const dim = useGapDim(0), gy = 962, mx = 1440;
  const two = MISS_TWO.split('\n'), tY = 335;
  const noteRow = UNUSED.split('\n').findIndex(l => l.includes('note:'));
  const press = Math.sin(S.f / 13) * 4, slide = Math.sin(S.f / 31) * 16;
  const er = S.on('drop') ? 1 : 0;
  return (<>
    <div style={{opacity: dim}}><H at="works" color={C.violet}>Nobody's listening</H></div>
    <RustCard x={60} y={225} s={28} w={420} at="works" code={RUN_CALL} hl={[{line: 0, at: 'q', from: 4, to: 16, color: C.gold}]} />
    <div style={{opacity: dim}}><Lab x={510} y={250} s={28} c={C.green} o={S.ease('works', 12, 10) * (S.on('q') ? 1 - 0.0 : 1)}>compiles, and works</Lab></div>
    <Question at="q" y={470} w={1200} x={160}><M>missing.txt</M> isn't there. What does the program print after its two opening lines, and what's its exit status?</Question>
    <Ring x={1560} y={550} />
    <TerminalCard x={60} y={tY} s={24} w={800} at="ans" cmd={cmd(CMD_MISSING)} lines={two.map((t, i) => ({t, at: 'ans' as const, d: 4 + i * 4}))} cmdAt={S.at('ans', -70)} />
    {S.on('zero') ? <div style={{position: 'absolute', left: 900, top: tY + 18, width: 210, textAlign: 'center', transform: `scale(${S.sp('zero')})`}}><div style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim}}>exit status</div><div style={{fontFamily: mono, fontSize: 110, fontWeight: 700, color: S.on('looks') ? C.green : C.text, lineHeight: 1.1}}>0</div></div> : null}
    {S.on('looks') ? <Lab x={890} y={tY + 176} w={230} center s={25} c={C.green} o={S.ease('looks', 12)}>looks like success</Lab> : null}
    <Svg><Defs />{S.on('ans') ? <g opacity={S.ease('ans', 16, 8)}><Floor y={gy} x0={1210} spot={[mx + 30, 300]} />
      <Mime x={mx} y={gy} s={1.85} lean={4} head={-4} feet={{L: [-30, 0], R: [16, 0]}} hands={{L: [70 + press * 0.3, -196 + slide], R: [72 - press * 0.3, -132 - slide]}} elbow={{L: 1, R: 1}} over={<g><rect x={-30} y={-158} width={46} height={26} rx={5} fill="#20242d" stroke={C.red} strokeWidth={2} transform="rotate(4 -8 -146)" /><Txt x={-7} y={-138} s={18} m c={C.red}>Err</Txt></g>} />
      {/* the wall no one else can see: only where the palms press */}
      {[[-196 + slide, 0], [-132 - slide, 1]].map(([hy], i) => <g key={i} opacity={0.55}>{[18, 34].map(q => <ellipse key={q} cx={mx + 80 * 1.85} cy={gy + hy * 1.85} rx={q * 0.35} ry={q * 1.4} fill="none" stroke="#cfe9f5" strokeWidth={2.5} opacity={1 - q / 50} />)}</g>)}
      <path d={`M${mx + 152},${gy - 8} L${mx + 152},${gy - 500}`} stroke="#cfe9f5" strokeWidth={2} strokeDasharray="4 26" opacity={0.35} />
      {/* words no one hears */}
      <g opacity={er ? S.ease('drop', 12) : 0}><path d={`M${mx - 62},${gy - 458} q-28,-4 -34,-26 l-12,0 q-100,0 -100,-52 q0,-52 112,-52 q112,0 112,52 q0,46 -66,52 q2,16 -12,26 Z`} transform="translate(60,-22)" fill="none" stroke={C.dim} strokeWidth={4} strokeDasharray="10 9" />
        {[0, 1, 2].map(i => <circle key={i} cx={mx - 72 + i * 34} cy={gy - 558} r={7} fill={C.dim} opacity={0.35 + 0.5 * Math.max(0, Math.sin(S.f / 7 - i * 0.9))} />)}</g>
    </g> : null}</Svg>
    <CompilerMessage text={UNUSED} x={60} y={640} s={22} at="warn" stagger={4} />
    {S.on('warn') ? <><Illus x={860} y={656} t="output trimmed" o={S.ease('warn', 12)} />
      <div style={{position: 'absolute', left: 60 + 32 + 18 * 13.2 - 5, top: 640 + 22 + 33 + 1, width: 4 * 13.2 + 10, height: 31, border: `3px solid ${C.gold}`, borderRadius: 7, boxSizing: 'border-box', opacity: S.ease('warn', 10, 20)}} /></> : null}
    {S.on('may') ? <div style={{position: 'absolute', left: 60 + 32 + 11 * 13.2 - 6, top: 640 + 22 + noteRow * 33 + 1, width: (UNUSED.split('\n')[noteRow].length - 11 + 0.9) * 13.2 * S.ease('may', 24), height: 31, borderRadius: 7, background: rgba(C.gold, 0.16)}} /> : null}
    {S.on('ans') ? <Illus x={1690} y={136} o={S.ease('ans', 12)} /> : null}
    {S.on('notice') && !S.on('warn') ? <Lab x={64} y={592} s={30} c={C.gold} o={S.ease('notice', 12)}>but the compiler did notice</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0604 Say what went wrong
export const S0604: React.FC = () => {
  const S = useS();
  const gy = 965, rx = 1640, rs = 1.62, ts = 22, t1 = 488, t2 = 726;
  const m1 = MISS_HANDLED.split('\n'), m2 = DIR_HANDLED.split('\n');
  const raise = S.on('miss') ? S.ease('miss', 14, -22) : 0, loud = (S.on('miss') && S.f < S.at('miss', 60)) || (S.on('dir') && S.f < S.at('dir', 50)) ? 1 : 0;
  const mouth = [rx - 208, gy - 338];
  const roll = (k: 'miss' | 'dir', t: string, ty: number) => { if (!S.on(k)) return null; const p = S.on(k, 12) ? S.ease(k, 32, 12) : 0; if (p >= 1) return null; const w = boardW(t, 22); return <Board key={k} x={lerp(mouth[0], 540, p)} y={lerp(mouth[1], ty, p)} w={w} h={42} t={t} s={22} bg="#20242d" fg={C.orange} rim={C.orange} rot={(1 - p) * -18} o={interpolate(p, [0, 0.1, 0.9, 1], [0, 1, 1, 0], CL)} />; };
  const tray = S.on('main') ? S.ease('main', 26, -20) : 0, fall = (i: number) => S.on('main', 4 + i * 8) ? S.sp('main', 4 + i * 8, {damping: 13}) : 0;
  const says = ['No such file or directory', 'Is a directory'];
  const line = (a: string[], k: 'miss' | 'dir') => [{t: a[0], at: k, d: 24}, {t: a[1], at: k, d: 28}, {t: a[2], at: k, d: 42, c: C.orange}];
  const status = (k: 'miss' | 'dir', y: number) => S.on(k, 48) ? <div style={{position: 'absolute', left: 716, top: y + 8, fontFamily: FONT, fontSize: 21, fontWeight: 800, color: C.bg, background: C.orange, borderRadius: 8, padding: '0 11px', lineHeight: '30px', transform: `scale(${S.sp(k, 48)})`}}>exit status 1</div> : null;
  return (<>
    <H at="code" color={C.orange}>Say what went wrong</H>
    <RustCard x={60} y={225} s={25} at="code" title="src/main.rs · in main" code={IF_LET} hl={[{line: 0, at: 'code', d: 14, out: 'same', from: 4, to: 19, color: C.teal}, {line: 1, at: 'same', from: 8, to: 43, color: C.gold}, {line: 2, at: 'same', d: 24, from: 8, to: 25, color: C.gold}]} />
    {S.on('let') ? <div style={{position: 'absolute', left: 800, top: 246, fontFamily: FONT, fontSize: 30, fontWeight: 600, lineHeight: 1.45, opacity: S.ease('let', 12)}}>
      <span style={{color: C.dim}}><M>unwrap_or_else</M> gives you the value</span><br /><span style={{opacity: S.ease('let', 14, 100)}}>here there isn't one: only<br />“was there an error?”</span></div> : null}
    {S.on('same') ? <Lab x={800} y={392} s={30} c={C.gold} o={S.ease('same', 12)}>print, then exit</Lab> : null}
    <TerminalCard x={60} y={t1} s={ts} w={830} at="miss" d={-14} cmdAt={S.at('miss', -42)} cmd={cmd(CMD_MISSING)} lines={line(m1, 'miss')} />
    <TerminalCard x={60} y={t2} s={ts} w={830} at="dir" d={-14} cmdAt={S.at('dir', -42)} cmd={cmd(CMD_SRC)} lines={line(m2, 'dir')} />
    {status('miss', t1)}{status('dir', t2)}
    <Svg><Defs /><g opacity={S.ease('code', 14)}><Floor y={gy} x0={920} spot={[rx, 260]} /></g>
      <Ringmaster x={lerp(2080, rx, S.ease('code', 46))} y={gy} s={rs} feet={S.f < 44 ? walk(-S.f / 5, 26, 14) : undefined} knee={S.f < 44 ? {L: -1, R: -1} : undefined} flip
        hands={{R: [lerp(44, 58, raise), lerp(-112, -202, raise)], L: raise > 0 ? [26, -186] : [-46, -98]}} elbow={{L: 1, R: raise > 0.3 ? 1 : -1}} back={raise > 0.3 ? 'L' : 'none'}
        over={<g transform="scale(-1,1)"><Megaphone x={lerp(-44, -34, raise)} y={lerp(-104, -214, raise)} rot={lerp(-66, 6, raise)} s={0.78} loud={loud} f={S.f} /></g>} />
      {tray > 0 ? <Tray x={lerp(2300, 1205, tray)} y={gy - 2} w={450} t="errors, for users" /> : null}
      {roll('miss', says[0], t1 + 180)}{roll('dir', says[1], t2 + 180)}
      {says.map((t, i) => { const p = fall(i); return p > 0 ? <Board key={t} x={lerp(700, 1205, Math.min(1, p))} y={lerp([t1, t2][i] + 180, gy - 80 - i * 48, p)} w={boardW(t, 22)} h={42} t={t} s={22} bg="#20242d" fg={C.orange} rim={C.orange} o={Math.min(1, p * 3)} /> : null; })}
    </Svg>
    {S.on('each') ? <Lab x={920} y={520} w={440} s={30} c={C.text} o={S.ease('each', 12)}>each cause,<br />its own message</Lab> : null}
    <Illus x={1690} y={136} o={S.ease('code', 12)} />
    {void Val}{void In}
  </>);
};
